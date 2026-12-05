// Splits the big topic files so each page downloads only what it shows. Run before shipping (make ship does it).
//
//   assets/dsa.js        (source, edit this)  →  assets/gen/dsa-core.js    visualisers + topic names/settings
//                                              assets/gen/dsa/<chapter>.json  notes, code, practice for one chapter
//                                              assets/gen/dsa-index.js   just names and chapters (home, search, progress)
//   assets/hldtopics.js  (source, edit this)  →  assets/gen/hld.js         chapter + topic names, loader
//                                              assets/gen/hld/<chapter>.json  everything else for one chapter
//
// Then it checks the split files rebuild exactly the same data as the source, and updates the ?v=… on every
// reference so browsers pick up new versions. If anything doesn't match it stops and changes nothing.
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const A = (p) => path.join(ROOT, 'assets', p);
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const run = (src, name) => { const ctx = { window: {}, document: { currentScript: { src: 'https://x/assets/gen/x.js' } }, console }; vm.createContext(ctx); vm.runInContext(src, ctx, { filename: name }); return ctx.window; };
const plain = (v) => JSON.parse(JSON.stringify(v)); // data only, no functions
const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((kk) => [kk, x[kk]])) : x));
const fail = (msg) => { console.error('\n✗ build-data: ' + msg + '\n  Nothing was changed. The site keeps using the previous split files.'); process.exit(1); };
const out = []; // [path, content] written only after every check passes

