# Dry-run tracer for C, C++, Rust and Go, run inside gdb:  gdb -q -nx -batch -x gdbtrace.py ./prog
# Env: DR_SRC (abs path of user source), DR_LANG (c|cpp|rust|go), DR_MAX, DR_STEPS (jsonl out), DR_STDIN, DR_PROGOUT
# Writes one JSON line per step, then a final {"done":...} line. A runner assembles the result
# (so a hard kill on timeout still leaves every step written so far).
import gdb, json, os, re

SRC = os.path.realpath(os.environ["DR_SRC"])
LANG = os.environ.get("DR_LANG", "c")
MAX = int(os.environ.get("DR_MAX", "1500"))
OUTF = open(os.environ["DR_STEPS"], "w", buffering=1)
PROGOUT = os.environ["DR_PROGOUT"]
STDIN = os.environ.get("DR_STDIN", "/dev/null")

def ex(cmd):
    return gdb.execute(cmd, to_string=True)

for c in ["set pagination off", "set confirm off", "set width 0", "set print pretty off",
          "set breakpoint pending on", "set disable-randomization on", "set step-mode off",
          "set print elements 64", "set max-value-size 65536"]:
    try: ex(c)
    except gdb.error: pass
# gdb's file globs do not cross '/', so list a few depths; plus skip library functions by name
for root in ["/usr", "/rustc", "/opt", "/root/.cargo", "/root/.rustup", "/home"]:
    for depth in range(1, 9):
        try: ex("skip -gfi " + root + "/*" * depth)
        except gdb.error: pass
SKIP_FN = {"cpp": r"^(std::|__gnu_cxx::|__cxx|operator new|operator delete)",
           "rust": r"^(core::|alloc::|std::|<core::|<alloc::|<std::|<&)",
           "go": r"^(runtime|fmt|sort|strings|strconv|math|internal|sync|unicode|os|io|bufio|reflect|errors|container|syscall|slices|maps|cmp|bytes|time)[./]"}.get(LANG)
if SKIP_FN:
    try: ex("skip -rfu " + SKIP_FN)
    except gdb.error: pass
if LANG == "rust":
    sysroot = os.environ.get("DR_RUST_SYSROOT")
    if sysroot:
        etc = os.path.join(sysroot, "lib/rustlib/etc")
        try:
            import sys; sys.path.insert(0, etc)
            ex("source " + os.path.join(etc, "gdb_load_rust_pretty_printers.py"))
        except Exception: pass
ex("set environment LD_PRELOAD /usr/libexec/coreutils/libstdbuf.so")
ex("set environment _STDBUF_O 0")
ex("set environment RUST_BACKTRACE 0")
for sig in ["SIGURG", "SIGPIPE", "SIGCHLD", "SIGWINCH", "SIGALRM", "SIGPROF", "SIGUSR1", "SIGUSR2"]:
    try: ex("handle %s nostop noprint pass" % sig)
    except gdb.error: pass
FATAL = ("SIGSEGV", "SIGABRT", "SIGFPE", "SIGBUS", "SIGILL", "SIGSYS")
ex("set environment GOTRACEBACK single")

state = {"stop": None, "exit": None}
def on_stop(ev):
    if isinstance(ev, gdb.SignalEvent) and ev.stop_signal in FATAL: state["stop"] = ev.stop_signal
def on_exit(ev):
    state["exit"] = getattr(ev, "exit_code", 0)
gdb.events.stop.connect(on_stop)
gdb.events.exited.connect(on_exit)

def is_user(fr):
    try:
        sal = fr.find_sal()
        return sal.symtab is not None and os.path.realpath(sal.symtab.fullname()) == SRC
    except Exception:
        return False

# ---------- value encoding (same shape as the Python tracer) ----------
def P(v): return {"t": "p", "v": str(v)}

def strip(t):
    try: return t.strip_typedefs()
    except Exception: return t

def go_string(v):
    try:
        n = int(v["len"])
        if n == 0: return ""
        return v["str"].string(length=min(n, 120))
    except Exception: return None

