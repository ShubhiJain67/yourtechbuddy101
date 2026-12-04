// Runs the user's program on the main thread while a worker thread traces it via node:inspector.
// argv: <user.js> <steps.jsonl>
const { Worker } = require('node:worker_threads');
const path = require('node:path');
const fs = require('node:fs');

const SRC = path.resolve(process.argv[2]);
const STEPS = process.argv[3];
// put a `debugger;` at the start of line 1 (same line, so line numbers stay correct): the trace starts there
{
  let code = fs.readFileSync(SRC, 'utf8');
  const m = code.match(/^(#![^\n]*\n)?(\s*(['"])use strict\3;?)?/);
  const at = m ? m[0].length : 0;
  if (!/^\s*debugger;/.test(code.slice(at))) fs.writeFileSync(SRC, code.slice(0, at) + 'debugger;' + code.slice(at));
}
const ready = new Int32Array(new SharedArrayBuffer(4));
const w = new Worker(path.join(__dirname, 'tracer-worker.cjs'), {
  workerData: { SRC, STEPS, ready, MAX: +(process.env.DR_MAX || 1500), OUTF: path.join(path.dirname(SRC), 'prog.out') },
  stdout: false, stderr: false,
});
// the main thread must stay responsive while the worker enables the debugger, so wait asynchronously
process.on('exit', (code) => {
  try { fs.appendFileSync(STEPS, JSON.stringify({ done: true, exit: code }) + '\n'); } catch {}
});
w.on('error', e => { process.stderr.write('worker error: ' + (e && e.stack || e) + '\n'); });
w.once('message', () => {
  w.unref();
  process.argv = [process.argv[0], SRC];
  // same helper the site's playground offers: readline() returns the next input line (or null)
  let lines = null;
  globalThis.readline = () => { if (!lines) { try { lines = fs.readFileSync(0, 'utf8').split('\n'); if (lines[lines.length - 1] === '') lines.pop(); } catch { lines = []; } } return lines.length ? lines.shift() : null; };
  require(SRC);
});
