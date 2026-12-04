// Dry-run tracer for JavaScript.
// Parent (this file): spawns `node host.cjs <user.js> <steps.jsonl>` with stdin/stdout redirected, enforces the time limit,
// then assembles the result. host.cjs runs the user program on its main thread; a worker thread attaches to it through
// node:inspector (connectToMainThread) and steps line by line, so there is no socket latency.
// Usage: node jstrace.mjs <user.js> <stdin-file>   (env DR_MAX, DR_TIMEOUT_MS) -> prints result JSON
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(process.argv[2]);
const STDIN = process.argv[3] || '/dev/null';
const TIMEOUT = +(process.env.DR_TIMEOUT_MS || 9000);
const DIR = path.dirname(SRC);
const OUTF = path.join(DIR, 'prog.out'), STEPS = path.join(DIR, 'steps.jsonl');
fs.writeFileSync(STEPS, '');

let timedOut = false;
const child = spawn(process.execPath, ['--stack-size=4000', '--max-old-space-size=160', path.join(HERE, 'host.cjs'), SRC, STEPS],
  { stdio: [fs.openSync(STDIN, 'r'), fs.openSync(OUTF, 'w'), 'pipe'], cwd: DIR, env: { ...process.env } });
let stderr = '';
child.stderr.on('data', b => { stderr += b; if (stderr.length > 20000) stderr = stderr.slice(-20000); });
const dog = setTimeout(() => { timedOut = true; child.kill('SIGKILL'); }, TIMEOUT);

child.on('exit', () => {
  clearTimeout(dog);
  const steps = []; let final = {};
  for (const ln of fs.readFileSync(STEPS, 'utf8').split('\n')) {
    if (!ln) continue;
    try { const o = JSON.parse(ln); if (o.done) { if (!final.error && !final.cut) final = o; } else steps.push(o); } catch {}
  }
  let out = ''; try { out = fs.readFileSync(OUTF, 'utf8'); } catch {}
  let error = final.error || null;
  const last = steps.length ? steps[steps.length - 1].line : 0;
  if (timedOut) error = { line: last, msg: 'Time limit reached: the program ran too long (endless loop?)' };
  if (!error && !final.cut) {
    // errors that never reached the debugger (syntax errors, crashes)
    const se = stderr.match(/^(\w*Error): (.*)$/m);
    if (se) {
      const esc = SRC.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const ln = stderr.match(new RegExp(esc + ':(\\d+)'));
      error = { line: ln ? +ln[1] : last, msg: se[1] + ': ' + se[2] };
    } else if (/heap out of memory/i.test(stderr)) error = { line: last, msg: 'Out of memory' };
  }
  process.stdout.write(JSON.stringify({ steps, out: out.slice(-6000), cut: !!final.cut || timedOut, error }) + '\n');
});