def enc(v, d=0):
    try:
        if v.is_optimized_out: return P("<optimized out>")
        t = strip(v.type)
        code = t.code
        name = str(v.type)
        # Go builtins
        if LANG == "go":
            if name == "string":
                s = go_string(v); return {"t": "s", "v": s} if s is not None else P("?")
            if name.startswith("[]"):
                n = int(v["len"]); arr = v["array"]
                return {"t": "l", "k": "list", "n": n, "v": [enc((arr + i).dereference(), d + 1) for i in range(min(n, 40))] if d < 3 else []}
            if name.startswith("map[") : return P("map (" + name + ")")
        # Rust slices and &str: {data_ptr, length}
        if LANG == "rust" and code == gdb.TYPE_CODE_STRUCT and re.match(r"^&(mut )?(\[|str$)", name):
            try:
                n = int(v["length"]); ptr = v["data_ptr"]
                if name.endswith("str"):
                    return {"t": "s", "v": ptr.string(length=min(n, 120)) if n else ""}
                return {"t": "l", "k": "list", "n": n, "v": [enc((ptr + i).dereference(), d + 1) for i in range(min(n, 40))] if d < 3 else []}
            except Exception: pass
        # pretty printers (std::vector, std::string, std::map, Rust Vec/String/HashMap ...)
        if code in (gdb.TYPE_CODE_STRUCT, gdb.TYPE_CODE_UNION) or "std::" in name or "alloc::" in name:
            pp = gdb.default_visualizer(v)
            if pp is not None:
                hint = pp.display_hint() if hasattr(pp, "display_hint") else None
                if hint == "string" or not hasattr(pp, "children"):
                    s = pp.to_string()
                    if isinstance(s, gdb.Value):
                        try: s = s.string(length=120)
                        except Exception: s = str(s)
                    s = str(s)
                    if hint == "string" or re.search(r"(string|String|&str)", name):
                        return {"t": "s", "v": s.strip('"')[:120]}
                    return P(s[:80])
                if d > 2: return P("…")
                kids = []
                for i, kv in enumerate(pp.children()):
                    if i >= 80: break
                    kids.append(kv[1])
                if hint == "map":
                    pairs = [[enc(kids[i], d + 1), enc(kids[i + 1], d + 1)] for i in range(0, len(kids) - 1, 2)]
                    return {"t": "d", "n": len(pairs), "v": pairs[:30]}
                lab = name.split("<")[0].split("::")[-1]
                head = str(pp.to_string() or "")
                m = re.search(r"(\d+)", head); n = int(m.group(1)) if m else len(kids)
                if "set" in lab.lower() or "Set" in lab:
                    return {"t": "set", "n": n, "v": [enc(k, d + 1) for k in kids[:40]]}
                k = "list" if lab in ("vector", "Vec", "array", "VecDeque", "deque") else lab
                return {"t": "l", "k": k, "n": n, "v": [enc(x, d + 1) for x in kids[:40]]}
        if code in (gdb.TYPE_CODE_INT, gdb.TYPE_CODE_FLT, gdb.TYPE_CODE_ENUM):
            if t.sizeof == 1 and ("char" in name or name in ("i8", "u8")) and code == gdb.TYPE_CODE_INT and "char" in name:
                n = int(v); return P(repr(chr(n)) if 32 <= n < 127 else n)
            return P(v.format_string(raw=True))
        if code == gdb.TYPE_CODE_BOOL: return P("true" if bool(v) else "false")
        if code == gdb.TYPE_CODE_CHAR: return P(v.format_string(raw=True))
        if code == gdb.TYPE_CODE_ARRAY:
            lo, hi = t.range(); n = hi - lo + 1
            tgt = strip(t.target())
            if tgt.sizeof == 1 and "char" in str(tgt):
                try: return {"t": "s", "v": v.string(length=n).split("\x00")[0][:120]}
                except Exception: pass
            if d > 2: return P("…")
            return {"t": "l", "k": "list", "n": n, "v": [enc(v[lo + i], d + 1) for i in range(min(n, 40))]}
        if code in (gdb.TYPE_CODE_PTR, gdb.TYPE_CODE_REF, getattr(gdb, "TYPE_CODE_RVALUE_REF", -99)):
            if code != gdb.TYPE_CODE_PTR:
                return enc(v.referenced_value(), d)
            addr = int(v)
            if addr == 0: return P("NULL" if LANG in ("c", "cpp") else "nil")
            tgt = strip(t.target())
            if tgt.sizeof == 1 and "char" in str(tgt):
                try: return {"t": "s", "v": v.string(length=120)}
                except Exception: return P(hex(addr))
            if tgt.code == gdb.TYPE_CODE_STRUCT and d < 2:
                o = enc(v.dereference(), d + 1)
                if o.get("t") == "o": o["c"] = "→" + o["c"]
                return o
            if tgt.code == gdb.TYPE_CODE_STRUCT: return P("→" + str(tgt.name or "struct"))
            return P(hex(addr))
        if code in (gdb.TYPE_CODE_STRUCT, gdb.TYPE_CODE_UNION):
            if d > 2: return P("{…}")
            fields = []
            for f in t.fields():
                if f.is_base_class or not f.name or f.name.startswith("_vptr"): continue
                if getattr(f, "artificial", False): continue
                fields.append([f.name, enc(v[f.name], d + 1)])
                if len(fields) >= 12: break
            cname = (t.name or name).split("::")[-1]
            return {"t": "o", "c": cname, "v": fields}
        return P(v.format_string()[:80])
    except Exception as e:
        return P("?")