/* ------------------------------ DSA ------------------------------ */
{
  const src = fs.readFileSync(A('dsa.js'), 'utf8');
  const D = run(src, 'dsa.js').YTBDSA;
  if (!D || !Array.isArray(D.list)) fail('assets/dsa.js did not define window.YTBDSA.list');
  const full = plain(D.list);
  // heavy, per-topic text that only the topic page needs
  const HEAVY = ['java', 'notes', 'links', 'practice', 'when', 'intent'];
  const light = full.map((t) => Object.fromEntries(Object.entries(t).filter(([k]) => !HEAVY.includes(k))));

  // core = the source with its data literals swapped out: the T array, and the one-line LINKS / NOTES tables
  const lines = src.split('\n');
  const tStart = lines.findIndex((l) => /^  const T = \[\s*$/.test(l));
  let tEnd = -1;
  for (let i = tStart + 1; i < lines.length; i++) if (/^  \];\s*$/.test(lines[i])) { tEnd = i; break; }
  if (tStart < 0 || tEnd < 0) fail('could not find the "const T = [ … ];" block in assets/dsa.js');
  // the block must be exactly the topic literal: evaluating it alone gives the same number of topics
  try { const n = vm.runInNewContext(`(() => { const O = (best, avg, worst, space, stable, inPlace) => ({ best, avg, worst, space, stable, inPlace }); ${lines.slice(tStart, tEnd + 1).join('\n')}; return T.length; })()`); if (n !== full.length) fail(`topic block has ${n} topics, the page has ${full.length}`); }
  catch (e) { fail('the topic block in assets/dsa.js can no longer be read on its own: ' + e.message); }
  const core = [...lines.slice(0, tStart), `  const T = ${JSON.stringify(light)};`, ...lines.slice(tEnd + 1)]
    .map((l) => (/^  const (LINKS|NOTES) = \{.*\};\s*$/.test(l) ? l.replace(/=\s*\{.*\};\s*$/, '= {};') : l));
  let coreSrc = core.join('\n');
  // chapter files
  const chapters = {};
  for (const t of full) (chapters[t.cat] ||= {})[t.key] = Object.fromEntries(HEAVY.filter((k) => t[k] !== undefined).map((k) => [k, t[k]]));
  const files = {};
  for (const [cat, data] of Object.entries(chapters)) { const s = JSON.stringify(data); files[slug(cat)] = { s, v: hash(s) }; out.push([A(`gen/dsa/${slug(cat)}.json`), s]); }
  // loader added to the core: YTBDSA.load(cat) fetches that chapter once and fills in its topics
  const loader = `
  // ---- added by tools/build-data.mjs: chapter text is loaded on demand ----
  const GEN_BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  const GEN_FILES = ${JSON.stringify(Object.fromEntries(Object.entries(files).map(([k, f]) => [k, f.v])))};
  const genSlug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const GEN_DONE = {}, GEN_WAIT = {};
  function genLoad(cat) {
    const s = genSlug(cat);
    if (GEN_DONE[s] || !GEN_FILES[s]) return Promise.resolve();
    return (GEN_WAIT[s] ||= fetch(GEN_BASE + 'dsa/' + s + '.json?v=' + GEN_FILES[s]).then((r) => { if (!r.ok) throw new Error('load ' + r.status); return r.json(); }).then((data) => {
      T.forEach((t) => { if (data[t.key]) Object.assign(t, data[t.key]); }); GEN_DONE[s] = true;
    }).catch((e) => { delete GEN_WAIT[s]; throw e; }));
  }
  const genLoaded = (cat) => !!GEN_DONE[genSlug(cat)] || !GEN_FILES[genSlug(cat)];
  const genLoadAll = () => Promise.all(Object.keys(GEN_FILES).map((s) => genLoad(T.find((t) => genSlug(t.cat) === s)?.cat || s)));
`;
  const exp = 'window.YTBDSA = { list: T,';
  if (coreSrc.split(exp).length !== 2) fail('could not find "window.YTBDSA = { list: T," in assets/dsa.js');
  coreSrc = coreSrc.replace(exp, loader + '  ' + exp + ' load: genLoad, loaded: genLoaded, loadAll: genLoadAll,');
  coreSrc = '/* GENERATED by tools/build-data.mjs from assets/dsa.js. Do not edit; edit assets/dsa.js and run the build. */\n' + coreSrc;

  // check: core + every chapter file = exactly the source data
  const ctx = { window: {}, document: { currentScript: { src: 'https://x/assets/gen/dsa-core.js' } } }; vm.createContext(ctx);
  try { vm.runInContext(coreSrc, ctx, { filename: 'dsa-core.js' }); } catch (e) { fail('the generated dsa-core.js does not run: ' + e.message); }
  const G = ctx.window.YTBDSA;
  for (const t of G.list) { const c = chapters[t.cat]; if (c && c[t.key]) Object.assign(t, plain(c[t.key])); }
  if (canon(plain(G.list)) !== canon(full)) {
    const a = plain(G.list), bad = full.find((t, i) => canon(t) !== canon(a[i]));
    fail('the split DSA files do not rebuild the same topics (first difference: ' + (bad ? bad.key : 'order') + ')');
  }
  if (canon(G.cats) !== canon(D.cats)) fail('chapter list differs after the split');
  out.push([A('gen/dsa-core.js'), coreSrc]);
  // index: names and chapters only
  const index = `/* GENERATED by tools/build-data.mjs from assets/dsa.js: topic names and chapters only (home, search, progress). */\nwindow.YTBDSAIndex = ${JSON.stringify({ list: full.map((t) => ({ key: t.key, name: t.name, cat: t.cat })), cats: D.cats })};\n`;
  out.push([A('gen/dsa-index.js'), index]);
  console.log(`DSA: ${Math.round(src.length / 1024)} KB → core ${Math.round(coreSrc.length / 1024)} KB + ${Object.keys(files).length} chapter files (${Math.round(Math.max(...Object.values(files).map((f) => f.s.length)) / 1024)} KB largest), index ${Math.round(index.length / 1024)} KB`);
}

