/* LLD page: routing and rendering. Loaded by lld/index.html and every generated lld topic page. */
const T = YTBLLDTopics, PX = YTBPatterns, $ = (id) => document.getElementById(id), esc = YTB.esc;
// all 23 patterns as a chapter, grouped Creational → Structural → Behavioral
const PATTERNS = {
  key: 'patterns', title: 'Design patterns', lesson: [],
  intro: 'All 23 Gang of Four patterns. Hover a class in the diagram to see its role, then run the code.',
  items: PX.list.slice().sort((a, b) => PX.cats.indexOf(a.cat) - PX.cats.indexOf(b.cat) || a.name.localeCompare(b.name))
    .map((p) => ({ key: p.key, name: p.name, line: p.intent, pattern: p })),
};
// chapters in the same order as the LLD video course
const PROJECTS = window.YTBLLDProjects; // real interview problems, walked through start to finish (assets/lldprojects.js)
const CHAPTERS = [T.get('oop'), T.get('principles'), PATTERNS, T.get('concurrency'), PROJECTS];
const getCh = (k) => CHAPTERS.find((c) => c.key === k) || null;
const url = (key) => YTB.topicUrl('lld', key);
const find = (key) => {
  for (const c of CHAPTERS) { const i = c.items.findIndex((x) => x.key === key); if (i >= 0) return { c, i }; }
  for (const c of CHAPTERS) { const i = c.items.findIndex((x) => (x.aliases || []).includes(key)); if (i >= 0) return { c, i }; } // old addresses of merged topics
  return null;
};
// the patterns asked most in LLD rounds, with the kind of question they show up in
const IMPORTANT = {
  strategy: 'Different rate-limiting or pricing algorithms',
  factory: 'Creating different vehicle or payment objects',
  observer: 'Notifying users when an order status changes',
  state: 'Elevator or vending machine states',
  decorator: 'Adding features to a notification',
  builder: 'Constructing complex objects',
  singleton: 'Shared configuration or registry, where appropriate',
  chain: 'Request processing pipelines',
};
let sec = CHAPTERS[0], idx = 0; // set from the address by route()
const board = PX.mount({ svg: $('dg'), info: $('dg-info') });
// the first few topics of each chapter are free; the rest are part of the Premium pass
const FREE = 1; // only the first topic of each chapter is free
let acc = { unlocked: false, admin: false };
const isLocked = (i) => !acc.unlocked && i >= FREE;
const READ = 'ytb:lld-done', read = () => YTB.LS.get(READ, {}); // only topics the reader marked as read
const openCh = new Set(); // chapters expanded in the list; route() opens the current one
const b64 = (s) => YTB.b64url ? YTB.b64url(s) : btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// what a locked topic shows: the first lines of its notes, faded, and a list of what Premium adds for it
function preview(title, lines, inside) {
  return `<div class="pv"><div class="pv-body"><h3>${YTB.esc(title)}</h3><ul>${lines.map((x) => `<li>${YTB.esc(x)}</li>`).join('')}</ul></div>`
    + `<div class="pv-inside"><b style="color:var(--text)">Inside this topic:</b>${inside.filter(Boolean).map((x) => `<span>${YTB.esc(x)}</span>`).join('')}</div></div>`;
}
function heading() { $('title').textContent = sec.title; $('intro').textContent = sec.intro; }

