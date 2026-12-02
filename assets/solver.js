/* YourTechBuddy practice solver: one judged problem per DSA topic, solved in the page.
   Needs assets/judge.js (window.YTBJudge) and assets/ytb.js (window.YTB).
   YTBSolver.mount(el, topicKey, { onSolved }) shows a topic's problem; call it again for the next topic. */
(function () {
  const J = window.YTBJudge, esc = (s) => YTB.esc(String(s));
  const BASE = new URL('.', document.currentScript.src).href;
  const LANGS = { java: { label: 'Java', monaco: 'java' }, python: { label: 'Python', monaco: 'python' } };
  const draftKey = (k, l) => `ytb:dsa-code:${k}:${l}`;

  /* ---------- data ---------- */
  let probsP = null;
  const problems = () => (probsP ??= fetch(BASE + 'dsa-problems.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { probsP = null; throw e; }));
  let progP = null;
  function progress(refresh) {
    if (refresh) progP = null;
    return (progP ??= (async () => {
      const map = {};
      if (!YTB.user) return map;
      try {
        const { items } = await YTB.api('/api/dsa/progress');
        for (const r of items) (map[r.topic_key] ??= {})[r.lang] = r;
      } catch {}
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

  /* ---------- styles ---------- */
  const css = `
  .sv{display:flex;flex-direction:column;gap:14px;padding:18px;border:1px solid var(--accent);border-radius:var(--r);background:var(--accent-soft)}
  .sv[hidden]{display:none}
  .sv-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .sv-h b{font-size:15px}
  .sv-badge{font:600 12.5px var(--sans);padding:3px 10px;border-radius:99px;border:1px solid var(--border-strong);color:var(--muted);background:var(--panel)}
  .sv-badge.ok{border-color:var(--ok);color:var(--ok);background:var(--ok-soft)}
  .sv-top{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:16px;align-items:start}
  .sv-q h3{margin:0 0 6px;font:600 19px/1.3 var(--sans)}
  .sv-q p{margin:0 0 10px;line-height:1.6;max-width:72ch}
  .sv-sig{display:inline-block;font:500 13px/1.5 var(--mono);padding:6px 10px;border-radius:var(--r-sm);background:var(--panel);border:1px solid var(--border);overflow-x:auto;max-width:100%}
  .sv-ex{display:flex;flex-direction:column;gap:8px;margin-top:12px}
  .sv-ex div{padding:10px 12px;border-radius:var(--r-sm);background:var(--panel);border:1px solid var(--border);font:13px/1.6 var(--mono);overflow-x:auto}
  .sv-ex small{display:block;font:600 12px var(--sans);color:var(--muted);margin-bottom:2px}
  .sv-ex i{font-style:normal;color:var(--muted)}
  .sv-chk{padding:12px 14px;border-radius:var(--r-sm);background:var(--panel);border:1px solid var(--border)}
  .sv-chk b{display:block;font-size:14px}
  .sv-chk > span{display:block;font-size:12.5px;color:var(--muted);margin:2px 0 10px;line-height:1.45}
  .sv-chk ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}
  .sv-chk li{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.4}
  .sv-chk li i{flex:none;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;font:700 11px var(--sans);font-style:normal;border:1.5px solid var(--border-strong);color:transparent;margin-top:1px}
  .sv-chk li.pass i{background:var(--ok);border-color:var(--ok);color:var(--on-accent)}
  .sv-chk li.fail i{border-color:var(--err);color:var(--err)}
  .sv-chk li small{margin-left:auto;font:500 11.5px var(--mono);color:var(--faint);white-space:nowrap}
  .sv-chk .sv-sum{margin-top:10px;padding-top:9px;border-top:1px solid var(--border);font-size:12.5px;color:var(--muted)}
  .sv-ed{border:1px solid var(--border);border-radius:var(--r-sm);overflow:hidden;background:var(--panel)}
  .sv-bar{display:flex;align-items:center;gap:10px;padding:7px 10px;border-bottom:1px solid var(--border);background:var(--panel2)}
  .sv-bar .sp{flex:1}
  .sv-lang{display:inline-flex;gap:2px;padding:3px;border:1px solid var(--border);border-radius:99px;background:var(--panel)}
  .sv-lang button{border:0;background:none;padding:4px 13px;border-radius:99px;font:500 13px var(--sans);color:var(--text);cursor:pointer}
  .sv-lang button[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
  .sv-editor{height:400px}
  .sv-fallback{display:block;width:100%;height:400px;border:0;resize:vertical;padding:12px;font:13.5px/1.55 var(--mono);background:var(--panel);color:var(--text);tab-size:4}
  .sv-fallback[hidden],.sv-editor[hidden]{display:none}
  .sv-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .sv-acts .hint{font-size:12.5px;color:var(--faint)}
  .sv-res:empty{display:none}
  .sv-res{display:flex;flex-direction:column;gap:8px}
  .sv-status{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:11px 14px;border-radius:var(--r-sm);border:1px solid var(--border);background:var(--panel);font-weight:600}
  .sv-status.ok{border-color:var(--ok);color:var(--ok);background:var(--ok-soft)}
  .sv-status.bad{border-color:var(--err);color:var(--err);background:var(--err-soft)}
  .sv-status.wait{color:var(--muted);font-weight:500}
  .sv-status small{font:500 12.5px var(--sans);color:var(--muted)}
  .sv-spin{width:14px;height:14px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent);animation:svspin .8s linear infinite}
  @keyframes svspin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.sv-spin{animation:none}}
  .sv-res pre{margin:0;padding:10px 12px;border-radius:var(--r-sm);background:var(--panel);border:1px solid var(--border);font:12.5px/1.55 var(--mono);white-space:pre-wrap;overflow-x:auto;max-height:260px;overflow-y:auto}
  .sv-res pre.err{border-color:var(--err);color:var(--err)}
  .sv-tests{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--r-sm);background:var(--panel);overflow:hidden}
  .sv-t{border-top:1px solid var(--border)} .sv-t:first-child{border-top:0}
  .sv-t > summary{list-style:none;display:flex;align-items:center;gap:10px;padding:9px 12px;cursor:pointer;font-size:13.5px}
  .sv-t > summary::-webkit-details-marker{display:none}
  .sv-t > summary i{flex:none;font-style:normal;font-weight:700;width:16px;text-align:center}
  .sv-t.pass > summary i{color:var(--ok)} .sv-t.fail > summary i{color:var(--err)}
  .sv-t > summary small{margin-left:auto;font:500 12px var(--mono);color:var(--faint)}
  .sv-t .why{color:var(--err);font-size:12.5px}
  .sv-t dl{margin:0;padding:0 12px 12px 38px;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;font:12.5px/1.55 var(--mono)}
  .sv-t dt{color:var(--muted);font-family:var(--sans)} .sv-t dd{margin:0;word-break:break-all}
  .sv-res h4{margin:4px 0 0;font:600 13px var(--sans);color:var(--muted)}
  @media (max-width:900px){.sv-top{grid-template-columns:minmax(0,1fr)} .sv-editor,.sv-fallback{height:340px} .sv{padding:14px}}`;
  function addCss() { if (document.getElementById('sv-css')) return; const s = document.createElement('style'); s.id = 'sv-css'; s.textContent = css; document.head.appendChild(s); }

  /* ---------- formatting ---------- */
  const typeName = { 'int[]': 'int[]', 'int[][]': 'int[][]', ListCycle: 'ListNode', GraphNode: 'Node' };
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

  /* ---------- the one solver on the page ---------- */
  let S = null; // { el, key, p, lang, ed, mon, onSolved, last: {java, python}, saved }
  function skeleton(el) {
    el.className = 'sv';
    el.innerHTML = `
      <div class="sv-h"><b>Solve it here</b><span class="sv-badge" data-r="badge">Not solved yet</span></div>
      <div class="sv-top">
        <div class="sv-q"><h3 data-r="title"></h3><p data-r="desc"></p><div class="sv-sig" data-r="sig"></div><div class="sv-ex" data-r="ex"></div></div>
        <aside class="sv-chk" aria-label="Checklist"><b>Checklist</b><span>Each line ticks when your latest submission passes every test in it.</span><ul data-r="chk"></ul><div class="sv-sum" data-r="sum"></div></aside>
      </div>
      <div class="sv-ed">
        <div class="sv-bar">
          <div class="sv-lang" role="group" aria-label="Language" data-r="lang">${Object.entries(LANGS).map(([k, l]) => `<button type="button" data-lang="${k}" aria-pressed="false">${l.label}</button>`).join('')}</div>
          <span class="sp"></span>
          <button type="button" class="btn sm ghost" data-r="reset">Reset code</button>
        </div>
        <div class="sv-editor" data-r="editor"></div>
        <textarea class="sv-fallback" data-r="fallback" spellcheck="false" aria-label="Your solution" hidden></textarea>
      </div>
      <div class="sv-acts">
        <button type="button" class="btn" data-r="run">Run examples</button>
        <button type="button" class="btn primary" data-r="submit">Submit</button>
        <span class="hint">Run checks the examples. Submit runs every test, including hidden edge cases and big inputs, and saves your result.</span>
      </div>
      <div class="sv-res" data-r="res" aria-live="polite"></div>`;
    const r = (n) => el.querySelector(`[data-r="${n}"]`);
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
    return r;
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
    const row = (await progress())[S.key]?.[lang];
    if (row) {
      try { const { solution } = await YTB.api(`/api/dsa/solution?key=${encodeURIComponent(S.key)}&lang=${lang}`); if (solution?.code) return solution.code; } catch {}
    }
    return J.starter(S.p, lang);
  }
  async function setLang(lang) {
    if (S.p) flushDraft();
    S.lang = lang; YTB.LS.set('ytb:dsa-lang', lang);
    S.r('lang').querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (!S.p) return;
    const key = S.key, code = await codeFor(lang);
    if (S.key !== key || S.lang !== lang) return;
    if (S.mon) window.monaco.editor.setModelLanguage(S.mon.getModel(), LANGS[lang].monaco);
    setCode(code);
    drawChecklist(); S.r('res').innerHTML = '';
    if (lang === 'python') J.warmPython().catch(() => {});
  }

  async function startEditor() {
    const m = await loadMonaco();
    if (!m) { S.r('editor').hidden = true; S.r('fallback').hidden = false; return; }
    const value = S.r('fallback').value;
    S.mon = m.editor.create(S.r('editor'), {
      value, language: LANGS[S.lang].monaco, theme: monacoTheme(),
      fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: 13.5, minimap: { enabled: false }, automaticLayout: true,
      scrollBeyondLastLine: false, padding: { top: 10 }, tabSize: 4, renderLineHighlight: 'line', fixedOverflowWidgets: true,
    });
    S.mon.onDidChangeModelContent(saveDraftSoon);
    S.mon.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.Enter, () => judge(false));
    S.mon.addCommand(m.KeyMod.CtrlCmd | m.KeyMod.Shift | m.KeyCode.Enter, () => judge(true));
    window.addEventListener('ytb:theme', () => m.editor.setTheme(monacoTheme()));
  }

  /* ---------- checklist ---------- */
  function checklistState() {
    const groups = J.checklist(S.p.tests, null);
    const last = S.last[S.lang];
    if (last?.all) return J.checklist(S.p.tests, last.results);        // a submission in this visit
    const row = S.saved?.[S.lang];                                        // or the saved one
    if (row?.checks?.length) return groups.map((g) => { const c = row.checks.find((x) => x.label === g.label); return c ? { ...g, ran: c.total, passed: c.passed, done: c.total === g.total && c.passed === g.total } : g; });
    return groups;
  }
  function drawChecklist() {
    const gs = checklistState(), done = gs.filter((g) => g.done).length;
    S.r('chk').innerHTML = gs.map((g) => {
      const cls = g.done ? 'pass' : g.ran ? 'fail' : '';
      return `<li class="${cls}"><i aria-hidden="true">${g.done ? '✓' : g.ran ? '✕' : ''}</i><span>${esc(g.label)}</span><small>${g.ran ? `${g.passed}/${g.total}` : g.total + (g.total === 1 ? ' test' : ' tests')}</small></li>`;
    }).join('');
    const any = gs.some((g) => g.ran);
    S.r('sum').textContent = any ? `${done} of ${gs.length} checks done in ${LANGS[S.lang].label}` : `Submit your ${LANGS[S.lang].label} solution to fill this in.`;
    const solvedIn = Object.entries(S.saved || {}).filter(([, r]) => r.solved_at).map(([l]) => LANGS[l].label);
    const b = S.r('badge');
    b.className = 'sv-badge' + (solvedIn.length ? ' ok' : '');
    b.textContent = solvedIn.length ? `✓ Solved in ${solvedIn.join(' and ')}` : 'Not solved yet';
  }

  /* ---------- running ---------- */
  function status(cls, html) { return `<div class="sv-status ${cls}">${html}</div>`; }
  async function judge(all) {
    if (!S?.p || S.busy) return;
    const key = S.key, lang = S.lang, p = S.p, code = getCode();
    flushDraft();
    const tests = all ? p.tests : p.tests.filter((t) => !t.hidden);
    S.busy = true; S.r('run').disabled = S.r('submit').disabled = true;
    const waitMsg = lang === 'java' ? 'Compiling and running your Java…' : J.pythonReady() ? 'Running your Python…' : 'Loading Python in your browser (only the first run is slow)…';
    S.r('res').innerHTML = status('wait', `<span class="sv-spin" aria-hidden="true"></span>${esc(waitMsg)}`);
    let out;
    try { out = await J.run(p, lang, code, tests); }
    catch (e) { out = { fatal: e.message || String(e) }; }
    S.busy = false; S.r('run').disabled = S.r('submit').disabled = false;
    if (S.key !== key) return;
    if (out.fatal) { S.r('res').innerHTML = status('bad', esc(out.fatal)); return; }
    if (out.compileError) {
      S.r('res').innerHTML = status('bad', 'Your code didn\'t compile') + `<pre class="err">${esc(out.compileError.trim())}</pre>`;
      if (all) save(key, lang, tests, tests.map(() => ({ pass: false })), code);
      return;
    }
    const passed = out.results.filter((r) => r.pass).length, total = tests.length;
    S.last[lang] = { all, results: out.results };
    drawResults(tests, out, all);
    if (all) { drawChecklist(); await save(key, lang, tests, out.results, code); }
  }
  function drawResults(tests, out, all) {
    const p = S.p, passed = out.results.filter((r) => r.pass).length, total = tests.length;
    const ms = out.results.reduce((a, r) => a + (r.ms || 0), 0);
    const limit = J.TIME_LIMIT[S.lang];
    let head = passed === total
      ? status('ok', `${all ? 'Accepted: every test passed' : 'All examples passed'} <small>${total} ${total === 1 ? 'test' : 'tests'}, ${ms} ms in your code</small>`)
      : status('bad', `${passed} of ${total} ${all ? 'tests' : 'examples'} passed`);
    if (!all && passed === total) head += '<p class="hint" style="margin:0;font-size:13px;color:var(--muted)">Now press Submit to run the hidden tests and tick off the checklist.</p>';
    let ex = 0;
    const rows = tests.map((t, i) => {
      const r = out.results[i], label = t.hidden ? t.check : `Example ${++ex}`;
      const why = r.pass ? '' : r.error ? 'Error' : r.slow ? `Too slow: ${r.ms} ms (limit ${limit / 1000} s)` : 'Wrong answer';
      const small = JSON.stringify(t.in).length < 400;
      const showIn = !t.hidden || (!r.pass && small);
      const details = [];
      if (showIn) details.push(`<dt>Input</dt><dd>${fmtIn(p, t)}</dd>`);
      if (r.error) details.push(`<dt>Error</dt><dd>${esc(r.error)}</dd>`);
      else if (!r.pass && 'out' in t) details.push(`<dt>Expected</dt><dd>${fmtOut(p, t.out)}</dd><dt>Yours</dt><dd>${r.got === 'SAME_NODE' ? 'You returned an original node: build new nodes instead' : r.got === 'CYCLE' ? 'Your list or tree loops back on itself' : fmtOut(p, r.got)}</dd>`);
      else if (!r.pass && !r.slow) details.push(`<dt>Note</dt><dd>${t.outHash != null ? 'Your output on this large input is different from the correct answer.' : ''}</dd>`);
      else if (showIn && 'out' in t) details.push(`<dt>Output</dt><dd>${fmtOut(p, r.got)}</dd>`);
      return `<details class="sv-t ${r.pass ? 'pass' : 'fail'}" ${!r.pass && details.length && !S.openedFail ? (S.openedFail = 'open') : ''}><summary><i aria-hidden="true">${r.pass ? '✓' : '✕'}</i><span>${esc(label)}</span>${why ? `<span class="why">${esc(why)}</span>` : ''}<small>${r.ms != null ? r.ms + ' ms' : ''}</small></summary>${details.length ? `<dl>${details.join('')}</dl>` : ''}</details>`;
    });
    S.openedFail = null;
    let html = head + `<div class="sv-tests">${rows.join('')}</div>`;
    if (out.stdout && out.stdout.trim()) html += `<h4>What your code printed</h4><pre>${esc(out.stdout.trim().slice(0, 4000))}</pre>`;
    if (out.stderr && out.stderr.trim()) html += `<h4>Errors</h4><pre class="err">${esc(out.stderr.trim().slice(0, 4000))}</pre>`;
    S.r('res').innerHTML = html;
  }
  async function save(key, lang, tests, results, code) {
    const passed = results.filter((r) => r.pass).length, total = tests.length;
    const checks = J.checklist(tests, results).map((g) => ({ label: g.label, passed: g.passed, total: g.total }));
    const was = isSolved(S.saved);
    const row = { ...(S.saved?.[lang] || {}), topic_key: key, lang, passed, total, checks, updated_at: Date.now() / 1000 };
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
  async function mount(el, key, opts = {}) {
    addCss();
    if (!S || S.el !== el) {
      S = { el, r: skeleton(el), lang: YTB.LS.get('ytb:dsa-lang', 'java'), last: {}, mon: null };
      S.r('lang').querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
      // the editor loads when the solver scrolls into view, so the topic page stays fast
      const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); startEditor(); } }, { rootMargin: '300px' });
      io.observe(el);
      S.r('fallback').value = '';
    }
    if (S.p) flushDraft();
    S.key = key; S.onSolved = opts.onSolved; S.last = {}; S.p = null;
    S.r('res').innerHTML = '';
    let P;
    try { P = await problems(); } catch { if (S.key === key) { el.hidden = false; S.r('res').innerHTML = status('bad', "Couldn't load the practice problem. Check your connection and reload the page."); } return; }
    if (S.key !== key) return;
    const p = P[key];
    el.hidden = !p; if (!p) return;
    S.p = p;
    S.r('title').textContent = p.title;
    S.r('desc').textContent = p.desc;
    S.r('sig').textContent = signature(p);
    let n = 0;
    S.r('ex').innerHTML = p.tests.filter((t) => !t.hidden).map((t) => `<div><small>Example ${++n}</small>${fmtIn(p, t)}<br><i>Output:</i> ${fmtOut(p, t.out)}</div>`).join('');
    S.saved = (await progress())[key] || null;
    if (S.key !== key) return;
    drawChecklist();
    await setLang(S.lang);
  }
  window.addEventListener('beforeunload', () => flushDraft());

  window.YTBSolver = {
    mount,
    problems,
    // { topicKey: true } for every topic solved in either language
    async solved() { const m = await progress(); return Object.fromEntries(Object.entries(m).filter(([, rows]) => isSolved(rows)).map(([k]) => [k, true])); },
  };
})();
