#!/usr/bin/env python3
"""Container entrypoint: reads {"lang","code","stdin"} JSON on stdin, prints the trace JSON."""
import json, os, shutil, subprocess, sys

EXT = {"java": "java", "c": "c", "cpp": "cpp", "go": "go", "rust": "rs", "js": "js"}
try:
    req = json.load(sys.stdin)
    lang = req["lang"]; code = req["code"]; stdin = req.get("stdin") or ""
    assert lang in EXT
except Exception:
    print(json.dumps({"steps": [], "out": "", "cut": False, "error": {"line": 0, "msg": "Bad request"}})); sys.exit(0)

work = "/work/job"
os.makedirs(work, exist_ok=True)
src = os.path.join(work, ("Main." if lang == "java" else "main.") + EXT[lang])
open(src, "w").write(code)
open(os.path.join(work, "stdin.txt"), "w").write(stdin)
if lang == "go" and os.path.isdir("/opt/gocache"):
    shutil.copytree("/opt/gocache", "/tmp/gocache", dirs_exist_ok=True)
env = dict(os.environ, GOCACHE="/tmp/gocache", HOME="/tmp")
r = subprocess.run([sys.executable, "/opt/dryrun/run.py", lang, src, os.path.join(work, "stdin.txt")],
                   capture_output=True, text=True, env=env)
sys.stdout.write(r.stdout if r.stdout.strip() else json.dumps(
    {"steps": [], "out": "", "cut": False, "error": {"line": 0, "msg": "Runner failed: " + r.stderr[-400:]}}))
