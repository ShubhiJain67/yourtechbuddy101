# Spec helpers. Every expected output is computed by the reference solution `ref`.
import json
P = {}
class G:
    """A large input described by a recipe; Java and Python rebuild it identically."""
    def __init__(self, kind, n=0, **kw):
        self.d = dict(gen=kind, n=n, **kw)
        if kind == 'concat': self.d['parts'] = [p.d if isinstance(p, G) else p for p in kw['parts']]
    def value(self): return gen_value(self.d)
def lcg(seed):
    s = seed
    while True:
        s = (s * 1103515245 + 12345) % 2147483648
        yield s
def gen_value(d):
    k, n = d['gen'], d.get('n', 0)
    if k == 'ints':
        g = lcg(d.get('seed', 1)); lo, hi = d['lo'], d['hi']
        a = [lo + next(g) % (hi - lo + 1) for _ in range(n)]
        return sorted(a) if d.get('sorted') else a
    if k == 'str':
        g = lcg(d.get('seed', 1)); al = d.get('alpha', 'abcdefghijklmnopqrstuvwxyz')
        return ''.join(al[next(g) % len(al)] for _ in range(n))
    if k == 'range': return [d['start'] + i * d['step'] for i in range(n)]
    if k == 'const': return [d['value']] * n
    if k == 'pairs': return [i // 2 + 1 for i in range(2 * n)]
    if k == 'srep': return d['s'] * n
    if k == 'chain': o = d.get('offset', 0); return [[i + o, i + 1 + o] for i in range(n - 1)]
    if k == 'ivals':
        m = d.get('mod', 0); out = []
        for i in range(n):
            s = d['start'] + i * d['step']
            if m: s %= m
            out.append([s, s + d['length']])
        return out
    if k == 'concat':
        parts = [gen_value(p) if isinstance(p, dict) and 'gen' in p else p for p in d['parts']]
        if isinstance(parts[0], str): return ''.join(parts)
        out = []
        for p in parts: out += p
        return out
    raise ValueError(k)
def t(*args, c='Examples', h=False):
    return dict(args=list(args), check=c, hidden=h)
def realize(a):
    if isinstance(a, G): return a.value()
    if isinstance(a, list): return [realize(x) for x in a]
    return a
def enc(a):
    if isinstance(a, G): return a.d
    if isinstance(a, list): return [enc(x) for x in a]
    return a
def prob(key, title, fn, params, ret, desc, ref, tests, sortOuter=False, sortInner=False, tol=None, call=None, note=None):
    P[key] = dict(title=title, fn=fn, params=params, ret=ret, desc=desc, ref=ref, tests=tests,
                  sortOuter=sortOuter, sortInner=sortInner, tol=tol, call=call, note=note)
