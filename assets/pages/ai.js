/* GenAI course page: routing and rendering. Loaded by ai/index.html and every generated ai topic page.
   Same page layout as system design (hld/index.html): a chapter's lessons on the left, the lesson worked through in steps on the right.
   Each lesson: Learn (key ideas, a flow diagram, a table, mistakes) → Code (Python you can read, copy, and run when it needs no API key)
   → Quiz (flashcards) → Apply (a task to try, then what a strong answer covers). */
const T = YTBAITopics, $ = (id) => document.getElementById(id), esc = YTB.esc;
const CHAPTERS = T.sections;
const getCh = (k) => CHAPTERS.find((c) => c.key === k) || null;
const url = (key) => YTB.topicUrl('ai', key);
const find = (key) => { for (const c of CHAPTERS) { const i = c.items.findIndex((x) => x.key === key); if (i >= 0) return { c, i }; } return null; };
let sec = CHAPTERS[0], idx = 0;
const FREE = 3; // the first 3 lessons of each chapter are free (same rule: tools/build/catalog.mjs)
let acc = { unlocked: false, admin: false };
const isLocked = (i) => !acc.unlocked && i >= FREE;
const READ = 'ytb:ai-done', read = () => YTB.LS.get(READ, {}); // only lessons the reader marked as read
const keyOf = () => sec.key + ':' + sec.items[idx].key;
const li = (xs) => (xs || []).map((x) => `<li>${esc(x)}</li>`).join('');

/* a flow written as text, one row per line: "User → App → LLM ⇄ Tools". Boxes are coloured by what they are. */
const KINDS = [['client', /^(user|client|browser|app\b|caller|human|question|query)/i], ['llm', /llm|model|gpt|claude|gemini|transformer|planner|agent|supervisor|judge|router/i],
  ['tool', /tool|api|function|search|calculator|code|mcp|server|db call|web/i], ['data', /vector|index|db|database|store|memory|docs?\b|documents|chunks|embedding|cache|kb\b|knowledge/i]];
