// Step 4: version every script and stylesheet reference (?v=<content hash>), so a deploy reaches visitors at once
// while unchanged files stay cached. Only the built copy is changed; the source files never carry hashes.
import fs from 'node:fs';
import path from 'node:path';
import { hash } from './util.mjs';

function files(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'vendor') files(p, out); } else if (/\.(html|js)$/.test(e.name)) out.push(p);
  }
  return out;
}

export function stamp(out) {
  const all = files(out), cache = new Map();
  const v = (abs) => { if (!fs.existsSync(abs)) return null; if (!cache.has(abs)) cache.set(abs, hash(fs.readFileSync(abs))); return cache.get(abs); };
  // "assets/…/x.js" inside a script: always a file under the site's assets/ folder
  const inScript = (src) => src.replace(/(['"`])((?:[\w./-]*?\/)?assets\/[\w./-]+?\.(?:js|css))(?:\?v=[a-f0-9]+)?(?=['"`])/g, (m, q, ref) => {
    const h = v(path.join(out, ref.slice(ref.indexOf('assets/')))); return h ? `${q}${ref}?v=${h}` : m;
  });
  // src="…" / href="…" in a page: relative to the page, or to the site root when it starts with /
  const inPage = (src, file) => src.replace(/\b(src|href)="([^"#?:]+\.(?:js|css))(?:\?v=[a-f0-9]+)?"/g, (m, attr, ref) => {
    const abs = ref.startsWith('/') ? path.join(out, ref) : path.resolve(path.dirname(file), ref);
    const h = v(abs); return h ? `${attr}="${ref}?v=${h}"` : m;
  });
  // scripts first (they load other scripts), deepest references settle within a few rounds; then pages
  const js = all.filter((f) => f.endsWith('.js'));
  for (let round = 0; round < 4; round++) {
    let changed = false;
    for (const f of js) { const s = fs.readFileSync(f, 'utf8'), n = inScript(s); if (n !== s) { fs.writeFileSync(f, n); cache.delete(f); changed = true; } }
    if (!changed) break;
  }
  let pages = 0;
  for (const f of all.filter((x) => x.endsWith('.html'))) {
    const s = fs.readFileSync(f, 'utf8'), n = inScript(inPage(s, f));
    if (n !== s) { fs.writeFileSync(f, n); pages++; }
  }
  return pages;
}
