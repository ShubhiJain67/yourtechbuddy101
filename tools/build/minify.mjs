// Step 4: shrink the site's own scripts and stylesheets (spaces, comments, local names) so every page downloads less.
// Uses esbuild when it's installed (GitHub Actions installs it: npm ci --prefix tools). Without it — a quick local
// `make dev` — the files are simply left readable, which is also nicer for debugging. Third-party files in
// assets/vendor/ are already minified and are left alone.
import fs from 'node:fs';
import path from 'node:path';

const OWN = ['assets', 'courses', 'admin', 'playground', 'practice', 'dryrun', 'prep', 'companies', 'paths', 'me', 'creator', 'resume', 'feedback', 'patterns', 'lld', 'hld', 'dsa', 'ideas'];

function files(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'vendor' && e.name !== 'node_modules') files(p, out); }
    else if (/\.(js|css)$/.test(e.name) && !/\.min\.(js|css)$/.test(e.name)) out.push(p);
  }
  return out;
}

export async function minify(out) {
  let esbuild;
  try { esbuild = await import('esbuild'); } catch { return null; } // not installed: skip
  const list = [...new Set(OWN.flatMap((d) => files(path.join(out, d))))];
  let before = 0, after = 0;
  for (const f of list) {
    const src = fs.readFileSync(f, 'utf8');
    // plain browser scripts, not modules: top-level names stay as they are (other scripts use them)
    const r = await esbuild.transform(src, { loader: f.endsWith('.css') ? 'css' : 'js', minify: true, legalComments: 'none', target: 'es2020', charset: 'utf8' });
    before += src.length; after += r.code.length;
    fs.writeFileSync(f, r.code);
  }
  return { files: list.length, before, after };
}
