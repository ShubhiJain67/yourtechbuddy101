// Step 3: one real page per topic (/dsa/<topic>/, /lld/<topic>/, /hld/<topic>/), plus sitemap.xml and robots.txt.
//
// Each topic page is its track's page (dsa/index.html …) with the topic's own title, description, canonical address and
// structured data, and a plain copy of the topic for search engines and link previews. The page script then draws the
// interactive topic over it, exactly as before. Premium topics carry only what a visitor sees before unlocking.
import fs from 'node:fs';
import path from 'node:path';
import { esc, fail, write } from './util.mjs';

export const SITE = 'https://yourtechbuddy101.com';
const TRACK_HOME = { dsa: '/dsa/', lld: '/lld/', hld: '/hld/', ai: '/ai/' };
const INTRO_ID = { dsa: 'intent', lld: 'line', hld: 'line', ai: 'line' }; // the line under the topic name

// replace exactly one occurrence, or stop the build: the page markup changed and this step needs updating
function swap(html, find, repl, what) {
  const n = html.split(find).length - 1;
  if (n !== 1) fail(`${what}: expected to find ${JSON.stringify(find.slice(0, 60))} once in the page, found it ${n} times`);
  return html.replace(find, () => repl);
}
function swapRe(html, re, repl, what) {
  const m = html.match(new RegExp(re.source, re.flags.replace('g', '') + 'g'));
  if (!m || m.length !== 1) fail(`${what}: expected one match for ${re} in the page, found ${m ? m.length : 0}`);
  return html.replace(re, repl);
}
const metaTag = (html, sel, attr, val, what) => swapRe(html, sel, (m) => m.replace(new RegExp(`${attr}="[^"]*"`), `${attr}="${esc(val)}"`), what);

function setHead(html, { title, desc, url, type }, what) {
  html = swapRe(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, what);
  html = metaTag(html, /<meta name="description" content="[^"]*">/, 'content', desc, what);
  html = metaTag(html, /<meta property="og:title" content="[^"]*">/, 'content', title, what);
  html = metaTag(html, /<meta property="og:description" content="[^"]*">/, 'content', desc, what);
  html = metaTag(html, /<meta property="og:url" content="[^"]*">/, 'content', url, what);
  if (type) html = metaTag(html, /<meta property="og:type" content="[^"]*">/, 'content', type, what);
  html = swapRe(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(url)}">`, what);
  return html;
}

function sectionHtml(s) {
  if (s.qa) return `<h2>${esc(s.h)}</h2><dl>${s.items.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>`;
  const tag = s.ol ? 'ol' : 'ul';
  return s.items.length === 1 && !s.ol ? `<h2>${esc(s.h)}</h2><p>${esc(s.items[0])}</p>` : `<h2>${esc(s.h)}</h2><${tag}>${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
}

// the plain copy of a topic: what it covers, its chapter, and links to the topics around it
function article(track, t, i) {
  const home = TRACK_HOME[track.key], url = (x) => `${home}${x.key}/`;
  const prev = track.topics[i - 1], next = track.topics[i + 1];
  const siblings = track.chapters.find((c) => c.key === t.chapter.key).topics;
  return `<article class="seo-a" id="seo">
        <p class="seo-crumbs"><a href="/">Home</a> › <a href="${home}">${esc(track.title)}</a> › ${esc(t.chapter.title)}</p>
        ${t.sections.map(sectionHtml).join('\n        ')}
        ${t.free ? '' : `<p class="seo-lock">The full topic, with ${track.key === 'dsa' ? 'the step-by-step visual, code you can run and practice questions' : 'the diagram, code and interview questions with answers'}, is part of the YourTechBuddy Premium package. The first topic of every chapter is free.</p>`}
        <h2>More in ${esc(t.chapter.title)}</h2><ul>${siblings.map((x) => (x === t ? `<li>${esc(x.name)}</li>` : `<li><a href="${url(x)}">${esc(x.name)}</a></li>`)).join('')}</ul>
        <p>${prev ? `<a rel="prev" href="${url(prev)}">← ${esc(prev.name)}</a>` : ''}${prev && next ? ' · ' : ''}${next ? `<a rel="next" href="${url(next)}">${esc(next.name)} →</a>` : ''}</p>
      </article>
`;
}

function jsonLd(track, t, meta, url) {
  const data = [
    { '@context': 'https://schema.org', '@type': 'LearningResource', name: t.name, headline: meta.title, description: meta.desc, url, inLanguage: 'en',
      learningResourceType: 'Lesson', about: t.chapter.title, isAccessibleForFree: t.free,
      provider: { '@type': 'Organization', name: 'YourTechBuddy', url: SITE + '/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: track.title, item: SITE + TRACK_HOME[track.key] },
      { '@type': 'ListItem', position: 3, name: t.name, item: url },
    ] },
  ];
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`;
}

