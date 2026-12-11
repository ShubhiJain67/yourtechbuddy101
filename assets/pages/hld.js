/* HLD page: routing and rendering. Loaded by hld/index.html and every generated hld topic page. */
const T = YTBHLDTopics, $ = (id) => document.getElementById(id), esc = YTB.esc;
// learn the building blocks first, then the full designs
const CHAPTERS = T.sections;
const getCh = (k) => CHAPTERS.find((c) => c.key === k) || null;
const url = (key) => YTB.topicUrl('hld', key);
const find = (key) => { for (const c of CHAPTERS) { const i = c.items.findIndex((x) => x.key === key); if (i >= 0) return { c, i }; } return null; };
let sec = CHAPTERS[0], idx = 0;
const FREE = 1; // only the first topic of each chapter is free
let acc = { unlocked: false, admin: false };
const isLocked = (i) => !acc.unlocked && i >= FREE;
const READ = 'ytb:hld-done', read = () => YTB.LS.get(READ, {}); // only topics the reader marked as read
const keyOf = () => sec.key + ':' + sec.items[idx].key;
const li = (xs) => xs.map((x) => `<li>${esc(x)}</li>`).join('');
// the flow text becomes a diagram: each line is a row of boxes joined by arrows, coloured by what the box is
const KINDS = [['client', /^(client|user|rider|driver|browser|mobile|web|app|phone|player|viewer|agent|camera|scorer|broker|question|clients?\b)/i],
  ['edge', /cdn|edge|dns/i], ['gw', /load balancer|\blb\b|gateway|proxy|waiting room|signalling|frontend/i],
  ['cache', /cache|redis|memory|in-memory/i], ['queue', /kafka|queue|topic|pub\/sub|stream|event|webhook/i],
  ['data', /\bdb\b|database|store|storage|blob|index|ledger|log|table|warehouse|tsdb|s3|archive|trie|vector/i]];
const kindOf = (t) => (KINDS.find(([, re]) => re.test(t)) || ['svc'])[0];
function diagram(flow) {
  const rows = flow.split('\n').map((line) => {
    let l = line.replace(/[↘↙↖↗]/g, '').trim(), lab = '';
    const m = l.match(/^([A-Z][A-Za-z ]{1,24}):\s+(.*)$/); if (m) { lab = m[1]; l = m[2]; }
    // split on arrows, but not ones inside brackets like "Cache (code → URL)"
    const parts = []; let buf = '', depth = 0;
    for (const ch of l) {
      if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
      if ((ch === '→' || ch === '⇄') && !depth) { if (buf.trim()) parts.push(buf.trim()); parts.push(ch); buf = ''; } else buf += ch;
    }
    if (buf.trim()) parts.push(buf.trim());
    if (!parts.length) return '';
    return `<div class="dg-row">${lab ? `<span class="dg-lab">${esc(lab)}</span>` : ''}${parts.map((x) => x === '→' ? '<span class="dg-a">→</span>' : x === '⇄' ? '<span class="dg-a">⇄</span>' : `<span class="dg-b k-${kindOf(x)}">${esc(/^\(.*\)$/.test(x) ? x.slice(1, -1) : x)}</span>`).join('')}</div>`;
  }).join('');
  const LEG = [['client', '#4f7fd9', 'Client'], ['edge', '#2aa7a0', 'Edge'], ['gw', '#7a6ad8', 'Gateway / LB'], ['cache', '#d98a2b', 'Cache / memory'], ['queue', '#c0508a', 'Queue / stream'], ['data', '#3f9a57', 'Storage'], ['svc', 'var(--border-strong)', 'Service']];
  const used = LEG.filter(([k]) => rows.includes('k-' + k + '"'));
  return rows + (used.length > 1 ? `<div class="dg-key">${used.map(([, c, l]) => `<span><i style="border-color:${c}"></i>${l}</span>`).join('')}</div>` : '');
}
// what a locked topic shows: the first lines of its notes, faded, and a list of what Premium adds for it
function preview(title, lines, inside) {
  return `<div class="pv"><div class="pv-body"><h3>${YTB.esc(title)}</h3><ul>${lines.map((x) => `<li>${YTB.esc(x)}</li>`).join('')}</ul></div>`
    + `<div class="pv-inside"><b style="color:var(--text)">Inside this topic:</b>${inside.filter(Boolean).map((x) => `<span>${YTB.esc(x)}</span>`).join('')}</div></div>`;
}
function heading() { $('title').textContent = sec.title; $('intro').textContent = sec.intro; }