// matching course lesson: first by the topic's own name, then by the section (e.g. any "SOLID" lesson)
let lessons = null;
async function lessonFor(it) {
  if (!lessons) {
    lessons = [];
    try {
      (await YTB.getCourses()).forEach((c) => { let n = 0; (c.sections || []).forEach((s) => s.lessons.forEach((l) => {
        // paid: only sent to the admin; owned: the viewer bought this course (so nothing shows as locked for them)
        n++; if (l.youtube || l.locked) lessons.push({ id: l.youtube, title: l.title, locked: !!l.locked, paid: l.paid === true, owned: !!(c.access && c.access.unlocked && !c.access.admin), admin: !!(c.access && c.access.admin), course: c.title, url: `/courses/watch.html?c=${encodeURIComponent(c.slug)}&${l.youtube ? 'v=' + l.youtube : 'l=' + n}` });
      })); });
    } catch {}
  }
  const t = (x) => x.toLowerCase();
  if (it.video) { const re = new RegExp(it.video, 'i'); return lessons.find((l) => re.test(l.title)) || null; } // the topic's own video, nothing else
  if (it.pattern) return lessons.find((l) => YTB.match(l.title, PX.list, (x) => [x.name, ...(x.aliases || [])]) === it.pattern) || null;
  const own = t(it.name.replace(/\(.*?\)/g, '').trim());
  return lessons.find((l) => t(l.title).includes(own)) || lessons.find((l) => sec.lesson.some((w) => t(l.title).includes(w))) || null;
}