const kindOf = (t) => (KINDS.find(([, re]) => re.test(t)) || ['svc'])[0];
function flowBlock(flow) {
  const rows = flow.split('\n').map((line) => {
    let l = line.trim(), lab = '';
    const m = l.match(/^([A-Z][A-Za-z0-9 ]{1,24}):\s+(.*)$/); if (m) { lab = m[1]; l = m[2]; }
    const parts = []; let buf = '', depth = 0;
    for (const ch of l) {
      if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
      if ((ch === '→' || ch === '⇄') && !depth) { if (buf.trim()) parts.push(buf.trim()); parts.push(ch); buf = ''; } else buf += ch;
    }
    if (buf.trim()) parts.push(buf.trim());
    if (!parts.length) return '';
    return `<div class="dg-row">${lab ? `<span class="dg-lab">${esc(lab)}</span>` : ''}${parts.map((x) => x === '→' || x === '⇄' ? `<span class="dg-a">${x}</span>` : `<span class="dg-b k-${kindOf(x)}">${esc(x)}</span>`).join('')}</div>`;
  }).join('');
  const LEG = [['client', 'User / app'], ['llm', 'Model / agent'], ['tool', 'Tool / API'], ['data', 'Data / memory']];
  const used = LEG.filter(([k]) => rows.includes('k-' + k + '"'));
  return `<div class="dg ai-dg">${rows}</div>${used.length > 1 ? `<div class="dg-key ai-key">${used.map(([k, l]) => `<span class="k-${k}"><i></i>${l}</span>`).join('')}</div>` : ''}`;
}
function tableBlock(t) {
  const [head, ...rows] = t;
  return `<div class="tblw"><table class="ai-tbl"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
}
// code: read it, copy it, and open it in the playground when it runs with plain Python (no API key, no installs)
let hlP = null;
const highlight = () => (hlP ||= YTB.loadScript ? YTB.loadScript(YTB.root + 'assets/vendor/highlight.min.js').catch(() => {}) : Promise.resolve())
  .then(() => document.querySelectorAll('#pane pre code.language-python:not(.hljs)').forEach((c) => { try { window.hljs && hljs.highlightElement(c); } catch {} }));
function codeBlock(it) {
  return (it.code || []).map((c, i) => `<div class="ai-code"><div class="ai-code-h"><b>${esc(c.title || 'Example')}</b><span class="sp"></span>
      <button type="button" class="btn sm" data-copy="${i}">Copy</button>${c.run ? `<a class="btn sm primary" href="/playground/#lang=python&code=${YTB.b64url ? YTB.b64url(c.src) : ''}">▶ Run it</a>` : ''}</div>
      ${c.note ? `<p class="ai-code-n">${esc(c.note)}</p>` : ''}<pre><code class="language-python">${esc(c.src)}</code></pre></div>`).join('')
    + (it.code && it.code.some((c) => !c.run) ? '<p class="ai-code-n">Examples that call a model need an API key and <code>pip install</code> on your own machine. The ones marked ▶ Run it work right here in the browser.</p>' : '');
}
function learnBlock(it) {
  return `${it.flow ? flowBlock(it.flow) : ''}<h3 class="sub-h">Key ideas</h3><ul class="pts">${li(it.points)}</ul>`
    + (it.table ? `<h3 class="sub-h">${esc(it.tableTitle || 'At a glance')}</h3>${tableBlock(it.table)}` : '')
    + (it.mistakes && it.mistakes.length ? `<h3 class="sub-h">Common mistakes</h3><ul class="pts ai-warn">${li(it.mistakes)}</ul>` : '')
    + (it.tip ? `<div class="tip"><b>In an interview</b><span>${esc(it.tip)}</span></div>` : '');
}

// what a locked lesson shows: its first key ideas, faded, and what Premium adds
function preview(title, lines, inside) {
  return `<div class="pv"><div class="pv-body"><h3>${esc(title)}</h3><ul>${lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
    + `<div class="pv-inside"><b style="color:var(--text)">Inside this lesson:</b>${inside.filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join('')}</div></div>`;
}
function heading() { $('title').textContent = sec.title; $('intro').textContent = sec.intro || ''; }
function drawList() {
  const r = read(), c = sec, done = (it) => !!r[c.key + ':' + it.key];
  $('plist').innerHTML = `<div class="ph2"><b>${esc(c.title)}</b><span>${c.items.filter(done).length} of ${c.items.length} lessons read</span></div><div class="kids">`
    + c.items.map((it, i) => `<button type="button" class="topic ${i === idx ? 'current' : ''} ${done(it) ? 'done' : ''}" data-i="${i}"><span class="n">${done(it) ? '✓' : i + 1}</span><span>${esc(it.name)}</span>${isLocked(i) ? '<span class="lk" title="Premium">🔒</span>' : ''}</button>`).join('') + '</div>';
  const pl = $('plist'), cur = pl.querySelector('.topic.current');
  if (cur && pl.scrollHeight > pl.clientHeight) pl.scrollTop = Math.max(0, cur.offsetTop - pl.clientHeight / 2);
}
// each chapter's full content comes in its own small file, fetched the first time the chapter opens
let showSeq = 0;
function show(i, replace) {
  let s = sec;
  if (i >= s.items.length || i < 0) { const ci = CHAPTERS.indexOf(s); s = CHAPTERS[(ci + (i < 0 ? -1 : 1) + CHAPTERS.length) % CHAPTERS.length]; i = i < 0 ? s.items.length - 1 : 0; }
  const my = ++showSeq;
  if (T.loaded(s.key)) { sec = s; showNow(i, replace); prefetch(); return Promise.resolve(); }
  $('pl').classList.add('loading');
  return T.load(s.key).catch(() => YTB.toast && YTB.toast("Couldn't load this chapter. Check your connection and try again.")).then(() => {
    if (my !== showSeq) return; $('pl').classList.remove('loading'); sec = s;
    if (T.loaded(s.key)) { showNow(i, replace); prefetch(); } else { $('pl').hidden = true; $('ov').hidden = false; drawOverview(); }
  });
}
function prefetch() {
  const nx = CHAPTERS[CHAPTERS.indexOf(sec) + 1], idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  if (nx && !T.loaded(nx.key)) idle(() => T.load(nx.key).catch(() => {}));
}
function showNow(i, replace) {
  idx = i; qi = 0; shown = false; heading();
  YTB.markNav(`ai/${sec.items[0].key}/`); document.body.dataset.ch = sec.key; $('seo')?.remove();
  const it = sec.items[idx], locked = isLocked(idx);
  $('tbody').hidden = locked; $('line').hidden = false; $('lockbox').hidden = !locked;
  if (locked) $('lockbox').innerHTML = preview('Key ideas', (it.points || []).slice(0, 3), [`${(it.points || []).length} key ideas`, it.flow && 'Flow diagram', it.code && it.code.length && `${it.code.length} code example${it.code.length > 1 ? 's' : ''}`, it.asks && `${it.asks.length} interview questions with answers`, 'A hands-on task'])
    + YTB.paywall({ compact: true, title: `Unlock ${it.name}`, text: 'This lesson is part of the Premium package, with every GenAI, DSA, LLD and system design lesson.' });
  $('name').textContent = it.name; $('line').textContent = it.line || '';
  $('cat').hidden = true;
  steps = buildSteps(it); step = 0; drawStep();
  drawMark();
  YTB.showTopic('ai', it.key, it.name, it.line);
  if (location.pathname !== url(it.key) || location.search) history[replace ? 'replaceState' : 'pushState'](null, '', url(it.key));
  drawList();
  YTB.related && YTB.related([]);
  $('vid').hidden = true; $('vid').innerHTML = '';
}
/* ---------- steps ---------- */
let steps = [], step = 0;
const QUIZ = 'ytb:ai-quiz', quiz = () => YTB.LS.get(QUIZ, {});
function buildSteps(it) {
  const S = [['Learn', () => learnBlock(it)]];
  if (it.code && it.code.length) S.push(['Code', () => codeBlock(it)]);
  if (it.asks && it.asks.length) S.push(['Quiz', () => quizBlock(it)]);
  if (it.practice) S.push(['Apply', () => `<div class="self"><b>Try it yourself</b><p>${esc(it.practice)}</p>${it.answer ? yourTurn(it) : ''}</div>`]);
  return S;
}
function yourTurn(it) {
  const k = 'ytb:ai-ans:' + it.key, mine = YTB.LS.get(k, '');
  return `<div class="yt"><label for="yt-a" class="yt-l">Your answer <small>(a few lines; saved in this browser)</small></label>
    <textarea id="yt-a" data-k="${esc(k)}" rows="5" placeholder="How would you do it, and why?">${esc(mine)}</textarea>
    <button type="button" class="btn sm" id="yt-go" ${mine.trim().length < 20 ? 'disabled' : ''}>Compare with a strong answer</button>
    <div class="yt-ans" id="yt-ans" hidden><b>What a strong answer covers</b><ul>${li(it.answer)}</ul>
      <small>Tick off what you had. Anything missing is what an interviewer would push on.</small></div></div>`;
}
document.addEventListener('input', (e) => {
  const t = e.target.closest('#yt-a'); if (!t) return;
  YTB.LS.set(t.dataset.k, t.value); const b = document.getElementById('yt-go'); if (b) b.disabled = t.value.trim().length < 20;
});
document.addEventListener('click', (e) => {
  if (e.target.closest('#yt-go')) { const a = document.getElementById('yt-ans'); a.hidden = false; e.target.closest('#yt-go').remove(); a.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
  const c = e.target.closest('[data-copy]');
  if (c) { const src = (sec.items[idx].code || [])[+c.dataset.copy]?.src || ''; navigator.clipboard?.writeText(src).then(() => { c.textContent = 'Copied ✓'; setTimeout(() => (c.textContent = 'Copy'), 1500); }).catch(() => {}); }
});
const seenSteps = new Set();
function drawStep() {
  seenSteps.add(keyOf() + ':' + step);
  $('stepbar').innerHTML = steps.map(([n], i) => `<button role="tab" data-step="${i}" aria-selected="${i === step}" class="${seenSteps.has(keyOf() + ':' + i) && i !== step ? 'seen' : ''}"><i>${seenSteps.has(keyOf() + ':' + i) && i !== step ? '✓' : i + 1}</i>${esc(n)}</button>`).join('');
  $('pane').innerHTML = steps[step][1](); $('pane').style.animation = 'none'; void $('pane').offsetWidth; $('pane').style.animation = '';
  const last = step === steps.length - 1;
  $('panenav').innerHTML = `${step ? `<button class="btn" data-go="${step - 1}">← ${esc(steps[step - 1][0])}</button>` : '<span></span>'}<span class="hint">Step ${step + 1} of ${steps.length}</span>${last ? '<span></span>' : `<button class="btn primary" data-go="${step + 1}">${esc(steps[step + 1][0])} →</button>`}`;
  $('markrow').hidden = !last;
  const sel = $('stepbar').querySelector('[aria-selected="true"]'); if (sel) $('stepbar').scrollLeft = sel.offsetLeft - $('stepbar').clientWidth / 2 + sel.offsetWidth / 2;
  if (steps[step][0] === 'Code') highlight();
}
$('stepbar').addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) { step = +b.dataset.step; drawStep(); } });
$('panenav').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { step = +b.dataset.go; drawStep(); $('stepbar').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } });

// flashcards: think, reveal, rate yourself; what you missed shows up for revision on the overview
let qi = 0, shown = false;
function quizBlock(it) {
  const q = quiz(), k = (n) => keyOf() + ':' + n, n = it.asks.length;
  if (qi >= n) {
    const r = it.asks.map((_, i) => q[k(i)]), knew = r.filter((x) => x === 'k').length;
    return `<div class="card"><span class="cn">Done</span><div class="cq">You knew ${knew} of ${n}</div><div class="dots">${r.map((x) => `<span class="${x || ''}"></span>`).join('')}</div><p style="margin:0;color:var(--muted)">${knew === n ? 'Solid. Move on.' : 'The ones you missed are saved under "Revise" on the course page.'}</p><div class="rate"><button class="btn" data-q="restart">Go again</button></div></div>`;
  }
  const [question, answer] = it.asks[qi], cur = q[k(qi)];
  return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><span class="cn">Question ${qi + 1} of ${n}</span><div class="dots">${it.asks.map((_, i) => `<span class="${q[k(i)] || ''} ${i === qi ? 'cur' : ''}"></span>`).join('')}</div></div>
    <div class="cq">${esc(question)}</div>
    ${shown ? `<div class="ca">${esc(answer)}</div><div class="rate"><span style="align-self:center;color:var(--muted);font-size:13.5px">How did you do?</span><button class="btn ${cur === 'k' ? 'on' : ''}" data-q="k">✓ Knew it</button><button class="btn ${cur === 'p' ? 'on' : ''}" data-q="p">~ Partly</button><button class="btn ${cur === 'm' ? 'on' : ''}" data-q="m">✗ Missed it</button></div>`
      : `<p style="margin:0;color:var(--muted)">Answer it out loud or in your head first.</p><div class="rate"><button class="btn primary" data-q="show">Reveal answer</button></div>`}</div>`;
}
$('pane').addEventListener('click', (e) => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  const a = b.dataset.q;
  if (a === 'show') shown = true;
  else if (a === 'restart') { qi = 0; shown = false; }
  else { const q = quiz(); q[keyOf() + ':' + qi] = a; YTB.LS.set(QUIZ, q); qi++; shown = false; }
  $('pane').innerHTML = steps[step][1]();
});

function drawMark() {
  const done = !!read()[keyOf()];
  $('markrow').innerHTML = done
    ? `<span class="ok">✓ You've read this</span><button class="btn" data-mark="next">Next lesson →</button><button class="linkbtn" data-mark="undo">Mark as unread</button>`
    : `<button class="btn primary" data-mark="read">✓ Mark as read and continue</button>`;
}
$('markrow').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mark]'); if (!b) return;
  const r = read(), k = keyOf(), a = b.dataset.mark;
  if (a === 'undo') delete r[k]; else if (a !== 'next') r[k] = Date.now();
  YTB.LS.set(READ, r);
  if (a === 'read') YTB.nudgeSignIn();
  if (a === 'read' || a === 'next') { show(idx + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  else { drawMark(); drawList(); }
});
$('plist').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; show(+b.dataset.i); window.scrollTo({ top: 0, behavior: 'smooth' }); });
$('prev').onclick = () => show(idx - 1); $('next').onclick = () => show(idx + 1);
let overviewOn = false;
document.addEventListener('keydown', (e) => {
  if (overviewOn || e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1);
});

