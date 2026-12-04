// Worker thread: attaches to the main thread's inspector and records one step per paused line.
const { workerData, parentPort } = require('node:worker_threads');
const inspector = require('node:inspector');
const fs = require('node:fs');
const { SRC, STEPS, ready, MAX, OUTF } = workerData;

setInterval(() => {}, 1 << 30);   // keep the worker alive: session.post callbacks are not event-loop handles
const session = new inspector.Session();
session.connectToMainThread();
const send = (method, params = {}) => new Promise((res, rej) => session.post(method, params, (e, r) => e ? rej(e) : res(r)));
const write = (o) => fs.appendFileSync(STEPS, JSON.stringify(o) + '\n');
const readOut = () => { try { const s = fs.readFileSync(OUTF, 'utf8'); return s.slice(-3000); } catch { return ''; } };

const URL_ = 'file://' + SRC;
const userScripts = new Set();
const HIDE = new Set(['exports', 'require', 'module', '__filename', '__dirname', 'this']);

const SERFN = `(() => {
  const enc = (v, d) => {
    const t = typeof v;
    if (v === null) return {t:'p', v:'null'};
    if (t === 'undefined') return {t:'p', v:'undefined'};
    if (t === 'string') return {t:'s', v: v.length > 120 ? v.slice(0,120) : v};
    if (t === 'number' || t === 'boolean') return {t:'p', v: String(v)};
    if (t === 'bigint') return {t:'p', v: String(v) + 'n'};
    if (t === 'symbol') return {t:'p', v: String(v)};
    if (t === 'function') return {t:'p', v: 'ƒ ' + (v.name || 'anonymous')};
    if (d > 2) return {t:'p', v:'…'};
    if (Array.isArray(v) || ArrayBuffer.isView(v)) return {t:'l', k:'list', n: v.length, v: Array.from(v).slice(0,40).map(x => enc(x, d+1))};
    if (v instanceof Map) { const e = [...v.entries()]; return {t:'d', n: e.length, v: e.slice(0,30).map(([a,b]) => [enc(a,d+1), enc(b,d+1)])}; }
    if (v instanceof Set) { const e = [...v]; return {t:'set', n: e.length, v: e.slice(0,40).map(x => enc(x,d+1))}; }
    const ctor = v.constructor && v.constructor.name;
    const keys = Object.keys(v);
    if (!ctor || ctor === 'Object') return {t:'d', n: keys.length, v: keys.slice(0,30).map(k => [{t:'s', v:k}, enc(v[k], d+1)])};
    return {t:'o', c: ctor, v: keys.slice(0,12).map(k => [k, enc(v[k], d+1)])};
  };
  return enc;
})()`;

async function snapshot(callFrames) {
  const frames = callFrames.filter(f => userScripts.has(f.location.scriptId)).reverse();
  const perFrame = await Promise.all(frames.map(async f => {
    const scopes = [...f.scopeChain].reverse().filter(sc => sc.type !== 'global');
    const lists = await Promise.all(scopes.map(sc =>
      send('Runtime.getProperties', { objectId: sc.object.objectId, ownProperties: true }).then(r => r.result).catch(() => [])));
    const names = [];
    for (const props of lists) for (const p of props) {
      if (HIDE.has(p.name) || !p.value) continue;
      if (p.value.type === 'function' || p.value.type === 'undefined') continue;
      if (!names.includes(p.name)) names.push(p.name);
    }
    return names;
  }));
  const enc = await Promise.all(frames.map((f, i) => {
    const names = perFrame[i];
    const withThis = f.this && f.this.type === 'object' && f.this.className && !['Object', 'global'].includes(f.this.className) && f.functionName;
    if (!names.length && !withThis) return {};
    const body = names.map(n => `try{o[${JSON.stringify(n)}]=E(${n},0)}catch(e){}`).join('');
    const expr = `(()=>{const E=${SERFN};const o={};${body}${withThis ? 'try{o.this=E(this,0)}catch(e){}' : ''}return o})()`;
    return send('Debugger.evaluateOnCallFrame', { callFrameId: f.callFrameId, expression: expr, returnByValue: true, silent: true })
      .then(r => (r.result && r.result.value) || {}).catch(() => ({}));
  }));
  const stack = frames.map((f, i) => ({ fn: f.functionName || 'main', line: f.location.lineNumber + 1, vars: enc[i] }));
  return { line: stack.length ? stack[stack.length - 1].line : 0, ev: 'line', stack, out: readOut() };
}

let n = 0, last = null, stopped = false;
const urls = new Map();
session.on('Debugger.scriptParsed', ({ params }) => { urls.set(params.scriptId, params.url); if (params.url === URL_) userScripts.add(params.scriptId); });
session.on('Debugger.paused', async ({ params: p }) => {
  try {
    if (stopped) return send('Debugger.resume');
    const top = p.callFrames[0];
    if (p.reason === 'exception' || p.reason === 'promiseRejection') {
      const uf = p.callFrames.find(f => userScripts.has(f.location.scriptId));
      const d = p.data || {};
      const desc = String(d.description || d.value || 'Error');
      const em = desc.match(/^\w*(Error|Exception)\b.*$/m);
      const msg = em ? em[0] : desc.split('\n')[0];
      const lm = desc.match(new RegExp(SRC.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':(\\d+)'));
      const line = uf ? uf.location.lineNumber + 1 : lm ? +lm[1] : (last ? last.line : 0);
      write({ done: true, error: { line, msg } });
      stopped = true;
      await send('Debugger.disable').catch(() => {});
      session.disconnect();
      return;
    }
    if (!userScripts.has(top.location.scriptId)) return send(/host\.cjs$/.test(urls.get(top.location.scriptId) || '') ? 'Debugger.stepInto' : 'Debugger.stepOut');
    if (p.reason === 'other' && !last && !n) { last = { line: 0 }; return send('Debugger.stepInto'); }  // our injected `debugger;`
    const s = await snapshot(p.callFrames);
    if (!(last && s.line === last.line && JSON.stringify(s.stack) === JSON.stringify(last.stack) && s.out === last.out)) {
      write(s); n++;
      if (n >= MAX) {
        write({ done: true, cut: true }); stopped = true;
        await send('Debugger.disable').catch(() => {});
        process.kill(process.pid, 'SIGKILL');   // stop the program: the step budget is used up
        return;
      }
    }
    last = s;
    await send('Debugger.stepInto');
  } catch (e) {
    write({ done: true, error: { line: last ? last.line : 0, msg: 'Tracer error: ' + (e && e.message || e) } });
    stopped = true;
    send('Debugger.disable').catch(() => {});
  }
});

(async () => {
  try {
  await send('Debugger.enable');
  await send('Runtime.enable');
  await send('Debugger.setBlackboxPatterns', { patterns: ['^node:', 'internal/'] }).catch(() => {});
  await send('Debugger.setPauseOnExceptions', { state: 'uncaught' });
  } catch (e) { fs.appendFileSync(STEPS, JSON.stringify({ done: true, error: { line: 0, msg: 'Tracer failed to attach: ' + (e.message || e) } }) + '\n'); }
  parentPort.postMessage('ready');
})();
