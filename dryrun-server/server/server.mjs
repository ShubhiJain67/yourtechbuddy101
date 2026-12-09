// YourTechBuddy dry-run server. Runs on the VM, behind Caddy (HTTPS).
// POST /run  {lang, code, stdin}  with header  X-DR-Key: <shared secret>   -> trace JSON
// Each run happens in a fresh, locked-down Docker container. No dependencies: `node server.mjs`.
import http from 'node:http';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';

const PORT = +(process.env.PORT || 8080);
const KEY = process.env.DR_KEY || '';
const IMAGE = process.env.DR_IMAGE || 'ytb-dryrun';
const CONCURRENCY = +(process.env.DR_CONCURRENCY || 3);
const QUEUE_MAX = +(process.env.DR_QUEUE_MAX || 30);
const HARD_TIMEOUT_MS = 30000;
const LANGS = new Set(['java', 'c', 'cpp', 'go', 'rust', 'js']);
if (!KEY || KEY.length < 24) { console.error('Set DR_KEY (24+ chars)'); process.exit(1); }

let running = 0; const queue = [];
const stats = { runs: 0, errors: 0, rejected: 0, started: new Date().toISOString() };

function slot() {
  return new Promise(res => {
    if (running < CONCURRENCY) { running++; res(); } else queue.push(res);
  });
}
function release() {
  const next = queue.shift();
  if (next) next(); else running--;
}

function runContainer(job) {
  return new Promise((resolve) => {
    const name = 'dr-' + crypto.randomBytes(6).toString('hex');
    const args = ['run', '--rm', '-i', '--name', name,
      '--network', 'none',
      '--memory', '512m', '--memory-swap', '512m',
      '--cpus', '1', '--pids-limit', '160',
      '--read-only',
      // the sandbox runs as user 10001 (see Dockerfile); newer Docker mounts tmpfs as root-only, so give it ownership
      '--tmpfs', '/work:rw,exec,nosuid,size=64m,uid=10001,gid=10001,mode=0755',
      '--tmpfs', '/tmp:rw,exec,nosuid,size=192m,mode=1777',
      '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
      '--ulimit', 'nofile=256:256', '--ulimit', 'fsize=33554432:33554432',
      '-e', 'DR_MAX=1500', '-e', 'DR_TIMEOUT=10',
      IMAGE];
    const p = spawn('docker', args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '', done = false;
    const finish = (res) => { if (done) return; done = true; clearTimeout(t); resolve(res); };
    const t = setTimeout(() => {
      spawn('docker', ['kill', name], { stdio: 'ignore' });
      finish({ steps: [], out: '', cut: true, error: { line: 0, msg: 'Time limit reached' } });
    }, HARD_TIMEOUT_MS);
    p.stdout.on('data', d => { out += d; if (out.length > 12e6) { spawn('docker', ['kill', name], { stdio: 'ignore' }); } });
    p.stderr.on('data', d => { err += d; if (err.length > 20000) err = err.slice(-20000); });
    p.on('close', () => {
      try { finish(JSON.parse(out)); }
      catch { finish({ steps: [], out: '', cut: false, error: { line: 0, msg: 'Sandbox error' }, _err: err.slice(-500) }); }
    });
    p.stdin.end(JSON.stringify(job));
  });
}

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(body);
}

const safeEq = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true, running, queued: queue.length, ...stats });
  if (req.method !== 'POST' || req.url !== '/run') return send(res, 404, { error: 'not found' });
  if (!safeEq(String(req.headers['x-dr-key'] || ''), KEY)) return send(res, 401, { error: 'unauthorized' });
  let body = '';
  req.on('data', d => { body += d; if (body.length > 64000) req.destroy(); });
  req.on('end', async () => {
    let job;
    try { job = JSON.parse(body); } catch { return send(res, 400, { error: 'bad json' }); }
    if (!LANGS.has(job.lang)) return send(res, 400, { error: 'unsupported language' });
    if (typeof job.code !== 'string' || !job.code.trim() || job.code.length > 20000) return send(res, 400, { error: 'code must be 1-20000 chars' });
    if (job.stdin != null && (typeof job.stdin !== 'string' || job.stdin.length > 10000)) return send(res, 400, { error: 'stdin too long' });
    if (queue.length >= QUEUE_MAX) { stats.rejected++; return send(res, 429, { error: 'busy, try again in a moment' }); }
    await slot();
    const t0 = Date.now();
    try {
      const r = await runContainer({ lang: job.lang, code: job.code, stdin: job.stdin || '' });
      stats.runs++;
      if (r._err) { stats.errors++; console.error('sandbox error', r._err); delete r._err; }
      r.ms = Date.now() - t0;
      send(res, 200, r);
    } finally { release(); }
  });
}).listen(PORT, '127.0.0.1', () => console.log(`dry-run server on 127.0.0.1:${PORT}, image ${IMAGE}, concurrency ${CONCURRENCY}`));
