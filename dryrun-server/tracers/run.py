#!/usr/bin/env python3
"""Compile + trace one program. Runs INSIDE the sandbox container.
Usage: run.py <lang> <src-file> <stdin-file>   ->  prints result JSON on stdout
Result: {steps:[{line,ev,stack:[{fn,line,vars}],out}], out, error:{line,msg}|null, cut, compile?}
"""
import json, os, re, subprocess, sys, time

LANG, SRC, STDIN = sys.argv[1], os.path.realpath(sys.argv[2]), sys.argv[3]
MAX = int(os.environ.get("DR_MAX", "1500"))
TIMEOUT = float(os.environ.get("DR_TIMEOUT", "10"))
WORK = os.path.dirname(SRC)
HERE = os.path.dirname(os.path.realpath(__file__))
T0 = time.time()

def emit(res):
    sys.stdout.write(json.dumps(res)); sys.stdout.flush(); sys.exit(0)

def left():
    return max(1.0, TIMEOUT - (time.time() - T0))

def compile_err(text):
    text = text.replace(WORK + "/", "")
    m = re.search(r":(\d+):(?:\d+:)?\s*(?:fatal )?error", text) or re.search(r"--> [^:]+:(\d+):\d+", text) or re.search(r"\.go:(\d+):", text) or re.search(r"\.java:(\d+):", text)
    emit({"steps": [], "out": "", "cut": False, "compile": text[-4000:],
          "error": {"line": int(m.group(1)) if m else 0, "msg": "Compile error"}})

def sh(cmd, timeout=60, env=None):
    return subprocess.run(cmd, cwd=WORK, capture_output=True, text=True, timeout=timeout, env=env)

def tail(s, n=6000): return s[-n:]

# ---------------- Java ----------------
def java():
    code = open(SRC).read()
    m = re.search(r"(?:public\s+)?(?:final\s+)?class\s+(\w+)[^{]*\{(?:(?!\bclass\b)[\s\S])*?static\s+void\s+main\s*\(", code)
    cls = m.group(1) if m else "Main"
    path = os.path.join(WORK, cls + ".java")
    if path != SRC: os.rename(SRC, path)
    r = sh(["javac", "-g", "-nowarn", "-encoding", "UTF-8", "-d", WORK, path], timeout=40)
    if r.returncode != 0: compile_err(r.stderr)
    globals()["T0"] = time.time()
    env = dict(os.environ, DR_TIMEOUT_MS=str(int(left() * 1000) - 500))
    r = subprocess.run(["java", "-Xss8m", "-cp", os.path.join(HERE, "java"), "Tracer", WORK, str(MAX), STDIN, cls],
                       cwd=WORK, capture_output=True, text=True, timeout=left() + 5, env=env)
    try: res = json.loads(r.stdout.strip().splitlines()[-1])
    except Exception: emit({"steps": [], "out": "", "cut": False, "error": {"line": 0, "msg": "Tracer failed: " + tail(r.stderr, 500)}})
    # drop the JVM's own stack trace from program output when we report the error ourselves
    if res.get("error") and res.get("out"):
        res["out"] = re.sub(r"Exception in thread \"main\"[\s\S]*$", "", res["out"])
    emit(res)

