/* YourTechBuddy practice solver: the full-screen, LeetCode-style page for one DSA practice question (dsa/solve.html).
   Needs assets/judge.js (window.YTBJudge) and assets/ytb.js (window.YTB).
   YTBSolver.mount(root, topicKey, { onSolved }) builds the page inside root. */
(function () {
  const J = window.YTBJudge, esc = (s) => YTB.esc(String(s));
  const BASE = new URL('.', document.currentScript.src).href;
  const LANGS = { java: { label: 'Java', monaco: 'java' }, python: { label: 'Python', monaco: 'python' } };
  const draftKey = (k, l) => `ytb:dsa-code:${k}:${l}`;

  /* ---------- data ---------- */
  let probsP = null;
  const problems = () => (probsP ??= fetch(BASE + 'dsa-problems.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { probsP = null; throw e; }));
  let progP = null;
  function progress() {
    return (progP ??= (async () => {
      const map = {};
      if (!YTB.user) return map;
      try { const { items } = await YTB.api('/api/dsa/progress'); for (const r of items) (map[r.topic_key] ??= {})[r.lang] = r; } catch {}
      return map;
    })());
  }
  const isSolved = (rows) => !!rows && Object.values(rows).some((r) => r.solved_at);

  /* ---------- editor: Monaco, with a plain textarea if it can't load ---------- */
  const MONACO = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.0/min';
  let monacoP = null;
  function loadMonaco() {
    return (monacoP ??= new Promise((resolve) => {
      if (window.monaco?.editor) return resolve(window.monaco);
      window.MonacoEnvironment = { getWorkerUrl: () => 'data:text/javascript;charset=utf-8,' + encodeURIComponent(`self.MonacoEnvironment={baseUrl:'${MONACO}/'};importScripts('${MONACO}/vs/base/worker/workerMain.js');`) };
      const s = document.createElement('script');
      s.src = MONACO + '/vs/loader.js';
      s.onerror = () => resolve(null);
      s.onload = () => {
        window.require.config({ paths: { vs: MONACO + '/vs' } });
        window.require(['vs/editor/editor.main'], () => {
          const m = window.monaco;
          m.editor.defineTheme('ytb', { base: 'vs-dark', inherit: true, rules: [], colors: { 'editor.background': '#0E1322', 'editorLineNumber.foreground': '#5E6A8A', 'editor.lineHighlightBackground': '#161D31', 'editorCursor.foreground': '#5CC6D0' } });
          m.editor.defineTheme('ytb-light', { base: 'vs', inherit: true, rules: [], colors: { 'editor.background': '#FFFFFF', 'editorLineNumber.foreground': '#6B7891', 'editor.lineHighlightBackground': '#EEF2F8', 'editorCursor.foreground': '#1A6E80' } });
          resolve(m);
        }, () => resolve(null));
      };
      document.head.appendChild(s);
      setTimeout(() => resolve(null), 20000);
    }));
  }
  const monacoTheme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'ytb-light' : 'ytb');

  /* ---------- formatting ---------- */
  const typeName = { ListCycle: 'ListNode', GraphNode: 'Node' };
  function describeGen(d) {
    if (!d || typeof d !== 'object' || !d.gen) return null;
    if (d.gen === 'str' || d.gen === 'srep') return `a generated string of ${(d.n * (d.s ? d.s.length : 1)).toLocaleString('en-IN')} characters`;
    if (d.gen === 'concat') return 'a large generated input';
    return `a generated list of ${(d.gen === 'pairs' ? d.n * 2 : d.n).toLocaleString('en-IN')} items`;
  }
  function showArg(v, type) {
    const g = describeGen(v); if (g) return `<i>${esc(g)}</i>`;
    if (type === 'ListCycle') return `${esc(J.show(v[0]))}<i>, tail joins index ${v[1]}</i>`;
    if (Array.isArray(v) && v.some((x) => describeGen(x))) return '<i>a large generated input</i>';
    return esc(J.show(v));
  }
  const fmtIn = (p, t) => p.params.map(([n, ty], i) => `${esc(n)} = ${showArg(t.in[i], ty)}`).join('<br>');
  const fmtOut = (p, v) => (p.ret === 'GraphNode' ? `${esc(J.show(v))} <i>(as an adjacency list)</i>` : esc(J.show(v)));
  const signature = (p) => (p.call ? 'serialize(root) → String, then deserialize(data) → TreeNode' : `${p.fn}(${p.params.map(([n, t]) => `${typeName[t] || t} ${n}`).join(', ')}) → ${typeName[p.ret] || p.ret}`);

  /* ---------- layout ---------- */
  const css = `
  .sp-bar{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:1px solid var(--border);background:var(--side);flex-wrap:wrap}
  .sp-bar .crumb{display:flex;align-items:center;gap:8px;min-width:0;font-size:13.5px;color:var(--muted)}
  .sp-bar .crumb a{color:var(--muted);text-decoration:none} .sp-bar .crumb a:hover{color:var(--text)}
  .sp-bar .crumb b{color:var(--text);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .sp-bar .sp{flex:1}
  .sp-bar .btn{padding:7px 14px}
  .sp-bar kbd{margin-left:2px;font:500 11px var(--mono);opacity:.75}
  .sp-badge{font:600 12px var(--sans);padding:3px 10px;border-radius:99px;border:1px solid var(--border-strong);color:var(--muted);background:var(--panel);white-space:nowrap}
  .sp-badge.ok{border-color:var(--ok);color:var(--ok);background:var(--ok-soft)}
  .sp{flex:1;display:flex;min-height:0}
  .sp-l{width:42%;min-width:340px;max-width:640px;display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--border);background:var(--panel)}
  .sp-r{flex:1;min-width:0;display:flex;flex-direction:column;min-height:0}
  .sp-tabs{display:flex;gap:2px;padding:6px 10px 0;border-bottom:1px solid var(--border);background:var(--panel2)}
  .sp-tabs button{border:0;background:none;padding:8px 12px 9px;font:500 13.5px var(--sans);color:var(--muted);cursor:pointer;border-bottom:2px solid transparent;display:flex;gap:7px;align-items:center}
  .sp-tabs button[aria-selected="true"]{color:var(--text);border-bottom-color:var(--accent)}
  .sp-tabs small{font:600 11px var(--mono);padding:1px 6px;border-radius:99px;background:var(--panel);border:1px solid var(--border)}
  .sp-tabs small.ok{color:var(--ok);border-color:var(--ok)}
  .sp-pane{flex:1;overflow:auto;padding:18px 20px 28px}
  .sp-pane[hidden]{display:none}
  .sp-pane h2{margin:0 0 10px;font:600 21px/1.3 var(--sans)}
  .sp-pane p{margin:0 0 14px;line-height:1.65}
  .sp-sig{display:inline-block;font:500 13px/1.5 var(--mono);padding:6px 10px;border-radius:var(--r-sm);background:var(--panel2);border:1px solid var(--border);max-width:100%;overflow-x:auto}
  .sp-ex{display:flex;flex-direction:column;gap:10px;margin-top:18px}
  .sp-ex div{padding:10px 12px;border-radius:var(--r-sm);background:var(--panel2);border:1px solid var(--border);font:13px/1.65 var(--mono);overflow-x:auto}
  .sp-ex b{display:block;font:600 13px var(--sans);margin-bottom:3px}
  .sp i{font-style:normal;color:var(--muted)}
  .sp-chk-intro{font-size:13.5px;color:var(--muted)}
  .sp-chk{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--r-sm);overflow:hidden}
  .sp-chk li{display:flex;gap:11px;align-items:center;padding:10px 12px;border-top:1px solid var(--border);font-size:14px}
  .sp-chk li:first-child{border-top:0}
  .sp-chk li > i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:700 11px var(--sans);border:1.5px solid var(--border-strong);color:transparent}
  .sp-chk li.pass > i{background:var(--ok);border-color:var(--ok);color:var(--on-accent)}
  .sp-chk li.fail > i{border-color:var(--err);color:var(--err)}
  .sp-chk li small{margin-left:auto;font:500 12px var(--mono);color:var(--faint);white-space:nowrap}
  .sp-sum{margin:12px 0 0;font-size:13.5px;color:var(--muted)}
  .sp-edhead{display:flex;align-items:center;gap:10px;padding:6px 10px;border-bottom:1px solid var(--border);background:var(--panel2)}
  .sp-edhead .sp{flex:1}
  .sp-lang{display:inline-flex;gap:2px;padding:3px;border:1px solid var(--border);border-radius:99px;background:var(--panel)}
  .sp-lang button{border:0;background:none;padding:4px 13px;border-radius:99px;font:500 13px var(--sans);color:var(--text);cursor:pointer}
  .sp-lang button[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
  .sp-editor{flex:1;min-height:120px}
  .sp-fallback{flex:1;min-height:120px;width:100%;border:0;outline:0;resize:none;padding:12px 14px;font:13.5px/1.6 var(--mono);background:var(--bg);color:var(--text);tab-size:4}
  .sp-fallback[hidden],.sp-editor[hidden]{display:none}
  .sp-grip{height:7px;flex:none;cursor:row-resize;background:var(--panel2);border-top:1px solid var(--border);border-bottom:1px solid var(--border);position:relative;touch-action:none}
  .sp-grip::after{content:"";position:absolute;left:50%;top:2px;width:36px;height:1px;margin-left:-18px;background:var(--border-strong);box-shadow:0 2px 0 var(--border-strong)}
  .sp-grip:hover,.sp-grip:focus-visible{background:var(--accent-soft);outline:0}
  .sp-con{height:38%;min-height:90px;display:flex;flex-direction:column;background:var(--panel)}
  .sp-con-h{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);font:600 13px var(--sans)}
  .sp-con-h span{font-weight:500;color:var(--muted)}
  .sp-res{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:9px}
  .sp-empty{color:var(--muted);font-size:13.5px;line-height:1.6}
  .sp-status{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 13px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--panel);font-weight:600}
  .sp-status.ok{border-color:var(--ok);color:var(--ok);background:var(--ok-soft)}
  .sp-status.bad{border-color:var(--err);color:var(--err);background:var(--err-soft)}
  .sp-status.wait{color:var(--muted);font-weight:500}
  .sp-status small{font:500 12.5px var(--sans);color:var(--muted)}
  .sp-note{margin:0;font-size:13px;color:var(--muted)}
  .sp-spin{width:14px;height:14px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent);animation:spspin .8s linear infinite}
  @keyframes spspin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.sp-spin{animation:none}}
  .sp-res pre{margin:0;padding:10px 12px;border-radius:var(--r-sm);background:var(--panel2);border:1px solid var(--border);font:12.5px/1.55 var(--mono);white-space:pre-wrap;overflow-x:auto;max-height:240px;overflow-y:auto}
  .sp-res pre.err{border-color:var(--err);color:var(--err)}
  .sp-res h4{margin:4px 0 0;font:600 13px var(--sans);color:var(--muted)}
  .sp-tests{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--r-sm);overflow:hidden}
  .sp-t{border-top:1px solid var(--border)} .sp-t:first-child{border-top:0}
  .sp-t > summary{list-style:none;display:flex;align-items:center;gap:10px;padding:8px 12px;cursor:pointer;font-size:13.5px}
  .sp-t > summary::-webkit-details-marker{display:none}
  .sp-t > summary b{flex:none;width:16px;text-align:center}
  .sp-t.pass > summary b{color:var(--ok)} .sp-t.fail > summary b{color:var(--err)}
  .sp-t > summary small{margin-left:auto;font:500 12px var(--mono);color:var(--faint)}
  .sp-t .why{color:var(--err);font-size:12.5px}
  .sp-t dl{margin:0;padding:0 12px 12px 38px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;font:12.5px/1.55 var(--mono)}
  .sp-t dt{color:var(--muted);font-family:var(--sans)} .sp-t dd{margin:0;word-break:break-all}
  .sp-lock{flex:1;overflow:auto;padding:24px}
  @media (max-width:900px){
    .sp{flex-direction:column}
    .sp-l{width:auto;max-width:none;min-width:0;border-right:0;border-bottom:1px solid var(--border)}
    .sp-pane{max-height:none;overflow:visible}
    .sp-editor,.sp-fallback{flex:none;height:55vh}
    .sp-grip{display:none}
    .sp-con{height:auto;min-height:0} .sp-res{overflow:visible}
    .sp-bar .hide-sm{display:none}
  }`;
  function addCss() { if (document.getElementById('sp-css')) return; const s = document.createElement('style'); s.id = 'sp-css'; s.textContent = css; document.head.appendChild(s); }

  let S = null;
  function skeleton(root, nav) {
    root.innerHTML = `
      <div class="sp-bar">
        <div class="crumb"><a href="${esc(nav.back)}">← ${esc(nav.backLabel)}</a><span aria-hidden="true">/</span><b data-r="crumb"></b></div>
        <span class="sp-badge" data-r="badge">Not solved yet</span>
        <span class="sp"></span>
        ${nav.prev ? `<a class="btn sm ghost hide-sm" href="${esc(nav.prev)}" title="Previous question">← Prev</a>` : ''}
        ${nav.next ? `<a class="btn sm ghost hide-sm" href="${esc(nav.next)}" title="Next question">Next →</a>` : ''}
        <button type="button" class="btn" data-r="run" title="Run the examples (Ctrl/Cmd + Enter)">Run <kbd class="hide-sm">⌘↵</kbd></button>
        <button type="button" class="btn primary" data-r="submit" title="Run every test and save (Ctrl/Cmd + Shift + Enter)">Submit</button>
      </div>
      <main class="sp">
        <section class="sp-l" aria-label="Question">
          <div class="sp-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="true" data-tab="desc">Description</button>
            <button type="button" role="tab" aria-selected="false" data-tab="chk">Checklist <small data-r="chkn"></small></button>
          </div>
          <div class="sp-pane" data-pane="desc"><h2 data-r="title"></h2><p data-r="desc"></p><div class="sp-sig" data-r="sig"></div><div class="sp-ex" data-r="ex"></div></div>
          <div class="sp-pane" data-pane="chk" hidden>
            <p class="sp-chk-intro">Each line ticks when your latest submission in this language passes every test in it. Submit runs the examples, the hidden edge cases and the big inputs.</p>
            <ul class="sp-chk" data-r="chk"></ul><p class="sp-sum" data-r="sum"></p>
          </div>
        </section>
        <section class="sp-r" aria-label="Code">
          <div class="sp-edhead">
            <div class="sp-lang" role="group" aria-label="Language" data-r="lang">${Object.entries(LANGS).map(([k, l]) => `<button type="button" data-lang="${k}" aria-pressed="false">${l.label}</button>`).join('')}</div>
            <span class="sp"></span>
            <button type="button" class="btn sm ghost" data-r="reset">Reset code</button>
          </div>
          <div class="sp-editor" data-r="editor"></div>
          <textarea class="sp-fallback" data-r="fallback" spellcheck="false" aria-label="Your solution" hidden></textarea>
          <div class="sp-grip" data-r="grip" role="separator" aria-orientation="horizontal" aria-label="Resize the results panel" tabindex="0"></div>
          <div class="sp-con">
            <div class="sp-con-h">Test results <span data-r="conh"></span></div>
            <div class="sp-res" data-r="res" aria-live="polite"></div>
          </div>
        </section>
      </main>`;
    const r = (n) => root.querySelector(`[data-r="${n}"]`);
    root.querySelector('.sp-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) tab(b.dataset.tab); });
    r('lang').addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b && !S.busy) setLang(b.dataset.lang); });
    r('reset').addEventListener('click', () => {
      if (!S.p || S.busy) return;
      if (getCode() !== J.starter(S.p, S.lang) && !confirmReset()) return;
      YTB.LS.del(draftKey(S.key, S.lang)); setCode(J.starter(S.p, S.lang));
    });
    r('run').addEventListener('click', () => judge(false));
    r('submit').addEventListener('click', () => judge(true));
    const fb = r('fallback');
    fb.addEventListener('input', saveDraftSoon);
    fb.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); judge(e.shiftKey); }
      if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '    '); }
    });
    // drag the bar between the editor and the results to resize them
    const grip = r('grip'), con = root.querySelector('.sp-con'), col = root.querySelector('.sp-r');
    const setH = (h) => { const max = col.clientHeight - 160; con.style.height = Math.max(90, Math.min(max, h)) + 'px'; YTB.LS.set('ytb:sp-con', parseInt(con.style.height, 10)); };
    const savedH = YTB.LS.get('ytb:sp-con', 0); if (savedH) con.style.height = savedH + 'px';
    grip.addEventListener('pointerdown', (e) => {
      e.preventDefault(); grip.setPointerCapture(e.pointerId);
      const y0 = e.clientY, h0 = con.offsetHeight;
      const mv = (ev) => setH(h0 - (ev.clientY - y0));
      grip.addEventListener('pointermove', mv);
      grip.addEventListener('pointerup', () => grip.removeEventListener('pointermove', mv), { once: true });
    });
    grip.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); setH(con.offsetHeight + (e.key === 'ArrowUp' ? 40 : -40)); } });
    return r;
  }
  function tab(name) {
    S.root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    S.root.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== name; });
  }
  // a second click within 4 s confirms, so no browser dialog is needed
  function confirmReset() {
    const b = S.r('reset');
    if (b.dataset.armed) { delete b.dataset.armed; b.textContent = 'Reset code'; return true; }
    b.dataset.armed = '1'; b.textContent = 'Click again to reset';
    setTimeout(() => { delete b.dataset.armed; b.textContent = 'Reset code'; }, 4000);
    return false;
  }

  function getCode() { return S.mon ? S.mon.getValue() : S.r('fallback').value; }
  function setCode(v) { if (S.mon) S.mon.setValue(v); else S.r('fallback').value = v; }
  let draftT = null;
  function saveDraftSoon() { clearTimeout(draftT); const k = draftKey(S.key, S.lang), v = getCode(); draftT = setTimeout(() => YTB.LS.set(k, v), 400); }
  function flushDraft() { if (!S?.p) return; clearTimeout(draftT); const v = getCode(); if (v && v !== J.starter(S.p, S.lang)) YTB.LS.set(draftKey(S.key, S.lang), v); }

  async function codeFor(lang) {
    const d = YTB.LS.get(draftKey(S.key, lang), null);
    if (d) return d;
    if ((await progress())[S.key]?.[lang]) {
      try { const { solution } = await YTB.api(`/api/dsa/solution?key=${encodeURIComponent(S.key)}&lang=${lang}`); if (solution?.code) return solution.code; } catch {}
    }
    return J.starter(S.p, lang);
  }
  function emptyConsole() {
    S.r('conh').textContent = '';
    S.r('res').innerHTML = `<p class="sp-empty">Press <b>Run</b> to try the examples, or <b>Submit</b> to run every test and tick off the checklist.${S.lang === 'python' ? ' Python runs in your browser; the first run takes a few seconds to load.' : ' Java is compiled and run on Wandbox.'}</p>`;
  }
  async function setLang(lang) {
    if (S.p) flushDraft();
    S.lang = lang; YTB.LS.set('ytb:dsa-lang', lang);
    S.r('lang').querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const key = S.key, code = await codeFor(lang);
    if (S.key !== key || S.lang !== lang) return;
    if (S.mon) window.monaco.editor.setModelLanguage(S.mon.getModel(), LANGS[lang].monaco);
    setCode(code);
    drawChecklist(); emptyConsole();
    if (lang === 'python') J.warmPython().catch(() => {});
  }
  async function startEditor() {
    const m = await loadMonaco();
    if (!m) { S.r('editor').hidden = true; S.r('fallback').hidden = false; return; }
    S.mon = m.editor.create(S.r('editor'), {
      value: S.r('fallback').value, language: LANGS[S.lang].monaco, theme: monacoTheme(),
      fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: 14, minimap: { enabled: false }, automaticLayout: true,
      scrollBeyondLastLine: false, padding: { top: 12 }, tabSize: 4, fixedOverflowWidgets: true,
    });
    S.mon.onDidChangeModelContent(saveDraftSoon);
    S.mon.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.Enter, () => judge(false));
    S.mon.addCommand(m.KeyMod.CtrlCmd | m.KeyMod.Shift | m.KeyCode.Enter, () => judge(true));
    window.addEventListener('ytb:theme', () => m.editor.setTheme(monacoTheme()));
    S.mon.focus();
  }

  /* ---------- checklist ---------- */
  function checklistState() {
    const groups = J.checklist(S.p.tests, null);
    const last = S.last[S.lang];
    if (last) return J.checklist(S.p.tests, last);                     // a submission in this visit
    const row = S.saved?.[S.lang];                                     // or the saved one
    if (row?.checks?.length) return groups.map((g) => { const c = row.checks.find((x) => x.label === g.label); return c ? { ...g, ran: c.total, passed: c.passed, done: c.total === g.total && c.passed === g.total } : g; });
    return groups;
  }
  function drawChecklist() {
    const gs = checklistState(), done = gs.filter((g) => g.done).length, any = gs.some((g) => g.ran);
    S.r('chk').innerHTML = gs.map((g) => {
      const cls = g.done ? 'pass' : g.ran ? 'fail' : '';
      return `<li class="${cls}"><i aria-hidden="true">${g.done ? '✓' : g.ran ? '✕' : ''}</i><span>${esc(g.label)}</span><small>${g.ran ? `${g.passed}/${g.total} passed` : g.total + (g.total === 1 ? ' test' : ' tests')}</small></li>`;
    }).join('');
    S.r('sum').textContent = any ? `${done} of ${gs.length} done in ${LANGS[S.lang].label}.` : `Nothing submitted in ${LANGS[S.lang].label} yet.`;
    const n = S.r('chkn'); n.textContent = `${done}/${gs.length}`; n.className = done === gs.length ? 'ok' : '';
    const solvedIn = Object.entries(S.saved || {}).filter(([, r]) => r.solved_at).map(([l]) => LANGS[l].label);
    const b = S.r('badge');
    b.className = 'sp-badge' + (solvedIn.length ? ' ok' : '');
    b.textContent = solvedIn.length ? `✓ Solved in ${solvedIn.join(' and ')}` : 'Not solved yet';
  }

  /* ---------- running ---------- */
  const status = (cls, html) => `<div class="sp-status ${cls}">${html}</div>`;
  async function judge(all) {
    if (!S?.p || S.busy) return;
    const key = S.key, lang = S.lang, p = S.p, code = getCode();
    flushDraft();
    const tests = all ? p.tests : p.tests.filter((t) => !t.hidden);
    S.busy = true; S.r('run').disabled = S.r('submit').disabled = true;
    const waitMsg = lang === 'java' ? 'Compiling and running your Java…' : J.pythonReady() ? 'Running your Python…' : 'Loading Python in your browser (only the first run is slow)…';
    S.r('conh').textContent = all ? '· Submit' : '· Run';
    S.r('res').innerHTML = status('wait', `<span class="sp-spin" aria-hidden="true"></span>${esc(waitMsg)}`);
    let out;
    try { out = await J.run(p, lang, code, tests); } catch (e) { out = { fatal: e.message || String(e) }; }
    S.busy = false; S.r('run').disabled = S.r('submit').disabled = false;
    if (S.key !== key) return;
    if (out.fatal) { S.r('res').innerHTML = status('bad', esc(out.fatal)); return; }
    if (out.compileError) {
      S.r('res').innerHTML = status('bad', "Your code didn't compile") + `<pre class="err">${esc(out.compileError.trim())}</pre>`;
      if (all) { S.last[lang] = tests.map(() => ({ pass: false })); drawChecklist(); save(key, lang, tests, S.last[lang], code); }
      return;
    }
    drawResults(tests, out, all);
    if (all) { S.last[lang] = out.results; drawChecklist(); await save(key, lang, tests, out.results, code); }
  }
  function drawResults(tests, out, all) {
    const p = S.p, passed = out.results.filter((r) => r.pass).length, total = tests.length;
    const ms = out.results.reduce((a, r) => a + (r.ms || 0), 0), limit = J.TIME_LIMIT[S.lang];
    let html = passed === total
      ? status('ok', `${all ? 'Accepted: every test passed' : 'All examples passed'} <small>${total} ${total === 1 ? 'test' : 'tests'}, ${ms} ms in your code</small>`)
      : status('bad', `${passed} of ${total} ${all ? 'tests' : 'examples'} passed`);
    if (!all && passed === total) html += '<p class="sp-note">Now Submit to run the hidden tests and tick off the checklist.</p>';
    let ex = 0, opened = false;
    const rows = tests.map((t, i) => {
      const r = out.results[i], label = t.hidden ? t.check : `Example ${++ex}`;
      const why = r.pass ? '' : r.error ? 'Error' : r.slow ? `Too slow: ${r.ms} ms (limit ${limit / 1000} s)` : 'Wrong answer';
      const showIn = !t.hidden || (!r.pass && JSON.stringify(t.in).length < 400);
      const d = [];
      if (showIn) d.push(`<dt>Input</dt><dd>${fmtIn(p, t)}</dd>`);
      if (r.error) d.push(`<dt>Error</dt><dd>${esc(r.error)}</dd>`);
      else if (!r.pass && !r.slow && 'out' in t) d.push(`<dt>Expected</dt><dd>${fmtOut(p, t.out)}</dd><dt>Yours</dt><dd>${r.got === 'SAME_NODE' ? 'You returned an original node: build new nodes instead' : r.got === 'CYCLE' ? 'Your list or tree loops back on itself' : fmtOut(p, r.got)}</dd>`);
      else if (!r.pass && !r.slow) d.push('<dt>Note</dt><dd>Your output on this large input is different from the correct answer.</dd>');
      else if (showIn && 'out' in t) d.push(`<dt>Output</dt><dd>${fmtOut(p, r.got)}</dd>`);
      const open = !r.pass && d.length && !opened; if (open) opened = true;
      return `<details class="sp-t ${r.pass ? 'pass' : 'fail'}"${open ? ' open' : ''}><summary><b aria-hidden="true">${r.pass ? '✓' : '✕'}</b><span>${esc(label)}</span>${why ? `<span class="why">${esc(why)}</span>` : ''}<small>${r.ms != null ? r.ms + ' ms' : ''}</small></summary>${d.length ? `<dl>${d.join('')}</dl>` : ''}</details>`;
    });
    html += `<div class="sp-tests">${rows.join('')}</div>`;
    if (out.stdout && out.stdout.trim()) html += `<h4>What your code printed</h4><pre>${esc(out.stdout.trim().slice(0, 4000))}</pre>`;
    if (out.stderr && out.stderr.trim()) html += `<h4>Errors</h4><pre class="err">${esc(out.stderr.trim().slice(0, 4000))}</pre>`;
    S.r('res').innerHTML = html;
  }
  async function save(key, lang, tests, results, code) {
    const passed = results.filter((r) => r.pass).length, total = tests.length;
    const checks = J.checklist(tests, results).map((g) => ({ label: g.label, passed: g.passed, total: g.total }));
    const was = isSolved(S.saved);
    const row = { ...(S.saved?.[lang] || {}), topic_key: key, lang, passed, total, checks };
    if (passed === total && !row.solved_at) row.solved_at = Math.floor(Date.now() / 1000);
    const map = await progress();
    (map[key] ??= {})[lang] = row;
    if (S.key === key) { S.saved = map[key]; drawChecklist(); }
    if (!was && passed === total) { YTB.toast(`Solved! ${S.p.title} is ticked off.`); S.onSolved && S.onSolved(key); }
    if (!YTB.user) return;
    try { await YTB.api('/api/dsa/submit', { method: 'POST', body: { key, lang, passed, total, checks, code } }); }
    catch (e) { YTB.toast(`Couldn't save your result (${e.message}). It still counts on this device.`); }
  }

  /* ---------- public ---------- */
  async function mount(root, key, opts = {}) {
    addCss();
    S = { root, key, lang: YTB.LS.get('ytb:dsa-lang', 'java'), last: {}, mon: null, p: null, onSolved: opts.onSolved };
    S.r = skeleton(root, opts);
    let P;
    try { P = await problems(); } catch { S.r('res').innerHTML = status('bad', "Couldn't load the question. Check your connection and reload the page."); return null; }
    const p = P[key]; if (!p) return null;
    S.p = p;
    S.r('crumb').textContent = p.title; S.r('title').textContent = p.title; S.r('desc').textContent = p.desc; S.r('sig').textContent = signature(p);
    let n = 0;
    S.r('ex').innerHTML = p.tests.filter((t) => !t.hidden).map((t) => `<div><b>Example ${++n}</b>${fmtIn(p, t)}<br><i>Output:</i> ${fmtOut(p, t.out)}</div>`).join('');
    S.saved = (await progress())[key] || null;
    drawChecklist();
    await setLang(S.lang);
    startEditor();
    return p;
  }
  window.addEventListener('beforeunload', () => flushDraft());
  window.YTBSolver = { mount, problems };
})();
