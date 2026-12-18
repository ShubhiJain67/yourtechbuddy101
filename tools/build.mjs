// Builds the site that gets published, into _site/ (never edit _site; it's rebuilt every time).
//
//   node tools/build.mjs          build into _site/
//   make dev                      build, then serve _site/ on http://localhost:8000
//
// GitHub Actions runs this on every push to main and publishes _site/ (.github/workflows/pages.yml).
// Steps: copy the site → split the topic data → one page per topic + sitemap → shrink scripts → version every reference.
// If any check fails the build stops with the reason, and nothing is published.
import fs from 'node:fs';
import path from 'node:path';
import { BuildError, marked, runSource } from './build/util.mjs';
import { splitData } from './build/data.mjs';
import { crossLinks } from './build/xlinks.mjs';
import { catalog } from './build/catalog.mjs';
import { generatePages, sitemap } from './build/pages.mjs';
import { minify } from './build/minify.mjs';
import { stamp } from './build/stamp.mjs';

const SRC = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(SRC, '_site');
// not part of the published site
const SKIP = new Set(['.git', '.github', '.vscode', '.netlify', '.claude', 'node_modules', '_site', '_to_delete', 'Claude outputs',
  'api', 'tools', 'dryrun-server', 'secrets', 'Makefile', 'README.md', '.gitignore', '.DS_Store', '.dev.vars']);
// public pages that shouldn't be in the sitemap (they need a link with parameters to show anything)
const NOT_IN_SITEMAP = ['courses/watch.html', '404.html'];
// courses not launched yet: pages are built (admins can open them) but kept out of the sitemap. Keep in step with HIDDEN_COURSES in assets/ytb.js.
const HIDDEN_COURSES = ['ai'];

function copy(from, to) {
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copy(a, b); } else if (e.isFile()) fs.copyFileSync(a, b);
  }
}

try {
  const t0 = Date.now();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  copy(SRC, OUT);
  const info = splitData(SRC, OUT);
  info.push(crossLinks(SRC, OUT));
  // the pages load the split files; the big source files aren't needed on the published site
  for (const f of ['assets/dsa.js', 'assets/hldtopics.js', 'assets/aitopics.js']) fs.rmSync(path.join(OUT, f), { force: true });

  const tracks = catalog(SRC);
  // the sidebar's chapters, and the title/description rule the pages use (one copy of it, in assets/ytb.js)
  const ytbFile = path.join(OUT, 'assets/ytb.js');
  let ytb = fs.readFileSync(ytbFile, 'utf8');
  const nav = Object.fromEntries(tracks.map((t) => [t.key, t.chapters.map((c) => [c.key, c.title, c.topics[0].key])]));
  const n = marked(ytb, 'NAV', 'assets/ytb.js');
  ytb = n.before + JSON.stringify(nav) + n.after;
  const xv = marked(ytb, 'XLV', 'assets/ytb.js');
  ytb = xv.before + JSON.stringify(crossLinks.version) + xv.after;
  fs.writeFileSync(ytbFile, ytb);
  const meta = marked(ytb, 'META', 'assets/ytb.js').body;
  const topicMeta = runSource(`${meta}\nwindow.topicMeta = topicMeta;`, 'ytb.js (topic titles)').topicMeta;

  const pages = generatePages(OUT, tracks, topicMeta);
  const urls = sitemap(OUT, tracks.filter((t) => !HIDDEN_COURSES.includes(t.key)), [...NOT_IN_SITEMAP, ...HIDDEN_COURSES.map((k) => k + '/index.html')]);
  const small = await minify(OUT);
  const stamped = stamp(OUT);
  for (const l of info) console.log('  ' + l);
  console.log(`  ${pages} topic pages (${tracks.map((t) => `${t.title} ${t.topics.length}`).join(', ')}), sitemap with ${urls} addresses, ${stamped} pages versioned`);
  console.log(small ? `  scripts and styles shrunk: ${small.files} files, ${Math.round(small.before / 1024)} KB → ${Math.round(small.after / 1024)} KB` : '  scripts left unshrunk (esbuild not installed; run npm ci --prefix tools to shrink locally)');
  console.log(`✓ built _site/ in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} catch (e) {
  if (!(e instanceof BuildError)) throw e;
  console.error(`\n✗ build failed: ${e.message}\n  Nothing was published. Fix the source and run it again.\n`);
  process.exit(1);
}
