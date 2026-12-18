/* YourTechBuddy shared client: config, API calls, Google sign-in, courses and progress.
   Works in two modes:
   - API mode (YTB_CONFIG.apiBase set): courses from the API, progress synced to your account when signed in.
   - Offline mode: courses from courses/courses.js, progress saved in this browser only. */
(function () {
  const CFG = window.YTB_CONFIG || {};
  const API = (CFG.apiBase || '').replace(/\/+$/, '');
  const apiOn = !!API;
  const authOn = apiOn && !!CFG.googleClientId;
  const ROOT = new URL('../', document.currentScript.src).pathname; // site root, e.g. "/"
  // the address as the visitor arrived: page scripts may tidy it (topic pages drop ?utm_… tags) before tracking reads it
  const LANDING_SEARCH = location.search;
  /* ---- topic addresses: every DSA / LLD / system design topic has its own page, /dsa/<topic>/, /lld/<topic>/, /hld/<topic>/ ---- */
  // chapters of each track for the sidebar: [chapter key, title, first topic]. tools/build.mjs fills this in from the topic files.
  const NAV = /*BUILD:NAV*/{ dsa: [], lld: [], hld: [], ai: [] }/*END:NAV*/;
  // a topic page's title and search description. tools/build.mjs runs this same code for the generated pages, so they always agree.
  /*BUILD:META*/const TRACK_NAMES = { dsa: 'DSA', lld: 'Low level design', hld: 'System design', ai: 'GenAI engineering' };
  const topicMeta = (track, name, intro) => {
    const d = String(intro || '').replace(/\s+/g, ' ').trim();
    return { title: `${name} — ${TRACK_NAMES[track]} | YourTechBuddy`, desc: d.length > 158 ? d.slice(0, 155).replace(/[\s,;:]+\S*$/, '') + '…' : d };
  };/*END:META*/
  const chapterUrl = (track, ch) => topicUrl(track, (NAV[track].find((c) => c[0] === ch) || [])[2]); // its first topic
  const topicUrl = (track, key) => `${ROOT}${track}/${key ? encodeURIComponent(key) + '/' : ''}`;
  // the topic in the address of a track page, '' on the track's overview
  const pathTopic = (track) => {
    const base = ROOT + track + '/', p = location.pathname.replace(/index\.html$/, '');
    return p.startsWith(base) ? decodeURIComponent(p.slice(base.length).split('/')[0] || '') : '';
  };
  // title, description and canonical address, kept in step when a page switches topics in place
  const showTopic = (track, key, name, intro) => setMeta({ ...topicMeta(track, name, intro), path: topicUrl(track, key) });
  function setMeta({ title, desc, path }) {
    if (title) document.title = title;
    const set = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el && val != null) el.setAttribute(attr, val); };
    if (desc) { set('meta[name="description"]', 'content', desc); set('meta[property="og:description"]', 'content', desc); }
    if (title) set('meta[property="og:title"]', 'content', title);
    if (path) { const u = 'https://yourtechbuddy101.com' + path; set('link[rel="canonical"]', 'href', u); set('meta[property="og:url"]', 'content', u); }
  }

  // learner progress that follows the account: topics read, solved problems, quiz ratings, company ticks
  const SYNCED = ['ytb:dsa-done', 'ytb:lld-done', 'ytb:hld-done', 'ytb:solved', 'ytb:hld-quiz', 'ytb:ai-done', 'ytb:ai-quiz'];
  const isSynced = (k) => SYNCED.includes(k) || k.startsWith('ytb:co:');
  let onSyncedSet = () => {};
  /* Progress (topics read, problems solved, quiz answers, company checklists) belongs to an account:
     signed out, nothing is shown and nothing can be ticked; a tick asks the visitor to sign in instead. */
  const progressOn = () => !authOn || !!session;
  const LS = {
    get(k, d) { if (isSynced(k) && !progressOn()) return d; try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
    set(k, v) {
      if (isSynced(k) && !progressOn()) return; // not saved; the click that tried is caught below and asks to sign in
      try { localStorage.setItem(k, JSON.stringify(v)); } catch {} if (isSynced(k)) onSyncedSet();
    },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CFG.codeRepo = CFG.codeRepo || 'ShubhiJain67/low-level-design-101'; // GitHub repo with the LLD course code
  CFG.topmate = CFG.topmate || 'https://topmate.io/shubhijain'; // where 1:1 sessions are booked

  /* ---------------- Small shared helpers (used across pages; don't copy them) ---------------- */
  const scripts = {};
  const loadScript = (src) => (scripts[src] ||= new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => { delete scripts[src]; rej(new Error('Could not load ' + src)); };
    document.head.appendChild(s);
  }));
  function b64url(str) {
    const bytes = new TextEncoder().encode(str); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  /* Name matching: links lessons, problems, patterns and code topics by their names, so nothing needs a hand-made mapping.
     match(text, candidates, keysOf) returns the candidate whose name best appears in text (or null).
     A key matches when all its meaningful words are in the text, or its words joined equal adjacent words of the text
     ("parkinglot" ~ "Parking Lot"). The longest matching key wins ("Abstract Factory" beats "Factory"). */
  const STOP = new Set('a an and the of with for in on to how what is are design designing pattern patterns example system project sample lld hld full'.split(' '));
  const words = (s) => String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w));
  function match(text, candidates, keysOf) {
    const tw = words(text), tset = new Set(tw), joins = new Set();
    for (let i = 0; i < tw.length; i++) for (let n = 1; n <= 4 && i + n <= tw.length; n++) joins.add(tw.slice(i, i + n).join(''));
    let best = null, score = 0;
    for (const c of candidates) for (const k of keysOf(c)) {
      const kw = words(k).filter((w) => !STOP.has(w));
      if (!kw.length) continue;
      const flat = kw.join('');
      if (flat.length < 3) continue;
      if ((kw.every((w) => tset.has(w)) || joins.has(flat)) && flat.length > score) { best = c; score = flat.length; }
    }
    return best;
  }

  let session = authOn ? LS.get('ytb:session', null) : null; // { token, user }
  /* Courses not launched yet: only admins see them (menu, search, home card, their pages).
     To launch one, remove its key here and from HIDDEN_COURSES in tools/build.mjs. */
  const HIDDEN_COURSES = ['ai'];
  const canSee = (course) => !HIDDEN_COURSES.includes(course) || !!(session && session.user && session.user.isAdmin);
  try { // drop an expired login so the page treats the visitor as signed out
    const exp = session && JSON.parse(atob(session.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp;
    if (session && !(exp * 1000 > Date.now())) { session = null; LS.del('ytb:session'); }
  } catch { session = null; }
  // signed out: no one's progress stays in this browser (it is saved to their account), so the next person sees none
  const dropLocalProgress = () => { try { Object.keys(localStorage).filter(isSynced).forEach((k) => localStorage.removeItem(k)); } catch {} };
  if (authOn && !session) dropLocalProgress();
  // pages hide links to unlaunched courses with [data-course="…"]; html.see-<course> shows them to admins
  HIDDEN_COURSES.forEach((c) => document.documentElement.classList.toggle('see-' + c, canSee(c)));

  /* Next pages load while you hover their link, so clicking opens them instantly. Prefetch only fetches the HTML:
     nothing runs, so pages that start something (a mock interview) are safe; admin pages are skipped. */
  try {
    if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
      const sr = document.createElement('script'); sr.type = 'speculationrules';
      sr.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/admin/*' } }, { not: { selector_matches: '[target], [download]' } }] }, eagerness: 'moderate' }] });
      document.head.appendChild(sr);
    }
  } catch {}

  /* ---------------- API ---------------- */
  async function api(path, opts = {}) {
    if (!apiOn) throw new Error('API not configured');
    const headers = { 'content-type': 'application/json', ...(opts.headers || {}) };
    if (session && session.token) headers.authorization = 'Bearer ' + session.token;
    const body = opts.body && typeof opts.body !== 'string' ? JSON.stringify(opts.body) : opts.body;
    const r = await fetch(API + path, { ...opts, headers, body });
    let data = null;
    try { data = await r.json(); } catch {}
    if (r.status === 401 && session && path !== '/api/auth/google') { clearSession(); }
    if (!r.ok) { const e = new Error((data && data.error) || 'HTTP ' + r.status); e.status = r.status; throw e; }
    return data;
  }

  /* ---------------- Courses ---------------- */
  const localCourses = () => (window.COURSES || []).map((c) => ({ ...c, id: c.slug, _local: true }));

  async function getCourses({ all = false } = {}) {
    if (apiOn) {
      try {
        const ck = 'ytb:courses:' + (all ? 'all' : 'pub') + ':' + (session ? session.user.id : 0);
        let courses = null;
        try { const c = !all && JSON.parse(sessionStorage.getItem(ck) || 'null'); if (c && Date.now() - c.at < 10 * 60e3) courses = c.v; } catch {}
        if (!courses) { courses = (await api('/api/courses' + (all ? '?all=1' : ''))).courses; if (!all) try { sessionStorage.setItem(ck, JSON.stringify({ at: Date.now(), v: courses })); } catch {} } // admin (all) always reads fresh
        // Keep any courses.js course whose slug isn't in the API yet (handy while migrating).
        const slugs = new Set(courses.map((c) => c.slug));
        return [...courses, ...localCourses().filter((c) => !slugs.has(c.slug))];
      } catch (e) { console.warn('[YTB] API courses unavailable, using courses.js', e); }
    }
    return localCourses();
  }
  async function getCourse(slug) {
    if (apiOn && slug) {
      try { return (await api('/api/courses/' + encodeURIComponent(slug))).course; }
      catch (e) { if (e.status !== 404) console.warn('[YTB] API course unavailable', e); }
    }
    const list = localCourses();
    return (slug ? list.find((c) => c.slug === slug) : list[0]) || null;
  }

  /* ---------------- Progress ---------------- */
  const localKey = (course) => 'ytb:progress:' + course.slug;
  const synced = (course) => !!session && apiOn && typeof course.id === 'number';
  let serverProgress = null;
  function fetchServerProgress() {
    if (!serverProgress) serverProgress = api('/api/progress').then((r) => r.progress).catch((e) => { serverProgress = null; throw e; });
    return serverProgress;
  }

  const progress = {
    async load(course) {
      if (synced(course)) {
        try { return new Set((await fetchServerProgress())[course.id] || []); } catch (e) { console.warn('[YTB] progress', e); }
      }
      return new Set(LS.get(localKey(course), []));
    },
    async loadAll(courses) {
      const out = {};
      let server = null;
      if (session && apiOn) { try { server = await fetchServerProgress(); } catch {} }
      for (const c of courses) {
        out[c.slug] = server && typeof c.id === 'number' ? new Set(server[c.id] || []) : new Set(LS.get(localKey(c), []));
      }
      return out;
    },
    async set(course, videoId, done) {
      const s = new Set(LS.get(localKey(course), []));
      done ? s.add(videoId) : s.delete(videoId);
      LS.set(localKey(course), [...s]);
      if (synced(course)) {
        serverProgress = null;
        try { await api('/api/progress', { method: 'POST', body: { course_id: course.id, video_id: videoId, done } }); }
        catch (e) { console.warn('[YTB] could not save progress', e); }
      }
    },
  };

  async function mergeLocalProgress() {
    const courses = await getCourses();
    const items = [];
    for (const c of courses) {
      if (typeof c.id !== 'number') continue;
      for (const v of LS.get(localKey(c), [])) items.push({ course_id: c.id, video_id: v });
    }
    if (items.length) { try { await api('/api/progress/merge', { method: 'POST', body: { items } }); } catch (e) { console.warn(e); } }
  }

  /* ---------------- Progress on every device ----------------
     Signed in: what's saved in this browser is merged with the account (union; this browser wins on a clash),
     then every later change is sent up a moment after it happens. */
  const localState = () => Object.fromEntries(Object.keys(localStorage).filter(isSynced).map((k) => [k, LS.get(k, {})]));
  let pushTimer = null, syncing = null;
  function pushState() {
    if (!session || !apiOn) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => api('/api/me/state', { method: 'PUT', body: { state: localState() } }).catch((e) => console.warn('[YTB] save progress', e)), 1200);
  }
  onSyncedSet = () => { if (!syncing) pushState(); };
  function syncState() {
    if (!session || !apiOn) return Promise.resolve();
    return (syncing ||= (async () => {
      try {
        const { state } = await api('/api/me/state');
        const local = localState(); let changedHere = false, changedThere = false;
        for (const k of new Set([...Object.keys(state || {}), ...Object.keys(local)])) {
          if (!isSynced(k)) continue;
          const a = (state || {})[k] || {}, b = local[k] || {}, merged = { ...a, ...b };
          if (JSON.stringify(merged) !== JSON.stringify(b)) { try { localStorage.setItem(k, JSON.stringify(merged)); } catch {} changedHere = true; }
          if (JSON.stringify(merged) !== JSON.stringify(a)) changedThere = true;
        }
        if (changedThere) await api('/api/me/state', { method: 'PUT', body: { state: localState() } });
        if (changedHere) window.dispatchEvent(new CustomEvent('ytb:synced')); // pages redraw with progress from other devices
      } catch (e) { console.warn('[YTB] sync progress', e); }
      finally { syncing = null; }
    })());
  }

  /* ---------------- Auth ---------------- */
  function clearSession() {
    session = null;
    LS.del('ytb:session');
    Object.keys(localStorage).filter((k) => k.startsWith('ytb:progress:')).forEach((k) => LS.del(k));
    dropLocalProgress();
  }
  function signOut() {
    clearSession();
    try { window.google && google.accounts.id.disableAutoSelect(); } catch {}
    location.reload();
  }

  let gsiPromise = null;
  function loadGsi() {
    if (window.google && google.accounts && google.accounts.id) return Promise.resolve();
    return (gsiPromise ||= new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true; s.onload = resolve; s.onerror = () => reject(new Error('Could not load Google sign-in'));
      document.head.appendChild(s);
    }));
  }
  async function onCredential(resp) {
    try {
      const r = await api('/api/auth/google', { method: 'POST', body: { credential: resp.credential, src: LS.get('ytb:src', null), first: LS.get('ytb:ft', null), last: lastTouch() } });
      session = r;
      LS.set('ytb:session', r);
      await mergeLocalProgress();
      await syncState(); // this browser's ticks and reads go to the account
      try { sessionStorage.setItem('ytb:just-signed-in', '1'); } catch {} // counted on the next page load
      location.reload();
    } catch (e) {
      alertBox('Sign-in failed: ' + e.message);
    }
  }
  // Google's button lives in an iframe; it gets a theme that reads well on our background and is redrawn on theme change.
  const gsiButtons = new Set();
  let gsiReady = false;
  /* In-app browsers (Instagram, Facebook, LinkedIn…) are blocked by Google sign-in ("disallowed_useragent").
     There, sign-in spots show how to open the page in the phone's real browser instead. */
  const UA = navigator.userAgent || '';
  const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|LinkedInApp|Snapchat|Line\/|musical_ly|BytedanceWebview|Twitter/i.test(UA);
  const ANDROID = /Android/i.test(UA);
  const appName = /Instagram/i.test(UA) ? 'Instagram' : /FBAN|FBAV|FB_IAB|FBIOS/i.test(UA) ? 'Facebook' : /LinkedIn/i.test(UA) ? 'LinkedIn' : 'this app';
  // the link to reopen in the real browser keeps an influencer's coupon, which lives in this app's storage, not in the new browser's
  const outUrl = () => { const u = new URL(location.href), c = LS.get('ytb:coupon', ''); if (c && !u.searchParams.get('coupon')) u.searchParams.set('coupon', c); return u; };
  const chromeIntent = () => { const u = outUrl(); return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(u.href)};end`; };
  function openOutsideBox() {
    return `<div class="ytb-out"><b>Open in your browser to sign in</b><p>${appName}'s built-in browser doesn't allow Google sign-in. Your page opens right where you are.</p>
      ${ANDROID ? `<a class="btn primary" href="${chromeIntent()}">Open in Chrome</a>`
        : `<ol><li>Tap <b>•••</b> at the top right</li><li>Choose <b>Open in external browser</b> (or "Open in Safari")</li></ol>`}
      <button class="btn" type="button" data-copy-link>Copy link</button></div>`;
  }
  function openOutside() {
    document.querySelector('.ytb-modal')?.remove();
    const d = document.createElement('div'); d.className = 'ytb-modal';
    d.innerHTML = `<div class="ytb-modal-box" role="dialog" aria-modal="true"><button class="x" aria-label="Close">×</button>${openOutsideBox()}</div>`;
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.x')) d.remove(); });
    document.body.appendChild(d);
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-out]')) { openOutside(); return; }
    const c = e.target.closest('[data-copy-link]'); if (!c) return;
    const done = () => { c.textContent = 'Link copied ✓'; };
    const href = outUrl().href;
    (navigator.clipboard ? navigator.clipboard.writeText(href).then(done) : Promise.reject()).catch(() => { prompt('Copy this link:', href); });
  });
  async function renderGoogleButton(el, opts = {}) {
    if (IN_APP) {
      el.innerHTML = opts.type === 'icon' || el.closest('#auth, header, .sn') ? '<button class="btn sm" type="button" data-open-out>Sign in</button>' : openOutsideBox();
      track('in-app-browser', { app: appName, page: location.pathname.replace(ROOT, '/') });
      return;
    }
    await loadGsi();
    if (!gsiReady) { google.accounts.id.initialize({ client_id: CFG.googleClientId, callback: onCredential }); gsiReady = true; }
    el.classList.add('ytb-gsi-host');
    el._gsiOpts = opts; gsiButtons.add(el);
    drawGsi(el);
  }
  function drawGsi(el) {
    if (!el.isConnected) { gsiButtons.delete(el); return; }
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';
    const inSidebar = !!el.closest('.sn');
    const mini = inSidebar && document.documentElement.classList.contains('side-mini') && matchMedia('(min-width: 901px)').matches;
    const o = { theme: dark ? 'filled_blue' : 'outline', size: 'large', shape: 'pill', text: 'signin_with', logo_alignment: 'left', ...(inSidebar && el._gsiOpts.type !== 'icon' ? (matchMedia('(min-width: 901px)').matches ? { size: 'large', width: Math.max(200, Math.min(320, Math.floor(el.getBoundingClientRect().width) || 240)) } : { size: 'medium', width: 168 }) : {}), ...el._gsiOpts, ...(mini ? { type: 'icon', shape: 'circle', size: 'medium' } : {}) };
    el.innerHTML = '';
    google.accounts.id.renderButton(el, o);
  }
  const redrawGsi = () => { if (window.google && google.accounts) gsiButtons.forEach(drawGsi); };
  window.addEventListener('ytb:theme', redrawGsi);
  window.addEventListener('ytb:sidebar', redrawGsi);

  function alertBox(msg) {
    const d = document.createElement('div');
    d.className = 'ytb-toast'; d.textContent = msg;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 5000);
  }

  /* Practice questions solved, shared by every page: keyed by the LeetCode slug when there is one.
     YTB.solved.key(url) → key, .has(key), .set(key, on). */
  const SOLVED = 'ytb:solved';
  const solved = {
    key: (url) => { const m = /leetcode\.com\/problems\/([\w-]+)/.exec(url || ''); return m ? 'lc:' + m[1] : url ? 'u:' + url : ''; },
    all: () => LS.get(SOLVED, {}),
    has: (k) => !!(k && LS.get(SOLVED, {})[k]),
    set: (k, on) => { if (!k) return; const s = LS.get(SOLVED, {}); if (on) s[k] = Date.now(); else delete s[k]; LS.set(SOLVED, s); if (on) nudgeSignIn(); },
  };

  /* Signed-out readers can learn freely; the first time they tick something off, offer to keep it on their account.
     Shown once per browser. */
  function nudgeSignIn() {
    if (authOn && !session) return; // signed out, a tick is not saved at all: LS.set opened the sign-in box instead
    if (session || LS.get('ytb:nudged', false)) { askPush(); return; }
    if (!authOn || document.querySelector('.ytb-nudge')) return;
    LS.set('ytb:nudged', true);
    const d = document.createElement('div');
    d.className = 'ytb-nudge'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Keep your progress');
    d.innerHTML = `<button class="x" aria-label="Close">×</button><b>Nice, that's saved in this browser</b><p>Sign in to keep your progress on every device and get a free mock interview.</p><div class="g"></div>`;
    document.body.appendChild(d);
    d.querySelector('.x').onclick = () => d.remove();
    renderGoogleButton(d.querySelector('.g'), { size: 'medium' }).catch(() => d.querySelector('.g').remove());
    track('sign-in-nudge', { page: location.pathname.replace(ROOT, '/') });
  }

  /* ---------------- Notifications: 🔔 bell listing new videos + browser pop-ups (per device, on/off) ----------------
     The bell works for everyone (it only reads /api/notifications). Pop-ups need permission once per browser;
     they come through /sw.js, and the 🔔 panel is where people turn them on or off. */
  const NSEEN = 'ytb:notif-seen';
  let notifs = null;
  async function loadNotifs() {
    if (!apiOn) return [];
    if (notifs) return notifs;
    try { const c = JSON.parse(sessionStorage.getItem('ytb:notifs') || 'null'); if (c && Date.now() - c.at < 5 * 60e3) return (notifs = c.v); } catch {}
    try { notifs = (await api('/api/notifications')).items || []; } catch { notifs = []; }
    try { sessionStorage.setItem('ytb:notifs', JSON.stringify({ at: Date.now(), v: notifs })); } catch {}
    return notifs;
  }
  // first visit on this browser: what's already there isn't "new"
  function seenId(items) { let s = LS.get(NSEEN, null); if (s === null) { s = items.length ? items[0].id : 0; LS.set(NSEEN, s); } return s; }
  function paintBell() {
    const b = document.querySelector('.ytb-bell'); if (!b || !notifs) return;
    const n = notifs.filter((i) => i.id > seenId(notifs)).length, dot = b.querySelector('.dot');
    dot.hidden = !n; dot.textContent = n > 9 ? '9+' : n;
    b.setAttribute('aria-label', n ? `Notifications: ${n} new video${n === 1 ? '' : 's'}` : 'Notifications');
  }
  function mountBell() {
    if (!apiOn || document.querySelector('.ytb-bell')) return;
    const b = document.createElement('button');
    b.className = 'theme-toggle ytb-bell'; b.title = 'New videos'; b.setAttribute('aria-label', 'Notifications'); b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = `${icon('bell')}<span class="dot" hidden></span>`;
    const t = document.querySelector('.theme-toggle:not(.ytb-bell)');
    if (t) t.parentNode.insertBefore(b, t); else document.querySelector('header')?.appendChild(b);
    b.addEventListener('click', (e) => { e.stopPropagation(); document.querySelector('.ytb-npanel') ? closeBell() : openBell(b); });
    loadNotifs().then(paintBell);
  }
  const agoText = (t) => { const m = Math.max(1, Math.floor((Date.now() / 1000 - t) / 60)); return m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : m < 2880 ? 'yesterday' : `${Math.floor(m / 1440)} days ago`; };
  async function openBell(btn) {
    const items = await loadNotifs(), seen = seenId(items);
    const d = document.createElement('div');
    d.className = 'ytb-npanel'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'New videos');
    const link = (u) => (/^\//.test(u) ? ROOT + u.slice(1) : u);
    d.innerHTML = `<div class="np-h"><b>New videos</b><button class="x" aria-label="Close">×</button></div>
      <div class="np-list">${items.length ? items.slice(0, 12).map((i) => `<a class="np-it ${i.id > seen ? 'new' : ''}" href="${esc(link(i.url))}">
        ${i.image ? `<img src="${esc(i.image)}" alt="" loading="lazy">` : `<span class="np-ic">${icon('play')}</span>`}
        <span><b>${esc(i.title)}</b>${i.body ? `<span>${esc(i.body)}</span>` : ''}<small>${agoText(i.at)}</small></span></a>`).join('')
        : '<p class="np-empty">No new videos yet. When one goes live it shows up here.</p>'}</div>
      <div class="np-push"><div><b>Pop-up when a new video is out</b><span class="np-st">Checking…</span></div><button class="np-sw" role="switch" aria-checked="false" disabled aria-label="Pop-up notifications on this device"><i></i></button></div>`;
    document.body.appendChild(d);
    const r = btn.getBoundingClientRect();
    if (innerWidth > 640) { d.style.top = Math.min(r.bottom + 8, innerHeight - 420) + 'px'; d.style.left = Math.max(12, Math.min(r.left, innerWidth - 372)) + 'px'; if (r.top > innerHeight / 2) { d.style.top = 'auto'; d.style.bottom = (innerHeight - r.top + 8) + 'px'; } }
    if (items.length) { LS.set(NSEEN, items[0].id); paintBell(); }
    d.querySelector('.x').onclick = closeBell;
    d.addEventListener('click', (e) => e.stopPropagation());
    paintPush(d);
    d.querySelector('.np-sw').onclick = async (e) => {
      const sw = e.currentTarget; sw.disabled = true;
      try { (await pushState()) === 'on' ? await pushOff() : await pushOn(); } catch (err) { d.querySelector('.np-st').textContent = err.message || 'That did not work. Try again.'; }
      paintPush(d);
    };
    setTimeout(() => document.addEventListener('click', closeBell, { once: true }), 0);
    document.addEventListener('keydown', escBell);
  }
  function escBell(e) { if (e.key === 'Escape') closeBell(); }
  function closeBell() { document.querySelector('.ytb-npanel')?.remove(); document.removeEventListener('keydown', escBell); }

  // browser pop-ups
  const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const iosBrowser = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone;
  async function pushState() {
    if (iosBrowser() && !pushSupported()) return 'ios';
    if (!pushSupported()) return 'unsupported';
    if (Notification.permission === 'denied') return 'blocked';
    const reg = await navigator.serviceWorker.getRegistration(ROOT || './');
    const sub = reg && (await reg.pushManager.getSubscription());
    return sub ? 'on' : 'off';
  }
  async function paintPush(panel) {
    const st = panel.querySelector('.np-st'), sw = panel.querySelector('.np-sw');
    const s = await pushState();
    const text = {
      on: 'On for this device. Turn it off any time here.',
      off: 'Off. Turn it on to get a pop-up on this device, even when the site is closed.',
      blocked: 'Blocked in your browser settings. Allow notifications for this site there, then come back.',
      ios: 'On iPhone: tap Share → Add to Home Screen, open the site from there, then turn this on.',
      unsupported: "This browser can't show pop-ups. The 🔔 still lists every new video.",
    }[s];
    st.textContent = text; sw.setAttribute('aria-checked', String(s === 'on')); sw.classList.toggle('on', s === 'on');
    sw.disabled = !(s === 'on' || s === 'off');
  }
  const u8 = (b64) => { const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4)); return Uint8Array.from(s, (c) => c.charCodeAt(0)); };
  async function pushOn() {
    const { key } = await api('/api/push/key');
    if (!key) throw new Error('Pop-ups are not set up on the site yet.');
    const reg = await navigator.serviceWorker.register(`${ROOT}sw.js?api=${encodeURIComponent(API)}`);
    await navigator.serviceWorker.ready;
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return;
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(key) });
    await api('/api/push/subscribe', { method: 'POST', body: { subscription: sub.toJSON() } });
    LS.set('ytb:push-asked', true);
    track('push-on', { page: location.pathname.replace(ROOT, '/') });
  }
  async function pushOff() {
    const reg = await navigator.serviceWorker.getRegistration(ROOT || './');
    const sub = reg && (await reg.pushManager.getSubscription());
    if (sub) { await api('/api/push/unsubscribe', { method: 'POST', body: { endpoint: sub.endpoint } }).catch(() => {}); await sub.unsubscribe(); }
    track('push-off', { page: location.pathname.replace(ROOT, '/') });
  }
  // asked once per browser, at a good moment (after finishing a topic), never on page load
  async function askPush() {
    if (!apiOn || LS.get('ytb:push-asked', false) || document.querySelector('.ytb-nudge') || (await pushState()) !== 'off' || Notification.permission !== 'default') return;
    if (!oneNote('push')) return; // asked on a later visit instead
    LS.set('ytb:push-asked', true);
    const d = document.createElement('div');
    d.className = 'ytb-nudge'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'New video pop-ups');
    d.innerHTML = `<button class="x" aria-label="Close">×</button><b>Want a pop-up when the next video is out?</b><p>One small notification per new video. Turn it off any time from the 🔔.</p>
      <div class="np-btns"><button class="btn primary sm" data-on>Turn on</button><button class="btn sm" data-no>Not now</button></div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    d.querySelector('.x').onclick = close; d.querySelector('[data-no]').onclick = close;
    d.querySelector('[data-on]').onclick = async (e) => { e.target.disabled = true; try { await pushOn(); } catch {} close(); };
    track('push-ask', { page: location.pathname.replace(ROOT, '/') });
  }

  /* "Book a 1:1" strip used on several pages: YTB.bookStrip({ title, text, cta }) */
  function bookStrip({ title = 'Talk it through 1:1', text = 'Book a video session for mock interviews, resume reviews or career guidance.', cta = 'Book on Topmate' } = {}) {
    return `<div class="panel book-strip"><span class="ic">${icon('plan')}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div><span class="sp"></span><a class="btn" href="${esc(CFG.topmate)}" target="_blank" rel="noopener">${esc(cta)} ↗</a></div>`;
  }

  /* ---------- 1:1 sessions (prices from config.js) ---------- */
  const SESS = CFG.sessions || [];
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const sess = (key) => SESS.find((s) => s.key === key) || null;
  const fromPrice = () => (SESS.length ? inr(Math.min(...SESS.map((s) => s.price))) : '');
  const sessMeta = (s) => [s.mins ? `${s.mins} min video call` : s.reply, inr(s.price)].filter(Boolean).join(' · ');
  /* one paid suggestion, shown where someone has just felt the need for it */
  function offer(key, { title, text, compact = false } = {}) {
    const s = sess(key); if (!s && !title) return '';
    const label = s ? `Book · ${inr(s.price)}` : 'Book a 1:1';
    return `<div class="offer ${compact ? 'compact' : ''}"><div class="offer-t"><b>${esc(title || s.title)}</b>${text ? `<p>${esc(text)}</p>` : ''}${s ? `<small>${esc(sessMeta(s))}</small>` : ''}</div>
      <a class="btn primary" href="${esc(CFG.topmate)}" target="_blank" rel="noopener">${label} ↗</a></div>`;
  }
  /* who's teaching + what you can book (homepage) */
  function aboutBlock() {
    const a = CFG.about || {}, t = CFG.testimonials || [];
    const pic = a.photo ? `${ROOT}${a.photo}` : `${ROOT}assets/logo.png`;
    const list = ['mock-lld', 'mock-dsa', 'resume-live', 'question'].map(sess).filter(Boolean);
    return `<section class="about panel">
      <div class="about-me"><img src="${esc(pic)}" alt="" width="64" height="64"><div><b>${esc(a.name || 'YourTechBuddy')}</b><span>${esc(a.role || '')}</span></div></div>
      <p class="about-line">${esc(a.line || '')}</p>
      ${t.length ? `<div class="about-q">${t.slice(0, 2).map((q) => `<figure><blockquote>“${esc(q.text)}”</blockquote><figcaption>${esc(q.name)}${q.role ? `, ${esc(q.role)}` : ''}</figcaption></figure>`).join('')}</div>` : ''}
      <ul class="about-s">${list.map((s) => `<li><span>${esc(s.title)}</span><em>${esc(sessMeta(s))}</em></li>`).join('')}</ul>
      <div class="about-a"><a class="btn primary" href="${esc(CFG.topmate)}" target="_blank" rel="noopener">Book a 1:1 ↗</a><span>Sessions from ${fromPrice()}</span></div>
      <p class="about-pass">Would rather practise on your own? The Premium package is ${nowPrice()} for a whole year, less than half of one ${inr(Math.max(...list.map((x) => x.price)))} mock interview. <a href="${ROOT}#plans">See what's in it</a></p>
    </section>`;
  }

  /* Header auth area: Sign-in button, or avatar menu (My courses / Admin / Sign out). */
  function renderAuth(el) {
    if (!el || !authOn) return;
    if (!session) {
      el.innerHTML = '<div class="ytb-gsi"></div>';
      const small = window.matchMedia('(max-width: 600px)').matches;
      renderGoogleButton(el.firstChild, small ? { type: 'icon', shape: 'circle', size: 'medium' } : {}).catch((e) => console.warn(e));
      return;
    }
    const u = session.user;
    const avatar = u.picture
      ? `<img src="${esc(u.picture)}" alt="" referrerpolicy="no-referrer">`
      : `<span>${esc((u.name || u.email || '?')[0].toUpperCase())}</span>`;
    el.innerHTML = `
      <div class="ytb-user">
        <button class="ytb-avatar" aria-label="Account menu">${avatar}</button>
        <div class="ytb-menu" hidden>
          <div class="ytb-who"><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div>
          <a href="${ROOT}me/">📚 My courses</a>
          <a href="${ROOT}practice/">🧪 Mock interviews</a>
          ${u.isAdmin ? `<a href="${ROOT}admin/people.html">👥 People</a><a href="${ROOT}admin/coupons.html">🏷 Coupons</a><a href="${ROOT}admin/">🛠 Admin</a><a href="${ROOT}admin/problems.html">🧩 Practice problems</a><a href="${ROOT}ideas/">💡 Ideas</a>` : ''}
          <button data-signout>Sign out</button>
        </div>
      </div>`;
    const menu = el.querySelector('.ytb-menu');
    el.querySelector('.ytb-avatar').addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; });
    document.addEventListener('click', () => (menu.hidden = true));
    el.querySelector('[data-signout]').addEventListener('click', signOut);
  }

  /* Styles for the auth bits (so every page gets them, including the Playground). */
  let css = `
    .ytb-user{position:relative}
    .ytb-avatar{width:34px;height:34px;border-radius:50%;border:1px solid var(--border);background:var(--panel2);padding:0;cursor:pointer;overflow:hidden;display:grid;place-items:center;color:var(--text);font-weight:600}
    .ytb-avatar img{width:100%;height:100%;object-fit:cover}
    .ytb-menu{position:absolute;right:0;top:42px;min-width:220px;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:6px;box-shadow:0 10px 30px rgba(0,0,0,.4);z-index:50}
    .ytb-menu a,.ytb-menu button{display:block;width:100%;text-align:left;padding:8px 10px;border-radius:7px;color:var(--text);text-decoration:none;background:none;border:0;font:inherit;font-size:14px;cursor:pointer}
    .ytb-menu a:hover,.ytb-menu button:hover{background:var(--panel2)}
    .ytb-who{padding:8px 10px 10px;border-bottom:1px solid var(--border);margin-bottom:4px}
    .ytb-who b{display:block;font-size:14px}.ytb-who small{color:var(--muted);font-size:12px}
    .ytb-gsi{min-height:32px;display:flex;align-items:center}
    /* stop dark mode painting a white box behind Google's sign-in iframe */
    .ytb-gsi-host,.ytb-gsi-host iframe,iframe[src*="accounts.google.com/gsi"]{color-scheme:light;background:transparent!important}
    .ytb-gsi-host{border-radius:99px;overflow:hidden;max-width:100%}
    body.shell .sn-row .ytb-menu{top:auto;bottom:44px;left:0;right:auto}
    body.shell .sn-row .ytb-user{display:flex}
    @media (max-width:900px){body.shell .sn-row .ytb-menu{bottom:auto;top:44px;left:auto;right:0}}
    .ytb-modal{position:fixed;inset:0;z-index:120;background:rgba(10,14,20,.55);display:grid;place-items:center;padding:16px}
    .ytb-modal-box{position:relative;width:min(440px,100%);background:var(--panel);border:1px solid var(--border);border-radius:var(--r);padding:26px 24px;box-shadow:0 20px 50px rgba(0,0,0,.3);text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}
    .ytb-modal-box h2{margin:0;font:700 20px var(--sans)}.ytb-modal-box p{margin:0 0 6px;color:var(--muted);font-size:14.5px;line-height:1.5}
    .ytb-modal-box .x{position:absolute;top:10px;right:12px;border:0;background:none;color:var(--muted);font-size:22px;cursor:pointer;line-height:1}
    .ytb-modal-box.welcome{text-align:left;align-items:stretch}
    .ytb-modal-box .wl{display:block;padding:12px 14px;border:1px solid var(--border);border-radius:10px;color:var(--text);text-decoration:none}
    .ytb-modal-box .wl:hover{border-color:var(--accent)}.ytb-modal-box .wl b{display:block;font-size:15px}.ytb-modal-box .wl span{font-size:13px;color:var(--muted)}
    .ytb-cbar{display:flex;align-items:center;gap:12px;margin:0 0 18px;padding:10px 14px;border:1px solid var(--accent);background:var(--accent-soft);border-radius:10px;font-size:14px;line-height:1.45}
    .ytb-cbar span{flex:1}.ytb-cbar s{color:var(--muted)}.ytb-cbar .x{border:0;background:none;color:var(--muted);font-size:20px;cursor:pointer;line-height:1}
    .pw .pw-cmsg b{font-family:var(--mono);color:var(--accent)}
    .ytb-sbar{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:94;display:flex;align-items:center;gap:12px;flex-wrap:wrap;width:max-content;max-width:min(860px,calc(100vw - 32px));padding:10px 12px 10px 16px;background:var(--panel);border:2px solid var(--accent);border-radius:14px;box-shadow:0 14px 36px rgba(0,0,0,.25);font-size:14px}
    body.shell .ytb-sbar{left:calc(50% + var(--side-w,240px) / 2)}
    .ytb-sbar s{color:var(--muted)} .ytb-sbar .sb-p{font-size:16px}
    .ytb-sbar .sb-l{color:var(--muted)} .ytb-sbar .sb-l b{font-family:var(--mono);color:var(--accent);font-variant-numeric:tabular-nums}
    .ytb-sbar .sb-min{border:1px solid var(--border);background:var(--panel);color:var(--muted);width:26px;height:26px;border-radius:7px;cursor:pointer;line-height:1;position:relative}
    .ytb-sbar .sb-min::after{content:'';position:absolute;inset:-9px}
    .ytb-sbar .sb-s,.ytb-sbar .sb-l2,.ytb-sbar .sb-short{display:none}
    .ytb-sbar .sb-l2 b{font-family:var(--mono);color:var(--accent)}
    body.has-sbar{padding-bottom:84px}
    .ytb-sbar.mini .sb-t,.ytb-sbar.mini .btn{display:none}
    .ytb-sbar.mini{left:auto;right:18px;transform:none;padding:8px 10px 8px 14px}
    @media (max-width:900px){.ytb-sbar,body.shell .ytb-sbar{left:12px;right:12px;transform:none;bottom:72px;max-width:none;width:auto;gap:6px 10px}.ytb-sbar .sb-t{flex:1 1 100%}.ytb-sbar.mini{left:auto}.ytb-sbar.mini .sb-l{flex:none}}
    @media (max-width:900px){ /* phones and tablets: one slim row above the tab bar (two rows covered too much of the page) */
      .ytb-sbar,body.shell .ytb-sbar{flex-wrap:nowrap;gap:8px;padding:6px 6px 6px 12px;border-width:1.5px;border-radius:12px;bottom:70px;font-size:13.5px}
      .ytb-sbar .sb-t,.ytb-sbar .sb-l,.ytb-sbar .sb-full{display:none!important}
      .ytb-sbar .sb-s,.ytb-sbar .sb-l2,.ytb-sbar .sb-short{display:inline}
      .ytb-sbar .sb-l2{flex:1;white-space:nowrap;color:var(--muted)}
      .ytb-sbar .btn{padding:6px 14px}
      .ytb-sbar .sb-min{width:30px;height:30px}
      .ytb-sbar.mini{left:auto;right:12px}
      .ytb-sbar.mini .sb-s{display:none}
      body.shell.has-sbar{padding-bottom:116px}
    }
    .pw-sale{display:block;font-size:13.5px;font-weight:600;color:var(--accent)} .pw-sale b{font-family:var(--mono)}
    .ytb-bell{position:relative}
    .ytb-bell .dot{position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#e5484d;color:#fff;font:700 10.5px/17px var(--sans);text-align:center;border:2px solid var(--panel)}
    .ytb-npanel{position:fixed;z-index:130;width:360px;max-height:min(520px,calc(100vh - 24px));display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--border);border-radius:var(--r);box-shadow:0 18px 44px rgba(0,0,0,.28);overflow:hidden}
    .ytb-npanel .np-h{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--border);font-size:15px}
    .ytb-npanel .x{border:0;background:none;color:var(--muted);font-size:22px;cursor:pointer;line-height:1}
    .ytb-npanel .np-list{overflow:auto;flex:1}
    .np-it{display:flex;gap:10px;padding:10px 14px;border-bottom:1px solid var(--border);color:var(--text);text-decoration:none;font-size:13.5px;line-height:1.4}
    .np-it:hover{background:var(--panel2)} .np-it.new{background:var(--accent-soft)}
    .np-it img,.np-it .np-ic{flex:none;width:88px;height:50px;border-radius:6px;object-fit:cover;background:var(--panel2);display:grid;place-items:center;color:var(--muted)}
    .np-it .np-ic svg{width:20px;height:20px}
    .np-it > span{display:flex;flex-direction:column;gap:2px;min-width:0} .np-it b{font-size:14px} .np-it small{color:var(--muted);font-size:12px}
    .np-empty{margin:0;padding:18px 14px;color:var(--muted);font-size:14px}
    .np-push{display:flex;align-items:center;gap:12px;padding:12px 14px;border-top:1px solid var(--border);background:var(--panel2)}
    .np-push > div{flex:1;display:flex;flex-direction:column;gap:2px;font-size:13.5px} .np-push .np-st{color:var(--muted);font-size:12.5px;line-height:1.4}
    .np-sw{flex:none;width:44px;height:26px;border-radius:99px;border:0;background:var(--border-strong);position:relative;cursor:pointer;padding:0}
    .np-sw i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}
    .np-sw.on{background:var(--ok)} .np-sw.on i{left:21px} .np-sw:disabled{opacity:.5;cursor:default}
    .ytb-nudge .np-btns{display:flex;gap:8px}
    @media (max-width:640px){.ytb-npanel{left:8px;right:8px;top:62px;width:auto;max-height:calc(100vh - 150px)}}
    .ytb-nudge{position:fixed;right:20px;bottom:20px;z-index:90;width:min(340px,calc(100vw - 32px));background:var(--panel);border:1px solid var(--border);border-radius:var(--r);box-shadow:0 12px 32px rgba(0,0,0,.22);padding:16px 18px;font-size:14px}
    .ytb-nudge b{display:block;padding-right:22px}.ytb-nudge p{margin:6px 0 12px;color:var(--muted);line-height:1.45}
    .ytb-nudge .x{position:absolute;top:8px;right:10px;border:0;background:none;color:var(--muted);font-size:20px;cursor:pointer;line-height:1}
    @media (max-width:900px){.ytb-nudge{right:16px;bottom:76px}}
    .ytb-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--panel);border:1px solid var(--border);color:var(--text);box-shadow:0 8px 24px rgba(0,0,0,.25);padding:10px 16px;border-radius:8px;z-index:100;font-size:14px}`;
  css += `
    .theme-toggle{width:34px;height:34px;border-radius:50%;border:1px solid var(--border);background:var(--panel2);color:var(--text);cursor:pointer;display:grid;place-items:center;padding:0;flex:none}
    .theme-toggle:hover{border-color:var(--accent)}
    .theme-toggle svg{width:17px;height:17px}`;
  // section overview pages (DSA, Low level design): chapter cards with progress
  css += `
    .ov-top{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:18px 20px;margin-bottom:18px}
    .ov-top .ov-p{flex:1;min-width:220px}
    .ov-top b{font-size:15px} .ov-top small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
    .ov-bar{height:8px;border-radius:99px;background:var(--panel2);overflow:hidden;margin-top:10px;max-width:420px}
    .ov-bar i{display:block;height:100%;background:var(--ok);border-radius:99px}
    .ov-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}
    .ov-card{display:flex;flex-direction:column;gap:8px;padding:16px 18px;border:1px solid var(--border);border-radius:var(--r,10px);background:var(--panel);color:var(--text);text-decoration:none;transition:border-color .12s}
    .ov-card:hover{border-color:var(--accent)}
    .ov-card .ov-h{display:flex;align-items:baseline;gap:10px} .ov-card .ov-h b{font-size:16px;flex:1} .ov-card .ov-h span{font:500 12.5px var(--mono);color:var(--muted)}
    .ov-card p{margin:0;font-size:14px;line-height:1.5;color:var(--muted)}
    .ov-card ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:4px 6px}
    .ov-card li{font-size:12.5px;padding:2px 8px;border-radius:99px;background:var(--panel2);color:var(--text)}
    .ov-card li.d{background:color-mix(in srgb,var(--ok) 16%,var(--panel));} .ov-card li.l{color:var(--muted)}
    .ov-card .ov-f{display:flex;align-items:center;gap:8px;margin-top:auto;padding-top:6px;font-size:12.5px;color:var(--muted)}
    .ov-card .ov-f .ov-bar{flex:1;margin:0;height:6px}
    .ov-card.extra{border-style:dashed;background:var(--panel2)}`;
  // the Premium pass paywall, shared by courses, notes, company checklists and mock interviews
  css += `
    .pw{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:28px 22px;border:1.5px solid var(--accent);border-radius:var(--r,10px);background:var(--accent-soft)}
    .pw h3{margin:0;font-size:19px;line-height:1.35;max-width:36ch} .pw p{margin:0;max-width:52ch;line-height:1.55;color:var(--muted);font-size:14.5px}
    .pw ul{margin:4px 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 22px;text-align:left;font-size:14px;color:var(--text);max-width:640px;width:100%}
    .pw ul li{position:relative;padding-left:22px;line-height:1.45}
    .pw ul li::before{content:"✓";position:absolute;left:0;top:0;color:var(--ok);font-weight:700}
    @media (max-width:640px){ .pw{padding:20px 16px;gap:10px} .pw h3{font-size:17px} .pw ul{grid-template-columns:1fr;gap:6px} .pw .pw-price{font-size:26px} }
    .pw .pw-sub{font-weight:600;color:var(--accent)} .pw .pw-price{font:700 30px var(--sans)} .pw .pw-price small{font-size:14px;font-weight:500;color:var(--muted)}
    .pw .pw-cpn{display:flex;flex-direction:column;align-items:center;gap:6px}
    .pw .pw-cpn form{display:flex;gap:6px} .pw .pw-cpn input{padding:7px 10px;border:1px solid var(--border-strong,var(--border));border-radius:6px;background:var(--bg);color:var(--text);font:500 14px var(--mono);text-transform:uppercase;width:170px}
    .pw .pw-link{background:none;border:0;padding:10px 4px;color:var(--accent);font:inherit;font-size:13.5px;text-decoration:underline;cursor:pointer}
    .pw .fine{font-size:12.5px;color:var(--muted)} .pw .fine a{color:inherit} .pw .pw-try{font-size:13.5px;color:var(--text)} .pw .pw-try a{color:var(--accent);font-weight:600}
    .pw .pw-msg:empty{display:none}
    .pw.pw-c{flex-direction:row;align-items:flex-start;text-align:left;gap:28px;padding:22px 24px;border-width:1px;background:var(--panel)}
    .pw-c .pw-c-l{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px} .pw-c h3{font-size:17px;max-width:none}
    .pw-c .pw-c-r{flex:none;width:250px;display:flex;flex-direction:column;align-items:stretch;gap:8px}
    .pw-c .pw-price{font-size:26px} .pw-c .pw-cpn{align-items:flex-start} .pw-c .pw-link{padding:2px 0}
    .pw-c .pw-cpn,.pw-c .pw-cpn form{width:100%} .pw-c .pw-cpn input{flex:1;min-width:0} .pw-c .pw-recap{line-height:1.45}
    .pw-more summary{cursor:pointer;color:var(--accent);font-size:14px;font-weight:600;width:max-content}
    .pw-more ul{margin-top:10px;grid-template-columns:1fr;max-width:none}
    @media (max-width:640px){ .pw.pw-c{flex-direction:column;gap:16px;padding:18px 16px} .pw-c .pw-c-r{width:100%} }`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------------- Light / dark theme ---------------- */
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const getTheme = () => document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  function setTheme(t, save = true) {
    document.documentElement.setAttribute('data-theme', t);
    if (save) { try { localStorage.setItem('ytb:theme', t); } catch {} }
    document.querySelectorAll('.theme-toggle').forEach(paintToggle);
    window.dispatchEvent(new CustomEvent('ytb:theme', { detail: t }));
  }
  function paintToggle(btn) {
    const light = getTheme() === 'light';
    btn.innerHTML = light ? MOON : SUN;
    btn.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    btn.setAttribute('aria-label', btn.title);
  }
  function mountThemeToggle() {
    if (document.querySelector('.theme-toggle')) return;
    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    paintToggle(btn);
    btn.addEventListener('click', () => setTheme(getTheme() === 'light' ? 'dark' : 'light'));
    const auth = document.getElementById('auth');
    const header = document.querySelector('header');
    if (auth) auth.parentNode.insertBefore(btn, auth);
    else if (header) header.appendChild(btn);
  }
  // Follow the system setting until the visitor picks a theme themselves.
  try {
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      let saved = null; try { saved = localStorage.getItem('ytb:theme'); } catch {}
      if (!saved) setTheme(e.matches ? 'light' : 'dark', false);
    });
  } catch {}


  /* ---------------- App shell: sidebar, mobile tab bar, command palette ---------------- */
  const IC = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    courses: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    practice: '<path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    plan: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="m8.5 15 2.2 2.2 4.8-4.8"/>',
    idea: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    admin: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    puzzle: '<path d="M4 7h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 0-4 0H4v-3a2 2 0 1 0 0-4z"/>',
    chev: '<path d="m15 18-6-6 6-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    play: '<path d="m7 4 13 8-13 8z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    pattern: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="8.5" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m10 11-2 2 2 2M14 11l2 2-2 2"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    bars: '<path d="M5 20V12M10 20V6M15 20v-9M20 20V3"/>',
    spark: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  };
  /* search: every typed word must match, exactly or with a small typo ("djikstra", "singelton"); best matches first */
  function editWithin(a, b, max) { // Levenshtein distance <= max, with an early exit
    if (Math.abs(a.length - b.length) > max) return false;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); low = Math.min(low, cur[j]); }
      if (low > max) return false; prev = cur;
    }
    return prev[b.length] <= max;
  }
  function searchRank(all, words) {
    const out = [];
    all.forEach((x, idx) => {
      const t = x.t.toLowerCase(), hay = (x.t + ' ' + (x.s || '') + ' ' + x.g).toLowerCase();
      const toks = x._toks || (x._toks = hay.split(/[^a-z0-9+#]+/).filter(Boolean));
      let score = 0;
      for (const w of words) {
        if (t.includes(w)) score += t.startsWith(w) ? 6 : 4;
        else if (hay.includes(w)) score += 2;
        else if (w.length >= 4 && toks.some((k) => k.length >= 3 && (editWithin(w, k, w.length >= 7 ? 2 : 1) || (k.length > w.length && editWithin(w, k.slice(0, w.length), 1))))) score += 1;
        else return; // every word has to match something
      }
      out.push([score, idx, x]);
    });
    return out.sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((r) => r[2]);
  }
  function remember(x) { // the last 5 places opened from search, shown when the box is empty
    const r = LS.get('ytb:cmdk-recent', []).filter((y) => y.u !== x.u);
    LS.set('ytb:cmdk-recent', [{ t: x.t, s: x.s, u: x.u, ic: x.ic }, ...r].slice(0, 5));
  }
  const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;
  const here = location.pathname.replace(/index\.html$/, '');
  const trackParam = new URLSearchParams(location.search).get('track');
  function isOn(path) {
    const full = ROOT + path;
    if (path === '') return here === ROOT;
    return here.startsWith(full);
  }
  function buildShell() {
    const header = document.querySelector('body > header');
    if (!header || document.body.dataset.shell === 'off') return;
    // keyboard users: one Tab press jumps past the sidebar to the page itself
    const mainEl = document.querySelector('main');
    if (mainEl && !document.querySelector('.skip-link')) {
      if (!mainEl.id) mainEl.id = document.getElementById('main') ? 'page-main' : 'main'; // never take an id the page already uses (resume has a #main panel)
      if (!mainEl.hasAttribute('tabindex')) mainEl.setAttribute('tabindex', '-1');
      document.body.insertAdjacentHTML('afterbegin', `<a class="skip-link" href="#${mainEl.id}">Skip to content</a>`);
    }
    const admin = !!(session && session.user && session.user.isAdmin);
    const item = (path, label, ic, extra = '') => `<a class="sn-item ${isOn(path) ? 'on' : ''}" href="${ROOT}${path}" title="${label}">${icon(ic)}<span>${label}</span>${extra}</a>`;
    const pr = isOn('practice/');
    const qs = new URLSearchParams(location.search);
    const courseOn = (slug) => here === ROOT + 'courses/watch.html' && qs.get('c') === slug;
    const kid = (href, label, on) => `<a class="sn-item sn-sub ${on ? 'on' : ''}" href="${ROOT}${href}">${label}</a>`;
    const chapters = (track, alsoOn = () => false) => NAV[track].map(([k, title, first]) =>
      kid(`${track}/${first}/`, esc(title), (isOn(track + '/') && document.body.dataset.ch === k) || alsoOn(k))).join('');
    // Topic sections: each has its own learning resources and mock interviews. Add a topic here.
    const SECTIONS = [
      // each track lists its chapters; a chapter opens its first topic. The page marks the chapter you're in (body data-ch).
      { key: 'dsa', label: 'DSA', short: 'DSA', full: 'Data structures & algorithms', ic: 'bars', href: 'dsa/', course: 'dsa', on: () => isOn('dsa/'), kids: () => chapters('dsa') + sub('dsa', 'Mock interviews') },
      { key: 'lld', label: 'Low level design', short: 'LLD', full: 'Low level design', ic: 'layers', href: 'lld/', course: 'lld', on: () => isOn('lld/'),
        kids: () => chapters('lld', (k) => k === 'patterns' && isOn('patterns/')) },
      { key: 'hld', label: 'System design', short: 'HLD', full: 'System design (high level design)', ic: 'server', href: 'hld/', course: 'hld', on: () => isOn('hld/'),
        kids: () => chapters('hld') + sub('hld', 'Mock interviews') },
      { key: 'ai', label: 'GenAI & agents', short: 'AI', full: 'GenAI engineering: LLMs, RAG and agents', ic: 'spark', href: 'ai/', course: 'ai', on: () => isOn('ai/'),
        kids: () => chapters('ai') },
    ].filter((s) => canSee(s.course));
    // only the track you're in is expanded, so the sidebar stays short; the arrow opens another one for a peek
    const section = (s) => {
      const kids = s.kids();
      const on = /class="[^"]*\bon\b/.test(kids) || courseOn(s.course) || (pr && trackParam === s.key) || (s.on && s.on());
      const secOpen = { [s.key]: !!on };
      // the DSA overview already shows every chapter as a roadmap, so the sidebar doesn't list all 20 again
      if (s.key === 'dsa' && here === ROOT + 'dsa/' && !qs.get('c') && !qs.get('t')) secOpen.dsa = false;
      return `<div class="sn-sec ${secOpen[s.key] !== false ? 'open' : ''} ${on ? 'has-on' : ''}" data-sec="${s.key}">
        <div class="sn-grp-row"><a class="sn-item sn-sec-a ${s.on && s.on() && !/class="[^"]*\bon\b/.test(kids) && here === ROOT + s.href && location.search.length < 2 ? 'on' : ''}" href="${ROOT}${s.href}" title="${s.full}">${icon(s.ic)}<span>${s.label}</span></a>
          <button class="sn-grp-tog" data-sec-toggle="${s.key}" aria-label="Show ${s.label}" aria-expanded="${secOpen[s.key] !== false}">${icon('chev')}</button></div>
        <div class="sn-kids">${kids}</div></div>`;
    };
    // mock interviews: the problem list lives on the interview pages themselves, not in the sidebar
    const sub = (t, label) => kid(`practice/?track=${t}`, label, pr && trackParam === t);
    const sn = document.createElement('div');
    sn.className = 'sn';
    sn.innerHTML = `
      <div class="sn-top"><a class="sn-brand" href="${ROOT}" title="YourTechBuddy"><img class="sn-logo" src="${ROOT}assets/logo.png" alt="" width="34" height="34"><span><b>YourTechBuddy</b><small>Learn · build · practise</small></span></a></div>
      <button class="sn-search" data-cmdk title="Search (⌘K)">${icon('search')}<span>Search</span><kbd>⌘K</kbd></button>
      ${item('', 'Home', 'home')}
      ${session ? item('me/', 'My learning', 'me') : ''}
      ${session ? item('prep/', 'My prep plan', 'cal') : ''}
      ${item('companies/', 'Prepare by company', 'building')}
      ${SECTIONS.map(section).join('')}
      <div class="sn-div" role="separator"></div>
      ${item('playground/', 'Playground', 'code')}
      ${item('resume/', 'Resume review', 'doc')}
      <a class="sn-item" href="${esc(CFG.topmate)}" target="_blank" rel="noopener" title="Book a 1:1 session">${icon('plan')}<span>Book a 1:1 ↗</span>${SESS.length ? `<span class="ct">from ${fromPrice()}</span>` : ''}</a>
      ${admin ? `<div class="sn-label">Studio</div>${item('admin/people.html', 'People', 'me')}${item('admin/abandoned.html', 'Started buying', 'tag')}${item('admin/sources.html', 'Where buyers come from', 'bars')}${item('admin/notify.html', 'Notify', 'bell')}${item('admin/feedback.html', 'Feedback', 'chat')}${item('admin/coupons.html', 'Coupons', 'tag')}${item('admin/grants.html', 'Premium access', 'me')}${item('ideas/', 'Ideas', 'idea')}${item('admin/problems.html', 'Interview problems', 'puzzle')}${item('admin/', 'Courses admin', 'admin')}` : ''}
      <div class="sn-foot">
        <div class="sn-row"><span class="sn-slot"></span><a class="sn-icon-btn" href="https://www.youtube.com/@yourtechbuddy101" target="_blank" rel="noopener" title="YouTube channel" aria-label="YouTube channel"><svg class="yt-mark" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#FF0000"/><path d="M11.2 5.6v8.8l7.6-4.4z" fill="#fff"/></svg></a></div>
      </div>`;
    // the admin "problems" link would also match "admin/"; keep only the most specific one active
    const ons = sn.querySelectorAll('.sn-item.on:not(.sn-sub)');
    if (ons.length > 1) { const best = [...ons].sort((a, b) => b.getAttribute('href').length - a.getAttribute('href').length)[0]; ons.forEach((a) => { if (a !== best) a.classList.remove('on'); }); }
    header.prepend(sn);
    // the same footer on every page
    let foot = document.querySelector('body > footer');
    // pages written without a footer get the same one (full-screen tools opt out with <body data-footer="off">)
    if (!foot && document.body.dataset.footer !== 'off') { foot = document.createElement('footer'); const sc = document.querySelector('body > script'); sc ? document.body.insertBefore(foot, sc) : document.body.appendChild(foot); }
    if (foot && !foot.dataset.keep) foot.innerHTML = `<a href="https://www.youtube.com/@yourtechbuddy101" target="_blank" rel="noopener">YouTube</a> · <a href="${ROOT}privacy.html">Privacy</a> · <a href="${ROOT}terms.html">Terms</a> · <a href="${ROOT}refund.html">Refunds</a> · <a href="${ROOT}feedback/">Feedback</a>`;
    const auth = document.getElementById('auth');
    const slot = sn.querySelector('.sn-slot');
    if (auth) slot.replaceWith(auth); else slot.remove();
    document.body.classList.add('shell');
    // always-visible handle on the sidebar's edge to collapse / expand it
    const edge = document.createElement('button');
    edge.className = 'sn-edge'; edge.setAttribute('data-side-toggle', ''); edge.innerHTML = icon('chev');
    document.body.appendChild(edge);
    labelSideToggle(document.documentElement.classList.contains('side-mini'));
    const tb = document.createElement('nav');
    tb.className = 'tabbar';
    tb.setAttribute('aria-label', 'Main');
    const tab = (path, label, ic) => `<a class="${isOn(path) ? 'on' : ''}" href="${ROOT}${path}">${icon(ic)}${label}</a>`;
    const secTab = (s) => `<a class="${sn.querySelector(`[data-sec="${s.key}"]`).classList.contains('has-on') ? 'on' : ''}" href="${ROOT}${s.href}">${icon(s.ic)}${s.short}</a>`;
    tb.innerHTML = tab('', 'Home', 'home') + SECTIONS.map(secTab).join('')
      + `<button data-drawer aria-label="Menu" aria-expanded="false">${icon('menu')}Menu</button>`;
    // phones: the full sidebar slides out as a drawer from the Menu tab
    const backdrop = document.createElement('div'); backdrop.className = 'sn-backdrop'; backdrop.setAttribute('data-drawer-close', '');
    document.body.appendChild(backdrop);
    document.body.appendChild(tb);
    sn.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sec-toggle]'); if (!b) return;
      const s = b.closest('.sn-sec'), open = !s.classList.contains('open');
      s.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---------------- where the learner is: DSA + LLD reading progress and the next topic ---------------- */
  async function learnState() {
    const need = [[window.YTBDSA ? 'YTBDSA' : 'YTBDSAIndex', 'assets/gen/dsa-index.js'], ['YTBLLDTopics', 'assets/lldtopics.js'], ['YTBPatterns', 'assets/patterns.js'], ['YTBLLDProjects', 'assets/lldprojects.js']];
    await Promise.all(need.filter(([g]) => !window[g]).map(([, f]) => loadScript(ROOT + f).catch(() => {})));
    const track = (flat, r) => {
      const last = Object.entries(r).sort((a, b) => b[1] - a[1])[0];
      const li = last ? flat.findIndex((x) => x.k === last[0]) : -1;
      const next = flat.slice(li + 1).find((x) => !r[x.k]) || flat.find((x) => !r[x.k]) || null;
      return { done: flat.filter((x) => r[x.k]).length, total: flat.length, next, lastAt: last ? last[1] : 0 };
    };
    const out = {};
    const D = window.YTBDSA || window.YTBDSAIndex; // names and chapters are all this needs
    if (D) {
      const list = D.list.slice().sort((a, b) => D.cats.indexOf(a.cat) - D.cats.indexOf(b.cat));
      out.dsa = track(list.map((t) => ({ k: t.key, name: t.name, href: topicUrl('dsa', t.key) })), LS.get('ytb:dsa-done', {}));
    }
    const T = window.YTBLLDTopics, PX = window.YTBPatterns;
    if (T && PX) {
      const pats = { key: 'patterns', items: PX.list.slice().sort((a, b) => PX.cats.indexOf(a.cat) - PX.cats.indexOf(b.cat) || a.name.localeCompare(b.name)) };
      const flat = [T.get('oop'), T.get('principles'), pats, T.get('concurrency'), window.YTBLLDProjects].filter(Boolean)
        .flatMap((c) => c.items.map((it) => ({ k: `${c.key}:${it.key}`, name: it.name, href: topicUrl('lld', it.key) })));
      out.lld = track(flat, LS.get('ytb:lld-done', {}));
    }
    // the one thing to do next: the track touched most recently, else the start of DSA
    const recent = ['dsa', 'lld'].filter((k) => out[k]?.lastAt && out[k].next).sort((a, b) => out[b].lastAt - out[a].lastAt)[0];
    out.continue = recent ? { track: recent, ...out[recent].next, started: true } : out.dsa?.next ? { track: 'dsa', ...out.dsa.next, started: false } : null;
    return out;
  }

  let cmdkEl = null, cmdkItems = null;
  async function cmdkIndex() {
    if (cmdkItems) return cmdkItems;
    const items = [
      { g: 'Pages', t: 'Home', u: ROOT, ic: 'home' },
      { g: 'Pages', t: 'Send feedback', s: 'Report a bug or suggest something', u: ROOT + 'feedback/', ic: 'chat' },
      { g: 'Pages', t: 'OOP fundamentals', u: chapterUrl('lld', 'oop'), ic: 'layers' },
      { g: 'Pages', t: 'Design principles (SOLID)', u: chapterUrl('lld', 'principles'), ic: 'layers' },
      { g: 'Pages', t: 'Design patterns (all 23)', u: chapterUrl('lld', 'patterns'), ic: 'pattern' },
      { g: 'Pages', t: 'Concurrency', u: chapterUrl('lld', 'concurrency'), ic: 'layers' },
      { g: 'Pages', t: 'DSA: patterns and algorithms', u: ROOT + 'dsa/', ic: 'bars' },
      { g: 'Pages', t: 'Mock interviews', u: ROOT + 'practice/', ic: 'practice' },
      { g: 'Pages', t: 'System design notes', u: ROOT + 'hld/', ic: 'server' },
      { g: 'Pages', t: 'HLD mock interviews', u: ROOT + 'practice/?track=hld', ic: 'server' },
      { g: 'Pages', t: 'Code playground', u: ROOT + 'playground/', ic: 'code' },
      { g: 'Pages', t: 'Dry run visualiser (6 languages, step by step)', u: ROOT + 'dryrun/', ic: 'code' },
      { g: 'Pages', t: 'Resume review', u: ROOT + 'resume/', ic: 'doc' },
      { g: 'Pages', t: 'Prepare by company', u: ROOT + 'companies/', ic: 'building' },
      { g: 'Pages', t: 'Book a 1:1 session (Topmate)', u: CFG.topmate, ic: 'plan' },
    ];
    if (session) items.push({ g: 'Pages', t: 'My learning', u: ROOT + 'me/', ic: 'me' }, { g: 'Pages', t: 'My prep plan', s: 'A day-by-day calendar for your interview', u: ROOT + 'prep/', ic: 'cal' });
    if (session && session.user.isAdmin) items.push({ g: 'Studio', t: 'People', s: 'Who signed in · emails · CSV', u: ROOT + 'admin/people.html', ic: 'me' }, { g: 'Studio', t: 'Notify about a new video', s: 'Bell + pop-ups for a new video', u: ROOT + 'admin/notify.html', ic: 'bell' }, { g: 'Studio', t: 'Started buying, didn\'t pay', s: 'Opened the payment window but left', u: ROOT + 'admin/abandoned.html', ic: 'tag' }, { g: 'Studio', t: 'Where buyers come from', s: 'Sales by Instagram reel, YouTube video… · tracked links', u: ROOT + 'admin/sources.html', ic: 'bars' }, { g: 'Studio', t: 'Premium access', s: 'Give Premium to people by email', u: ROOT + 'admin/grants.html', ic: 'me' }, { g: 'Studio', t: 'Coupons', s: 'Codes for influencers', u: ROOT + 'admin/coupons.html', ic: 'tag' }, { g: 'Studio', t: 'Feedback', s: 'What people sent from the feedback page', u: ROOT + 'admin/feedback.html', ic: 'chat' }, { g: 'Studio', t: 'Ideas', u: ROOT + 'ideas/', ic: 'idea' }, { g: 'Studio', t: 'Interview problems', u: ROOT + 'admin/problems.html', ic: 'puzzle' }, { g: 'Studio', t: 'Courses admin', u: ROOT + 'admin/', ic: 'admin' });
    await loadScript(ROOT + 'assets/patterns.js').catch(() => {});
    await loadScript(ROOT + 'assets/lldtopics.js').catch(() => {});
    (window.YTBLLDTopics?.sections || []).forEach((s) => s.items.forEach((it) => items.push({ g: s.title, t: it.name, s: it.line, u: topicUrl('lld', it.key), ic: 'layers' })));
    await loadScript(ROOT + 'assets/lldprojects.js').catch(() => {});
    (window.YTBLLDProjects?.items || []).forEach((it) => items.push({ g: 'LLD projects', t: it.name, s: `${it.project.difficulty} · ${it.line}`, u: topicUrl('lld', it.key), ic: 'layers' }));
    if (!window.YTBHLDTopics) await loadScript(ROOT + 'assets/gen/hld.js').catch(() => {});
    (window.YTBHLDTopics?.sections || []).forEach((s) => s.items.forEach((it) => items.push({ g: `System design: ${s.title}`, t: it.name, s: it.line, u: topicUrl('hld', it.key), ic: 'server' })));
    if (canSee('ai') && !window.YTBAITopics) await loadScript(ROOT + 'assets/gen/ai.js').catch(() => {});
    if (canSee('ai')) (window.YTBAITopics?.sections || []).forEach((s) => s.items.forEach((it) => items.push({ g: `GenAI: ${s.title}`, t: it.name, s: it.line, u: topicUrl('ai', it.key), ic: 'spark' })));
    (window.YTBPatterns?.list || []).forEach((p) => items.push({ g: 'Design patterns', t: p.name, s: p.cat, u: topicUrl('lld', p.key), ic: 'pattern' }));
    await loadScript(ROOT + 'assets/companies.js').catch(() => {});
    (window.YTBCompanies?.list || []).forEach((c) => items.push({ g: 'Prepare by company', t: `${c.name} checklist`, s: 'DSA · LLD · HLD', u: `${ROOT}companies/?c=${c.key}`, ic: 'building' }));
    (window.YTBCompanies?.list || []).filter((c) => c.lp).forEach((c) => items.push({ g: 'Prepare by company', t: `${c.name} ${(c.lpLabel || 'leadership principles').toLowerCase()}`, s: 'Write answers, get AI feedback', u: `${ROOT}companies/?c=${c.key}&t=lp`, ic: 'building' }));
    if (!window.YTBDSA) await loadScript(ROOT + 'assets/gen/dsa-index.js').catch(() => {});
    ((window.YTBDSA || window.YTBDSAIndex)?.list || []).forEach((t) => items.push({ g: 'DSA', t: t.name, s: t.cat, u: topicUrl('dsa', t.key), ic: 'bars' }));
    const probs = apiOn ? await api('/api/practice/problems').then((r) => (Array.isArray(r && r.problems) ? r.problems : [])).catch(() => []) : []; // search still works if the API is down or answers oddly
    probs.forEach((p) => items.push({ g: 'Mock interviews', t: p.title, s: `${(p.track || 'lld').toUpperCase()} · ${p.difficulty}`, u: (p.track || 'lld') === 'lld' ? `${ROOT}lld/${encodeURIComponent(p.slug)}/?mock=new` : `${ROOT}practice/session.html?p=${encodeURIComponent(p.slug)}`, ic: p.track === 'hld' ? 'server' : p.track === 'dsa' ? 'bars' : 'layers' }));
    return (cmdkItems = items);
  }
  function openCmdk() {
    if (!cmdkEl) {
      cmdkEl = document.createElement('div');
      cmdkEl.className = 'cmdk'; cmdkEl.hidden = true;
      cmdkEl.innerHTML = `<div class="cmdk-box" role="dialog" aria-label="Search">
        <div class="cmdk-in">${icon('search')}<input placeholder="Search topics, interview problems, pages…" aria-label="Search" autocomplete="off"><kbd>esc</kbd></div>
        <div class="cmdk-list" role="listbox"></div>
        <div class="cmdk-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> close</span></div></div>`;
      document.body.appendChild(cmdkEl);
      const input = cmdkEl.querySelector('input'), list = cmdkEl.querySelector('.cmdk-list');
      let sel = 0, shown = [];
      const draw = async () => {
        const q = input.value.trim().toLowerCase();
        const all = await cmdkIndex();
        const words = q.split(/[^a-z0-9+#]+/).filter(Boolean);
        shown = words.length ? searchRank(all, words).slice(0, 40) : [];
        if (!q) {
          const recent = LS.get('ytb:cmdk-recent', []).map((r) => ({ ...r, g: 'Recent' }));
          shown = recent.concat(all.filter((x) => x.g === 'Pages' || x.g === 'Studio'), all.filter((x) => x.g === 'Lessons').slice(0, 5)).slice(0, 40);
        }
        sel = Math.min(sel, Math.max(0, shown.length - 1));
        let g = '';
        list.innerHTML = shown.map((x, i) => (x.g !== g ? `<div class="cmdk-g">${esc((g = x.g))}</div>` : '') +
          `<a href="${esc(x.u)}" class="${i === sel ? 'sel' : ''}" data-i="${i}" role="option"><span class="ic">${icon(x.ic)}</span><span class="t">${esc(x.t)}</span>${x.s ? `<small>${esc(x.s)}</small>` : ''}</a>`).join('')
          || `<div class="cmdk-empty">Nothing matches “${esc(input.value)}”.</div>`;
        list.querySelector('.sel')?.scrollIntoView({ block: 'nearest' });
      };
      input.addEventListener('input', () => { sel = 0; draw(); });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); draw(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
        else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); remember(shown[sel]); location.href = shown[sel].u; }
      });
      list.addEventListener('mousemove', (e) => { const a = e.target.closest('[data-i]'); if (a && +a.dataset.i !== sel) { sel = +a.dataset.i; list.querySelectorAll('a').forEach((n) => n.classList.toggle('sel', +n.dataset.i === sel)); } });
      cmdkEl.addEventListener('click', (e) => { if (e.target === cmdkEl) closeCmdk(); const a = e.target.closest('a[data-i]'); if (a && shown[+a.dataset.i]) remember(shown[+a.dataset.i]); });
      cmdkEl._draw = draw;
    }
    cmdkEl.hidden = false;
    const input = cmdkEl.querySelector('input'); input.value = ''; input.focus();
    cmdkEl._draw();
  }
  function closeCmdk() { if (cmdkEl) cmdkEl.hidden = true; }
  document.addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
      if (/\/playground\//.test(location.pathname) && e.key === '/') return;
      e.preventDefault(); cmdkEl && !cmdkEl.hidden ? closeCmdk() : openCmdk();
    } else if (e.key === 'Escape' && cmdkEl && !cmdkEl.hidden) closeCmdk();
  });
  document.addEventListener('click', (e) => { if (e.target.closest('[data-cmdk]')) { e.preventDefault(); openCmdk(); } });

  /* Phone drawer (Menu tab) */
  function setDrawer(open) {
    document.body.classList.toggle('drawer-open', open);
    document.querySelectorAll('[data-drawer]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-drawer]')) return setDrawer(!document.body.classList.contains('drawer-open'));
    if (e.target.closest('[data-drawer-close]') || (document.body.classList.contains('drawer-open') && e.target.closest('.sn a'))) setDrawer(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) setDrawer(false); });
  matchMedia('(min-width: 901px)').addEventListener?.('change', (m) => { if (m.matches) setDrawer(false); });

  /* Collapsible sidebar: an icon-only rail; remembered per browser. Shortcut: [ */
  function labelSideToggle(on) {
    document.querySelectorAll('[data-side-toggle]').forEach((b) => { const t = (on ? 'Expand sidebar' : 'Collapse sidebar') + ' ( [ )'; b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-expanded', String(!on)); });
  }
  function setSideMini(on) {
    document.documentElement.classList.toggle('side-mini', on);
    LS.set('ytb:side-mini', on ? 1 : 0);
    labelSideToggle(on);
    window.dispatchEvent(new CustomEvent('ytb:sidebar', { detail: on }));
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-side-toggle]')) setSideMini(!document.documentElement.classList.contains('side-mini')); });
  document.addEventListener('keydown', (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') || document.activeElement?.isContentEditable;
    if (e.key === '[' && !typing && !e.metaKey && !e.ctrlKey && document.body.classList.contains('shell')) setSideMini(!document.documentElement.classList.contains('side-mini'));
  });
  const thumb = (id, q = 'mqdefault') => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/${q}.jpg`;

  /* ---------- links between sections ---------- */
  // system design page → its AI mock interview (practice problem slug); the mock links back
  const HLD_MOCK = { 'url-shortener': 'url-shortener', chat: 'chat-app', 'news-feed': 'news-feed', notifications: 'notification-system',
    youtube: 'video-streaming', uber: 'ride-hailing', leaderboard: 'leaderboard', 'rate-limiter': 'distributed-rate-limiter', typeahead: 'typeahead',
    'web-crawler': 'web-crawler', 'hotel-booking': 'hotel-reservation', 'metrics-monitoring': 'metrics-monitoring', 'job-scheduler': 'job-scheduler',
    'distributed-cache': 'distributed-cache', 'ticket-booking': 'event-ticketing', payments: 'payment-system', dropbox: 'cloud-storage',
    'food-delivery': 'food-delivery-platform', 'google-docs': 'collaborative-editor', 'unique-ids': 'unique-id-generator' };
  // the same product as an LLD project (classes, one machine) and as a system design (many machines)
  const LLD_HLD = { 'rate-limiter': 'rate-limiter', 'lru-cache': 'distributed-cache', 'pub-sub': 'message-queue', 'logging-framework': 'distributed-logging',
    'food-delivery': 'food-delivery', 'hotel-booking': 'hotel-booking', bookmyshow: 'ticket-booking', 'digital-wallet': 'digital-wallet',
    'cab-booking': 'uber', 'file-system': 'dropbox' };
  // DSA coding mock (practice problem slug) → the lesson for its pattern; dsaMocks: lesson → its coding mocks
  const DSA_MOCK = { 'two-sum': 'hashing', 'valid-parentheses': 'stack-matching', 'longest-substring': 'sliding-window-variable', 'merge-intervals': 'merge-intervals',
    'number-of-islands': 'flood-fill', 'top-k-frequent': 'top-k', 'coin-change': 'unbounded-knapsack', 'product-except-self': 'prefix-suffix',
    'search-rotated-array': 'modified-binary-search', 'course-schedule': 'topological-sort', 'kth-largest': 'top-k', 'daily-temperatures': 'monotonic-stack' };
  const flip = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
  const group = (o) => Object.entries(o).reduce((m, [k, v]) => ((m[v] ||= []).push(k), m), {});
  const links = { hldMock: HLD_MOCK, mockHld: flip(HLD_MOCK), lldHld: LLD_HLD, hldLld: flip(LLD_HLD), mockDsa: DSA_MOCK, dsaMocks: group(DSA_MOCK) };
  // the "related" block at the end of a topic, just above Mark as read. rows: [title, [[label, href, note?], …]]; empty rows are dropped
  function related(rows) {
    const m = document.getElementById('markrow'); if (!m) return;
    let el = document.getElementById('xl');
    if (!el) { el = document.createElement('section'); el.id = 'xl'; el.className = 'xl'; el.setAttribute('aria-label', 'Related on this site'); m.before(el); }
    const keep = (rows || []).filter((r) => r && r[1] && r[1].length);
    el.hidden = !keep.length;
    el.innerHTML = keep.map(([t, xs]) => `<div class="xl-row"><b>${esc(t)}</b><div class="xl-chips">${xs.map(([l, h, n]) => `<a class="xl-c" href="${esc(h)}">${esc(l)}${n ? `<small>${esc(n)}</small>` : ''}</a>`).join('')}</div></div>`).join('');
  }
  // the build's cross-link data (assets/gen/xlinks.js), loaded once when a page first asks
  let xlP = null;
  const xlinks = () => xlP || (xlP = window.YTBXL ? Promise.resolve(window.YTBXL) : new Promise((ok) => {
    const s = document.createElement('script'); s.src = ROOT + 'assets/gen/xlinks.js?v=' + /*BUILD:XLV*/'dev'/*END:XLV*/; s.onload = () => ok(window.YTBXL || null); s.onerror = () => ok(null); document.head.appendChild(s);
  }));

  // Free taste of the dry run visualiser: 3 runs a day for signed-in free users (the API enforces it for the server languages).
  const FREE_DRYRUNS = 3;
  const istDay = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
  const freeDryRuns = {
    max: FREE_DRYRUNS,
    left() { const s = LS.get('ytb:dr-free', {}); return Math.max(0, FREE_DRYRUNS - (s.day === istDay() ? s.n || 0 : 0)); },
    use() { const s = LS.get('ytb:dr-free', {}), n = (s.day === istDay() ? s.n || 0 : 0) + 1; LS.set('ytb:dr-free', { day: istDay(), n }); return Math.max(0, FREE_DRYRUNS - n); },
  };
  window.YTB = {
    config: CFG, apiOn, authOn, root: ROOT, api, esc, LS, freeDryRuns,
    get session() { return session; },
    get user() { return session && session.user; },
    get isAdmin() { return !!(session && session.user && session.user.isAdmin); },
    canSee,
    learnState, inPage, topicUrl, chapterUrl, topicMeta, showTopic, pathTopic, setMeta, syncState, track, nudgeSignIn, perks, solved, creatorLine, nowPrice, saleLive, saleCfg, saleLeft, buyCourse, access, accessNow, paywall, overview, markNav, priceText, coupon: () => LS.get('ytb:coupon', ''), bookStrip, offer, aboutBlock, sess, inr, getCourses, getCourse, progress, renderGoogleButton, toast: alertBox, loadScript, b64url, match, words,
    markProblem: (slug) => window.YTB_markProblem && window.YTB_markProblem(slug), // pages can listen for the current problem
    get theme() { return getTheme(); }, icon, thumb, links, related, xlinks,
  };

  /* Sign-in wall (theme.js hides locked pages before paint). Logins not set up → nothing to sign in with, so show the page. */
  function gate() {
    const html = document.documentElement;
    if (!html.classList.contains('ytb-locked')) return;
    if (!authOn || session) { html.classList.remove('ytb-locked'); return; }
    const g = document.createElement('main');
    g.id = 'ytb-gate'; g.className = 'page';
    g.innerHTML = `<div class="ytb-gate"><img src="${ROOT}assets/logo.png" alt="" width="56" height="56">
      <h1>Sign in to continue</h1>
      <p>Sign in with Google to open the courses, notes, algorithms, company checklists and mock interviews. Lots of it is free; the Premium package gives you the full website.</p>
      <div id="ytb-gate-gsi"></div>
      <a class="ytb-gate-home" href="${ROOT}">See what's inside first</a></div>`;
    const header = document.querySelector('body > header');
    header ? header.after(g) : document.body.prepend(g);
    track('sign-in-wall', { page: location.pathname.replace(ROOT, '/') });
    renderGoogleButton(g.querySelector('#ytb-gate-gsi'), { size: 'large' }).catch(() => {
      g.querySelector('#ytb-gate-gsi').textContent = 'Google sign-in could not load. Check your connection and reload the page.';
    });
  }
  /* ---------------- Buying the pass (Razorpay Checkout) ----------------
     One Premium pass unlocks everything for a year. Opens Razorpay's own payment window; the API creates the
     order and checks Razorpay's signature, so a purchase can't be faked from the browser. Resolves true once unlocked. */
  async function buyPass(coupon) {
    const slug = 'pass';
    if (!session) { alertBox('Sign in first, then buy the Premium package.'); return false; }
    const code = coupon === undefined ? LS.get('ytb:coupon', '') : coupon;
    const o = await api('/api/pay/order', { method: 'POST', body: { coupon: code || '', first: LS.get('ytb:ft', null), last: lastTouch() } });
    if (o.free) { forgetAccess(); track('purchase', { course: slug, coupon: code || '', free: true }); return true; } // 100% coupon: unlocked, no payment
    await loadScript(CFG.razorpayCheckout || 'https://checkout.razorpay.com/v1/checkout.js');
    track('checkout-open', { course: slug });
    return new Promise((resolve, reject) => {
      const rzp = new window.Razorpay({
        key: o.key_id, order_id: o.order_id, amount: o.amount, currency: o.currency,
        name: 'YourTechBuddy', description: `Premium package: ${Math.round(o.days / 365) === 1 ? '1 year' : o.days + ' days'} access`,
        prefill: { name: o.name, email: o.email }, notes: { course: slug },
        theme: { color: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#13707E' },
        handler: async (resp) => {
          try {
            await api('/api/pay/verify', { method: 'POST', body: resp });
            forgetAccess();
            track('purchase', { course: slug, coupon: o.coupon || '' });
            resolve(true);
          } catch (e) { reject(e); }
        },
        modal: { ondismiss: () => resolve(false) },
      });
      rzp.on && rzp.on('payment.failed', (r) => alertBox('Payment failed: ' + ((r && r.error && r.error.description) || 'please try again.')));
      rzp.open();
    });
  }
  /* pages that change chapter in place (DSA, LLD notes) move the sidebar highlight with this */
  /* In-page navigation: links to this same page (sidebar chapters, overview cards) swap the content in place
     instead of reloading. route() redraws the page from location; back and forward work too. */
  // pages that draw themselves from the address (DSA, LLD, system design, companies) switch in place on links inside their
  // own folder: no reload, the address and history still change. scope: the folder, e.g. ROOT + 'dsa/' (default: this page only)
  function inPage(route, scope) {
    const mine = (u) => (scope ? u.pathname.startsWith(scope) : u.pathname === location.pathname);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || !mine(u) || (u.hash && u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault();
      if (u.pathname + u.search !== location.pathname + location.search) history.pushState(null, '', u.pathname + u.search);
      swap(route);
    });
    addEventListener('popstate', () => swap(route));
  }
  function swap(route) {
    const go = () => { const r = route(); window.scrollTo({ top: 0 }); return r; };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
    const vt = document.startViewTransition(go); // a quick second click cancels the animation, not the switch
    vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone?.catch(() => {}); // leaving the page mid-animation rejects these
  }
  function markNav(href) { document.querySelectorAll('.sn-item.sn-sub').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === ROOT + href)); placeTopics(); }
  /* One sidebar: on course pages (DSA, LLD, HLD) the chapter you're in opens into its topics right under its link.
     The page still draws its topic list into #plist; on wide screens that element just lives in the sidebar.
     Phones, the icon-only sidebar and the section overview put it back in the page. */
  const TREE_MQ = matchMedia('(min-width: 901px)');
  let treeWatch = false;
  function placeTopics() {
    const pl = document.getElementById('plist'), wrap = document.getElementById('pl'), side = document.querySelector('body.shell > header');
    if (!pl || !wrap || !side) return;
    const html = document.documentElement;
    const anchor = !html.classList.contains('side-mini') && TREE_MQ.matches && !wrap.hidden && side.querySelector('.sn-sec.has-on .sn-sub.on');
    html.classList.toggle('side-tree', !!anchor);
    if (anchor) {
      const sec = anchor.closest('.sn-sec');
      if (!sec.classList.contains('open')) { sec.classList.add('open'); sec.querySelector('[data-sec-toggle]')?.setAttribute('aria-expanded', 'true'); }
      if (pl.previousElementSibling !== anchor) anchor.after(pl);
    } else if (pl.parentElement !== wrap) wrap.prepend(pl);
    if (treeWatch) return;
    treeWatch = true;
    TREE_MQ.addEventListener('change', placeTopics);
    addEventListener('ytb:sidebar', placeTopics);
    new MutationObserver(placeTopics).observe(wrap, { attributes: true, attributeFilter: ['hidden'] });
    // a new topic opened: keep it in view in the sidebar (only scroll when it's off screen)
    new MutationObserver(() => {
      if (!html.classList.contains('side-tree')) return;
      const c = pl.querySelector('.topic.current'); if (!c) return;
      const r = c.getBoundingClientRect(), hr = side.getBoundingClientRect();
      if (r.top < hr.top + 60 || r.bottom > hr.bottom - 20) side.scrollTop += r.top - hr.top - side.clientHeight / 3;
    }).observe(pl, { childList: true, subtree: true });
  }
  /* overview({ chapters: [{ title, blurb, href, items: [{ name, done, locked }] }], cont: { href, label }, extra: [{ title, blurb, href }] }) */
  function overview({ chapters, cont, extra = [], mid = '', path = false }) {   // path: the winding road of chapters (design v2); mid: older roadmap
    const all = chapters.flatMap((c) => c.items), done = all.filter((x) => x.done).length, pct = all.length ? Math.round(done / all.length * 100) : 0;
    const locked = all.filter((x) => x.locked).length;
    const card = (x) => `<a class="ov-card extra" href="${x.href}"><div class="ov-h"><b>${esc(x.title)}</b></div><p>${esc(x.blurb)}</p><div class="ov-f"><span>Open →</span></div></a>`;
    const top = `<section class="panel ov-top"><div class="ov-p"><b>${done ? `${done} of ${all.length} topics read` : `${all.length} topics in ${chapters.length} chapters`}</b>
        <small>${locked ? `${all.length - locked} free to start · the rest in the Premium package` : 'Topics count as read when you mark them as read.'}</small>
        <div class="ov-bar" title="${pct}% read"><i style="width:${pct}%"></i></div></div>
        ${cont ? `<a class="btn primary" href="${cont.href}">${esc(cont.label)}</a>` : ''}</section>`;
    // the path already shows every chapter, so no chapter cards under it
    if (path) return top + pathView(chapters) + (extra.length ? `<div class="ov-grid">${extra.map(card).join('')}</div>` : '');
    return top + mid + `<div class="ov-grid">${chapters.map((c) => {
        // title, one line and progress: the topic list lives inside the chapter, not on the card
        const d = c.items.filter((x) => x.done).length;
        return `<a class="ov-card" href="${c.href}"><div class="ov-h"><b>${esc(c.title)}</b><span>${d ? `${d} of ` : ''}${c.items.length} topics</span></div>
          <p>${esc(c.blurb || '')}</p>
          <div class="ov-f"><div class="ov-bar"><i style="width:${c.items.length ? Math.round(d / c.items.length * 100) : 0}%"></i></div><span>${d === c.items.length && d ? 'Done' : d ? 'Continue' : 'Start'} →</span></div></a>`;
      }).join('')}${extra.map(card).join('')}</div>`;
  }
  /* The track as a path (design v2): a winding road of chapters on the left, the chosen chapter's topics on the right.
     Click a stop or its name to see that chapter. Starts on the chapter you're in (the first one not finished). */
  const PATH_GAP = 104;
  function pathView(chapters) {
    const here = Math.max(0, chapters.findIndex((c) => c.items.some((x) => !x.done && !x.locked)));
    const narrow = matchMedia('(max-width:600px)').matches; // phones: a tighter zig-zag so the chapter names get room
    const pts = chapters.map((c, i) => ({ x: i % 2 ? (narrow ? 96 : 150) : (narrow ? 34 : 54), y: 48 + i * PATH_GAP }));
    const curve = (n) => pts.slice(0, n + 1).map((p, i) => (i ? `C ${pts[i - 1].x} ${pts[i - 1].y + PATH_GAP / 2}, ${p.x} ${p.y - PATH_GAP / 2}, ${p.x} ${p.y}` : `M ${p.x} ${p.y}`)).join(' ');
    const H = pts[pts.length - 1].y + 48;
    const stops = chapters.map((c, i) => {
      const n = c.items.filter((x) => x.done).length, all = c.items.length, full = n === all && all > 0, pct = all ? Math.round(n / all * 100) : 0;
      const cls = full ? 'full' : i === here ? 'here' : '';
      return `<button type="button" class="pth-dot ${cls}" data-pth="${i}" style="left:${pts[i].x - 28}px;top:${pts[i].y - 28}px;--p:${full ? 100 : pct}%" aria-label="${esc(c.title)}: ${n} of ${all} read"><span>${full ? '✓' : i + 1}</span></button>`
        + `<button type="button" class="pth-lab ${i === here ? 'on' : ''}" data-pth="${i}" style="top:${pts[i].y - 32}px"><b>${esc(c.title)}</b><small>${n} of ${all}${full ? ' · done' : i === here ? ' · you are here' : ''}</small></button>`;
    }).join('');
    pathData = chapters; pathHere = here;
    return `<section class="pth"><div class="pth-road panel"><h2>Your path · ${chapters.length} stops</h2><div class="pth-map" style="height:${H}px">
      <svg width="210" height="${H}" viewBox="0 0 210 ${H}" aria-hidden="true"><path d="${curve(chapters.length - 1)}" class="pth-bed"></path><path d="${curve(chapters.length - 1)}" class="pth-dash"></path>${here > 0 ? `<path d="${curve(here)}" class="pth-done"></path>` : ''}</svg>
      ${stops}</div></div><aside class="pth-side" aria-live="polite">${pathPanel(here)}</aside></section>`;
  }
  let pathData = [], pathHere = 0;
  function pathPanel(i) {
    const c = pathData[i]; if (!c) return '';
    const n = c.items.filter((x) => x.done).length, all = c.items.length;
    const next = c.items.find((x) => !x.done && !x.locked) || c.items[0];
    const step = `Stop ${i + 1} of ${pathData.length}${i === pathHere ? ' · you are here' : n === all ? ' · finished' : ''}`;
    return `<span class="pth-step">${step}</span><h2>${esc(c.title)}</h2>${c.blurb ? `<p>${esc(c.blurb)}</p>` : ''}
      <div class="pth-prog"><div class="ov-bar"><i style="width:${all ? Math.round(n / all * 100) : 0}%"></i></div><span>${n} / ${all}</span></div>
      <ul>${c.items.map((x) => `<li class="${x.done ? 'done' : ''} ${x === next && !x.done ? 'next' : ''}">${x.href ? `<a href="${x.href}">` : '<span>'}<i>${x.done ? '✓' : ''}</i><span>${esc(x.name)}</span>${x.locked ? '<em title="Premium">🔒</em>' : ''}${x.href ? '</a>' : '</span>'}</li>`).join('')}</ul>
      <a class="btn primary lg" href="${(next && next.href) || c.href}">${n === all ? 'Review' : n ? 'Continue' : 'Start'}: ${esc(next ? next.name : c.title)}</a>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pth]'); if (!b) return;
    const i = +b.dataset.pth, side = b.closest('.pth')?.querySelector('.pth-side'); if (!side) return;
    side.innerHTML = pathPanel(i);
    b.closest('.pth').querySelectorAll('.pth-lab').forEach((l) => l.classList.toggle('on', +l.dataset.pth === i));
    b.closest('.pth').querySelectorAll('.pth-dot').forEach((d) => d.classList.toggle('sel', +d.dataset.pth === i));
    if (matchMedia('(max-width:900px)').matches) side.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  function buyCourse(_slug, coupon) { return buyPass(coupon); } // older pages call this; every course is in the pass now
  function priceText() { return `₹${CFG.passPrice || 499}`; } // the normal price; a function so it's ready before YTB is built
  /* Sale: everyone pays SALE.price until SALE.ends. Keep in step with SALE_* in api/wrangler.toml (the server decides what's charged). */
  function saleCfg() { return Object.assign({ name: 'Year-end sale', price: 299, ends: '2026-12-31T23:59:59+05:30' }, CFG.sale || {}); }
  function saleLive() { const S = saleCfg(); return S.price > 0 && S.price < (CFG.passPrice || 499) && Date.now() < Date.parse(S.ends); }
  function nowPrice() { return saleLive() ? `₹${saleCfg().price}` : priceText(); } // what Premium costs today
  function saleLeft() {
    const ms = Math.max(0, Date.parse(saleCfg().ends) - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4), sec = Math.floor((ms % 6e4) / 1e3);
    const p = (n) => String(n).padStart(2, '0');
    return d ? `${d}d ${p(h)}h ${p(m)}m ${p(sec)}s` : `${p(h)}:${p(m)}:${p(sec)}`;
  }
  // a bar on every page while the sale runs (not for people who already have Premium); "–" shrinks it on this page only
  let saleTick = null;
  function saleShort() { const ms = Math.max(0, Date.parse(saleCfg().ends) - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5); return d ? `${d}d ${h}h left` : `${h}h ${Math.floor((ms % 36e5) / 6e4)}m left`; }
  // screens where people are working (coding, mid-interview, admin): no sale bar over the work
  const quietPage = () => /\/(playground|dryrun|admin|creator)\/|\/practice\/session\.html/.test(location.pathname) || document.body.dataset.shell === 'off';
  function saleBar() {
    if (!saleLive() || document.querySelector('.ytb-sbar') || quietPage()) return;
    const S = saleCfg(), d = document.createElement('div');
    let mini = false; try { mini = sessionStorage.getItem('ytb:sbar-mini') === '1'; } catch {}
    d.className = 'ytb-sbar' + (mini ? ' mini' : ''); d.setAttribute('role', 'region'); d.setAttribute('aria-label', S.name);
    // phones get one slim line ("🎉 ₹299 ₹499 · 27d 14h left  Get"); larger screens the full sentence
    d.innerHTML = `<span class="sb-t">🎉 <b>${esc(S.name)}</b>: Premium <s>${priceText()}</s> <b class="sb-p">₹${S.price}</b> for a year</span>
      <span class="sb-s">🎉 <b>₹${S.price}</b> <s>${priceText()}</s></span>
      <span class="sb-l">ends in <b data-sale-left>${saleLeft()}</b></span>
      <span class="sb-l2"><b data-sale-short>${saleShort()}</b></span>
      <button class="btn primary sm" data-pw-buy><span class="sb-full">Get Premium</span><span class="sb-short">Get</span></button>
      <button class="sb-min" data-sale-min aria-label="${mini ? 'Show the sale' : 'Make smaller'}">${mini ? '+' : '–'}</button>`;
    document.body.appendChild(d);
    document.body.classList.add('has-sbar');
    // wide screens: the sale lives in a card at the bottom of the sidebar instead of floating over the page
    const foot = document.querySelector('.sn-foot');
    if (foot && !document.querySelector('.sn-sale')) foot.insertAdjacentHTML('beforebegin', `<div class="sn-sale" data-sale-line>
      <b>Premium <s>${priceText()}</s> ₹${S.price}</b><span>${esc(S.name)} · <b data-sale-short>${saleShort()}</b></span>
      <button class="btn primary" data-pw-buy>Get Premium</button></div>`);
    // phones reading a topic already have the sticky "Mark as read" button above the tab bar: step aside so three bars don't stack
    const reading = () => matchMedia('(max-width:600px)').matches && [...document.querySelectorAll('.markrow')].some((m) => m.offsetParent && getComputedStyle(m).position === 'sticky');
    const fit = () => { const r = reading(); d.style.display = r ? 'none' : ''; document.body.classList.toggle('has-sbar', !r); };
    fit();
    if (!saleTick) saleTick = setInterval(() => {
      if (!saleLive()) { clearInterval(saleTick); document.querySelector('.ytb-sbar')?.remove(); document.querySelectorAll('[data-sale-line]').forEach((el) => el.remove()); return; }
      fit();
      const t = saleLeft(); document.querySelectorAll('[data-sale-left]').forEach((el) => (el.textContent = t));
      const ts = saleShort(); document.querySelectorAll('[data-sale-short]').forEach((el) => (el.textContent = ts));
    }, 1000);
  }
  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-sale-min]'); if (!m) return;
    const bar = m.closest('.ytb-sbar'); bar.classList.toggle('mini');
    try { sessionStorage.setItem('ytb:sbar-mini', bar.classList.contains('mini') ? '1' : '0'); } catch {} // stays shrunk for the rest of this visit
    m.textContent = bar.classList.contains('mini') ? '+' : '–'; m.setAttribute('aria-label', bar.classList.contains('mini') ? 'Show the sale' : 'Make smaller');
  });
  async function startSale() {
    if (!saleLive()) return;
    try { if (sessionStorage.getItem('ytb:note') === 'coupon') return; } catch {} // the coupon banner already shows this visitor their price
    if (session) { const a = accessNow() || await access(); if (a && (a.unlocked || a.admin)) return; }
    saleBar();
  }

  /* What this visitor can open: { unlocked, expires_at, admin, price, days, mocks }.
     The last answer is remembered in this browser, so pages can draw at once (accessNow) while access()
     re-checks with the server in the background. */
  let accessP = null;
  const ACC_KEY = 'ytb:access';
  const noAccess = () => ({ unlocked: false, admin: false, price: CFG.passPrice || 499, days: 365 });
  function accessNow() {
    if (!session || !apiOn) return noAccess();
    const c = LS.get(ACC_KEY, null);
    if (!c || c.uid !== session.user.id || Date.now() - c.at > 7 * 864e5) return null;
    if (c.v.unlocked && c.v.expires_at && c.v.expires_at * 1000 < Date.now()) return null; // Premium ran out since we saw it
    return c.v;
  }
  function access() {
    if (!session || !apiOn) return Promise.resolve(noAccess());
    if (!accessP) accessP = api('/api/pay/access')
      .then((v) => { LS.set(ACC_KEY, { uid: session.user.id, at: Date.now(), v }); return v; })
      .catch(() => accessNow() || noAccess());
    return accessP;
  }
  const forgetAccess = () => { accessP = null; LS.del(ACC_KEY); try { Object.keys(sessionStorage).filter((k) => k.startsWith('ytb:courses:')).forEach((k) => sessionStorage.removeItem(k)); } catch {} };

  /* The paywall box: paywall({ title, text }) returns HTML. Its buttons work anywhere on the page. */
  // what Premium adds, in numbers when the page has the data loaded
  function perks() {
    const D = window.YTBDSA || window.YTBDSAIndex, T = window.YTBLLDTopics, P = window.YTBPatterns, C = window.YTBCompanies;
    const lld = T && P ? ['oop', 'principles', 'concurrency'].reduce((n, k) => n + ((T.get(k) || {}).items || []).length, 0) + P.list.length + ((window.YTBLLDProjects || {}).items || []).length : 0;
    const topics = D && lld ? `All ${D.list.length} DSA and ${lld} LLD topics in full, with code and practice` : 'Every DSA and LLD topic in full, with code and practice';
    const cos = C ? `Company checklists: ${C.list.map((c) => c.name).join(', ')}` : 'Company checklists for Amazon, Google, Adobe, Flipkart, Microsoft and Uber';
    const H = window.YTBHLDTopics, hld = H ? H.sections.reduce((n, s) => n + s.items.length, 0) : 0;
    return ['Unlimited DSA, LLD and system design mock interviews, with feedback on every step', topics, hld ? `All ${hld} system design topics, worked the way the interview runs` : 'Every system design topic, worked the way the interview runs', cos, 'Dry run visualiser: step through your code line by line in 6 languages', 'Your own prep plan: a day-by-day calendar for your interview date'];
  }
  function paywall({ title = 'Buy the Premium package', text = '', compact = false } = {}) {
    // the code from a creator's link may not be saved yet when the page first draws
    const c = LS.get('ytb:coupon', '') || (new URLSearchParams(location.search).get('coupon') || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30);
    if (c) setTimeout(() => document.querySelectorAll('.pw-cpn input').forEach((i) => applyPwCoupon(i.closest('.pw'), i.value || c)), 0);
    // compact: under a locked topic's preview. One calm row, the full list of what Premium has folds away.
    if (compact) return `<div class="pw pw-c"><div class="pw-c-l"><h3>🔒 ${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}
        <details class="pw-more"><summary>What Premium includes</summary><ul>${perks().map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details></div>
      <div class="pw-c-r"><div class="pw-price">${basePriceHtml()}</div>
        ${saleLive() ? `<span class="pw-sale" data-sale-line>${esc(saleCfg().name)} ends in <b data-sale-left>${saleLeft()}</b></span>` : ''}
        <span class="fine pw-recap">Every topic, unlimited mock interviews, your full prep plan and the dry run, for a year.</span>
        <button class="btn primary" data-pw-buy>${session ? 'Get Premium' : 'Sign in and get Premium'}</button>
        <div class="pw-cpn">
          <form><input maxlength="30" placeholder="Coupon code" value="${esc(c)}" autocomplete="off" aria-label="Coupon code"><button class="btn sm">Apply</button></form>
          <span class="fine pw-cmsg"></span></div>
        <span class="fine">One payment for a year, no auto-renew. <a href="${ROOT}refund.html">Refund policy</a></span>
        <span class="fine pw-msg"></span></div></div>`;
    return `<div class="pw"><h3>🔒 ${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}
      <ul>${perks().map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="pw-price">${basePriceHtml()}</div>
      ${saleLive() ? `<span class="pw-sale" data-sale-line>🎉 ${esc(saleCfg().name)} ends in <b data-sale-left>${saleLeft()}</b></span>` : ''}
      <div class="pw-cpn">
        <form><input maxlength="30" placeholder="Coupon code" value="${esc(c)}" autocomplete="off" aria-label="Coupon code"><button class="btn sm">Apply</button></form>
        <span class="fine pw-cmsg"></span></div>
      <button class="btn primary lg" data-pw-buy>${session ? 'Get Premium' : 'Sign in and get Premium'}</button>
      <span class="fine">${session ? '' : 'Signing in takes a few seconds with Google. '}Not a subscription: a full year, then it simply ends. Pay with UPI, cards or netbanking through Razorpay. <a href="${ROOT}refund.html">Refund policy</a></span>
      <span class="fine pw-try">Not sure yet? <a href="${ROOT}practice/">Try a free AI mock interview</a> or <a href="${ROOT}practice/sample.html">see a sample report</a>.</span>
      <span class="fine pw-msg"></span></div>`;
  }
  async function applyPwCoupon(box, code) {
    const msg = box.querySelector('.pw-cmsg'), pr = box.querySelector('.pw-price');
    code = (code || '').trim().toUpperCase();
    const plain = () => { pr.innerHTML = basePriceHtml(); };
    if (!code) { LS.del('ytb:coupon'); plain(); msg.textContent = ''; return; }
    msg.textContent = 'Checking…';
    try {
      const q = await api('/api/pay/quote', { method: 'POST', body: { coupon: code } });
      if (!q.coupon) { LS.del('ytb:coupon'); msg.textContent = q.message || 'That code is not valid.'; plain(); return; }
      LS.set('ytb:coupon', q.coupon);
      pr.innerHTML = `<s style="color:var(--muted);font-size:20px">₹${q.price / 100}</s> ₹${q.final / 100} <small>for 1 year · one payment</small>`;
      msg.innerHTML = q.saleWon ? esc(`🎉 ${q.message}`) : q.by ? `🎟 ${esc(creatorLine(q))}` : esc(`✓ ${q.message}${q.final === 0 ? ' — free with this code' : ''}`);
    } catch (err) { msg.textContent = err.message; }
  }
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('.pw-cpn form'); if (!f) return;
    e.preventDefault(); applyPwCoupon(f.closest('.pw'), f.querySelector('input').value);
  });
  document.addEventListener('click', async (e) => {
    const o = e.target.closest('[data-pw-cpn]');
    if (o) { const f = o.parentNode.querySelector('form'); f.hidden = false; o.remove(); f.querySelector('input').focus(); return; }
    const b = e.target.closest('[data-pw-buy]'); if (!b) return;
    e.preventDefault();
    if (!session) { signInFor('buy'); return; }
    const t = b.textContent, msg = b.closest('.pw')?.querySelector('.pw-msg');
    b.disabled = true; b.textContent = 'Opening payment…';
    try {
      if (await buyPass()) { welcomeNext(); b.textContent = 'Unlocked! Loading…'; location.reload(); return; }
    } catch (err) { if (msg) msg.textContent = err.message; else alertBox(err.message); }
    b.disabled = false; b.textContent = t;
  });

  // the price in the payment box; a creator's code swaps in its discounted price (applyPwCoupon)
  function basePriceHtml() {
    if (saleLive()) return `<s style="color:var(--muted);font-size:20px">${priceText()}</s> ₹${saleCfg().price} <small>for 1 year · ${esc(saleCfg().name)}</small>`;
    return `${priceText()} <small>for 1 year · one payment</small>`;
  }
  function creatorLine(q) { return `Because you came from ${q.by}'s video: ₹${Math.round(q.discount / 100)} off`; }

  /* Sign-in dialog for an action (buying): after Google sign-in the page reloads and carries on. */
  // the controls that save progress: "Mark as read", "Mark as unread", solved checkboxes, "I did this", company checklist ticks.
  // Signed out, clicking one does nothing to the page and opens the sign-in box instead.
  const MARKS = '[data-mark="read"],[data-mark="undo"],input[data-solved],#self-done,input[type="checkbox"][data-id]';
  document.addEventListener('click', (e) => {
    if (progressOn() || !e.target.closest || !e.target.closest(MARKS)) return;
    e.preventDefault(); e.stopImmediatePropagation(); signInToSave();
  }, true);
  // a signed-out visitor tried to tick something: say why it didn't stick, and offer the sign-in right there
  function signInToSave() {
    if (!authOn || session || document.querySelector('.ytb-modal')) return;
    const d = document.createElement('div');
    d.className = 'ytb-modal';
    d.innerHTML = `<div class="ytb-modal-box" role="dialog" aria-modal="true" aria-labelledby="ytb-s-h"><button class="x" aria-label="Close">×</button>
      <h2 id="ytb-s-h">Sign in to track your progress</h2><p>Marking topics done, ticking problems and checklists is saved to your account, so it is there on every device. It takes a few seconds with Google.</p>
      <div class="g"></div></div>`;
    const close = () => { d.remove(); document.removeEventListener('keydown', esc); };
    const esc = (e) => { if (e.key === 'Escape') close(); };
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.x')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(d);
    renderGoogleButton(d.querySelector('.g'), { size: 'large' }).catch(() => (d.querySelector('.g').textContent = 'Google sign-in could not load. Check your connection and try again.'));
    track('sign-in-to-save', { page: location.pathname.replace(ROOT, '/') });
  }
  function signInFor(next) {
    if (!authOn) return;
    try { sessionStorage.setItem('ytb:after-signin', next); } catch {}
    document.querySelector('.ytb-modal')?.remove();
    const d = document.createElement('div');
    d.className = 'ytb-modal';
    d.innerHTML = `<div class="ytb-modal-box" role="dialog" aria-modal="true" aria-labelledby="ytb-m-h"><button class="x" aria-label="Close">×</button>
      <h2 id="ytb-m-h">Sign in to get Premium</h2><p>Premium is saved to your Google account, so it works on every device. The payment window opens right after you sign in.</p>
      <div class="g"></div></div>`;
    const close = () => { d.remove(); try { sessionStorage.removeItem('ytb:after-signin'); } catch {} };
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.x')) close(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
    document.body.appendChild(d);
    renderGoogleButton(d.querySelector('.g'), { size: 'large' }).catch(() => (d.querySelector('.g').textContent = 'Google sign-in could not load. Check your connection and try again.'));
    track('sign-in-to-buy', { page: location.pathname.replace(ROOT, '/') });
  }
  async function resumeAfterSignIn() {
    let next = null;
    try { next = sessionStorage.getItem('ytb:after-signin'); sessionStorage.removeItem('ytb:after-signin'); } catch {}
    if (next !== 'buy' || !session) return;
    const a = await access();
    if (a.unlocked) { alertBox('You already have Premium. Everything is unlocked.'); return; }
    try { if (await buyPass()) { welcomeNext(); location.reload(); } } catch (err) { alertBox(err.message); }
  }
  // One message of our own per visit: the after-payment welcome, the creator-coupon banner or the 🔔 pop-up offer, never two.
  const oneNote = (kind) => { try { const k = sessionStorage.getItem('ytb:note'); if (k && k !== kind) return false; sessionStorage.setItem('ytb:note', kind); } catch {} return true; };
  // after paying: one short "here's where to start" on the next page load
  function welcomeNext() { try { sessionStorage.setItem('ytb:welcome', '1'); } catch {} }
  function showWelcome() {
    try { if (!sessionStorage.getItem('ytb:welcome')) return; sessionStorage.removeItem('ytb:welcome'); } catch { return; }
    oneNote('welcome');
    const d = document.createElement('div');
    d.className = 'ytb-modal';
    d.innerHTML = `<div class="ytb-modal-box welcome" role="dialog" aria-modal="true" aria-labelledby="ytb-w-h"><button class="x" aria-label="Close">×</button>
      <h2 id="ytb-w-h">You have Premium 🎉</h2><p>Everything on the site is open for the next year. Good places to start:</p>
      <a class="wl" href="${ROOT}practice/"><b>Take a mock interview</b><span>An AI interviewer scores every step. As many as you like.</span></a>
      <a class="wl" href="${ROOT}companies/"><b>Open your company checklist</b><span>The must-do questions for the company you're interviewing with.</span></a>
      <a class="wl" href="${ROOT}dsa/"><b>Carry on with DSA</b><span>Every topic is unlocked.</span></a></div>`;
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.x')) d.remove(); });
    document.body.appendChild(d);
  }
  // creator links: say straight away that the discount is waiting, so the link feels like it worked
  async function couponBanner(fromLink) {
    const code = LS.get('ytb:coupon', '');
    if (!code || !apiOn || document.querySelector('.ytb-cbar')) return;
    let shown = {}; try { shown = JSON.parse(sessionStorage.getItem('ytb:cbar') || '{}'); } catch {}
    if (!fromLink && shown[code]) return;
    if (session) { const a = accessNow() || await access(); if (a.unlocked) return; }
    let q; try { q = await api('/api/pay/quote', { method: 'POST', body: { coupon: code } }); } catch { return; }
    if (!q.coupon) { LS.del('ytb:coupon'); return; }
    if (q.saleWon || !oneNote('coupon')) return;
    try { shown[code] = 1; sessionStorage.setItem('ytb:cbar', JSON.stringify(shown)); } catch {}
    const d = document.createElement('div');
    d.className = 'ytb-cbar'; d.setAttribute('role', 'status');
    d.innerHTML = `<span>🎟 ${q.by ? `Because you came from <b>${esc(q.by)}</b>'s video, Premium` : `Code <b>${esc(q.coupon)}</b> is saved: Premium`} is <b>₹${q.final / 100}</b> <s>₹${q.price / 100}</s> for a year. Start free, use it whenever you're ready.</span><button class="x" aria-label="Dismiss">×</button>`;
    d.querySelector('.x').onclick = () => d.remove();
    (document.querySelector('main') || document.body).prepend(d);
  }

  /* Visitor stats with Umami (cookieless). Only counts the live domain, never localhost. */
  const statQ = [];
  function track(name, data) {
    try { if (window.umami && umami.track) umami.track(name, data); else if (CFG.umamiId) statQ.push([name, data]); } catch {}
  }
  function loadStats() {
    if (!CFG.umamiId || document.getElementById('ytb-umami')) return;
    const s = document.createElement('script');
    s.id = 'ytb-umami'; s.defer = true; s.src = 'https://cloud.umami.is/script.js';
    s.dataset.websiteId = CFG.umamiId; s.dataset.domains = 'yourtechbuddy101.com,www.yourtechbuddy101.com';
    s.onload = () => { const t = setInterval(() => { if (window.umami) { clearInterval(t); statQ.splice(0).forEach(([n, d]) => track(n, d)); } }, 200); setTimeout(() => clearInterval(t), 5000); };
    document.head.appendChild(s);
    // clicks that matter for bookings, wherever the link is on the site
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]'); if (!a) return;
      const where = location.pathname.replace(ROOT, '/') || '/';
      if (/topmate\.io/.test(a.href)) track('book-1on1-click', { page: where });
      else if (/youtube\.com\/@/.test(a.href)) track('youtube-channel-click', { page: where });
    }, true);
    try { if (sessionStorage.getItem('ytb:just-signed-in')) { sessionStorage.removeItem('ytb:just-signed-in'); track('sign-in'); } } catch {}
  }
  /* Which YouTube video sent this visitor: links in video descriptions carry ?utm_source=youtube&utm_campaign=<video>.
     The first one is remembered and saved to the account at sign-in (Umami reports the UTM tags on its own). */
  /* Where a visit came from, for the admin "Where buyers come from" page: { s: platform, m: placement, c: name }.
     Tagged links say it outright: ?utm_source=instagram&utm_medium=reel&utm_campaign=dsa-roadmap (make them on admin/sources.html).
     Untagged visits fall back to the referring site (google → search) or the app's own browser (Instagram, LinkedIn…).
     The first one is kept forever (ytb:ft, saved to the account); the latest one (ytb:lt, 30 days) is sent with a purchase. */
  const REFERRERS = [[/(^|\.)instagram\.com$/, 'instagram'], [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'], [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
    [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'linkedin'], [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'x'], [/(^|\.)(t\.me|telegram\.org)$/, 'telegram'], [/(^|\.)(wa\.me|whatsapp\.com)$/, 'whatsapp'],
    [/(^|\.)reddit\.com$/, 'reddit'], [/(^|\.)github\.com$/, 'github'], [/(^|\.)topmate\.io$/, 'topmate']];
  const SEARCH = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yandex\.[a-z]+|ecosia\.org)$/;
  function visitTouch(q, cp) {
    const tag = (k) => (q.get(k) || '').trim().slice(0, 80);
    if (tag('utm_source')) return { s: tag('utm_source'), m: tag('utm_medium'), c: tag('utm_campaign') };
    if (q.get('yt')) return { s: 'youtube', m: 'description', c: tag('yt') };
    if (cp) return { s: 'creator', m: 'link', c: cp };
    let host = ''; try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch {}
    if (host === location.hostname.replace(/^www\./, '')) return null; // moving around the site
    if (host) {
      if (SEARCH.test(host)) return { s: (host.match(/google|bing|duckduckgo|yahoo|yandex|ecosia/) || ['search'])[0], m: 'search', c: '' };
      const hit = REFERRERS.find(([re]) => re.test(host));
      return { s: hit ? hit[1] : host, m: hit ? 'unknown' : 'referral', c: '' };
    }
    // inside an app's browser with nothing else to go on: a weak guess, never replaces what this visit already knows
    if (IN_APP) return { s: appName === 'this app' ? 'in-app' : appName.toLowerCase(), m: 'unknown', c: '', weak: true };
    return null; // typed in, bookmark, or no information: doesn't replace an earlier origin
  }
  const lastTouch = () => { const t = LS.get('ytb:lt', null); return t && Date.now() - t.at < 30 * 86400e3 ? t : null; };
  function captureSource() {
    try {
      const q = new URLSearchParams(LANDING_SEARCH);
      const cpTag = (q.get('coupon') || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30);
      // count each arrival once (in-app browsers keep the tags on every page of the visit)
      let seen = ''; try { seen = sessionStorage.getItem('ytb:touch-seen') || ''; } catch {}
      const t = visitTouch(q, cpTag), sig = t ? [t.s, t.m, t.c].join('|') : '', fresh = !!t && seen !== sig && !(t.weak && seen);
      if (fresh) {
        const { weak, ...rest } = t, touch = { ...rest, page: location.pathname.replace(ROOT, '/'), at: Date.now() };
        try { sessionStorage.setItem('ytb:touch-seen', sig); } catch {}
        LS.set('ytb:lt', touch);
        if (!LS.get('ytb:ft', null)) LS.set('ytb:ft', touch);
      }
      // influencer links: ?coupon=CODE is remembered and filled in at checkout
      const cp = (q.get('coupon') || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 30);
      if (cp) {
        // inside Instagram the coupon stays in the address bar on every page (so 'Open in Safari' keeps it): count it once per visit
        let again = false; try { again = sessionStorage.getItem('ytb:cp-seen') === cp; sessionStorage.setItem('ytb:cp-seen', cp); } catch {}
        LS.set('ytb:coupon', cp); if (again) return; track('coupon-link', { code: cp }); fromCouponLink = true;
        // count the visit for the creator's stats page: once per browser per code per day (no personal data)
        let vid = LS.get('ytb:vid', '');
        if (!vid) { vid = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); LS.set('ytb:vid', vid); }
        const day = new Date().toISOString().slice(0, 10), seen = LS.get('ytb:clk', {});
        if (apiOn && seen[cp] !== day) { seen[cp] = day; LS.set('ytb:clk', seen); api('/api/c/click', { method: 'POST', body: { code: cp, v: vid } }).catch(() => {}); }
      }
      // where this person came from: a YouTube video, or a creator's link (so their sign-up counts for that creator)
      const source = (q.get('utm_source') || (q.get('yt') ? 'youtube' : '') || (cp ? 'creator' : '')).toLowerCase();
      if (source && fresh) { // once per arrival, not on every page the tags ride along on
        const video = (q.get('utm_campaign') || q.get('yt') || (source === 'creator' ? cp : '')).slice(0, 80);
        track('from-' + source.replace(/[^\w-]/g, ''), { video: video || '(unknown)' });
        if (!LS.get('ytb:src', null)) LS.set('ytb:src', { source, video, page: location.pathname, at: Date.now() });
      }
      // signed in already: save where they came from to the account straight away
      if (fresh && session) api('/api/me/source', { method: 'POST', body: { src: LS.get('ytb:src', null), first: LS.get('ytb:ft', null) } }).catch(() => {});
    } catch {}
  }
  let fromCouponLink = false;
  // In-app browsers (Instagram, Facebook, LinkedIn…) don't share storage with Safari/Chrome, and Google sign-in only works
  // after "Open in browser". So keep the creator coupon and where this visit came from in the address on every page:
  // the app's own "Open in Safari/browser" then carries them over, and nothing is lost on the way to signing in or paying.
  function keepCouponInUrl() {
    if (!IN_APP) return;
    const extra = () => {
      const out = {}, c = LS.get('ytb:coupon', ''), t = lastTouch();
      if (c) out.coupon = c;
      if (t && t.s) { out.utm_source = t.s; if (t.m) out.utm_medium = t.m; if (t.c) out.utm_campaign = t.c; }
      return out;
    };
    if (!Object.keys(extra()).length) return;
    const add = (url) => { try { const u = new URL(url == null ? location.href : url, location.href); if (u.origin !== location.origin) return url; for (const [k, v] of Object.entries(extra())) if (!u.searchParams.get(k)) u.searchParams.set(k, v); return u.href; } catch { return url; } };
    // topic pages rewrite the address as you move around; keep the tags on every one of them
    for (const m of ['pushState', 'replaceState']) { const orig = history[m].bind(history); history[m] = (st, t, url) => orig(st, t, add(url)); }
    try { history.replaceState(history.state, '', location.href); } catch {}
    // links to other pages of the site carry them too (a full page load starts a new address)
    document.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (a && !a.target) { const h = add(a.href); if (h !== a.href) a.href = h; } }, true);
  }
  /* Moving between sections (LLD -> DSA, Home -> Playground ...) is a new page. To make that feel instant:
     - the browser starts loading the page a link points to when you hover or press on it (speculation rules), so it is ready on click;
     - the old and new page cross-fade, and the sidebar stays put (view transitions, in courses.css);
     - the sidebar keeps its scroll position.
     Links inside the section you're in switch in place without loading anything (YTB.inPage). */
  const SIDE_SCROLL = 'ytb:side-scroll';
  function keepSidebar() {
    const h = document.querySelector('body.shell > header'); if (!h) return;
    try { const y = +sessionStorage.getItem(SIDE_SCROLL); if (y) h.scrollTop = y; } catch {}
    // the item you just opened must be in view (the open section can differ from the last page's, so the old position may not fit)
    const on = [...h.querySelectorAll('.sn-item.on')].pop();
    if (on) { const r = on.getBoundingClientRect(), hr = h.getBoundingClientRect(); if (r.top < hr.top || r.bottom > hr.bottom) h.scrollTop += r.top - hr.top - h.clientHeight / 2 + r.height / 2; }
    const save = () => { try { sessionStorage.setItem(SIDE_SCROLL, String(h.scrollTop)); } catch {} };
    addEventListener('pagehide', save);
    h.addEventListener('click', (e) => { if (e.target.closest('a[href]')) save(); });
  }
  function speculate() {
    if (!(HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) || document.querySelector('script[type="speculationrules"]')) return;
    const here = location.pathname.split('/')[1];                        // the section you're in switches in place: nothing to preload
    const skip = ['/practice/session.html*', '/admin/*', '/creator/*', '/ideas/*', ...(['dsa', 'lld', 'hld', 'ai'].includes(here) ? [`/${here}/*`] : [])];
    const rules = {
      // ready-to-show pages for the links people hover; never the interview page (opening it starts an interview)
      prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: skip } }, { not: { selector_matches: '[target], [download], [data-no-preload]' } }] }, eagerness: 'moderate' }],
      prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: ['/admin/*', '/creator/*'] } }] }, eagerness: 'conservative' }],
    };
    const s = document.createElement('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify(rules); document.head.appendChild(s);
  }
  // a page prepared in the background must not count a visit, read where you came from or pop anything up until you actually open it
  // the browser's own page-to-page cross-fade: if it is skipped (tab hidden, a quick second click) its promises reject; that's fine
  for (const ev of ['pageswap', 'pagereveal']) addEventListener(ev, (e) => { const vt = e.viewTransition; if (vt) for (const k of ['ready', 'finished', 'updateCallbackDone']) vt[k]?.catch(() => {}); });
  const whenShown = (fn) => (document.prerendering ? document.addEventListener('prerenderingchange', fn, { once: true }) : fn());
  function boot() {
    if (document.documentElement.classList.contains('embed')) { gate(); if (session) access(); return; } // inside an LLD project page: that page does the rest
    whenShown(() => { loadStats(); captureSource(); });
    keepCouponInUrl(); if (!shellEarly) buildShell(); placeTopics(); keepSidebar(); speculate(); mountThemeToggle(); mountBell(); renderAuth(document.getElementById('auth')); gate();
    if (!document.querySelector('link[rel="manifest"]')) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = ROOT + 'manifest.webmanifest'; document.head.appendChild(l); } // lets iPhones add the site to the home screen (needed for pop-ups there)
    whenShown(() => { showWelcome(); resumeAfterSignIn(); });
    couponBanner(fromCouponLink); startSale();
    if (session) { access(); syncState(); }
  }
  // Build the sidebar the moment this script runs (everything above it, header and main, is already parsed), not after the page's
  // own scripts have loaded: on a slow connection that left a paint or two with no sidebar, which then popped back in.
  let shellEarly = false;
  // the phone tip above visualisers ("easier on a laptop") shows on the first page with a visualiser, not on every one
  try { if (localStorage.getItem('ytb:viz-tip')) document.documentElement.classList.add('viz-tip-seen'); } catch {}
  addEventListener('load', () => { try { if (document.querySelector('.viz')) localStorage.setItem('ytb:viz-tip', '1'); } catch {} });
  // (Not on a track overview opened with an old ?c= / ?t= link: that page rewrites its address first, and the sidebar follows the new one.)
  const oldLink = /^\/(dsa|lld|hld)\/$/.test(here) && location.search.length > 1;
  if (document.readyState === 'loading' && !oldLink && !document.documentElement.classList.contains('embed') && document.querySelector('body > header') && document.querySelector('main')) {
    try { buildShell(); shellEarly = document.body.classList.contains('shell'); } catch (e) { console.error(e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
