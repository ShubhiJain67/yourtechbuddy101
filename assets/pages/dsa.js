/* DSA page: routing and rendering. Loaded by dsa/index.html and every generated dsa topic page. */
// coding-round mock interviews (practice problems) shown on their pattern's lesson
const MOCK_NAMES = { 'two-sum': 'Two Sum', 'valid-parentheses': 'Valid Parentheses', 'longest-substring': 'Longest Substring Without Repeating Characters', 'merge-intervals': 'Merge Intervals', 'number-of-islands': 'Number of Islands', 'top-k-frequent': 'Top K Frequent Elements', 'coin-change': 'Coin Change', 'product-except-self': 'Product of Array Except Self', 'search-rotated-array': 'Search in Rotated Sorted Array', 'course-schedule': 'Course Schedule', 'kth-largest': 'Kth Largest Element', 'daily-temperatures': 'Daily Temperatures' };
const D = YTBDSA, esc = YTB.esc, $ = (id) => document.getElementById(id);
const list = D.list.slice().sort((a, b) => D.cats.indexOf(a.cat) - D.cats.indexOf(b.cat));
let cur = null;
// chapters = the categories, in course order; the list shows only the chapter you're in
const chSlug = (c) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const oldSlug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-'); // chapter links before topics had their own pages (?c=stacks-queues)
const url = (key) => YTB.topicUrl('dsa', key);
const CH = D.cats.map((c) => ({ key: chSlug(c), title: c, items: list.filter((t) => t.cat === c) })).filter((c) => c.items.length);
const chOf = (t) => CH.find((c) => c.title === t.cat);
// the first few topics of each chapter are free; the rest are part of the Premium pass
const FREE = 3; // the first 3 topics of each chapter are free (same rule: tools/build/catalog.mjs, index.html)
let acc = { unlocked: false, admin: false };
const isLocked = (t) => !acc.unlocked && chOf(t).items.indexOf(t) >= FREE;
const READ = 'ytb:dsa-done', read = () => YTB.LS.get(READ, {}); // only topics the reader marked as read

/* ---------- visualizer (shared player in assets/dsa.js) ---------- */
const viz = D.player({ bars: $('bars'), ds: $('vds'), note: $('vnote'), play: $('play'), step: $('stepb'), shuffle: $('shuffle'), speed: $('speed') });
// topics that teach several algorithms get one animation each, picked with tabs
function showViz(t, key) {
  const vs = t.vizs || [[t.viz, '']];
  key = key || vs[0][0];
  $('vtabs').hidden = vs.length < 2;
  $('vtabs').innerHTML = vs.length < 2 ? '' : vs.map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === key}" data-vz="${k}">${YTB.esc(l)}</button>`).join('');
  viz.load(key === t.viz ? t : { ...t, viz: key, graph: !t.rl && !D.BAR_VIZ.includes(key), weighted: D.WEIGHTED.includes(key) });
  $('legend').innerHTML = legendFor(t, key).map(([c, l]) => `<span><i style="background:${c}"></i>${l}</span>`).join('');
}
$('vtabs').addEventListener('click', (e) => { const b = e.target.closest('[data-vz]'); if (b && b.getAttribute('aria-selected') !== 'true') showViz(cur, b.dataset.vz); });

const LEGEND_SORT = [['var(--accent)', 'comparing'], ['var(--err)', 'moving'], ['#d9a441', 'pivot / key'], ['var(--ok)', 'in place']];
const LEGEND_RL = [['var(--ok)', 'allowed'], ['var(--err)', 'rejected'], ['var(--border-strong)', 'not arrived yet'], ['var(--accent)', 'now / last 8 s']];
const LEGEND_ARR = [['var(--accent)', 'checking'], ['var(--err)', 'just changed'], ['#d9a441', 'pointer / stack'], ['var(--accent-soft)', 'current range'], ['var(--ok)', 'answer']];
const ARR_VIZ = ['linear', 'binary', 'lowerBound', 'twoPointers', 'windowFixed', 'windowVar', 'prefix', 'kadane', 'monoStack'];
const LEGEND_GRID = [['var(--accent)', 'current cell'], ['#d9a441', 'on the path'], ['var(--ok)', 'visited / safe'], ['var(--err)', 'flipped / conflict'], ['var(--border-strong)', 'wall']];
const LEGEND_DP = [['var(--accent)', 'filling now'], ['#d9a441', 'cells it reads'], ['var(--ok)', 'answer / chosen']];
const LEGEND_ARR2 = [['var(--accent)', 'current'], ['#d9a441', 'being compared'], ['var(--ok)', 'answer / done'], ['var(--border-strong)', 'ruled out (faded)']];
const legendFor = (t, key) => (t.rl ? LEGEND_RL : D.ARR2_VIZ.includes(key) ? LEGEND_ARR2 : D.DP_VIZ.includes(key) ? LEGEND_DP : D.GRID_VIZ.includes(key) ? LEGEND_GRID : t.graph ? LEGEND_GRAPH : ARR_VIZ.includes(key) ? LEGEND_ARR : LEGEND_SORT);
const LEGEND_GRAPH = [['var(--accent)', 'current / checking'], ['#d9a441', 'on the path'], ['var(--ok)', 'done / chosen edge'], ['var(--err)', 'conflict / skipped']];