function drawList() {
  const r = read(), c = sec, done = (it) => !!r[c.key + ':' + it.key];
  let lastLvl = null;
  $('plist').innerHTML = `<div class="ph2"><b>${esc(c.title)}</b><span>${c.items.filter(done).length} of ${c.items.length} topics read</span></div><div class="kids">`
    + c.items.map((it, i) => {
      const lvl = it.level && it.level !== lastLvl ? (lastLvl = it.level) : null; // designs: Starter / Core / Advanced
      return `${lvl ? `<div class="cat">${esc(lvl)}</div>` : ''}<button type="button" class="topic ${i === idx ? 'current' : ''} ${done(it) ? 'done' : ''}" data-i="${i}"><span class="n">${done(it) ? '✓' : i + 1}</span><span>${esc(it.name)}</span>${isLocked(i) ? '<span class="lk" title="Premium">🔒</span>' : ''}</button>`;
    }).join('') + '</div>';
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
  return T.load(s.key).catch(() => YTB.toast("Couldn't load this chapter. Check your connection and try again.")).then(() => {
    if (my !== showSeq) return; $('pl').classList.remove('loading'); sec = s;
    if (T.loaded(s.key)) { showNow(i, replace); prefetch(); } else { $('pl').hidden = true; $('ov').hidden = false; drawOverview(); }
  });
}
// get the next chapter ready while the reader is on this one
function prefetch() {
  const nx = CHAPTERS[CHAPTERS.indexOf(sec) + 1], idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  if (nx && !T.loaded(nx.key)) idle(() => T.load(nx.key).catch(() => {}));
}
function showNow(i, replace) {
  // past the last topic of a chapter, carry on into the next chapter
  if (i >= sec.items.length || i < 0) {
    const ci = CHAPTERS.indexOf(sec);
    sec = CHAPTERS[(ci + (i < 0 ? -1 : 1) + CHAPTERS.length) % CHAPTERS.length]; i = i < 0 ? sec.items.length - 1 : 0;
  }
  idx = i; qi = 0; shown = false; heading();
  YTB.markNav(`hld/${sec.items[0].key}/`); document.body.dataset.ch = sec.key; $('seo')?.remove(); // the static copy of the first topic opened
  const it = sec.items[idx], locked = isLocked(idx), design = !!it.level;
  // locked: only the title and the Premium box, nothing of the topic itself
  $('tbody').hidden = locked; $('line').hidden = false; $('lockbox').hidden = !locked;
  if (locked) $('lockbox').innerHTML = (design ? preview('Requirements', it.reqs, ['Scale calculator', 'API and data model', 'Clickable architecture diagram', `${it.deep.length} deep dives`, `${it.tradeoffs.length} trade-off decisions`, `${it.asks.length} interview questions with answers`, 'SDE2 / SDE3 / Staff expectations'])
    : preview('Key ideas', it.points.slice(0, 3), [`${it.points.length} key ideas`, it.flow && 'Diagram', `${it.asks.length} interview questions with answers`, 'A practice question'])) + YTB.paywall({ compact: true, title: `Unlock ${it.name}`, text: 'This topic is part of Premium. Only the first topic of every chapter is free.' });
  $('name').textContent = it.name; $('line').textContent = it.line;
  $('cat').hidden = !design; $('cat').textContent = design ? `${it.level} design` : '';
  relatedFor(it, design, locked);
  steps = buildSteps(it, design); step = 0; drawStep();
  drawMark();
  YTB.showTopic('hld', it.key, it.name, it.line);
  if (location.pathname !== url(it.key) || location.search) history[replace ? 'replaceState' : 'pushState'](null, '', url(it.key)); // Back returns to the previous topic
  drawList();
  $('vid').hidden = true; $('vid').innerHTML = ''; // a video appears here once one exists for the topic
}
/* ---------- steps: each topic is worked through one part at a time ---------- */
let steps = [], step = 0;
const QUIZ = 'ytb:hld-quiz', quiz = () => YTB.LS.get(QUIZ, {}); // "chapter:topic:n" → k (knew) / p (partly) / m (missed)
function buildSteps(it, design) {
  const S = [];
  const learn = () => `${it.flow ? diagramBlock(it.flow) : ''}${it.script ? `<div class="script">${it.script.map(([t, h, x]) => `<div><small>${esc(t)}</small><b>${esc(h)}</b><p>${esc(x)}</p></div>`).join('')}</div>` : ''}${it.table ? `<div class="tblw"><table class="tbl"><tr><th>You need</th><th>Reach for</th><th>Because</th></tr>${it.table.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}<h3 class="sub-h">${design ? 'How it works' : 'Key ideas'}</h3><ul class="pts">${li(it.points)}</ul>${it.key === 'estimation' || it.key === 'numbers' ? calcBlock() : ''}<div class="tip"><b>Interviewers look for</b><span>${esc(it.tip)}</span></div>`;
  if (design) {
    S.push(['Requirements', () => `<div class="dz"><div><b>Functional and non-functional</b><ul>${li(it.reqs)}</ul></div><div><b>Scale</b><p>${esc(it.scale)}</p></div></div><h3 class="sub-h">Work the numbers yourself</h3>${calcBlock()}`]);
    S.push(['API and data', () => `<div class="dz"><div><b>API</b><ul>${it.api.map((x) => `<li><code>${esc(x)}</code></li>`).join('')}</ul></div><div><b>Data model</b><p>${esc(it.data)}</p></div></div>`]);
    S.push(['Design', () => `${diagramBlock(it.flow)}<h3 class="sub-h">How it works</h3><ul class="pts">${li(it.points)}</ul>`]);
    S.push(['Deep dives', () => `<ul class="pts">${li(it.deep)}</ul><div class="tip"><b>Interviewers look for</b><span>${esc(it.tip)}</span></div>`]);
    S.push(['You decide', () => decideBlock(it.tradeoffs)]);
  } else S.push(['Learn', learn]);
  S.push(['Quiz', () => quizBlock(it)]);
  S.push([design ? 'Your turn' : 'Apply', () => `<div class="self"><b>${design ? 'Follow-up question' : 'Think it through'}</b><p>${esc(it.practice)}</p>${it.answer ? yourTurn(it) : ''}<div class="acts">${design ? `<a class="btn primary" href="${YTB.links.hldMock[it.key] ? mockHref(YTB.links.hldMock[it.key]) : '/practice/?track=hld'}">${YTB.links.hldMock[it.key] ? `Try the ${esc(it.name)} mock interview` : 'Try a system design mock interview'}</a>` : ''}<label class="selfdone"><input type="checkbox" id="self-done" ${YTB.solved.has('hld:' + keyOf()) ? 'checked' : ''}> I've worked it out</label></div></div>${it.levels ? `<h3 class="sub-h">What each level is expected to cover</h3><div class="lv">${['SDE2', 'SDE3', 'Staff'].map((l, i) => `<div><b>${l}</b>${esc(it.levels[i])}</div>`).join('')}</div>` : ''}`]);
  return S;
}
// write your own answer to the follow-up, then compare it with what a strong answer covers (saved in this browser)
function yourTurn(it) {
  const k = 'ytb:hld-ans:' + it.key, mine = YTB.LS.get(k, '');
  return `<div class="yt"><label for="yt-a" class="yt-l">Your answer <small>(a few lines; saved in this browser)</small></label>
    <textarea id="yt-a" data-k="${esc(k)}" rows="5" placeholder="What changes in your design, and why?">${esc(mine)}</textarea>
    <button type="button" class="btn sm" id="yt-go" ${mine.trim().length < 20 ? 'disabled' : ''}>Compare with a strong answer</button>
    <div class="yt-ans" id="yt-ans" hidden><b>What a strong answer covers</b><ul>${it.answer.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <small>Tick off what you had. Anything missing is what an interviewer would push on.</small></div></div>`;
}
document.addEventListener('input', (e) => {
  const t = e.target.closest('#yt-a'); if (!t) return;
  YTB.LS.set(t.dataset.k, t.value); const b = document.getElementById('yt-go'); if (b) b.disabled = t.value.trim().length < 20;
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#yt-go')) return;
  const a = document.getElementById('yt-ans'); a.hidden = false; e.target.closest('#yt-go').remove(); a.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
const seenSteps = new Set();
function drawStep() {
  seenSteps.add(keyOf() + ':' + step);
  $('stepbar').innerHTML = steps.map(([n], i) => `<button role="tab" data-step="${i}" aria-selected="${i === step}" class="${seenSteps.has(keyOf() + ':' + i) && i !== step ? 'seen' : ''}"><i>${seenSteps.has(keyOf() + ':' + i) && i !== step ? '✓' : i + 1}</i><span>${esc(n)}</span></button>`).join('');
  $('pane').innerHTML = steps[step][1](); $('pane').style.animation = 'none'; void $('pane').offsetWidth; $('pane').style.animation = '';
  const last = step === steps.length - 1;
  $('panenav').innerHTML = `${step ? `<button class="btn" data-go="${step - 1}">← ${esc(steps[step - 1][0])}</button>` : '<span></span>'}<span class="hint">Step ${step + 1} of ${steps.length}</span>${last ? '<span></span>' : `<button class="btn primary" data-go="${step + 1}">${esc(steps[step + 1][0])} →</button>`}`;
  $('markrow').hidden = !last;
  const sel = $('stepbar').querySelector('[aria-selected="true"]'); if (sel) $('stepbar').scrollLeft = sel.offsetLeft - $('stepbar').clientWidth / 2 + sel.offsetWidth / 2; // phones: keep the current step in view
  if (window.calcInit) calcInit();
  const sd = document.getElementById('self-done');
  if (sd) sd.onchange = (e) => { YTB.solved.set('hld:' + keyOf(), e.target.checked); e.target.closest('.self').classList.toggle('solved', e.target.checked); };
}
$('stepbar').addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) { step = +b.dataset.step; drawStep(); } });
$('panenav').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { step = +b.dataset.go; drawStep(); $('stepbar').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } });

// flashcards: think, reveal, rate yourself; what you missed shows up for revision on the overview
let qi = 0, shown = false;
function quizBlock(it) {
  const q = quiz(), k = (n) => keyOf() + ':' + n, n = it.asks.length;
  if (qi >= n) {
    const r = it.asks.map((_, i) => q[k(i)]), knew = r.filter((x) => x === 'k').length;
    return `<div class="card"><span class="cn">Done</span><div class="cq">You knew ${knew} of ${n}</div><div class="dots">${r.map((x) => `<span class="${x || ''}"></span>`).join('')}</div><p style="margin:0;color:var(--muted)">${knew === n ? 'Solid. Move on.' : 'The ones you missed are saved under "Revise" on the System design page.'}</p><div class="rate"><button class="btn" data-q="restart">Go again</button></div></div>`;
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

// you decide: pick the option you'd choose for each trade-off, then see the reasoning
function decideBlock(rows) {
  return `<p style="margin:0;color:var(--muted)">For each decision, pick what you'd do in the interview.</p>` + rows.map(([d, ours, alt, why], i) => {
    const opts = (i + d.length) % 2 ? [[ours, 1], [alt, 0]] : [[alt, 0], [ours, 1]];
    return `<div class="dec" data-dec="${i}"><b>${esc(d)}</b><div class="opts">${opts.map(([o, ok]) => `<button data-ok="${ok}">${esc(o)}</button>`).join('')}</div><div class="why" hidden>${esc(why)}</div></div>`;
  }).join('');
}
$('pane').addEventListener('click', (e) => {
  const b = e.target.closest('.dec .opts button'); if (!b) return;
  const box = b.closest('.dec');
  box.querySelectorAll('.opts button').forEach((x) => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
  const w = box.querySelector('.why'); w.hidden = false;
  w.innerHTML = `${b.dataset.ok === '1' ? '<b style="color:var(--ok)">Right.</b> ' : '<b>Most designs pick the other one.</b> '}${w.textContent}`;
});

// estimator: live numbers from a few assumptions
function calcBlock() {
  return `<div class="calc" id="calc"><label>Daily active users (millions)<input type="number" data-c="dau" value="100" min="0" step="any"></label><label>Writes per user per day<input type="number" data-c="w" value="2" min="0" step="any"></label><label>Reads per write<input type="number" data-c="r" value="20" min="0" step="any"></label><label>Bytes per write<input type="number" data-c="b" value="1000" min="0" step="any"></label><label>Years kept<input type="number" data-c="y" value="5" min="0" step="any"></label><label>Peak / average<input type="number" data-c="pk" value="3" min="1" step="any"></label></div><div class="calc-out" id="calc-out"></div>`;
}
const fmt = (n) => n >= 1e15 ? (n / 1e15).toFixed(1) + ' PB' : n >= 1e12 ? (n / 1e12).toFixed(1) + ' TB' : n >= 1e9 ? (n / 1e9).toFixed(1) + ' GB' : n >= 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.round(n) + ' B';
const num = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'k' : n.toFixed(n < 10 ? 1 : 0);
window.calcInit = () => {
  const c = document.getElementById('calc'); if (!c) return;
  const run = () => {
    const v = {}; c.querySelectorAll('[data-c]').forEach((i) => { v[i.dataset.c] = Math.max(0, +i.value || 0); });
    const wps = v.dau * 1e6 * v.w / 86400, rps = wps * v.r, day = v.dau * 1e6 * v.w * v.b;
    document.getElementById('calc-out').innerHTML = `<div><b>${num(wps)}/s</b><span>writes, ${num(wps * v.pk)}/s at peak</span></div><div><b>${num(rps)}/s</b><span>reads, ${num(rps * v.pk)}/s at peak</span></div><div><b>${fmt(day)}</b><span>new data per day</span></div><div><b>${fmt(day * 365 * v.y * 3)}</b><span>after ${v.y} years with 3 copies</span></div><div><b>${fmt(rps * v.b * 8 / 8)}/s</b><span>read bandwidth (if reads return one item)</span></div>`;
  };
  c.oninput = run; run();
};

// diagram you can poke: click a box to learn what it is, or watch a request walk through it
const WHAT = { client: ['Client', 'The user\'s app or browser, or another system starting the request.', 'client-server'], edge: ['Edge / CDN / DNS', 'Serves content from close to the user and absorbs traffic before it reaches you.', 'cdn'],
  gw: ['Gateway / load balancer', 'The front door: spreads traffic, checks auth and limits, routes to services.', 'load-balancer'], cache: ['Cache / in-memory', 'Keeps hot data in memory so most reads never touch the database.', 'caching'],
  queue: ['Queue / stream', 'Lets work happen later or fan out to many consumers, absorbing spikes.', 'queues'], data: ['Storage', 'Where data lives durably: databases, blob storage, indexes.', 'databases'], svc: ['Service', 'Your code: stateless servers or workers doing one job.', 'scaling'] };
const TOPIC_OF = [[/redis/i, 'redis'], [/kafka/i, 'kafka-deep'], [/blob|s3/i, 'blob-storage'], [/search|index/i, 'search'], [/cdn/i, 'cdn'], [/dns/i, 'dns'], [/gateway/i, 'api-gateway'], [/websocket|sse/i, 'realtime'], [/vector|embed/i, 'embeddings-vector'], [/ledger/i, 'payments'], [/rate limit/i, 'rate-limiting'], [/geo|cell/i, 'geo']];
function diagramBlock(flow) {
  return `<div class="dg-tools"><button class="btn sm" data-walk>▶ Walk a request</button><span class="hint" style="font-size:12.5px;color:var(--faint)">Click any box to see what it does</span></div><div class="dg" id="dgm">${diagram(flow)}</div><div class="dg-pop" id="dgpop" hidden></div>`;
}
const findTopic = (k) => { for (const c of CHAPTERS) { const it = c.items.find((x) => x.key === k); if (it) return { c, it }; } return null; };
$('pane').addEventListener('click', (e) => {
  if (e.target.closest('[data-walk]')) {
    const boxes = [...document.querySelectorAll('#dgm .dg-b')]; let i = 0;
    const tick = () => { boxes.forEach((x) => x.classList.remove('hot')); if (i < boxes.length) { boxes[i++].classList.add('hot'); setTimeout(tick, 550); } };
    tick(); return;
  }
  const bx = e.target.closest('#dgm .dg-b'); if (!bx) return;
  document.querySelectorAll('#dgm .dg-b').forEach((x) => x.classList.toggle('hot', x === bx));
  const kind = (bx.className.match(/k-(\w+)/) || [, 'svc'])[1], [t, d, def] = WHAT[kind] || WHAT.svc;
  const tk = (TOPIC_OF.find(([re]) => re.test(bx.textContent)) || [, def])[1], tp = findTopic(tk);
  const pop = $('dgpop'); pop.hidden = false;
  pop.innerHTML = `<b>${esc(bx.textContent)} · ${esc(t)}</b>${esc(d)}${tp && tp.it !== sec.items[idx] ? ` <a href="${url(tp.it.key)}">Learn: ${esc(tp.it.name)} →</a>` : ''}`;
});

/* ---------- links to other sections, at the end of the topic ---------- */
// the concepts a design's diagram uses: specific tech by name (Redis, Kafka, CDN…), else what the box is (cache, queue, storage…).
// Clients and plain services are left out: every design has them.
function conceptsOf(design) {
  const out = [];
  for (const line of (design.flow || '').split('\n')) for (const x of line.split(/→|⇄/)) {
    const t = x.replace(/^[A-Z][A-Za-z ]{1,24}:\s+/, '').trim(); if (!t) continue;
    const kind = kindOf(t), named = TOPIC_OF.find(([re]) => re.test(t));
    const k = named ? named[1] : kind === 'client' || kind === 'svc' ? null : (WHAT[kind] || [])[2];
    if (k && !out.includes(k)) out.push(k);
  }
  return out;
}
const designsCh = () => CHAPTERS.find((c) => c.key === 'designs');
const mockHref = (slug) => `/practice/session.html?p=${encodeURIComponent(slug)}`;
function relatedFor(it, design, locked) {
  YTB.related([]);
  if (locked) return;
  const mock = YTB.links.hldMock[it.key], rows = [];
  if (mock) rows.push(['Practise it', [[`${it.name}: AI mock interview`, mockHref(mock), 'Design it yourself, get a review']]]);
  if (design) {
    const l = YTB.links.hldLld[it.key];
    if (l) rows.push(['The same product as an LLD project', [[`Classes and code for ${it.name}`, `/lld/${l}/`, 'One machine, the object design']]]);
    rows.push(['Concepts this design uses', conceptsOf(it).map(findTopic).filter(Boolean).map((tp) => [tp.it.name, url(tp.it.key)])]);
    YTB.related(rows);
    return;
  }
  YTB.related(rows);
  // a concept: the designs whose diagram uses it (the designs chapter may still need loading)
  const dc = designsCh(); if (!dc) return;
  (T.loaded(dc.key) ? Promise.resolve() : T.load(dc.key)).then(() => {
    if (sec.items[idx] !== it) return; // the reader has moved on
    const uses = dc.items.filter((d) => conceptsOf(d).includes(it.key));
    if (uses.length) YTB.related([...rows, [`Used in ${uses.length === 1 ? 'this design' : `these ${uses.length} designs`}`, uses.map((d) => [d.name, url(d.key)])]]);
  }).catch(() => {});
}

function drawMark() {
  const done = !!read()[keyOf()];
  $('markrow').innerHTML = done
    ? `<span class="ok">✓ You've read this</span><button class="btn" data-mark="next">Next topic →</button><button class="linkbtn" data-mark="undo">Mark as unread</button>`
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
$('plist').addEventListener('click', (e) => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  show(+b.dataset.i); window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('prev').onclick = () => show(idx - 1); $('next').onclick = () => show(idx + 1);
let overviewOn = false;
document.addEventListener('keydown', (e) => {
  if (overviewOn || e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1);
});
const BLURB = {
  basics: 'How the round works, requirements, estimation, latency and numbers, TCP/HTTP, APIs and scaling out.',
  traffic: 'DNS, CDNs, load balancers and API gateways: how a request reaches your servers.',
  data: 'Databases, modeling, transactions and locking, storage engines, replication, sharding, caching, Redis, geo, analytics.',
  distributed: 'CAP, consistency, quorums, clocks, gossip, conflicts, IDs, idempotency, sagas, consensus and locks.',
  async: 'Queues, Kafka in depth, real-time delivery, scheduled jobs, webhooks, backpressure, batch vs stream.',
  architecture: 'Monolith vs microservices, service discovery, service mesh, events, CQRS, multi-tenancy and migrations.',
  ai: 'Embeddings and vector search, RAG, serving LLMs, recommendation systems, feature stores and A/B tests.',
  reliability: 'SLOs, retries and circuit breakers, deployments, disaster recovery, capacity, rate limiting, monitoring and security.',
  designs: `${(getCh('designs') || { items: [] }).items.length} full designs from a URL shortener to a stock exchange, each worked step by step.`,
};

/* ---------- the roadmap: foundations → building blocks → designs → mock interviews ---------- */
const RM_NODES = {
  basics: { title: 'Foundations', ch: 'basics' },
  traffic: { title: 'Networking and traffic', ch: 'traffic' },
  data: { title: 'Storing data', ch: 'data' },
  distributed: { title: 'Distributed systems', ch: 'distributed' },
  async: { title: 'Async and real-time', ch: 'async' },
  architecture: { title: 'Architecture patterns', ch: 'architecture' },
  reliability: { title: 'Reliability and security', ch: 'reliability' },
  ai: { title: 'AI and ML systems', ch: 'ai' },
  starter: { title: 'Starter designs', ch: 'designs', lvl: 'Starter' },
  core: { title: 'Core designs', ch: 'designs', lvl: 'Core' },
  advanced: { title: 'Advanced designs', ch: 'designs', lvl: 'Advanced' },
  mocks: { title: 'Mock interviews', href: '/practice/?track=hld', sub: 'Practise with AI review' },
};
const RM_ROWS = [['basics'], ['traffic', 'data'], ['distributed', 'async'], ['architecture', 'reliability', 'ai'], ['starter'], ['core'], ['advanced'], ['mocks']];
const RM_EDGES = [['basics', 'traffic'], ['basics', 'data'], ['traffic', 'distributed'], ['data', 'distributed'], ['data', 'async'],
  ['distributed', 'architecture'], ['async', 'reliability'], ['async', 'ai'], ['architecture', 'starter'], ['reliability', 'starter'], ['ai', 'starter'], ['starter', 'core'], ['core', 'advanced'], ['advanced', 'mocks']];
function roadmap() {
  const r = read();
  const items = (n) => { const c = getCh(n.ch); return c ? c.items.filter((it) => !n.lvl || it.level === n.lvl).map((it) => ({ c, it })) : []; };
  const learn = RM_ROWS.flat().filter((k) => RM_NODES[k].ch);
  const nextK = learn.find((k) => items(RM_NODES[k]).some((x) => !r[x.c.key + ':' + x.it.key]));
  const node = (k) => {
    const n = RM_NODES[k];
    if (!n.ch) return `<a class="rm-n prac ${!nextK ? 'next' : ''}" data-rm="${k}" href="${n.href}"><b>${esc(n.title)}</b><small>${esc(n.sub)}</small><div class="ov-bar"><i style="width:0"></i></div></a>`;
    const xs = items(n), d = xs.filter((x) => r[x.c.key + ':' + x.it.key]).length, nx = xs.find((x) => !r[x.c.key + ':' + x.it.key]);
    const state = d === xs.length ? 'done' : k === nextK ? 'next' : d ? 'started' : '';
    // lands on what to do next: the first unread topic of this step
    const href = url(nx ? nx.it.key : getCh(n.ch).items[0].key);
    return `<a class="rm-n ${state}" data-rm="${k}" href="${href}" title="${nx ? `Next: ${esc(nx.it.name)}` : 'All read'}">
      <b>${esc(n.title)}</b><small>${nx ? (d ? `Next: ${esc(nx.it.name)}` : `${xs.length} topics`) : '✓ All read'}</small>
      <div class="ov-bar"><i style="width:${xs.length ? Math.round(d / xs.length * 100) : 0}%"></i></div></a>`;
  };
  return `<section class="panel rm" id="rm"><div class="rm-h"><h2>System design roadmap</h2><p>Building blocks first, then full designs. Click any step to open the next topic to read in it.</p></div>
    <svg class="rm-lines" aria-hidden="true"></svg><div class="rm-rows">${RM_ROWS.map((row) => `<div class="rm-row">${row.map(node).join('')}</div>`).join('')}</div></section>`;
}
function drawRmLines() {
  const box = $('rm'); if (!box) return;
  const svg = box.querySelector('.rm-lines'), b = box.getBoundingClientRect(), pos = {};
  box.querySelectorAll('[data-rm]').forEach((n) => { const r = n.getBoundingClientRect(); pos[n.dataset.rm] = { x: r.left - b.left + r.width / 2, top: r.top - b.top, bot: r.bottom - b.top, done: n.classList.contains('done') }; });
  svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
  svg.innerHTML = RM_EDGES.filter(([a, z]) => pos[a] && pos[z]).map(([a, z]) => {
    const p = pos[a], q2 = pos[z], my = (p.bot + q2.top) / 2;
    return `<path class="${p.done ? 'on' : ''}" d="M${p.x},${p.bot} C${p.x},${my} ${q2.x},${my} ${q2.x},${q2.top}"/>`;
  }).join('');
}
new ResizeObserver(() => drawRmLines()).observe(document.getElementById('ov'));
function drawOverview() {
  overviewOn = true;
  $('pl').hidden = true; $('ov').hidden = false;
  $('title').textContent = 'System design';
  $('intro').textContent = 'Everything a good company expects you to know: the building blocks one at a time, then full designs, each with the questions interviewers actually ask.';
  YTB.setMeta({ title: 'System design notes — YourTechBuddy', path: url('') });
  const r = read(), flat = CHAPTERS.flatMap((c) => c.items.map((it) => ({ c, it, k: c.key + ':' + it.key })));
  const lastK = Object.entries(r).sort((x, y) => y[1] - x[1])[0]?.[0];
  const li2 = lastK ? flat.findIndex((x) => x.k === lastK) : -1;
  const next = flat.slice(li2 + 1).find((x) => !r[x.k]) || flat.find((x) => !r[x.k]);
  // questions you missed or half-knew in the quizzes, to revise
  const q = quiz(), weak = {};
  Object.entries(q).forEach(([k, v]) => { if (v === 'k') return; const [c, t] = k.split(':'); weak[c + ':' + t] = (weak[c + ':' + t] || 0) + 1; });
  const wl = Object.entries(weak).map(([k, n]) => { const [c, t] = k.split(':'), ch = getCh(c), it = ch && ch.items.find((x) => x.key === t); return it ? { c, it, n } : null; }).filter(Boolean);
  const revise = wl.length ? `<section class="panel" style="padding:16px 20px;margin-bottom:18px"><div class="rm-h" style="margin:0 0 10px"><h2>Revise</h2><p>${wl.reduce((n, x) => n + x.n, 0)} questions you missed or half-knew</p></div><div style="display:flex;gap:8px;flex-wrap:wrap">${wl.map((x) => `<a class="btn sm" href="?t=${x.c}&p=${x.it.key}&s=quiz">${esc(x.it.name)} · ${x.n}</a>`).join('')}</div></section>` : '';
  $('ov').innerHTML = revise + YTB.overview({ path: true,
    chapters: CHAPTERS.map((c) => ({ title: c.title, blurb: BLURB[c.key], href: url(c.items[0].key), items: c.items.map((it, i) => ({ name: it.name, href: url(it.key), done: !!r[c.key + ':' + it.key], locked: isLocked(i) })) })),
    cont: next && { href: url(next.it.key), label: `${li2 >= 0 ? 'Continue' : 'Start'}: ${next.it.name} →` },
  });
  requestAnimationFrame(drawRmLines);
}
// the page draws itself from the address: /hld/ is the overview, /hld/<topic>/ a topic (?s=quiz opens its quiz).
// Old ?t=<chapter>&p=<topic> links still work and move to the topic's page. Links inside /hld/ switch in place.
function route() {
  const u = new URLSearchParams(location.search), key = YTB.pathTopic('hld');
  const hit = find(key) || find(u.get('p')) || (getCh(u.get('t')) && { c: getCh(u.get('t')), i: 0 });
  if (!hit) {
    if (key || u.get('t') || u.get('p')) history.replaceState(null, '', url('')); // an unknown topic: the overview
    $('vid').innerHTML = ''; YTB.markNav('hld/'); delete document.body.dataset.ch; drawOverview(); return;
  }
  overviewOn = false; $('ov').hidden = true; $('pl').hidden = false; document.documentElement.classList.remove('ov-first');
  sec = hit.c;
  show(hit.i, true).then(() => {
    if (u.get('s') === 'quiz' && steps.length) { step = steps.findIndex(([n]) => n === 'Quiz'); drawStep(); }
  });
}
YTB.inPage(route, YTB.root + 'hld/');
window.addEventListener('ytb:synced', () => { if (overviewOn) route(); else { drawList(); drawMark(); } }); // progress arrived from another device
const known = YTB.accessNow();
if (known) { acc = known; route(); } else $('pl').classList.add('loading');
YTB.access().then((a) => {
  const changed = !known || !!known.unlocked !== !!a.unlocked || !!known.admin !== !!a.admin;
  acc = a || acc; if (T.loaded(sec.key) || overviewOn) $('pl').classList.remove('loading'); // a chapter may still be loading
  if (changed) route();
});