/* ---------- the course page ---------- */
function drawOverview() {
  overviewOn = true;
  $('pl').hidden = true; $('ov').hidden = false;
  $('title').textContent = 'GenAI engineering';
  $('intro').textContent = 'Build with LLMs the way teams do it at work: how models work, prompting and APIs, RAG, agents and multi-agent systems, then shipping it, and what is under the hood. Lessons come with code you can run and interview questions, and the last chapter is a full interview question bank.';
  YTB.setMeta({ title: 'GenAI engineering course — YourTechBuddy', path: url('') });
  const r = read(), flat = CHAPTERS.flatMap((c) => c.items.map((it) => ({ c, it, k: c.key + ':' + it.key })));
  const lastK = Object.entries(r).sort((x, y) => y[1] - x[1])[0]?.[0];
  const li2 = lastK ? flat.findIndex((x) => x.k === lastK) : -1;
  const next = flat.slice(li2 + 1).find((x) => !r[x.k]) || flat.find((x) => !r[x.k]);
  const q = quiz(), weak = {};
  Object.entries(q).forEach(([k, v]) => { if (v === 'k') return; const [c, t] = k.split(':'); weak[c + ':' + t] = (weak[c + ':' + t] || 0) + 1; });
  const wl = Object.entries(weak).map(([k, n]) => { const [c, t] = k.split(':'), ch = getCh(c), it = ch && ch.items.find((x) => x.key === t); return it ? { it, n } : null; }).filter(Boolean);
  const revise = wl.length ? `<section class="panel" style="padding:16px 20px;margin-bottom:18px"><div class="rm-h" style="margin:0 0 10px"><h2>Revise</h2><p>${wl.reduce((n, x) => n + x.n, 0)} questions you missed or half-knew</p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${wl.map((x) => `<a class="btn sm" href="${url(x.it.key)}?s=quiz">${esc(x.it.name)} · ${x.n}</a>`).join('')}</div></section>` : '';
  $('ov').innerHTML = revise + YTB.overview({ path: true,
    chapters: CHAPTERS.map((c) => ({ title: c.title, blurb: c.intro, href: url(c.items[0].key), items: c.items.map((it, i) => ({ name: it.name, href: url(it.key), done: !!r[c.key + ':' + it.key], locked: isLocked(i) })) })),
    cont: next && { href: url(next.it.key), label: `${li2 >= 0 ? 'Continue' : 'Start'}: ${next.it.name} →` },
  });
}
// /ai/ is the course page, /ai/<lesson>/ a lesson (?s=quiz opens its quiz). Links inside /ai/ switch in place.
function route() {
  const u = new URLSearchParams(location.search), hit = find(YTB.pathTopic('ai'));
  if (!hit) {
    if (YTB.pathTopic('ai')) history.replaceState(null, '', url(''));
    $('vid').innerHTML = ''; YTB.markNav('ai/'); delete document.body.dataset.ch; drawOverview(); return;
  }
  overviewOn = false; $('ov').hidden = true; $('pl').hidden = false; document.documentElement.classList.remove('ov-first');
  sec = hit.c;
  show(hit.i, true).then(() => { if (u.get('s') === 'quiz' && steps.length) { const s = steps.findIndex(([n]) => n === 'Quiz'); if (s >= 0) { step = s; drawStep(); } } });
}
YTB.inPage(route, YTB.root + 'ai/');
window.addEventListener('ytb:synced', () => { if (overviewOn) route(); else { drawList(); drawMark(); } });
const known = YTB.accessNow();
if (known) { acc = known; route(); } else $('pl').classList.add('loading');
YTB.access().then((a) => {
  const changed = !known || !!known.unlocked !== !!a.unlocked || !!known.admin !== !!a.admin;
  acc = a || acc; if (T.loaded(sec.key) || overviewOn) $('pl').classList.remove('loading');
  if (changed) route();
});