# ---------------- native via gdb ----------------
def native():
    exe = os.path.join(WORK, "prog")
    env = dict(os.environ)
    if LANG == "c":
        r = sh(["gcc", "-g", "-O0", "-fno-omit-frame-pointer", "-std=gnu17", "-o", exe, SRC, "-lm"])
    elif LANG == "cpp":
        pch = ["-I/opt/pch"] if os.path.isdir("/opt/pch/bits") else []   # precompiled bits/stdc++.h
        r = sh(["g++", "-g", "-O0", "-std=gnu++20", "-fno-omit-frame-pointer"] + pch + ["-o", exe, SRC])
    elif LANG == "rust":
        main_rs = os.path.join(WORK, "main.rs")
        if SRC != main_rs: os.rename(SRC, main_rs)
        r = sh(["rustc", "-g", "-C", "opt-level=0", "--edition=2021", "-A", "warnings", "-o", exe, main_rs], timeout=60)
        env["DR_RUST_MAIN"] = "main::main"
        env["DR_RUST_SYSROOT"] = sh(["rustc", "--print", "sysroot"]).stdout.strip()
        globals()["SRC"] = main_rs
    elif LANG == "go":
        main_go = os.path.join(WORK, "main.go")
        if SRC != main_go: os.rename(SRC, main_go)
        genv = dict(env, GOCACHE=os.environ.get("GOCACHE", "/tmp/gocache"), GO111MODULE="off", CGO_ENABLED="0", GOFLAGS="")
        r = sh(["go", "build", "-gcflags=all=-N -l", "-o", exe, main_go], timeout=60, env=genv)
        globals()["SRC"] = main_go
    if r.returncode != 0: compile_err(r.stderr + r.stdout)
    globals()["T0"] = time.time()   # time limit covers tracing only
    steps_f = os.path.join(WORK, "steps.jsonl"); prog_out = os.path.join(WORK, "prog.out")
    env.update(DR_SRC=SRC, DR_LANG=LANG, DR_MAX=str(MAX), DR_STEPS=steps_f, DR_PROGOUT=prog_out, DR_STDIN=STDIN)
    timed_out = False
    try:
        subprocess.run(["gdb", "-q", "-nx", "-batch", "-x", os.path.join(HERE, "native", "gdbtrace.py"), exe],
                       cwd=WORK, capture_output=True, text=True, timeout=left(), env=env)
    except subprocess.TimeoutExpired:
        timed_out = True
        subprocess.run(["pkill", "-9", "-f", exe])
    steps, final = [], {}
    if os.path.exists(steps_f):
        for ln in open(steps_f, errors="replace"):
            try: o = json.loads(ln)
            except Exception: continue
            if o.get("done"): final = o
            else: steps.append(o)
    try: out = open(prog_out, errors="replace").read()
    except Exception: out = ""
    err = None
    last_line = steps[-1]["line"] if steps else 0
    SIG = {"SIGSEGV": "Segmentation fault: invalid memory access (null pointer or out-of-bounds?)",
           "SIGABRT": "Aborted (failed assertion, uncaught exception or memory corruption)",
           "SIGFPE": "Arithmetic error (division by zero?)", "SIGBUS": "Bus error (bad memory access)"}
    if timed_out:
        err = {"line": last_line, "msg": "Time limit reached: the program ran too long (endless loop?)"}
    elif final.get("signal"):
        err = {"line": final.get("line") or last_line, "msg": SIG.get(final["signal"], "Crashed with " + final["signal"])}
        m = re.search(r"terminate called after throwing an instance of '([^']+)'\s*\n\s*what\(\):\s*(.*)", out)
        if m:
            err["msg"] = "Uncaught exception %s: %s" % (m.group(1), m.group(2).strip())
            out = out[:m.start()]
    elif final.get("gdberror"):
        err = {"line": last_line, "msg": "Tracer error: " + final["gdberror"][:300]}
    if LANG == "rust":
        m = re.search(r"panicked at [^:\n]*main\.rs:(\d+):\d+:\n(.*)", out)
        if m: err = {"line": int(m.group(1)), "msg": "panic: " + m.group(2).strip()}
        out = re.sub(r"\n?thread 'main'[^\n]*panicked at[\s\S]*$", "\n", out)
    if LANG == "go":
        if err and final.get("signal") == "SIGSEGV":
            err["msg"] = "panic: runtime error: invalid memory address or nil pointer dereference"
        m = re.search(r"(panic: .*)\n[\s\S]*?main\.go:(\d+)", out)
        if m: err = {"line": int(m.group(2)), "msg": m.group(1)}
        out = re.sub(r"\ngoroutine \d+ \[running\]:[\s\S]*$", "\n", out)
    emit({"steps": steps, "out": tail(out), "cut": bool(final.get("cut")) or timed_out, "error": err})

# ---------------- JavaScript via Node inspector ----------------
def js():
    env = dict(os.environ, DR_MAX=str(MAX), DR_TIMEOUT_MS=str(int(left() * 1000) - 300))
    try:
        r = subprocess.run(["node", os.path.join(HERE, "js", "jstrace.mjs"), SRC, STDIN], cwd=WORK,
                           capture_output=True, text=True, timeout=left() + 3, env=env)
        emit(json.loads(r.stdout.strip().splitlines()[-1]))
    except Exception as e:
        emit({"steps": [], "out": "", "cut": False, "error": {"line": 0, "msg": "Tracer failed: %s" % e}})

{"java": java, "c": native, "cpp": native, "rust": native, "go": native, "js": js}[LANG]()
