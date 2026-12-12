/* YourTechBuddy dry-run visualiser: run code step by step and watch every line, variable and call.
   Python runs in the browser (Pyodide). Java, C, C++, Go and JavaScript are traced on our sandbox server
   through the site API (Premium): pass { lang: 'java' | 'c' | 'cpp' | 'go' | 'js' }.
   Drop it anywhere:
     <div data-dryrun><script type="text/plain">nums = [3, 1, 2]
   print(sorted(nums))</script></div>
   or from code: YTBDryRun.mount(el, { code }) · YTBDryRun.open(code) (opens in a pop-up).
   Python runs in a Web Worker (Pyodide), so the page never freezes; long or endless loops are cut off. */
(function () {
  if (window.YTBDryRun) return;
  const PYODIDE = window.YTB_PYODIDE_URL || 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const MAX_STEPS = 1500, TIMEOUT = 12000;

  /* ---------- the tracer, run inside the worker ---------- */
  const TRACER = String.raw`
import sys, io, types, json, collections
MAX = __ytb_max
steps = []
out = io.StringIO()
class _Stop(Exception): pass
def enc(v, d=0):
    t = type(v)
    if v is None or t in (bool, int, float): return {'t': 'p', 'v': repr(v)}
    if t is str: return {'t': 's', 'v': v[:120]}
    if d > 2: return {'t': 'p', 'v': '…'}
    if t in (list, tuple) or isinstance(v, collections.deque):
        k = 'tuple' if t is tuple else 'deque' if isinstance(v, collections.deque) else 'list'
        items = list(v)
        return {'t': 'l', 'k': k, 'n': len(items), 'v': [enc(x, d + 1) for x in items[:40]]}
    if isinstance(v, dict): return {'t': 'd', 'n': len(v), 'v': [[enc(a, d + 1), enc(b, d + 1)] for a, b in list(v.items())[:30]]}
    if t in (set, frozenset):
        try: items = sorted(v)
        except Exception: items = list(v)
        return {'t': 'set', 'n': len(v), 'v': [enc(x, d + 1) for x in items[:30]]}
    if isinstance(v, (types.FunctionType, types.BuiltinFunctionType, types.ModuleType, type)): return None
    if hasattr(v, '__dict__'): return {'t': 'o', 'c': t.__name__, 'v': [[a, enc(b, d + 1)] for a, b in list(vars(v).items())[:12]]}
    return {'t': 'p', 'v': repr(v)[:80]}
def frame_vars(f):
    res = {}
    for name, val in list(f.f_locals.items()):
        if name.startswith('__'): continue
        e = enc(val)
        if e is not None: res[name] = e
    return res
def snap(frame, event, arg):
    stack = []
    f = frame
    while f is not None:
        if f.f_code.co_filename == '<code>':
            c = f.f_code
            stack.append({'fn': c.co_name, 'line': f.f_lineno, 'vars': frame_vars(f), 'args': list(c.co_varnames[:c.co_argcount + c.co_kwonlyargcount])})
        f = f.f_back
    stack.reverse()
    s = {'line': frame.f_lineno, 'ev': event, 'stack': stack, 'out': out.getvalue()[-3000:]}
    if event == 'return': s['ret'] = enc(arg)
    steps.append(s)
    if len(steps) >= MAX: raise _Stop()
def tracer(frame, event, arg):
    if frame.f_code.co_filename != '<code>': return None
    if event in ('line', 'return'): snap(frame, event, arg)
    return tracer
result = {'steps': steps, 'error': None, 'cut': False}
old_out, old_in = sys.stdout, sys.stdin
sys.stdout = out
sys.stdin = io.StringIO(__ytb_stdin)
try:
    code = compile(__ytb_code, '<code>', 'exec')
    g = {'__name__': '__main__'}
    sys.settrace(tracer)
    try:
        exec(code, g)
    finally:
        sys.settrace(None)
except _Stop:
    result['cut'] = True
except SyntaxError as e:
    result['error'] = {'line': e.lineno or 0, 'msg': 'SyntaxError: ' + str(e.msg)}
except BaseException as e:
    tb = e.__traceback__
    line = 0
    while tb is not None:
        if tb.tb_frame.f_code.co_filename == '<code>': line = tb.tb_lineno
        tb = tb.tb_next
    result['error'] = {'line': line, 'msg': type(e).__name__ + ': ' + str(e)}
finally:
    sys.stdout, sys.stdin = old_out, old_in
result['out'] = out.getvalue()[-6000:]
json.dumps(result)
`;
  const WORKER = `
importScripts(${JSON.stringify(PYODIDE)} + 'pyodide.js');
const ready = loadPyodide({ indexURL: ${JSON.stringify(PYODIDE)} });
self.onmessage = async (e) => {
  try {
    const py = await ready;
    py.globals.set('__ytb_code', e.data.code);
    py.globals.set('__ytb_stdin', e.data.stdin || '');
    py.globals.set('__ytb_max', ${MAX_STEPS});
    const json = py.runPython(e.data.tracer);
    postMessage({ ok: true, json });
  } catch (err) { postMessage({ ok: false, error: String(err) }); }
};`;
  let worker = null, workerReady = false;
  const newWorker = () => { worker = new Worker(URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))); workerReady = false; return worker; };
  const LANG_NAMES = { py: 'Python', java: 'Java', c: 'C', cpp: 'C++', go: 'Go', js: 'JavaScript' };
  async function remoteTrace(code, stdin, lang) {
    if (!window.YTB || !YTB.api) return { fatal: 'Sign in to use the dry run for ' + LANG_NAMES[lang] + '.' };
    try { return await YTB.api('/api/dryrun/run', { method: 'POST', body: { lang, code, stdin } }); }
    catch (e) {
      if (e.status === 401) return { fatal: 'Please sign in to use the dry run.' };
      return { fatal: e.message || 'Could not reach the dry run server. Try again.' };
    }
  }
  function trace(code, stdin, lang) {
    if (lang && lang !== 'py') return remoteTrace(code, stdin || '', lang);
    if (!worker) newWorker();
    return new Promise((resolve) => {
      const w = worker;
      const timer = setTimeout(() => { w.terminate(); worker = null; resolve({ fatal: `Stopped after ${TIMEOUT / 1000} seconds. Is there an endless loop, or a very slow step?` }); }, TIMEOUT + (workerReady ? 0 : 20000));
      w.onmessage = (e) => { clearTimeout(timer); workerReady = true; resolve(e.data.ok ? JSON.parse(e.data.json) : { fatal: 'Python could not start: ' + e.data.error }); };
      w.onerror = (e) => { clearTimeout(timer); worker = null; resolve({ fatal: 'Python could not load. Check your connection and try again.' + (e.message ? ' (' + e.message + ')' : '') }); };
      w.postMessage({ code, stdin, tracer: TRACER });
    });
  }

  /* ---------- styles ---------- */
  const CSS = `
.ytb-dr{border:1px solid var(--border,#ddd);border-radius:var(--r,14px);background:var(--panel,#fff);overflow:hidden;font-size:14px;color:var(--text,#111)}
.ytb-dr *{box-sizing:border-box}
.ytb-dr .dr-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--border,#ddd);background:var(--panel2,#f7f7f7)}
.ytb-dr .dr-bar b{font-size:14px;margin-right:auto}
.ytb-dr button{font:inherit;font-size:13.5px;font-weight:600;border:1px solid var(--border-strong,#bbb);background:var(--panel,#fff);color:var(--text,#111);border-radius:9px;padding:7px 12px;min-height:36px;cursor:pointer}
.ytb-dr button.pri{background:var(--accent,#127);border-color:var(--accent,#127);color:var(--on-accent,#fff)}
.ytb-dr button:disabled{opacity:.45;cursor:default}
.ytb-dr select.dr-lang{font:inherit;font-size:13.5px;font-weight:600;border:1px solid var(--border-strong,#bbb);background:var(--panel,#fff);color:var(--text,#111);border-radius:9px;padding:6px 10px;min-height:36px}
.ytb-dr pre.dr-cmp{margin:0;padding:10px 12px;max-height:220px;overflow:auto;font:12.5px/1.5 var(--mono,ui-monospace,monospace);white-space:pre-wrap;background:var(--bg,#fafafa);border-top:1px solid var(--border,#ddd)}
.ytb-dr .dr-ed{position:relative;display:flex;font:13.5px/1.55 var(--mono,ui-monospace,monospace);background:var(--bg,#fafafa)}
.ytb-dr .dr-gut{padding:10px 8px 10px 10px;text-align:right;color:var(--faint,#999);user-select:none;white-space:pre}
.ytb-dr textarea{flex:1;min-height:220px;border:0;outline:0;resize:vertical;padding:10px 12px 10px 4px;background:transparent;color:inherit;font:inherit;white-space:pre;overflow:auto;tab-size:4}
.ytb-dr .dr-run{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);min-height:260px}
.ytb-dr .dr-code{font:13px/1.6 var(--mono,ui-monospace,monospace);background:var(--bg,#fafafa);overflow:auto;max-height:440px;border-right:1px solid var(--border,#ddd);padding:8px 0}
.ytb-dr .dr-ln{display:flex;white-space:pre;padding:0 10px 0 0;border-left:3px solid transparent}
.ytb-dr .dr-ln i{font-style:normal;width:36px;flex:none;text-align:right;padding-right:10px;color:var(--faint,#999)}
.ytb-dr .dr-ln.prev{background:rgba(217,164,65,.14)}
.ytb-dr .dr-ln.cur{background:rgba(20,120,140,.16);border-left-color:var(--accent,#127)}
.ytb-dr .dr-ln.err{background:rgba(200,40,40,.15);border-left-color:var(--err,#c22)}
.ytb-dr .dr-state{padding:10px 12px;overflow:auto;max-height:440px;display:flex;flex-direction:column;gap:10px}
.ytb-dr .dr-msg{font-size:13.5px;color:var(--muted,#555)}
.ytb-dr .dr-msg b{color:var(--text,#111)}
.ytb-dr .dr-fr{border:1px solid var(--border,#ddd);border-radius:10px;padding:8px 10px;background:var(--panel,#fff)}
.ytb-dr .dr-fr.top{border-color:var(--accent,#127);box-shadow:0 0 0 1px var(--accent,#127) inset}
.ytb-dr .dr-fr h4{margin:0 0 6px;font:600 12.5px var(--mono,ui-monospace,monospace);color:var(--muted,#555)}
.ytb-dr .dr-var{display:flex;gap:10px;align-items:flex-start;padding:3px 0;font:13px var(--mono,ui-monospace,monospace)}
.ytb-dr .dr-var > span{flex:none;min-width:54px;color:var(--muted,#555);padding-top:4px}
.ytb-dr .dr-var.chg > span{color:var(--accent,#127);font-weight:700}
.ytb-dr .dr-val{min-width:0;display:flex;flex-wrap:wrap;gap:3px;align-items:flex-start}
.ytb-dr .dr-p{padding:3px 7px;border-radius:6px;background:var(--panel2,#f2f2f2);border:1px solid var(--border,#ddd)}
.ytb-dr .dr-var.chg .dr-p{background:rgba(20,120,140,.14);border-color:var(--accent,#127)}
.ytb-dr .dr-arr{display:flex;flex-wrap:wrap;gap:3px;padding-bottom:16px}
.ytb-dr .dr-cell{position:relative;min-width:30px;padding:12px 6px 4px;text-align:center;border-radius:6px;border:1px solid var(--border,#ddd);background:var(--panel,#fff)}
.ytb-dr .dr-cell small{position:absolute;top:1px;left:0;right:0;font-size:9.5px;color:var(--faint,#999)}
.ytb-dr .dr-cell b{position:absolute;top:calc(100% + 2px);left:50%;transform:translateX(-50%);font-size:10px;color:var(--accent,#127);white-space:nowrap}
.ytb-dr .dr-cell.ptr{border-color:var(--accent,#127);background:rgba(20,120,140,.1)}
.ytb-dr .dr-kind{font-size:11px;color:var(--faint,#999);align-self:center;margin-right:3px}
.ytb-dr .dr-cs{border:1px solid var(--border,#ddd);border-radius:10px;background:var(--panel,#fff);overflow:hidden;flex:none}
.ytb-dr .dr-cs-h{display:flex;align-items:baseline;gap:8px;padding:7px 10px;font-weight:600;font-size:12.5px;color:var(--muted,#555);border-bottom:1px solid var(--border,#ddd);background:var(--panel2,#f7f7f7)}
.ytb-dr .dr-cs-h small{font-weight:500;color:var(--faint,#999)}
.ytb-dr .dr-cs-list{display:flex;flex-direction:column;justify-content:flex-end;padding:5px;gap:3px;min-height:calc(var(--rows,1) * 31px + 10px)}
.ytb-dr button.dr-cr{display:flex;align-items:center;gap:10px;width:100%;min-height:28px;padding:3px 9px;border-radius:7px;border:1px solid var(--border,#ddd);background:var(--panel2,#f7f7f7);font:500 12.5px var(--mono,ui-monospace,monospace);text-align:left;color:var(--text,#111)}
.ytb-dr button.dr-cr .a b{color:var(--text,#111)}
.ytb-dr button.dr-cr.top .a b{color:inherit}
.ytb-dr .dr-state>.dr-msg:first-child{flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ytb-dr button.dr-cr .a{color:var(--muted,#555);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}
.ytb-dr button.dr-cr .d{flex:none;font-size:11px;color:var(--faint,#999)}
.ytb-dr button.dr-cr.top{background:var(--accent,#127);border-color:var(--accent,#127);color:var(--on-accent,#fff)}
.ytb-dr button.dr-cr.top .a,.ytb-dr button.dr-cr.top .d{color:inherit;opacity:.85}
.ytb-dr button.dr-cr.sel:not(.top){border-color:var(--accent,#127);box-shadow:0 0 0 1px var(--accent,#127) inset}
.ytb-dr button.dr-cr.ret .a::after{content:attr(data-ret);margin-left:8px;color:#7fe0b0;font-weight:700}
.ytb-dr button.dr-more{min-height:24px;padding:2px 9px;font-size:12px;font-weight:500;border-style:dashed;color:var(--muted,#555);background:transparent}
.ytb-dr .dr-ret{font:600 12.5px var(--mono,ui-monospace,monospace);color:var(--ok,#1a7)}
.ytb-dr .dr-out{margin:0;padding:8px 12px;background:#0f1320;color:#d9e1f2;font:12.5px/1.5 var(--mono,ui-monospace,monospace);max-height:150px;overflow:auto;white-space:pre-wrap;border-top:1px solid var(--border,#ddd)}
.ytb-dr .dr-out:empty::before{content:'Output appears here';color:#7a8499}
.ytb-dr .dr-ctl{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:10px 12px;border-top:1px solid var(--border,#ddd)}
.ytb-dr .dr-ctl input[type=range]{flex:1;min-width:120px}
.ytb-dr .dr-ctl small{font-size:12.5px;color:var(--muted,#555);min-width:96px;text-align:right}
.ytb-dr .dr-err{padding:10px 12px;background:rgba(200,40,40,.1);color:var(--err,#c22);font-size:13.5px;border-top:1px solid var(--border,#ddd)}
.ytb-dr .dr-load{padding:28px 12px;text-align:center;color:var(--muted,#555)}
@media (max-width:720px){
  .ytb-dr .dr-run{grid-template-columns:1fr}
  .ytb-dr .dr-code{border-right:0;border-bottom:1px solid var(--border,#ddd);max-height:240px}
  .ytb-dr .dr-state{max-height:none}
  .ytb-dr .dr-ctl small{min-width:0;flex-basis:100%;text-align:left;order:-1}
}
.ytb-dr-modal{position:fixed;inset:0;z-index:90;background:rgba(3,6,18,.55);display:flex;padding:3vh 12px;overflow:auto}
.ytb-dr-modal>div{margin:auto;width:min(1100px,100%)}
.ytb-dr-modal .ytb-dr{width:min(1100px,100%)}
/* fixed size: loading, stepping, errors and long output all happen inside the same box, so it never jumps */
.ytb-dr{display:flex;flex-direction:column;height:min(720px,86vh)}
.ytb-dr > *{flex:none}
.ytb-dr .dr-run{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr)}
.ytb-dr .dr-code,.ytb-dr .dr-state{max-height:none;min-height:0}
.ytb-dr .dr-ed{flex:1 1 0;min-height:0;overflow:auto}
.ytb-dr .dr-ed textarea{resize:none;min-height:100%}
.ytb-dr .dr-load{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.ytb-dr .dr-out{height:110px;max-height:none}
.ytb-dr pre.dr-cmp{max-height:120px}
.ytb-dr .dr-err{max-height:90px;overflow:auto}
@media (max-width:720px){
  .ytb-dr{height:88vh}
  .ytb-dr .dr-run{grid-template-rows:minmax(0,2fr) minmax(0,3fr)}
  .ytb-dr .dr-code{max-height:none}
  .ytb-dr .dr-out{height:90px}
}
`;
  function injectCSS() { if (document.getElementById('ytb-dr-css')) return; const s = document.createElement('style'); s.id = 'ytb-dr-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ---------- rendering ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PTR = ['i', 'j', 'k', 'l', 'r', 'lo', 'hi', 'mid', 'left', 'right', 'start', 'end', 'p', 'q', 'slow', 'fast', 'idx', 'low', 'high', 'm'];
  function val(v, ptrs) {
    if (!v) return '';
    if (v.t === 'p') return `<span class="dr-p">${esc(v.v)}</span>`;
    if (v.t === 's') return `<span class="dr-p">"${esc(v.v)}"</span>`;
    if (v.t === 'l') {
      const more = v.n > v.v.length ? `<span class="dr-kind">+${v.n - v.v.length}</span>` : '';
      const kind = v.k !== 'list' ? `<span class="dr-kind">${v.k}</span>` : '';
      if (!v.n) return `${kind}<span class="dr-p">[]</span>`;
      if (v.v.some((x) => x && x.t !== 'p' && x.t !== 's')) return `${kind}<span class="dr-p">[${v.v.map(flat).join(', ')}]</span>${more}`;
      return `${kind}<div class="dr-arr">${v.v.map((x, i) => { const p = (ptrs || {})[i]; return `<div class="dr-cell${p ? ' ptr' : ''}"><small>${i}</small>${esc(x.t === 's' ? `'${x.v}'` : x.v)}${p ? `<b>${esc(p)}</b>` : ''}</div>`; }).join('')}</div>${more}`;
    }
    if (v.t === 'd') return v.n ? v.v.map(([k, x]) => `<span class="dr-p">${esc(flat(k))}: ${esc(flat(x))}</span>`).join('') : '<span class="dr-p">{}</span>';
    if (v.t === 'set') return v.n ? `<span class="dr-kind">set</span>${v.v.map((x) => `<span class="dr-p">${esc(flat(x))}</span>`).join('')}` : '<span class="dr-p">set()</span>';
    if (v.t === 'o') return `<span class="dr-kind">${esc(v.c)}</span>${v.v.map(([k, x]) => `<span class="dr-p">${esc(k)}=${esc(flat(x))}</span>`).join('')}`;
    return '';
  }
  function flat(v) {
    if (!v) return '';
    if (v.t === 'p') return v.v;
    if (v.t === 's') return `'${v.v}'`;
    if (v.t === 'l') return (v.k === 'tuple' ? '(' : '[') + v.v.map(flat).join(', ') + (v.n > v.v.length ? ', …' : '') + (v.k === 'tuple' ? ')' : ']');
    if (v.t === 'd') return '{' + v.v.map(([k, x]) => `${flat(k)}: ${flat(x)}`).join(', ') + '}';
    if (v.t === 'set') return '{' + v.v.map(flat).join(', ') + '}';
    if (v.t === 'o') return `${v.c}(${v.v.map(([k, x]) => `${k}=${flat(x)}`).join(', ')})`;
    return '';
  }
  function pointersFor(vars, n) {
    const p = {};
    PTR.forEach((name) => { const v = vars[name]; if (v && v.t === 'p' && /^-?\d+$/.test(v.v)) { const i = +v.v; if (i >= 0 && i < n) p[i] = p[i] ? p[i] + ',' + name : name; } });
    return p;
  }

  function mount(el, opt = {}) {
    injectCSS();
    const code0 = (opt.code != null ? opt.code : '').replace(/^\n+|\s+$/g, '');
    el.innerHTML = '';
    const root = document.createElement('div'); root.className = 'ytb-dr'; el.appendChild(root);
    let code = code0, steps = [], cur = 0, timer = null, result = null, pick = null, picked = null, showAll = false, maxDepth = 1;
    let lang = LANG_NAMES[opt.lang] ? opt.lang : 'py';
    const langs = Array.isArray(opt.langs) ? opt.langs.filter((l) => LANG_NAMES[l]) : null;
    const titleOf = () => opt.title || 'Dry run (' + LANG_NAMES[lang] + ')';
    const picker = () => langs && langs.length > 1 ? `<select class="dr-lang" aria-label="Language">${langs.map((l) => `<option value="${l}"${l === lang ? ' selected' : ''}>${LANG_NAMES[l]}</option>`).join('')}</select>` : '';

    function editView() {
      stop();
      const lines = code.split('\n').length;
      root.innerHTML = `<div class="dr-bar"><b>${esc(titleOf())}</b>${picker()}${opt.onClose ? '<button class="dr-x">Close</button>' : ''}<button class="pri dr-go">▶ Visualise</button></div>
        <div class="dr-ed"><div class="dr-gut">${Array.from({ length: Math.max(lines, 10) }, (_, i) => i + 1).join('\n')}</div><textarea spellcheck="false" aria-label="${LANG_NAMES[lang]} code">${esc(code)}</textarea></div>
        <pre class="dr-out"></pre>`;
      const ta = root.querySelector('textarea'), gut = root.querySelector('.dr-gut');
      const sync = () => { code = ta.value; const n = Math.max(code.split('\n').length, 10); gut.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); ta.rows = n; };
      ta.addEventListener('input', sync);
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); sync(); }
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); run(); }
      });
      sync();
      root.querySelector('.dr-go').onclick = run;
      if (opt.onClose) root.querySelector('.dr-x').onclick = opt.onClose;
      bindLang();
    }
    function bindLang() {
      const sel = root.querySelector('.dr-lang');
      if (sel) sel.onchange = () => { const prev = lang; lang = sel.value; if (opt.onLang) opt.onLang(lang, prev); else editView(); };
    }

    async function run() {
      if (opt.beforeRun && !(await opt.beforeRun(lang))) return; // e.g. out of free runs: the page shows Premium instead
      stop();
      root.innerHTML = `<div class="dr-bar"><b>${esc(titleOf())}</b></div><div class="dr-load">Running your code step by step…<br><small>${lang === 'py' ? 'The first run loads Python (about 10 MB, a few seconds).' : 'Compiling and tracing on our server. The first run of new code can take 10–20 seconds; repeats open instantly.'}</small></div>`;
      result = await trace(code, opt.stdin || '', lang);
      steps = (result && result.steps) || []; cur = 0; pick = null; picked = null; showAll = false;
      maxDepth = steps.reduce((m, x) => Math.max(m, (x.stack || []).length), 1);
      runView();
    }

    function runView() {
      const lines = code.split('\n');
      root.innerHTML = `<div class="dr-bar"><b>${esc(titleOf())}</b>${picker()}<button class="dr-edit">✎ Edit code</button>${opt.onClose ? '<button class="dr-x">Close</button>' : ''}</div>
        ${result.fatal ? `<div class="dr-err">${esc(result.fatal)}</div>` : ''}
        <div class="dr-run"><div class="dr-code">${lines.map((l, i) => `<div class="dr-ln" data-l="${i + 1}"><i>${i + 1}</i>${esc(l) || ' '}</div>`).join('')}</div><div class="dr-state"></div></div>
        <pre class="dr-out"></pre>
        <div class="dr-ctl"><button class="dr-first" aria-label="First step">⏮</button><button class="dr-prev">◀ Back</button><button class="pri dr-play">▶ Play</button><button class="dr-next">Next ▶</button><button class="dr-last" aria-label="Last step">⏭</button>
          <input type="range" min="0" max="${Math.max(0, steps.length - 1)}" value="0" aria-label="Step"><small></small></div>
        ${result.error ? `<div class="dr-err">${result.error.line ? 'Line ' + result.error.line + ': ' : ''}${esc(result.error.msg)}</div>` : ''}${result.compile ? `<pre class="dr-cmp">${esc(result.compile)}</pre>` : ''}${result.cut && !result.error ? `<div class="dr-err">Stopped after ${MAX_STEPS} steps. Use a smaller input to see the whole run.</div>` : ''}`;
      const $ = (s) => root.querySelector(s);
      $('.dr-edit').onclick = editView;
      bindLang();
      if (opt.onClose) $('.dr-x').onclick = opt.onClose;
      $('.dr-first').onclick = () => go(0); $('.dr-last').onclick = () => go(steps.length - 1);
      $('.dr-prev').onclick = () => go(cur - 1); $('.dr-next').onclick = () => go(cur + 1);
      $('.dr-play').onclick = () => (timer ? stop() : play());
      $('input[type=range]').oninput = (e) => go(+e.target.value);
      root.tabIndex = -1;
      root.onkeydown = (e) => { if (e.target.tagName === 'TEXTAREA') return; if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } };
      go(result.error ? steps.length - 1 : 0); // a crash opens on the line that failed
    }

    function go(i) {
      if (!steps.length) { const st = root.querySelector('.dr-state'); if (st) st.innerHTML = `<p class="dr-msg">${result.error ? 'The code stopped before running any line.' : 'Nothing to step through.'}</p>`; const out = root.querySelector('.dr-out'); if (out) out.textContent = result.out || ''; return; }
      cur = Math.max(0, Math.min(steps.length - 1, i));
      const s = steps[cur], prev = steps[cur - 1];
      root.querySelectorAll('.dr-ln').forEach((ln) => { const l = +ln.dataset.l; ln.className = 'dr-ln' + (l === s.line ? (result.error && cur === steps.length - 1 && l === result.error.line ? ' err' : ' cur') : prev && l === prev.line ? ' prev' : ''); });
      const curLn = root.querySelector('.dr-ln.cur, .dr-ln.err'), box = root.querySelector('.dr-code');
      if (curLn && box) { const top = curLn.offsetTop - box.offsetTop; if (top < box.scrollTop + 20 || top > box.scrollTop + box.clientHeight - 40) box.scrollTop = Math.max(0, top - box.clientHeight / 3); }
      /* Recursion view: one short line per call (name and arguments), newest on top like a real stack,
         and the variables of just one call below it: the running one, or the one you click. Deep recursion
         folds the middle calls into "N more" instead of printing every frame in full. */
      const fs = s.stack, n = fs.length;
      if (pick != null && (pick >= n || (picked && fs[pick].fn !== picked))) pick = null;
      const sel = pick == null ? n - 1 : pick;
      const argsOf = (f) => {
        const names = f.args && f.args.length ? f.args : Object.keys(f.vars).filter((k) => f.vars[k].t === 'p' || f.vars[k].t === 's').slice(0, 2);
        // numbers and strings show their value; lists, dicts and objects show just their name (the variables panel has them in full)
        return names.filter((k) => f.vars[k]).map((k) => { const v = f.vars[k]; if (v.t !== 'p' && v.t !== 's') return k; const t = flat(v); return `${k}=${t.length > 18 ? t.slice(0, 17) + '…' : t}`; }).join(', ');
      };
      const row = (f, fi) => {
        const top = fi === n - 1, glob = f.fn === '<module>';
        const ret = top && s.ev === 'return' && !glob ? ` data-ret="→ ${esc((flat(s.ret) || 'None').slice(0, 24))}"` : '';
        return `<button class="dr-cr${top ? ' top' : ''}${fi === sel ? ' sel' : ''}${ret ? ' ret' : ''}" data-fi="${fi}"><span class="a"${ret}>${glob ? `<b>Global</b> · ${Object.keys(f.vars).length} variable${Object.keys(f.vars).length === 1 ? '' : 's'}` : `<b>${esc(f.fn)}</b>${esc('(' + argsOf(f) + ')')}`}</span><span class="d">line ${f.line}</span></button>`;
      };
      const SHOW = 5;
      let list = fs.map((f, fi) => [f, fi]).reverse();
      if (!showAll && n > SHOW + 1) {
        const hidden = n - SHOW;
        list = [...list.slice(0, SHOW - 1).map(([f, fi]) => row(f, fi)), `<button class="dr-more" data-more>⋯ ${hidden} more call${hidden > 1 ? 's' : ''} below (show all)</button>`, row(fs[0], 0)];
      } else list = list.map(([f, fi]) => row(f, fi));
      const f = fs[sel], pf = (prev && prev.stack[sel] && prev.stack[sel].fn === (f && f.fn)) ? prev.stack[sel].vars : {};
      const rowsHtml = f ? Object.keys(f.vars).map((nm) => {
        const v = f.vars[nm], changed = JSON.stringify(v) !== JSON.stringify(pf[nm]);
        const ptrs = v.t === 'l' ? pointersFor(f.vars, v.v.length) : null;
        return `<div class="dr-var${changed && prev && sel === n - 1 ? ' chg' : ''}"><span>${esc(nm)}</span><div class="dr-val">${val(v, ptrs)}</div></div>`;
      }).join('') || '<p class="dr-msg">No variables yet.</p>' : '';
      const ret = sel === n - 1 && s.ev === 'return' && f ? `<div class="dr-ret">${f.fn === '<module>' ? 'Program finished' : `returns ${esc(flat(s.ret) || 'None')}`}</div>` : '';
      const label = f ? (f.fn === '<module>' ? 'Global variables' : `Variables in ${esc(f.fn)}()${sel === n - 1 ? ' · running' : ' · waiting for the call above it'}`) : '';
      const frames = `<div class="dr-cs"><div class="dr-cs-h">Call stack <small>${n > 1 ? `${n - 1} call${n > 2 ? 's' : ''} deep · click one to see its variables` : 'no function running'}</small></div>
          <div class="dr-cs-list" style="--rows:${Math.min(SHOW + 1, maxDepth)}">${list.join('')}</div></div>
        ${f ? `<div class="dr-fr top"><h4>${label}</h4>${rowsHtml}${ret}</div>` : ''}`;
      const stEl = root.querySelector('.dr-state'), keep = stEl.scrollTop;
      stEl.innerHTML = `<p class="dr-msg">${s.ev === 'return' ? `<b>Line ${s.line}</b>: leaving ${s.stack.length ? esc(s.stack[s.stack.length - 1].fn) : ''}` : `<b>Line ${s.line}</b> runs next: <code>${esc((code.split('\n')[s.line - 1] || '').trim())}</code>`}</p>${frames}`;
      stEl.scrollTop = keep;
      stEl.onclick = (e) => {
        if (e.target.closest('[data-more]')) { showAll = true; return go(cur); }
        const b = e.target.closest('[data-fi]'); if (!b) return;
        const fi = +b.dataset.fi; pick = fi === s.stack.length - 1 ? null : fi; picked = pick == null ? null : s.stack[fi].fn; go(cur);
      };
      root.querySelector('.dr-out').textContent = cur === steps.length - 1 ? result.out || s.out : s.out;
      const out = root.querySelector('.dr-out'); out.scrollTop = out.scrollHeight;
      root.querySelector('input[type=range]').value = cur;
      root.querySelector('.dr-ctl small').textContent = `Step ${cur + 1} of ${steps.length}`;
      root.querySelector('.dr-prev').disabled = root.querySelector('.dr-first').disabled = cur === 0;
      root.querySelector('.dr-next').disabled = root.querySelector('.dr-last').disabled = cur === steps.length - 1;
    }
    function play() {
      if (cur >= steps.length - 1) go(0);
      const b = root.querySelector('.dr-play'); if (b) b.textContent = '❚❚ Pause';
      const tick = () => { if (cur >= steps.length - 1) return stop(); go(cur + 1); timer = setTimeout(tick, 650); };
      timer = setTimeout(tick, 400);
    }
    function stop() { clearTimeout(timer); timer = null; const b = root.querySelector('.dr-play'); if (b) b.textContent = '▶ Play'; }

    if (opt.autorun && code.trim()) run(); else editView();
    return { run, edit: editView, setCode(c) { code = c; editView(); }, setLang(l) { if (LANG_NAMES[l]) lang = l; }, get code() { return code; }, get lang() { return lang; } };
  }

  function open(code, opt = {}) {
    const m = document.createElement('div'); m.className = 'ytb-dr-modal';
    const box = document.createElement('div'); m.appendChild(box); document.body.appendChild(m);
    const close = () => { m.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    return mount(box, { ...opt, code, onClose: close, autorun: opt.autorun !== false });
  }

  function auto() {
    document.querySelectorAll('[data-dryrun]:not([data-dr-done])').forEach((el) => {
      el.setAttribute('data-dr-done', '');
      const src = el.querySelector('script[type="text/plain"], textarea');
      const code = el.getAttribute('data-code') || (src ? src.textContent : el.textContent);
      mount(el, { code, lang: el.getAttribute('data-lang') || 'py', title: el.getAttribute('data-title') || undefined, autorun: el.hasAttribute('data-autorun') });
    });
  }
  window.YTBDryRun = { mount, open, trace, scan: auto, LANGS: LANG_NAMES };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