def frame_vars(fr):
    try:
        blk = fr.block()
    except Exception:
        return {}
    seen = set(); groups = []
    sal_line = fr.find_sal().line
    while blk is not None and not blk.is_global and not blk.is_static:
        g = []
        for sym in blk:
            if not (sym.is_variable or sym.is_argument) or sym.name in seen: continue
            if sym.name.startswith(("__", "_ZN", "$", "~")) or sym.name in ("args", "argc", "argv"): continue
            # hide variables whose declaration line has not run yet (uninitialised garbage)
            if not sym.is_argument and sym.line and sym.line >= sal_line: continue
            seen.add(sym.name)
            try: g.append((sym.name, enc(sym.value(fr))))
            except Exception: g.append((sym.name, P("?")))
        groups.append(g)
        if blk.function: break
        blk = blk.superblock
    out = {}
    for g in reversed(groups):   # function scope first, inner blocks after
        for k, v in g: out[k] = v
    return out

def fname(fr):
    n = fr.name() or "?"
    n = re.sub(r"\(.*\)$", "", n)
    if LANG == "go" and n.startswith("main."): n = n[5:]
    if LANG == "rust": n = n.split("::")[-1]
    return n

def snapshot():
    frames = []
    fr = gdb.newest_frame()
    while fr is not None:
        if is_user(fr): frames.append(fr)
        fr = fr.older()
    frames.reverse()
    stack = [{"fn": fname(f), "line": f.find_sal().line, "vars": frame_vars(f)} for f in frames]
    line = stack[-1]["line"] if stack else 0
    try:
        with open(PROGOUT, "rb") as fh:
            fh.seek(0, 2); size = fh.tell(); fh.seek(max(0, size - 3000)); out = fh.read().decode("utf-8", "replace")
    except Exception: out = ""
    return {"line": line, "ev": "line", "stack": stack, "out": out}

def done(**kw):
    OUTF.write(json.dumps(dict({"done": True}, **kw)) + "\n"); OUTF.flush()

def main():
    entry = {"c": "main", "cpp": "main", "go": "main.main", "rust": os.environ.get("DR_RUST_MAIN", "main::main")}[LANG]
    ex("break " + entry)
    ex("run < %s > %s 2>&1" % (STDIN, PROGOUT))
    try: ex("set scheduler-locking step")
    except gdb.error: pass
    n = 0; last = None
    if LANG == "rust":
        try: ex("step")   # first stop is in the prologue with garbage locals
        except gdb.error: pass
    while True:
        if state["exit"] is not None:
            done(exit=state["exit"]); return
        if state["stop"] is not None:
            # crash (SIGSEGV, SIGABRT, SIGFPE ...): report the user line
            line = last["line"] if last else 0
            try:
                fr = gdb.newest_frame()
                while fr is not None and not is_user(fr): fr = fr.older()
                if fr is not None: line = fr.find_sal().line
            except Exception: pass
            done(signal=state["stop"], line=line); return
        try:
            if is_user(gdb.selected_frame()):
                snap = snapshot()
                if not (last and snap["line"] == last["line"] and snap["stack"] == last["stack"] and snap["out"] == last["out"]):
                    OUTF.write(json.dumps(snap) + "\n"); n += 1
                last = snap
                if n >= MAX:
                    done(cut=True); return
                ex("step")
            else:
                # landed outside user code (e.g. returning through a skipped frame)
                try: ex("finish")
                except gdb.error: ex("step")
        except gdb.error as e:
            msg = str(e)
            if any(k in msg for k in ("not being run", "No stack", "No such process", "Couldn't get registers", "has exited")) or state["exit"] is not None:
                done(exit=state["exit"] if state["exit"] is not None else 0); return
            if state["stop"] is not None: continue
            if "No frame" in msg or "No thread" in msg:   # "No frame selected." / "No frame is currently selected."
                # Go runs several threads; the one gdb had selected can go away (e.g. after main returns).
                # Switch back to the main thread a few times; if that doesn't help, let the program finish untraced.
                state["lost"] = state.get("lost", 0) + 1
                if state["lost"] <= 20:
                    try: ex("thread 1"); continue
                    except gdb.error: pass
                try: ex("continue")
                except gdb.error: pass
                done(exit=state["exit"] if state["exit"] is not None else 0); return
            done(gdberror=msg); return

try:
    main()
except Exception as e:
    done(gdberror=str(e))
try: ex("kill")
except Exception: pass
