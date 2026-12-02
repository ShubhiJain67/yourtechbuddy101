import json, sys, time
sys.setrecursionlimit(100000)
exec(open('base.py').read())
for f in ['p1.py', 'p2.py', 'p3.py', 'p4.py', 'p5.py', 'p6.py', 'p7.py', 'p8.py']: exec(open(f).read())
print(len(P), 'problems')
def fnv(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'): h = ((h ^ b) * 0x01000193) & 0xffffffff
    return h
def key_of(x): return json.dumps(x, separators=(',', ':'))
def normalize(v, p):
    if p['sortInner'] and isinstance(v, list): v = [sorted(x) if isinstance(x, list) else x for x in v]
    if p['sortOuter'] and isinstance(v, list): v = sorted(v, key=key_of)
    return v
out = {}
for k, p in P.items():
    tests = []
    for tc in p['tests']:
        args = [realize(a) for a in tc['args']]
        t0 = time.time(); exp = p['ref'](*[json.loads(json.dumps(a)) for a in args]); dt = time.time() - t0
        if dt > 5: print('SLOW REF', k, tc['check'], round(dt, 1))
        exp = normalize(exp, p)
        canon = json.dumps(exp, separators=(',', ':'))
        rec = {'in': [enc(a) for a in tc['args']], 'check': tc['check'], 'hidden': tc['hidden']}
        if len(canon) > 2000 and not p['tol']:
            assert tc['hidden'], (k, 'big visible output')
            rec['outHash'] = fnv(canon); rec['outLen'] = len(canon)
        else: rec['out'] = exp
        tests.append(rec)
    out[k] = {kk: p[kk] for kk in ('title', 'fn', 'params', 'ret', 'desc', 'sortOuter', 'sortInner', 'tol', 'call', 'note') if p[kk] not in (None, False)}
    out[k]['tests'] = tests
json.dump(out, open('../../assets/dsa-problems.json', 'w'), separators=(',', ':'))
# small index for topic pages: title and number of checklist lines
idx = {k: {'title': v['title'], 'checks': len(dict.fromkeys(t['check'] for t in v['tests']))} for k, v in out.items()}
json.dump(idx, open('../../assets/dsa-problems-index.json', 'w'), separators=(',', ':'))
import os; print('size KB', os.path.getsize('../../assets/dsa-problems.json') // 1024)
big = sorted(((len(json.dumps(v)), k) for k, v in out.items()), reverse=True)[:8]; print('largest', big)
