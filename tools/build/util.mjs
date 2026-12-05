// Small helpers shared by the build steps.
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
export const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const plain = (v) => JSON.parse(JSON.stringify(v)); // data only, no functions
// JSON with object keys sorted, for comparing data regardless of key order
export const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((kk) => [kk, x[kk]])) : x));
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export class BuildError extends Error {}
export const fail = (msg) => { throw new BuildError(msg); };

// A do-nothing stand-in for the browser, enough for the site's data files to run in Node
// (patterns.js, for example, adds its styles to the page when it loads).
const stub = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : stub()), apply: () => stub(), set: () => true });
export function browser(scriptUrl = 'https://yourtechbuddy101.com/assets/x.js') {
  const document = { currentScript: { src: scriptUrl }, createElement: () => stub(), head: { appendChild() {} }, body: stub(), addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] };
  const ctx = { window: {}, document, console, URL, setTimeout, clearTimeout };
  ctx.window.document = document;
  vm.createContext(ctx);
  return ctx;
}
// run site scripts in one fake page, in order, and return its window
export function runScripts(files, scriptUrl) {
  const ctx = browser(scriptUrl);
  for (const f of files) {
    try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: path.basename(f) }); }
    catch (e) { fail(`${path.basename(f)} failed to run: ${e.message}`); }
  }
  return ctx.window;
}
export function runSource(src, name, scriptUrl) {
  const ctx = browser(scriptUrl);
  try { vm.runInContext(src, ctx, { filename: name }); } catch (e) { fail(`${name} failed to run: ${e.message}`); }
  return ctx.window;
}
export function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
// the code between /*BUILD:NAME*/ and /*END:NAME*/ in a source file
export function marked(src, name, file) {
  const a = src.indexOf(`/*BUILD:${name}*/`), b = src.indexOf(`/*END:${name}*/`);
  if (a < 0 || b < a) fail(`${file} has no /*BUILD:${name}*/ … /*END:${name}*/ block`);
  return { before: src.slice(0, a + `/*BUILD:${name}*/`.length), body: src.slice(a + `/*BUILD:${name}*/`.length, b), after: src.slice(b) };
}