function topicPage(template, track, t, i, topicMeta) {
  const what = `${track.key}/${t.key}`, url = `${SITE}${TRACK_HOME[track.key]}${t.key}/`;
  const meta = topicMeta(track.key, t.name, t.intro);
  let h = setHead(template, { title: meta.title, desc: meta.desc || `${t.name}: ${t.chapter.title}, ${track.title} on YourTechBuddy.`, url, type: 'article' }, what);
  h = swap(h, '</head>', jsonLd(track, t, meta, url) + '</head>', what);
  h = swapRe(h, /<body([^>]*)>/, `<body$1 data-ch="${esc(t.chapter.key)}">`, what);
  // the topic is this page's main heading; the chapter name above it becomes a label
  h = swapRe(h, /<h1 id="title">[^<]*<\/h1>/, `<p class="ph-t" id="title">${esc(t.chapter.title)}</p>`, what);
  h = swapRe(h, /<h2 id="name"([^>]*)><\/h2>/, `<h1 id="name"$1>${esc(t.name)}</h1>`, what);
  h = swapRe(h, new RegExp(`<p id="${INTRO_ID[track.key]}"></p>`), `<p id="${INTRO_ID[track.key]}">${esc(t.intro)}</p>`, what);
  h = swap(h, '<div class="nav"><button class="btn sm" id="prev">← Prev</button><button class="btn sm" id="next">Next →</button></div>\n      </div>\n',
    '<div class="nav"><button class="btn sm" id="prev">← Prev</button><button class="btn sm" id="next">Next →</button></div>\n      </div>\n      ' + article(track, t, i), what);
  return h;
}

// the track's own page lists every topic as a link (collapsed), so each one is a click away from the overview
function overviewPage(template, track) {
  const list = `<details class="panel all-topics"><summary>All ${track.topics.length} ${esc(track.title)} topics</summary><div class="at-g">${track.chapters.map((c) =>
    `<section><h3>${esc(c.title)}</h3><ul>${c.topics.map((t) => `<li><a href="${TRACK_HOME[track.key]}${t.key}/">${esc(t.name)}</a></li>`).join('')}</ul></section>`).join('')}</div></details>\n`;
  return swap(template, '</main>', list + '</main>', `${track.key}/index.html`);
}

export function generatePages(out, tracks, topicMeta) {
  let n = 0;
  for (const track of tracks) {
    const file = path.join(out, track.key, 'index.html');
    const template = fs.readFileSync(file, 'utf8');
    for (const [i, t] of track.topics.entries()) { write(path.join(out, track.key, t.key, 'index.html'), topicPage(template, track, t, i, topicMeta)); n++; }
    // old addresses of renamed or merged topics: a tiny page that moves to the topic (and tells Google where it went)
    for (const t of track.topics) for (const a of t.aliases || []) {
      const to = `${TRACK_HOME[track.key]}${t.key}/`;
      write(path.join(out, track.key, a, 'index.html'), `<!doctype html><meta charset="utf-8"><title>${esc(t.name)}</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)} + location.hash)</script><a href="${to}">${esc(t.name)}</a>\n`);
    }
    fs.writeFileSync(file, overviewPage(template, track));
  }
  return n;
}

// public pages (marked <html data-public>, not noindex) and every topic page
export function sitemap(out, tracks, skip = []) {
  const urls = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name), rel = path.relative(out, p).split(path.sep).join('/');
      if (e.isDirectory()) { if (!rel.startsWith('assets') && !tracks.some((t) => rel.startsWith(t.key + '/'))) walk(p); continue; }
      if (!e.name.endsWith('.html') || skip.includes(rel)) continue;
      const head = fs.readFileSync(p, 'utf8').slice(0, 3000);
      if (!/<html[^>]*data-public/.test(head) || /name="robots"[^>]*noindex/.test(head)) continue;
      urls.push('/' + rel.replace(/(^|\/)index\.html$/, '$1'));
    }
  };
  walk(out);
  for (const t of tracks) for (const x of t.topics) urls.push(`${TRACK_HOME[t.key]}${x.key}/`);
  const uniq = [...new Set(urls)].sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.split('/').length - b.split('/').length || a.localeCompare(b)));
  write(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniq.map((u) => `  <url><loc>${SITE}${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
  write(path.join(out, 'robots.txt'), `User-agent: *\nDisallow: /admin/\nDisallow: /creator/\n\nSitemap: ${SITE}/sitemap.xml\n`);
  return uniq.length;
}