// the sidebar lists only the chapter you're in (picked from the main menu); Next carries on into the next chapter
function drawList() {
  const r = read(), c = sec, done = (it) => !!r[c.key + ':' + it.key];
  const nDone = c.items.filter(done).length;
  let lastCat = null;
  $('plist').innerHTML = `<div class="ph2"><b>${esc(c.title)}</b><span>${nDone} of ${c.items.length} topics read</span></div><div class="kids">`
    + c.items.map((it, i) => {
      const g = it.pattern ? it.pattern.cat : it.group, cat = g && g !== lastCat ? (lastCat = g) : null; // patterns: Creational / Structural / Behavioral; concurrency: Correctness / Coordination / Scarcity
      return `${cat ? `<div class="cat">${esc(cat)}</div>` : ''}<button type="button" class="topic ${i === idx ? 'current' : ''} ${done(it) ? 'done' : ''}" data-c="${c.key}" data-i="${i}"><span class="n">${done(it) ? '✓' : i + 1}</span><span>${esc(it.name)}${it.pattern && IMPORTANT[it.key] ? ' <span class="imp" title="Important for interviews">★</span>' : ''}</span>${isLocked(i) ? '<span class="lk" title="Premium">🔒</span>' : ''}</button>`;
    }).join('') + '</div>';
  const pl = $('plist'), cur = pl.querySelector('.topic.current'); // keep the current topic in view inside the list only
  if (cur && pl.scrollHeight > pl.clientHeight) pl.scrollTop = Math.max(0, cur.offsetTop - pl.clientHeight / 2);
}
async function show(i, replace) {
  // past the last topic of a chapter, carry on into the next chapter (like the course)
  const chs = CHAPTERS;
  if (i >= sec.items.length || i < 0) {
    const ci = chs.indexOf(sec), next = chs[(ci + (i < 0 ? -1 : 1) + chs.length) % chs.length];
    sec = next; i = i < 0 ? sec.items.length - 1 : 0; openCh.add(sec.key);
  }
  idx = i; heading();
  YTB.markNav(`lld/${sec.items[0].key}/`); document.body.dataset.ch = sec.key; $('seo')?.remove(); // the static copy of the first topic opened
  const it = sec.items[idx];
  const locked = isLocked(idx);
  // locked: only the title and the Premium box, nothing of the topic itself
  $('tbody').hidden = locked; $('line').hidden = false; $('lockbox').hidden = !locked;
  if (locked) $('lockbox').innerHTML = (it.project ? preview('Functional requirements', it.project.fr.slice(0, 3), ['Non-functional requirements', 'Questions to ask first', 'Entities', 'Design patterns', 'Must-know traps', 'Runnable Java for the core'])
    : it.pattern ? preview('What each part does', Object.values(it.pattern.boxes).slice(0, 3).map((b) => `${b.name}: ${b.info || ''}`), ['Interactive class diagram', 'Runnable Python code', 'Java code on GitHub', 'A practice task with expected output'])
    : preview('Key ideas', it.points.slice(0, 3), [`${it.points.length} key ideas`, 'Runnable Java example', 'What interviewers look for', 'A practice task'])) + YTB.paywall({ compact: true, title: `Unlock ${it.name}`, text: 'This topic is part of Premium. Only the first topic of every chapter is free.' });
  drawMark();
  $('name').textContent = it.name; $('line').textContent = it.line;
  relatedFor(it, locked);
  const p = it.pattern;
  $('pat').hidden = !p; $('cat').hidden = !p; $('java').hidden = true;
  $('tbody').classList.toggle('is-proj', !!it.project);
  if (it.project) { $('cat').hidden = false; $('cat').textContent = it.project.difficulty; $('proj').innerHTML = locked ? '' : projectHtml(it); playTry(); prefetchMock(); }
  else if (p) {
    // design pattern: interactive diagram, each class's role, runnable Python, a practice task with expected output
    $('cat').textContent = p.cat + (IMPORTANT[p.key] ? ' · ★ Important' : '');
    board.show(p.key);
    $('when').textContent = p.when + (IMPORTANT[p.key] ? ` Asked in interviews as: ${IMPORTANT[p.key]}.` : '');
    $('pts').innerHTML = Object.values(p.boxes).map((b) => `<li><b>${esc(b.name)}</b> ${esc(b.info || '')}</li>`).join('');
    $('code-t').textContent = `Python: the ${p.name} pattern in code`; $('code').textContent = p.code;
    $('run').href = `/playground/#lang=python&code=${b64(p.code)}`;
    $('tip').textContent = p.tip;
    const s = PX.practiceFor(p);
    $('practice').textContent = s ? `${s.title}: ${s.ask}` : `Use the ${p.name} pattern in a small example of your own.`;
    $('self-out').hidden = !s; if (s) $('self-e').textContent = s.expect.join('\n');
    $('self-go').href = `/playground/#lang=python&code=${b64(PX.practiceCode(p) || `# Practise the ${p.name} pattern\n`)}`;
    window.LLDCode && LLDCode.forPattern(p).then((jv) => {
      if (sec.items[idx] !== it || !jv) return;
      $('java-links').innerHTML = jv.variants.map((x) => `<a class="btn sm" href="${LLDCode.github(x.path || jv.path)}" target="_blank" rel="noopener">${esc(x.title)} ↗</a>`).join(' ');
      $('java').hidden = false;
    }).catch(() => {});
  } else {
    $('pts').innerHTML = it.points.map((p) => `<li>${esc(p)}</li>`).join('');
    $('code-t').textContent = `Java: ${it.code.title}`; $('code').textContent = it.code.java;
    $('run').href = `/playground/#lang=java&code=${b64(it.code.java)}`;
    $('tip').textContent = it.tip; $('practice').textContent = it.practice; $('self-out').hidden = true;
    const starter = `// ${sec.title}: ${it.name}\n// Task: ${it.practice}\n\nclass Main {\n    public static void main(String[] args) {\n        // your code here\n    }\n}\n`;
    $('self-go').href = `/playground/#lang=java&code=${b64(starter)}`;
    if (it.gh && window.LLDCode) { // the same code as the video, in the course repo
      $('java-links').innerHTML = it.gh.map((g) => `<a class="btn sm" href="${LLDCode.github(g)}" target="_blank" rel="noopener">${esc(g.split('/').pop())} ↗</a>`).join(' ');
      $('java').hidden = false;
    }
  }
  $('self-done').checked = YTB.solved.has('lld:' + keyOf()); $('self-done').closest('.self').classList.toggle('solved', $('self-done').checked);
  YTB.showTopic('lld', it.key, it.name, it.line);
  const want = url(it.key) + (mockOn && it.project?.mock ? `?mock=${encodeURIComponent(mockOn)}` : '');
  if (location.pathname + location.search !== want) history[replace ? 'replaceState' : 'pushState'](null, '', want); // Back returns to the previous topic
  drawMock(it, locked);
  drawList();
  $('vid').hidden = true; $('vid').innerHTML = '';
  if (locked) return; // locked: only the title and the Premium box, so no video either
  const v = await lessonFor(it);
  if (sec.items[idx] !== it || !v) return;
  // the lesson's video plays here, above the notes
  if (v.id) {
    // a thumbnail until clicked: YouTube's player is heavy, so it only loads when someone wants to watch
    $('vid').innerHTML = `<button type="button" class="vframe vthumb" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title)}"><img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true"></span></button>
      <div class="vcap"><span>▶ ${esc(v.title)}</span>${v.admin && v.paid ? '<span>· Admin view: visitors need Premium for this video</span>' : ''}</div>`;
  } else {
    return; // a paid video the visitor can't play: show nothing rather than call the video a Premium feature (it's on YouTube)
  }
  $('vid').hidden = false;
}
$('self-done').addEventListener('change', (e) => { YTB.solved.set('lld:' + keyOf(), e.target.checked); e.target.closest('.self').classList.toggle('solved', e.target.checked); });
$('vid').addEventListener('click', (e) => {
  const t = e.target.closest('[data-yt]'); if (!t) return;
  t.outerHTML = `<div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.dataset.yt)}?autoplay=1&rel=0" title="${esc(t.getAttribute('aria-label'))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
});
// a project: try it yourself first (with a small live preview of the mock interview), then the walkthrough as cards
// a project's three views: read the walkthrough, take the mock interview (in this pane), or code it in the playground
function pjPlay(it) {
  const P = it.project;
  const starter = `// ${it.name}: design it yourself\n// Functional requirements:\n${P.fr.map((f) => `//  - ${f}`).join('\n')}\n\nclass Main {\n    public static void main(String[] args) {\n        // your design here\n    }\n}\n`;
  return `/playground/#lang=java&code=${b64(starter)}`;
}
function pjTabs(it, active) {
  const cur = (k) => (k === active ? ' aria-current="page"' : '');
  return `<nav class="pj-tabs" aria-label="${esc(it.name)}: views"><a href="${url(it.key)}"${cur('walk')}>Walkthrough</a>${it.project.mock ? `<a href="${url(it.key)}?mock=new"${cur('mock')}>Mock interview</a>` : ''}<a href="${pjPlay(it)}">Code it</a></nav>`;
}
function projectHtml(it) {
  const P = it.project, li = (xs) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const play = pjPlay(it);
  const cls = P.entities.slice(0, 3).map((e) => e.name.split(/[ /(]/)[0]);
  // the preview: what a session feels like, played on a loop (see playTry)
  const preview = `<div class="pj-demo" aria-hidden="true">
      <div class="pj-demo-bar"><i></i><i></i><i></i><span>${P.mock ? 'Mock interview' : 'Playground'} · ${esc(it.name)}</span><b class="pj-clock">00:00</b></div>
      <div class="pj-demo-body">
        <div class="pj-b them" data-s="1">Design a ${esc(it.name)}.</div>
        <div class="pj-b you" data-s="2"><span class="pj-type" data-text="${esc(P.questions[0])}"></span></div>
        <div class="pj-code" data-s="3">${cls.map((c) => `<div><em>class</em> ${esc(c)} <span>{ … }</span></div>`).join('')}</div>
        <div class="pj-score" data-s="4">${P.mock ? '<b>AI review</b>' : '<b>Checklist</b>'}
          <span>✓ Requirements</span><span>✓ Entities</span><span>✓ ${esc(P.patterns[0].name.split(' ')[0])}</span><span>✓ Thread safety</span><div class="pj-meter"><i></i></div></div>
      </div></div>`;
  const tryBox = `<div class="pj-try"><div class="pj-try-l"><b>Try it yourself first</b><p>${P.mock ? 'Get the problem the way an interviewer gives it, design it, and get an AI review of your answer.' : 'Design and code it in the playground, then compare with the walkthrough below.'}</p>
    <div class="pj-try-acts">${P.mock ? `<a class="btn primary pj-go" href="${url(it.key)}?mock=new">▶ Start the mock interview</a><a class="btn" href="${play}">Code it in the playground</a>` : `<a class="btn primary pj-go" href="${play}">▶ Code it in the playground</a>`}</div></div>${preview}</div>`;
  const card = (title, ic, body, extra = '') => `<section class="pj-card ${extra}"><h3><span class="pj-ic">${ic}</span>${title}</h3>${body}</section>`;
  const gh = P.gh && window.LLDCode ? `<a class="btn sm" href="${LLDCode.github(P.gh)}" target="_blank" rel="noopener">Full project on GitHub ↗</a>` : '';
  return pjTabs(it, 'walk') + tryBox
    + `<div class="pj-two">${card('Functional requirements', '✓', li(P.fr))}${card('Non-functional requirements', '⚙', li(P.nfr))}</div>`
    + card('Questions to ask first', '?', `<div class="pj-qs">${P.questions.map((q, i) => `<div class="pj-q"><span>${i + 1}</span>${esc(q)}</div>`).join('')}</div>`)
    + card('Entities', '▣', `<div class="pj-ents">${P.entities.map((e) => `<div><b>${esc(e.name)}</b><span>${esc(e.info)}</span></div>`).join('')}</div>`)
    + card('Design patterns to use', '◇', `<div class="pj-pats">${P.patterns.map((x) => { const pt = patternOf(x.name); return `<div>${pt ? `<a href="${url(pt.key)}" title="Learn the ${esc(pt.name)} pattern">${esc(x.name)}</a>` : `<b>${esc(x.name)}</b>`}<span>${esc(x.why)}</span></div>`; }).join('')}</div>`)
    + card('Must-know: take care of these', '!', `<div class="pj-must">${P.must.map((x) => `<div>${esc(x)}</div>`).join('')}</div>`, 'warn')
    + card('Implementation of the core', '{ }', `<p class="pj-impl-t">${esc(P.impl.title)}</p><details class="code" open><summary>Java</summary><pre tabindex="0">${esc(P.impl.java)}</pre></details>
        <div class="acts"><a class="btn primary" href="/playground/#lang=java&code=${b64(P.impl.java)}">▶ Run this code</a>${gh}</div>`);
}
// a pattern named in a project ("Factory", "Chain of Responsibility (…)") → that pattern's lesson
const patternOf = (name) => YTB.match(name, PX.list, (x) => [x.name, ...(x.aliases || [])]);
// links to other sections at the end of the topic: pattern ↔ the projects that use it, project ↔ the same product as a system design
function relatedFor(it, locked) {
  if (locked) return YTB.related([]);
  const rows = [];
  if (it.pattern) {
    const uses = PROJECTS.items.map((pj) => [pj, pj.project.patterns.find((x) => patternOf(x.name) === it.pattern)]).filter(([, x]) => x);
    rows.push([`Used in ${uses.length === 1 ? 'this project' : `these ${uses.length} projects`}`, uses.map(([pj, x]) => [pj.name, url(pj.key), uses.length <= 6 ? x.why : ''])]);
  }
  if (it.project) {
    const h = YTB.links.lldHld[it.key];
    if (h) rows.push(['The same product as a system design', [[`Design ${it.name} at scale`, `/hld/${h}/`, 'Many servers, millions of users']]]);
  }
  YTB.related(rows);
}
// the mock interview page is a separate page: fetch it (and its scripts) quietly in the background, once
function prefetchMock() {
  const it = sec.items[idx];
  if (!it || !it.project || !it.project.mock || !YTB.user || !YTB.apiOn) return;
  if (!document.getElementById('pf-mock')) {
    ['/practice/session.html', '/assets/tracks.js', '/assets/lldcode.js', '/assets/drawtext.js'].forEach((h, i) => {
      const l = document.createElement('link'); l.rel = 'prefetch'; l.href = h; if (!i) l.id = 'pf-mock'; document.head.appendChild(l); });
  }
  const w = window.YTBMockWarm;
  if (w && Date.now() - w.at < 60000) { w.slug = it.project.mock; return; }
  const usage = YTB.api('/api/practice/usage'); usage.catch(() => {});
  window.YTBMockWarm = { slug: it.project.mock, at: Date.now(), usage };
}
// plays the preview in the Try box on a loop: question, typed reply, classes, review. Stops when the topic changes.
let tryRun = 0;
function playTry() {
  const box = document.querySelector('#proj .pj-demo'); const run = ++tryRun;
  if (!box) return;
  const steps = [...box.querySelectorAll('[data-s]')], typer = box.querySelector('.pj-type'), clock = box.querySelector('.pj-clock');
  const full = typer.dataset.text;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { steps.forEach((x) => x.classList.add('on')); typer.textContent = full; box.classList.add('done'); return; }
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), alive = () => run === tryRun && box.isConnected;
  let secs = 0; const tick = setInterval(() => { if (!alive()) return clearInterval(tick); secs += 7; clock.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`; }, 250);
  (async () => {
    while (alive()) {
      steps.forEach((x) => x.classList.remove('on')); box.classList.remove('done'); typer.textContent = ''; secs = 0;
      await wait(500); if (!alive()) break; steps[0].classList.add('on');
      await wait(900); if (!alive()) break; steps[1].classList.add('on');
      for (let i = 1; i <= full.length && alive(); i += 2) { typer.textContent = full.slice(0, i); await wait(28); }
      typer.textContent = full;
      await wait(700); if (!alive()) break; steps[2].classList.add('on');
      await wait(1100); if (!alive()) break; steps[3].classList.add('on'); box.classList.add('done');
      await wait(3200);
    }
  })();
}
/* ---------- The project's mock interview, inside the right pane: the lists on the left stay as they are ----------
   The interview itself is practice/session.html in its embedded mode (no sidebar or problem list of its own). */
let mockOn = null;
function drawMock(it, locked) {
  const pane = $('mockpane'), on = !!(mockOn && it.project && it.project.mock && !locked);
  document.body.classList.toggle('mock-open', on);
  if (!on) { if (!pane.hidden) { pane.hidden = true; pane.innerHTML = ''; } return; }
  pane.hidden = false;
  const back = `<div class="mock-bar">${pjTabs(it, 'mock')}</div>`;
  if (!YTB.user) { // sign in here; the page reloads and opens the interview
    pane.innerHTML = back + `<div class="mock-sign"><b>Sign in to start the ${esc(it.name)} mock interview</b><p>Your answers and the AI reviews are saved to your account.</p><div id="mock-gsi"></div></div>`;
    YTB.authOn && YTB.renderGoogleButton($('mock-gsi'), { size: 'large' });
    return;
  }
  // ?mock=new starts or resumes; ?mock=<attempt id> opens that attempt (old ?mock=1 links mean "start")
  const aid = /^\d+$/.test(mockOn) && mockOn !== '1' ? mockOn : '';
  const src = `/practice/session.html?${aid ? 'id=' + aid + '&' : ''}p=${encodeURIComponent(it.project.mock)}&embed=1`;
  const f = pane.querySelector('iframe');
  if (f && f.dataset.for === it.key) return; // already open: keep the interview as it is
  // ask the server now, while the frame loads; the interview page picks these up instead of asking again
  const slug = it.project.mock, warm = window.YTBMockWarm && window.YTBMockWarm.slug === slug && Date.now() - window.YTBMockWarm.at < 60000 ? window.YTBMockWarm : null;
  window.YTBMockPre = { slug, id: aid,
    attempt: aid ? YTB.api('/api/practice/attempts/' + aid) : YTB.api('/api/practice/attempts', { method: 'POST', body: { slug } }),
    usage: warm ? warm.usage : YTB.api('/api/practice/usage') };
  window.YTBMockPre.attempt.catch(() => {}); window.YTBMockPre.usage.catch(() => {});
  pane.innerHTML = back + `<iframe class="mock-frame" title="Mock interview: ${esc(it.name)}" src="${src}" data-for="${esc(it.key)}"></iframe>`;
  window.scrollTo({ top: 0 });
}
// reading progress only changes when the reader says so
const keyOf = () => sec.key + ':' + sec.items[idx].key;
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
  const ch = e.target.closest('#plist [data-ch]');   // only inside the list: <body data-ch> (the current chapter) matched too and swallowed every click
  if (ch) { openCh.has(ch.dataset.ch) ? openCh.delete(ch.dataset.ch) : openCh.add(ch.dataset.ch); drawList(); return; }
  const b = e.target.closest('[data-i]'); if (!b) return;
  sec = getCh(b.dataset.c) || sec; openCh.add(sec.key); mockOn = null;
  show(+b.dataset.i); window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('prev').onclick = () => { mockOn = null; show(idx - 1); }; $('next').onclick = () => { mockOn = null; show(idx + 1); };
document.addEventListener('keydown', (e) => {
  if (overviewOn || e.target.closest('input,textarea,select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (mockOn) return; // typing in the interview must not change the topic
  if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1);
});
// no chapter in the link: the Low level design overview, every chapter as a card
const BLURB = {
  oop: 'Classes, the four pillars, interfaces vs abstract classes, and how objects relate.',
  principles: 'SOLID, DRY, KISS, YAGNI and the Law of Demeter, with before and after code.',
  patterns: 'All 23 Gang of Four patterns as interactive class diagrams with runnable code.',
  concurrency: 'Correctness (race conditions, locks, atomics, volatile, concurrent maps, deadlock), coordination (queues, backpressure, latches, CompletableFuture) and scarcity (semaphores, pools).',
  projects: 'Parking Lot, BookMyShow, Splitwise and 19 more: requirements, questions, entities, patterns and code. Try each one yourself first.',
};
let overviewOn = false;

/* ---------- the roadmap: OOP → principles → the three pattern families → concurrency → mock interviews ---------- */
const RM_NODES = {
  oop: { title: 'OOP fundamentals', ch: 'oop' },
  principles: { title: 'Design principles', ch: 'principles' },
  creational: { title: 'Creational patterns', ch: 'patterns', cat: 'Creational' },
  structural: { title: 'Structural patterns', ch: 'patterns', cat: 'Structural' },
  behavioral: { title: 'Behavioural patterns', ch: 'patterns', cat: 'Behavioral' },
  concurrency: { title: 'Concurrency', ch: 'concurrency' },
  projects: { title: 'Projects', ch: 'projects' },
};
const RM_ROWS = [['oop'], ['principles'], ['creational', 'structural', 'behavioral'], ['concurrency'], ['projects']];
const RM_EDGES = [['oop', 'principles'], ['principles', 'creational'], ['principles', 'structural'], ['principles', 'behavioral'],
  ['creational', 'concurrency'], ['structural', 'concurrency'], ['behavioral', 'concurrency'], ['concurrency', 'projects']];
function roadmap() {
  const r = read();
  const items = (n) => { const c = getCh(n.ch); return c ? c.items.filter((it) => !n.cat || it.pattern?.cat === n.cat).map((it) => ({ c, it })) : []; };
  const learn = RM_ROWS.flat().filter((k) => RM_NODES[k].ch);
  const nextK = learn.find((k) => items(RM_NODES[k]).some((x) => !r[x.c.key + ':' + x.it.key]));   // first step not finished
  const node = (k) => {
    const n = RM_NODES[k];
    if (!n.ch) return `<a class="rm-n prac ${!nextK ? 'next' : ''}" data-rm="${k}" href="${n.href}"><b>${esc(n.title)}</b><small>${esc(n.sub)}</small><div class="ov-bar"><i style="width:0"></i></div></a>`;
    const xs = items(n), d = xs.filter((x) => r[x.c.key + ':' + x.it.key]).length, nx = xs.find((x) => !r[x.c.key + ':' + x.it.key]);
    const state = d === xs.length ? 'done' : k === nextK ? 'next' : d ? 'started' : '';
    // lands on what to do next: the first unread topic of this step (or the chapter once all are read)
    const href = url(nx ? nx.it.key : getCh(n.ch).items[0].key);
    return `<a class="rm-n ${state}" data-rm="${k}" href="${href}" title="${nx ? `Next: ${esc(nx.it.name)}` : 'All read'}">
      <b>${esc(n.title)}</b><small>${nx ? (d ? `Next: ${esc(nx.it.name)}` : `${xs.length} topics`) : '✓ All read'}</small>
      <div class="ov-bar"><i style="width:${xs.length ? Math.round(d / xs.length * 100) : 0}%"></i></div></a>`;
  };
  return `<section class="panel rm" id="rm"><div class="rm-h"><h2>LLD roadmap</h2><p>Follow it top to bottom. Click any step to open the next topic to read in it.</p></div>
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
  $('title').textContent = 'Low level design';
  $('intro').textContent = 'Everything you need for LLD rounds: OOP, design principles, all 23 design patterns and concurrency, then 22 real interview projects to practise on.';
  YTB.setMeta({ title: 'Low level design notes — YourTechBuddy', path: url('') });
  const r = read(), flat = CHAPTERS.flatMap((c) => c.items.map((it, i) => ({ c, it, i, k: c.key + ':' + it.key })));
  const lastK = Object.entries(r).sort((x, y) => y[1] - x[1])[0]?.[0];
  const li = lastK ? flat.findIndex((x) => x.k === lastK) : -1;
  const next = flat.slice(li + 1).find((x) => !r[x.k]) || flat.find((x) => !r[x.k]);
  $('ov').innerHTML = YTB.overview({ path: true,
    chapters: CHAPTERS.map((c) => ({ title: c.title, blurb: BLURB[c.key], href: url(c.items[0].key), items: c.items.map((it, i) => ({ name: it.name, href: url(it.key), done: !!r[c.key + ':' + it.key], locked: isLocked(i) })) })),
    cont: next && { href: url(next.it.key), label: `${li >= 0 ? 'Continue' : 'Start'}: ${next.it.name} →` },
  });
  requestAnimationFrame(drawRmLines);
}
// the page draws itself from the address: /lld/ is the overview, /lld/<topic>/ a topic. Old ?t=<chapter>&p=<topic>
// links still work and move to the topic's page. Links inside /lld/ switch in place (YTB.inPage), no reload.
function route() {
  const u = new URLSearchParams(location.search), key = YTB.pathTopic('lld');
  const hit = find(key) || find(u.get('p')) || (getCh(u.get('t')) && { c: getCh(u.get('t')), i: 0 });
  if (!hit) {
    if (key || u.get('t') || u.get('p')) history.replaceState(null, '', url('')); // an unknown topic: the overview
    $('vid').innerHTML = ''; YTB.markNav('lld/'); delete document.body.dataset.ch; drawOverview(); return;
  }
  overviewOn = false; $('ov').hidden = true; $('pl').hidden = false;
  sec = hit.c; openCh.add(sec.key);
  mockOn = u.get('mock') || null; // ?mock=new starts or resumes the interview, ?mock=<id> opens that attempt
  return show(hit.i, true);
}
YTB.inPage(route, YTB.root + 'lld/');
window.addEventListener('ytb:synced', () => route()); // progress arrived from another device
// draw straight away from what we remember about this visitor's access; check with the server in the
// background and redraw only if it changed (first visit on a device shows a loading skeleton instead)
const known = YTB.accessNow();
if (known) { acc = known; route(); } else $('pl').classList.add('loading');
YTB.access().then((a) => {
  const changed = !known || !!known.unlocked !== !!a.unlocked || !!known.admin !== !!a.admin;
  acc = a || acc; $('pl').classList.remove('loading');
  if (changed) route();
});