/* ---------- comparison table ---------- */
function drawCompare() {
  const yes = (b) => (b ? 'Yes' : 'No');
  const rows = D.list.filter((t) => t.cat === 'Sorting' && t.cx);
  $('cmpwrap').innerHTML = `<table class="cmp-t"><thead><tr><th>Sort</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th><th>In place</th></tr></thead><tbody>` +
    rows.map((t) => `<tr><td><a href="${url(t.key)}" data-go="${t.key}">${esc(t.name)}</a></td><td class="m">${t.cx.best}</td><td class="m">${t.cx.avg}</td><td class="m">${t.cx.worst}</td><td class="m">${t.cx.space}</td><td>${yes(t.cx.stable)}</td><td>${yes(t.cx.inPlace)}</td></tr>`).join('') + '</tbody></table>';
}
$('cmpwrap').addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(a.dataset.go); } });

/* ---------- video (Hindi / English) ---------- */
const langLabel = { hi: 'Hindi', en: 'English' };
const pickLang = (t) => { const p = YTB.LS.get('ytb:lang', 'hi'); return t.videos[p] ? p : Object.keys(t.videos)[0]; };
function drawVideo(t) {
  const keys = Object.keys(t.videos || {});
  $('vid').hidden = !keys.length; // no video yet: nothing shows, the notes carry the topic
  if (!keys.length) { $('lang').hidden = true; $('yt').innerHTML = ''; delete $('yt').dataset.id; return; }
  const l = pickLang(t), id = t.videos[l];
  $('lang').hidden = keys.length < 2;
  $('lang').innerHTML = keys.map((k) => `<button type="button" data-lang="${k}" aria-pressed="${k === l}">${langLabel[k] || k}</button>`).join('');
  const y = $('yt'); y.dataset.id = id; y.setAttribute('aria-label', `Play video: ${t.name}`);
  y.innerHTML = `<img src="https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg" alt=""><span class="play" aria-hidden="true"></span><span class="yt-t">${esc(t.name)}</span>`;
  return id;
}
$('lang').addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
  const playing = !!$('yt').querySelector('iframe');
  YTB.LS.set('ytb:lang', b.dataset.lang); drawVideo(cur); if (playing) $('yt').click();
});
$('yt').addEventListener('click', (e) => {
  const y = e.currentTarget; if (!y.dataset.id || y.querySelector('iframe')) return;
  y.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(y.dataset.id)}?autoplay=1&rel=0" title="${esc(y.getAttribute('aria-label') || 'Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
});

/* ---------- code: the GitHub link in the video description (falls back to the known link) ---------- */
async function linkFor(t) {
  const ids = Object.values(t.videos || {});
  const k = 'ytb:ghl:' + ids.join(','), c = YTB.LS.get(k, null);
  if (c && Date.now() - c.at < 6 * 3600e3) return c.url || t.code;
  let url = null;
  try { const r = await YTB.api('/api/videos/links?ids=' + ids.join(',')); url = ids.map((id) => (r.links?.[id] || [])[0]).find(Boolean) || null; YTB.LS.set(k, { url, at: Date.now() }); } catch {}
  return url || t.code;
}
// The code viewer (and the highlighter it loads, ~160 KB) is fetched only when the code box comes near the screen,
// so readers who never scroll that far don't download it.
let codeIO = null;
function whenSeen(el, fn) {
  if (codeIO) codeIO.disconnect();
  codeIO = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { codeIO.disconnect(); codeIO = null; fn(); } }, { rootMargin: '150px' });
  codeIO.observe(el);
}
const viewer = () => (window.LLDView ? Promise.resolve() : YTB.loadScript(YTB.root + 'assets/codeview.js'));
const codeFailed = (url) => `<p class="note">Couldn't load the code right now. <a href="${esc(url)}" target="_blank" rel="noopener">View it on GitHub ↗</a></p>`;
async function drawCode(t) {
  $('codebox').hidden = true;
  // every language this topic has, Python first (the default), then the rest as tabs
  const langs = [['py', 'Python', 'main.py', 'python'], ['java', 'Java', 'Main.java', 'java']].filter(([k]) => t[k]);
  $('runrow').hidden = !langs.length;
  $('codeview').innerHTML = '<div class="skel" style="height:260px"></div>';
  if (langs.length) {
    const runFor = (k) => { const L = langs.find((x) => x[0] === k) || langs[0]; $('run').href = `/playground/#lang=${L[3]}&code=${YTB.b64url(t[L[0]])}`; };
    runFor(langs[0][0]);
    $('codebox').hidden = false; $('codebox').open = true; $('code-h').textContent = langs.length > 1 ? 'Code' : `Code (${langs[0][1]})`;
    whenSeen($('codebox'), async () => {
      try { await viewer(); } catch { if (cur === t) $('codeview').innerHTML = '<p class="note">Couldn\'t load the code viewer. Check your connection and reload.</p>'; return; }
      if (cur !== t) return;
      LLDView.mount($('codeview'), {
        height: '460px', run: false, onChange: (st) => runFor(st.v),
        item: { id: t.key, title: langs[0][2], readme: null, variants: langs.map(([k, title, file]) => ({ key: k, title, path: file, github: false, files: [{ path: file, content: t[k] }], readme: null, run: null })) },
      });
    });
    return;
  }
  $('code-h').textContent = 'Code from the video';
  const url = await linkFor(t); if (cur !== t || !url) return;
  $('codebox').hidden = false;
  const m = url.match(/^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+?)(?:[?#].*)?$/);
  if (!m) { $('codeview').innerHTML = `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">View the code on GitHub ↗</a>`; return; }
  const [, owner, repo, branch, path] = m, file = decodeURIComponent(path), name = file.split('/').pop();
  whenSeen($('codebox'), async () => {
    try {
      const [r] = await Promise.all([fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`), viewer()]);
      if (!r.ok) throw new Error(r.status);
      const content = (await r.text()).replace(/\r\n/g, '\n');
      if (cur !== t) return;
      LLDView.mount($('codeview'), { height: '460px', run: false, item: { id: t.key, title: name, readme: null, variants: [{ key: 'code', title: name, path: file, url, files: [{ path: file, content }], readme: null, run: null }] } });
    } catch { if (cur === t) $('codeview').innerHTML = codeFailed(url); }
  });
}

/* ---------- page ---------- */
function show(key) {
  cur = list.find((t) => t.key === key) || list[0];
  const t = cur, ch = chOf(t), locked = isLocked(t);
  $('title').textContent = ch.title;
  YTB.markNav(`dsa/${ch.items[0].key}/`); document.body.dataset.ch = ch.key; $('seo')?.remove(); // the static copy of the first topic opened
  // locked: only the title and the Premium box, nothing of the topic itself
  $('lockbox').hidden = !locked; $('tbody').hidden = locked; $('intent').hidden = false;
  $('cat').textContent = t.cat; $('cat').hidden = t.cat === ch.title; /* the page heading already says it */ $('name').textContent = t.name; $('intent').textContent = t.intent; $('when').textContent = locked ? '' : t.when;
  YTB.showTopic('dsa', t.key, t.name, t.intent);
  // which company lists ask this topic's problems (worked out at build time, assets/gen/xlinks.js)
  // the coding-round mock interviews that use this topic's pattern (not on Graphs pages, which stay as they are)
  const mocks = locked || t.cat === 'Graphs' ? [] : ((YTB.links.dsaMocks || {})[t.key] || []).map((slug) => [MOCK_NAMES[slug] || slug, `/practice/session.html?p=${slug}`, 'Coding round']);
  const mockRow = ['Mock interview', mocks];
  YTB.related([mockRow]);
  if (!locked) YTB.xlinks().then((X) => {
    const cos = X && X.asked[t.key];
    if ($('name').textContent === t.name) YTB.related([cos && cos.length ? ['Asked at', cos.map((c) => [X.cos[c] || c, `/companies/?c=${c}&t=dsa`])] : null, mockRow]);
  });
  $('viz').hidden = !t.viz; $('cmpwrap').hidden = t.key !== 'sorting-compared';
  if (t.viz && !locked) showViz(t); else { viz.stop(); if (t.key === 'sorting-compared' && !locked) drawCompare(); }
  $('cx').hidden = !t.cx;
  const cxRows = !t.cx ? [] : t.rl ? [['Time per request', t.cx.time], ['Memory per user', t.cx.space], ['Bursts', t.cx.bursts]]
    : t.cx.time ? [['Time', t.cx.time], ['Space', t.cx.space], ['Works on', t.cx.graph]].filter(([, v]) => v)
    : [['Best', t.cx.best], ['Average', t.cx.avg], ['Worst', t.cx.worst], ['Space', t.cx.space], ['Stable', t.cx.stable ? 'Yes' : 'No'], ['In place', t.cx.inPlace ? 'Yes' : 'No']];
  $('cx').innerHTML = cxRows.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('');
  if (!t.vizs) $('legend').innerHTML = legendFor(t, t.viz).map(([c, l]) => `<span><i style="background:${c}"></i>${l}</span>`).join('');
  if (locked) {
    $('codebox').hidden = true; $('runrow').hidden = true; $('lc').hidden = true; $('markrow').innerHTML = ''; $('yt').innerHTML = ''; $('vid').hidden = true;
    $('lockbox').innerHTML = preview('How it works', (t.notes ? t.notes.how : []).slice(0, 3), [t.notes && `${t.notes.how.length} steps explained`, t.notes && `${t.notes.watch.length} mistakes to avoid`, t.viz && 'Step-by-step visual', 'Code you can run', t.links && t.links.length && `${t.links.length} practice questions`]) + YTB.paywall({ compact: true, title: `Unlock ${t.name}`, text: 'This topic is part of Premium. Only the first topic of every chapter is free.' });
    drawList(); return;
  }
  drawMark(); drawVideo(t); drawNotes(t);
  $('lc').hidden = !(t.links && t.links.length);
  drawLc(t);
  drawList(); drawCode(t);
  window.YTB_markDsa && window.YTB_markDsa(t.key);
}
// what a locked topic shows: the first lines of its notes, faded, and a list of what Premium adds for it
function preview(title, lines, inside) {
  return `<div class="pv"><div class="pv-body"><h3>${YTB.esc(title)}</h3><ul>${lines.map((x) => `<li>${YTB.esc(x)}</li>`).join('')}</ul></div>`
    + `<div class="pv-inside"><b style="color:var(--text)">Inside this topic:</b>${inside.filter(Boolean).map((x) => `<span>${YTB.esc(x)}</span>`).join('')}</div></div>`;
}
function drawNotes(t) {
  const n = t.notes; $('notes').hidden = !n; if (!n) { $('notes').innerHTML = ''; return; }
  $('notes').innerHTML = `<div class="nb"><h3>How it works</h3><ol>${n.how.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`
    + `<div class="nb watch"><h3>Watch out for</h3><ul>${n.watch.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
    + (n.tip ? `<div class="ntip"><b>Interview tip</b><span>${esc(n.tip)}</span></div>` : '');
}
// practice questions: tick them as you solve them (shared with the company checklists)
function drawLc(t) {
  const L = t.links || [], S = YTB.solved;
  const n = L.filter((l) => S.has(S.key(l.u))).length;
  $('lc-n').textContent = L.length ? `${n}/${L.length} solved` : '';
  $('lc-list').innerHTML = L.map((l, i) => { const k = S.key(l.u), d = S.has(k); return `<li class="${d ? 'done' : ''}"><input type="checkbox" id="lc-${i}" data-solved="${esc(k)}" ${d ? 'checked' : ''} aria-label="Solved: ${esc(l.t)}"><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a><span class="src">LeetCode ↗</span></li>`; }).join('');
}
$('lc-list').addEventListener('change', (e) => { const b = e.target.closest('[data-solved]'); if (!b) return; YTB.solved.set(b.dataset.solved, b.checked); drawLc(cur); drawList.keepScroll = true; drawList(); });
// ticks in the left list: same store as the practice box and the company checklists
$('plist').addEventListener('change', (e) => { const b = e.target.closest('[data-solved]'); if (!b) return; YTB.solved.set(b.dataset.solved, b.checked); drawList.keepScroll = true; drawList(); if (cur) drawLc(cur); });
function drawList() {
  const ch = chOf(cur), r = read(), done = (t) => !!r[t.key];
  const S = YTB.solved, sk = (l) => S.key(l.u);
  const qs = (t) => t.links || [], solvedIn = (t) => qs(t).filter((l) => S.has(sk(l))).length;
  const open = ch.items.filter((t) => !isLocked(t)), allQ = open.flatMap(qs), allDone = open.reduce((n, t) => n + solvedIn(t), 0); // only questions this reader can open
  /* Each topic's practice questions fold away. By default only the topic you're on shows them; "Show all" / "Hide all"
     sets that for every topic (remembered), and a topic's own ▸/▾ line opens or closes just that one. */
  const mode = YTB.LS.get('ytb:dsa-qs', 'current'), flip = drawList.flip || (drawList.flip = new Set());
  const qOpen = (t) => (mode === 'all' || (mode === 'current' && t === cur)) !== flip.has(t.key);
  // locked topics show their questions but open the topic (and its paywall) instead of LeetCode
  const sub = (t) => !qs(t).length || isLocked(t) ? '' : `<button type="button" class="qs-t" data-qt="${t.key}" aria-expanded="${qOpen(t)}">${qOpen(t) ? '▾ Hide questions' : `▸ ${qs(t).length} practice question${qs(t).length > 1 ? 's' : ''}`}</button>` + (!qOpen(t) ? '' : `<ol class="qs">${qs(t).map((l) => {
    const k = sk(l), d = S.has(k);
    return `<li class="${d ? 'done' : ''}"><input type="checkbox" data-solved="${esc(k)}" ${d ? 'checked' : ''} aria-label="Solved: ${esc(l.t)}"><a href="${esc(l.u)}" target="_blank" rel="noopener" title="${esc(l.t)}: solve on LeetCode">${esc(l.t)}</a></li>`;
  }).join('')}</ol>`);
  const anyQ = ch.items.some((t) => qs(t).length && !isLocked(t)), allOpen = ch.items.filter((t) => qs(t).length && !isLocked(t)).every(qOpen);
  const count = (t) => (isLocked(t) ? '<span class="lk" title="Premium">🔒</span>'
    : qs(t).length ? `<span class="qn ${solvedIn(t) === qs(t).length ? 'all' : ''}" title="Questions solved">${solvedIn(t)}/${qs(t).length}</span>` : '');
  const pl0 = $('plist'), keep = pl0.scrollTop, same = pl0.dataset.ch === ch.key; // ticking shouldn't jump the list
  $('plist').innerHTML = `<div class="ph2"><b>${esc(ch.title)}</b><span>${ch.items.filter(done).length} of ${ch.items.length} topics read${allQ.length ? ` · ${allDone} of ${allQ.length} questions solved` : ''}</span>${anyQ ? `<button type="button" class="qs-all" data-qall="${allOpen ? 'none' : 'all'}">${allOpen ? 'Hide all questions' : 'Show all questions'}</button>` : ''}</div><div class="kids">`
    + ch.items.map((t, i) => `<button type="button" class="topic ${t === cur ? 'current' : ''} ${done(t) ? 'done' : ''}" data-k="${t.key}"><span class="n">${done(t) ? '✓' : i + 1}</span><span>${esc(t.name)}</span>${count(t)}</button>${sub(t)}`).join('')
    + '</div>';
  pl0.dataset.ch = ch.key;
  if (same && drawList.keepScroll) { pl0.scrollTop = keep; drawList.keepScroll = false; return; }
  const pl = $('plist'), c = pl.querySelector('.topic.current'); // keep the current topic in view inside the list only
  if (c && pl.scrollHeight > pl.clientHeight) pl.scrollTop = Math.max(0, c.offsetTop - pl.clientHeight / 2);
}
// the sticky "Mark as read" bar must not sit on top of the visualiser's Play/Step buttons: hide it while they are on screen
if ('IntersectionObserver' in window && document.querySelector('#viz .vctl')) {
  new IntersectionObserver((es) => es.forEach((e) => $('markrow').classList.toggle('away', e.isIntersecting && !$('viz').hidden)), { rootMargin: '0px 0px -60px 0px' })
    .observe(document.querySelector('#viz .vctl'));
}
// reading progress only changes when the reader says so
function drawMark() {
  const d = !!read()[cur.key];
  $('markrow').innerHTML = d
    ? `<span class="ok">✓ You've read this</span><button class="btn" data-mark="next">Next topic →</button><button class="linkbtn" data-mark="undo">Mark as unread</button>`
    : `<button class="btn primary" data-mark="read">✓ Mark as read and continue</button>`;
}
$('markrow').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mark]'); if (!b) return;
  const r = read(), a = b.dataset.mark;
  if (a === 'undo') delete r[cur.key]; else if (a !== 'next') r[cur.key] = Date.now();
  YTB.LS.set(READ, r);
  if (a === 'read') YTB.nudgeSignIn();
  if (a === 'read' || a === 'next') { move(1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  else { drawMark(); drawList(); }
});
// each chapter's notes, code and practice come in their own small file, fetched the first time the chapter opens
let want = null;
// a topic switch adds a history entry, so Back returns to the previous topic; the address is the topic's own page
const draw = (key, replace) => {
  show(key); const u = url(cur.key);
  if (location.pathname !== u || location.search) history[replace ? 'replaceState' : 'pushState'](null, '', u);
};
function go(key, replace) {
  const t = D.get(key); want = key;
  if (t && !D.loaded(t.cat)) {
    $('pl').classList.add('loading');
    D.load(t.cat).catch(() => YTB.toast("Couldn't load this chapter. Check your connection and try again."))
      .then(() => { if (want !== key) return; $('pl').classList.remove('loading'); if (D.loaded(t.cat)) go(key, replace); else draw(key, replace); });
    return;
  }
  draw(key, replace);
  // get the next chapter ready while the reader is on this one
  const nx = list[list.indexOf(cur) + 1], idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  if (nx && !D.loaded(nx.cat)) idle(() => D.load(nx.cat).catch(() => {}));
}
const move = (d) => { const i = list.indexOf(cur); go(list[(i + d + list.length) % list.length].key); };
$('plist').addEventListener('click', (e) => {
  const t = e.target.closest('[data-qt]');
  if (t) { const f = drawList.flip || (drawList.flip = new Set()); f.has(t.dataset.qt) ? f.delete(t.dataset.qt) : f.add(t.dataset.qt); drawList.keepScroll = true; drawList(); return; }
  const a = e.target.closest('[data-qall]');
  if (a) { YTB.LS.set('ytb:dsa-qs', a.dataset.qall); drawList.flip = new Set(); drawList.keepScroll = true; drawList(); return; }
  const b = e.target.closest('[data-k]'); if (b) { go(b.dataset.k); window.scrollTo({ top: 0, behavior: 'smooth' }); }
});
// sidebar algorithm links switch topics in place (no reload)
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-dsa]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); go(a.dataset.dsa); window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('prev').addEventListener('click', () => move(-1));
$('next').addEventListener('click', () => move(1));
document.addEventListener('keydown', (e) => {
  if (!cur) return; // overview page
  if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement?.tagName || '') && e.key === ' ') return;
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
  if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1);
  else if (e.key === ' ' && cur.viz && !isLocked(cur)) { e.preventDefault(); viz.play(); }
});
// no chapter or topic in the link: the DSA overview, every chapter as a card
const BLURB = {
  'Getting started': "Start here: the roadmap, how to measure an algorithm, and the Python you need for DSA. In playlist order.",
  'Design': "Design-a-data-structure rounds: pick structures by the operations, then caches, stores, counters, feeds and iterators. In playlist order.",
  'Sorting': 'Seven classic sorts, step by step, and when each one is the right choice.',
  'Searching': "One template for every binary search: bounds, rotated arrays, searching the answer, 2D and two arrays. In playlist order.",
  'Building blocks': "Hash maps, prefix sums, Kadane, products, difference arrays, cyclic sort and matrices. In playlist order.",
  "Two pointers": "Opposite ends, read-write pointers, 3Sum, merging, partitioning and trapping rain water. In playlist order.",
  "Sliding window": "Fixed and variable windows, shortest and longest valid windows, counting with \"at most K\", and window maximum. In playlist order.",
  'Matrix': "Spiral walks and rotating a matrix in place.",
  'Advanced': 'For senior roles: Fenwick and segment trees, sparse tables, digit DP and meet in the middle.',
  'Linked lists': "Pointers from scratch: dummy nodes, reversing, fast and slow pointers, merging, and an LRU cache. In playlist order.",
  'Stacks & queues': "Stacks and queues, matching and parsing, min stack, monotonic stacks, histograms and simulations. In playlist order.",
  'Recursion & backtracking': "Think recursively, then subsets, combinations, permutations, boards and strings with pruning. In playlist order.",
  'Trees': "Traversals, DFS that returns values, paths, views, building trees, BSTs, LCA and trees as graphs. In playlist order.",
  'Heaps': "From how a heap works to top K, K-way merge, two heaps, scheduling and heap + greedy. In playlist order.",
  'Graphs': 'From BFS and DFS to grids, cycles, topological sort, union-find, shortest paths and MSTs, in playlist order.',
  'Greedy': "When greedy is right, the classic choices, intervals, sweep line, sorting and greedy with a stack. In playlist order.",
  'Dynamic programming': "From recursion to memo to tables, then every classic DP family and how to spot one. In playlist order.",
  'Strings': "String basics, counting, palindromes, parsing, tries and pattern matching. In playlist order.",
  'Bit manipulation': "Bits and masks, XOR tricks and subsets as bitmasks. In playlist order.",
  'Math': "GCD, primes with a sieve, fast exponentiation and modular arithmetic. In playlist order.",
  'Problems': 'Classic problems built from the patterns above.',
  'Rate limiters': 'Five rate-limiting algorithms, simulated request by request.',
};

/* ---------- the roadmap: chapters in the order to learn them; arrows show what builds on what ---------- */
const RM_ROWS = [['Getting started'], ['Building blocks', 'Sorting'], ['Two pointers', 'Stacks & queues', 'Matrix'],
  ['Sliding window', 'Searching', 'Linked lists', 'Recursion & backtracking'], ['Trees'], ['Heaps', 'Strings', 'Graphs'],
  ['Greedy', 'Dynamic programming', 'Design'], ['Bit manipulation', 'Math', 'Advanced']];
const RM_EDGES = [['Getting started', 'Building blocks'], ['Getting started', 'Sorting'], ['Building blocks', 'Two pointers'], ['Building blocks', 'Stacks & queues'],
  ['Building blocks', 'Matrix'], ['Two pointers', 'Sliding window'], ['Two pointers', 'Searching'], ['Two pointers', 'Linked lists'],
  ['Sorting', 'Searching'], ['Stacks & queues', 'Recursion & backtracking'], ['Searching', 'Trees'], ['Linked lists', 'Trees'],
  ['Recursion & backtracking', 'Trees'], ['Trees', 'Heaps'], ['Trees', 'Strings'], ['Trees', 'Graphs'], ['Heaps', 'Greedy'], ['Graphs', 'Dynamic programming'],
  ['Heaps', 'Design'], ['Dynamic programming', 'Bit manipulation'],
  ['Dynamic programming', 'Math'], ['Graphs', 'Advanced']];
const RM_LABEL = { 'Building blocks': 'Arrays & hashing', 'Searching': 'Binary search', 'Recursion & backtracking': 'Backtracking', 'Dynamic programming': 'Dynamic programming', 'Bit manipulation': 'Bit manipulation', 'Design': 'Design a data structure' };
function roadmap() {
  const r = read(), byTitle = Object.fromEntries(CH.map((c) => [c.title, c]));
  const order = RM_ROWS.flat().filter((t) => byTitle[t]);
  const nextCh = order.find((t) => byTitle[t].items.some((x) => !r[x.key]));     // the first chapter not finished
  const node = (title) => {
    const c = byTitle[title]; if (!c) return '';
    const d = c.items.filter((x) => r[x.key]).length, nx = c.items.find((x) => !r[x.key]);
    const state = d === c.items.length ? 'done' : title === nextCh ? 'next' : d ? 'started' : '';
    // the node lands on what to do next: the first unread topic of the chapter (or the chapter itself once done)
    const href = url((nx || c.items[0]).key);
    return `<a class="rm-n ${state}" data-rm="${esc(title)}" href="${href}" title="${nx ? `Next: ${esc(nx.name)}` : 'All read'}">
      <b>${esc(RM_LABEL[title] || title)}</b><small>${nx ? (d ? `Next: ${esc(nx.name)}` : `${c.items.length} topics`) : '✓ All read'}</small>
      <div class="ov-bar"><i style="width:${Math.round(d / c.items.length * 100)}%"></i></div></a>`;
  };
  return `<section class="panel rm" id="rm"><div class="rm-h"><h2>DSA roadmap</h2><p>Follow it top to bottom. Click any step to open the next topic to read in it.</p></div>
    <svg class="rm-lines" aria-hidden="true"></svg><div class="rm-rows">${RM_ROWS.map((row) => `<div class="rm-row">${row.map(node).join('')}</div>`).join('')}</div></section>`;
}
function drawRmLines() {
  const box = $('rm'); if (!box) return;
  const svg = box.querySelector('.rm-lines'), b = box.getBoundingClientRect(), pos = {};
  box.querySelectorAll('[data-rm]').forEach((n) => { const r = n.getBoundingClientRect(); pos[n.dataset.rm] = { x: r.left - b.left + r.width / 2, top: r.top - b.top, bot: r.bottom - b.top, done: n.classList.contains('done') }; });
  svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
  svg.innerHTML = RM_EDGES.filter(([a, z]) => pos[a] && pos[z]).map(([a, z]) => {
    const p = pos[a], q = pos[z], my = (p.bot + q.top) / 2;
    return `<path class="${p.done ? 'on' : ''}" d="M${p.x},${p.bot} C${p.x},${my} ${q.x},${my} ${q.x},${q.top}"/>`;
  }).join('');
}
new ResizeObserver(() => drawRmLines()).observe(document.getElementById('ov'));
function drawOverview() {
  $('pl').hidden = true; $('ov').hidden = false;
  $('title').textContent = 'DSA';
  const r = read(), lastKey = Object.entries(r).sort((x, y) => y[1] - x[1])[0]?.[0];
  const li = lastKey ? list.findIndex((t) => t.key === lastKey) : -1;
  const next = list.slice(li + 1).find((t) => !r[t.key]) || list.find((t) => !r[t.key]);
  $('ov').innerHTML = YTB.overview({ path: true,
    chapters: CH.map((c) => ({ title: c.title, blurb: BLURB[c.title], href: url(c.items[0].key), items: c.items.map((t) => ({ name: t.name, href: url(t.key), done: !!r[t.key], locked: isLocked(t) })) })),
    cont: next && { href: url(next.key), label: `${li >= 0 ? 'Continue' : 'Start'}: ${next.name} →` },
  });
  requestAnimationFrame(drawRmLines);
}
// the page draws itself from the address: /dsa/ is the overview, /dsa/<topic>/ a topic. Old ?c= / ?t= links still work:
// they open the same topic and the address changes to the topic's page. Links inside /dsa/ switch in place (YTB.inPage).
function route() {
  const q = new URLSearchParams(location.search), key = YTB.pathTopic('dsa');
  const oldCh = q.get('c') && CH.find((c) => c.key === q.get('c') || oldSlug(c.title) === q.get('c'));
  const pick = D.get(key) ? key : D.get(q.get('t')) ? q.get('t') : oldCh ? oldCh.items[0].key : '';
  if (!pick) {
    want = null;
    if (key || location.search) history.replaceState(null, '', url('')); // an unknown topic: the overview
    cur = null; viz.stop(); $('yt').innerHTML = ''; YTB.markNav('dsa/'); delete document.body.dataset.ch;
    YTB.setMeta({ title: 'DSA: patterns and algorithms — YourTechBuddy', path: url('') }); drawOverview(); return;
  }
  $('ov').hidden = true; $('pl').hidden = false; document.documentElement.classList.remove('ov-first');
  go(pick, true);
}
YTB.inPage(route, YTB.root + 'dsa/');
window.addEventListener('ytb:synced', () => route()); // progress arrived from another device
// draw straight away from what we remember about this visitor's access; check with the server in the
// background and redraw only if it changed (first visit on a device shows a loading skeleton instead)
const known = YTB.accessNow();
if (known) { acc = known; route(); } else $('pl').classList.add('loading');
YTB.access().then((a) => {
  const changed = !known || !!known.unlocked !== !!a.unlocked || !!known.admin !== !!a.admin;
  acc = a || acc; if (!want || D.loaded(D.get(want).cat)) $('pl').classList.remove('loading'); // a chapter may still be loading
  if (changed) route();
});