/* ------------------------------ HLD ------------------------------ */
{
  const src = fs.readFileSync(A('hldtopics.js'), 'utf8');
  const H = run(src, 'hldtopics.js').YTBHLDTopics;
  if (!H || !Array.isArray(H.sections)) fail('assets/hldtopics.js did not define window.YTBHLDTopics.sections');
  const full = plain(H.sections);
  const KEEP = ['key', 'name', 'line', 'level']; // what lists, search and the roadmap use
  const light = full.map((s) => ({ ...s, items: s.items.map((it) => Object.fromEntries(Object.entries(it).filter(([k]) => KEEP.includes(k)))) }));
  const files = {};
  for (const s of full) { const d = Object.fromEntries(s.items.map((it) => [it.key, Object.fromEntries(Object.entries(it).filter(([k]) => !KEEP.includes(k)))])); const j = JSON.stringify(d); files[s.key] = hash(j); out.push([A(`gen/hld/${s.key}.json`), j]); }
  const js = `/* GENERATED by tools/build-data.mjs from assets/hldtopics.js. Do not edit; edit assets/hldtopics.js and run the build.
   Chapter and topic names are here; each chapter's full content is loaded when it's opened (YTBHLDTopics.load). */
(function () {
  const S = ${JSON.stringify(light)};
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  const FILES = ${JSON.stringify(files)}, DONE = {}, WAIT = {};
  function load(key) {
    if (DONE[key] || !FILES[key]) return Promise.resolve();
    return (WAIT[key] ||= fetch(BASE + 'hld/' + key + '.json?v=' + FILES[key]).then((r) => { if (!r.ok) throw new Error('load ' + r.status); return r.json(); }).then((data) => {
      const s = S.find((x) => x.key === key); if (s) s.items.forEach((it) => { if (data[it.key]) Object.assign(it, data[it.key]); }); DONE[key] = true;
    }).catch((e) => { delete WAIT[key]; throw e; }));
  }
  window.YTBHLDTopics = { sections: S, get: (k) => S.find((s) => s.key === k) || null, load, loaded: (k) => !!DONE[k] || !FILES[k] };
})();
`;
  const ctx = { window: {}, document: { currentScript: { src: 'https://x/assets/gen/hld.js' } } }; vm.createContext(ctx); vm.runInContext(js, ctx);
  const G = plain(ctx.window.YTBHLDTopics.sections);
  for (const s of G) { const d = JSON.parse(out.find(([p]) => p === A(`gen/hld/${s.key}.json`))[1]); s.items.forEach((it) => Object.assign(it, d[it.key])); }
  if (canon(G) !== canon(full)) fail('the split HLD files do not rebuild the same topics');
  out.push([A('gen/hld.js'), js]);
  console.log(`HLD: ${Math.round(src.length / 1024)} KB → ${Math.round(js.length / 1024)} KB + ${full.length} chapter files`);
}

/* ------------------------------ write + version references ------------------------------ */
for (const [p, s] of out) { fs.mkdirSync(path.dirname(p), { recursive: true }); if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== s) fs.writeFileSync(p, s); }
// remove chapter files left over from a renamed or deleted chapter
const keep = new Set(out.map(([p]) => p));
for (const d of ['gen/dsa', 'gen/hld']) for (const f of fs.readdirSync(A(d))) if (!keep.has(A(`${d}/${f}`))) fs.rmSync(A(`${d}/${f}`));
const ver = Object.fromEntries(out.filter(([p]) => p.endsWith('.js')).map(([p, s]) => [path.relative(A(''), p), hash(s)]));
const refFiles = ['index.html', 'dsa/index.html', 'hld/index.html', 'assets/ytb.js', 'prep/index.html', 'companies/index.html', 'me/index.html'].map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f));
for (const f of refFiles) {
  let s = fs.readFileSync(f, 'utf8'), changed = false;
  for (const [rel, v] of Object.entries(ver)) {
    const re = new RegExp(rel.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '(\\?v=[a-f0-9]+)?', 'g');
    const n = s.replace(re, `${rel}?v=${v}`); if (n !== s) { s = n; changed = true; }
  }
  if (changed) fs.writeFileSync(f, s);
}
console.log('✓ build-data: split files written to assets/gen/ and references updated');
