/* YourTechBuddy judge: runs a learner's solution against a problem's tests, in Java (compiled by Wandbox)
   or Python (Pyodide, in the browser). Tests travel as JSON on stdin; big inputs are seeded recipes that both
   harnesses rebuild the same way, and big outputs are compared by a hash of their canonical JSON.
   Problems live in assets/dsa-problems.js (window.YTBProblems). */
(function () {
  const PY_TYPES = {
    int: 'int', long: 'int', double: 'float', boolean: 'bool', String: 'str',
    'int[]': 'List[int]', 'long[]': 'List[int]', 'double[]': 'List[float]', 'boolean[]': 'List[bool]', 'String[]': 'List[str]',
    'int[][]': 'List[List[int]]', ListNode: 'Optional[ListNode]', ListCycle: 'Optional[ListNode]', TreeNode: 'Optional[TreeNode]', GraphNode: "Optional['GraphNode']",
  };
  const J_TYPES = { ListCycle: 'ListNode' };
  const jt = (t) => J_TYPES[t] || t;
  const TIME_LIMIT = { java: 2000, python: 6000 };   // ms per test

  /* ---------------- starter code ---------------- */
  const DEFS = {
    ListNode: { java: '// class ListNode { int val; ListNode next; ListNode(int val) {...} }', python: '# class ListNode: val: int, next: Optional[ListNode]' },
    TreeNode: { java: '// class TreeNode { int val; TreeNode left, right; TreeNode(int val) {...} }', python: '# class TreeNode: val: int, left: Optional[TreeNode], right: Optional[TreeNode]' },
    GraphNode: { java: '// class GraphNode { int val; List<GraphNode> neighbors; GraphNode(int val) {...} }', python: '# class GraphNode: val: int, neighbors: List[GraphNode]' },
  };
  function usedDefs(p) {
    const types = [...p.params.map((x) => x[1]), p.ret].map((t) => (t === 'ListCycle' ? 'ListNode' : t));
    return Object.keys(DEFS).filter((d) => types.includes(d));
  }
  function starter(p, lang) {
    const defs = usedDefs(p).map((d) => DEFS[d][lang]);
    if (p.call) { // serialize / deserialize
      return lang === 'java'
        ? `${defs.join('\n')}${defs.length ? '\n' : ''}class Solution {\n    // Turn the tree into a String\n    public String serialize(TreeNode root) {\n        return "";\n    }\n\n    // Build the same tree back from the String\n    public TreeNode deserialize(String data) {\n        return null;\n    }\n}\n`
        : `${defs.join('\n')}${defs.length ? '\n' : ''}class Solution:\n    def serialize(self, root: Optional[TreeNode]) -> str:\n        return ""\n\n    def deserialize(self, data: str) -> Optional[TreeNode]:\n        return None\n`;
    }
    if (lang === 'java') {
      const sig = p.params.map(([n, t]) => `${jt(t)} ${n}`).join(', ');
      const needsUtil = /List</.test(defs.join('')) ? 'import java.util.*;\n\n' : 'import java.util.*;\n\n';
      return `${needsUtil}${defs.join('\n')}${defs.length ? '\n' : ''}class Solution {\n    public ${jt(p.ret)} ${p.fn}(${sig}) {\n        \n    }\n}\n`;
    }
    const sig = ['self', ...p.params.map(([n, t]) => `${n}: ${PY_TYPES[t]}`)].join(', ');
    return `${defs.join('\n')}${defs.length ? '\n' : ''}class Solution:\n    def ${p.fn}(${sig}) -> ${PY_TYPES[p.ret]}:\n        pass\n`;
  }

  /* ---------------- stdin payload ---------------- */
  function payload(p, tests) {
    return JSON.stringify({ so: !!p.sortOuter, si: !!p.sortInner, tests: tests.map((t) => ({ in: t.in, hash: t.outHash != null })) });
  }

  /* ---------------- Java harness ---------------- */
  const J_CONV = {
    int: 'J.toInt', long: 'J.toLong', double: 'J.toDouble', boolean: 'J.toBool', String: 'J.toStr',
    'int[]': 'J.toIntArr', 'long[]': 'J.toLongArr', 'double[]': 'J.toDoubleArr', 'boolean[]': 'J.toBoolArr', 'String[]': 'J.toStrArr', 'int[][]': 'J.toInt2D',
    ListNode: 'J.toList', ListCycle: 'J.toCycle', TreeNode: 'J.toTree', GraphNode: 'J.toGraph',
  };
  const J_BACK = { ListNode: 'J.fromList', TreeNode: 'J.fromTree', GraphNode: 'J.fromGraph' };
  function javaSource(p, code) {
    const imports = [], body = [];
    code.split('\n').forEach((line) => { if (/^\s*import\s+[\w.*]+\s*;\s*$/.test(line)) { imports.push(line.trim()); body.push(''); } else body.push(line); });
    const user = body.join('\n').replace(/public\s+class\s+Solution/, 'class Solution');
    const args = p.params.map(([, t], i) => `        ${jt(t)} a${i} = ${J_CONV[t]}(in.get(${i}));`).join('\n');
    const expr = p.call ? p.call.java : `s.${p.fn}(${p.params.map((_, i) => 'a' + i).join(', ')})`;
    const back = J_BACK[p.ret] ? `${J_BACK[p.ret]}(r)` : 'r';
    const head = `import java.util.*;
import java.io.*;
${[...new Set(imports)].join('\n')}

@SuppressWarnings({"unchecked", "rawtypes"})
class Main {
    static final int USER_LINE = __USER_LINE__;
    static Object run(Solution s, List<Object> in, long[] took) {
${args}
        long t0 = System.nanoTime();
        var r = ${expr};  // any compatible type works: int[][] or List<List<Integer>>, String[] or List<String>
        took[0] = System.nanoTime() - t0;
        return ${back};
    }
    public static void main(String[] argv) throws Exception {
        String inText = new String(System.in.readAllBytes(), "UTF-8");
        Map<String, Object> root = (Map<String, Object>) new J(inText).parse();
        boolean so = (Boolean) root.get("so"), si = (Boolean) root.get("si");
        List<Object> tests = (List<Object>) root.get("tests");
        for (int i = 0; i < tests.size(); i++) {
            Map<String, Object> tc = (Map<String, Object>) tests.get(i);
            List<Object> in = new ArrayList<>();
            for (Object o : (List<Object>) tc.get("in")) in.add(J.realize(o));
            long[] took = new long[1];
            try {
                Object out = J.normalize(run(new Solution(), in, took), so, si);
                String canon = J.canon(out);
                long ms = took[0] / 1000000;
                if ((Boolean) tc.get("hash")) System.out.println("##H " + i + " " + J.fnv(canon) + " " + canon.length() + " " + ms);
                else System.out.println("##T " + i + " " + ms + " " + canon);
            } catch (Throwable e) {
                String m = e.toString();
                if (e instanceof StackOverflowError) m = "StackOverflowError (recursion too deep)";
                StackTraceElement[] st = e.getStackTrace();
                for (StackTraceElement x : st) if (x.getClassName().equals("Solution")) { m += " (line " + (x.getLineNumber() - USER_LINE + 1) + " of your code)"; break; }
                System.out.println("##E " + i + " " + m.replace('\\n', ' '));
            }
            System.out.flush();
        }
    }
}

class prog { public static void main(String[] a) throws Exception { Main.main(a); } }

class ListNode { int val; ListNode next; ListNode() {} ListNode(int val) { this.val = val; } ListNode(int val, ListNode next) { this.val = val; this.next = next; } }
class TreeNode { int val; TreeNode left, right; TreeNode() {} TreeNode(int val) { this.val = val; } TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; } }
class GraphNode { public int val; public List<GraphNode> neighbors; GraphNode() { neighbors = new ArrayList<>(); } GraphNode(int val) { this.val = val; neighbors = new ArrayList<>(); } GraphNode(int val, ArrayList<GraphNode> n) { this.val = val; neighbors = n; } }

`;
    const userLine = head.split('\n').length;  // first line of the learner's code
    return { src: head.replace('__USER_LINE__', String(userLine)) + user + '\n\n' + `@SuppressWarnings({"unchecked", "rawtypes"})
class J {
    final String s; int i = 0;
    J(String s) { this.s = s; }
    Object parse() {
        ws(); char c = s.charAt(i);
        if (c == '{') { i++; Map<String, Object> m = new LinkedHashMap<>(); ws(); if (s.charAt(i) == '}') { i++; return m; }
            while (true) { ws(); String k = (String) parse(); ws(); i++; m.put(k, parse()); ws(); if (s.charAt(i++) == '}') return m; } }
        if (c == '[') { i++; List<Object> l = new ArrayList<>(); ws(); if (s.charAt(i) == ']') { i++; return l; }
            while (true) { l.add(parse()); ws(); if (s.charAt(i++) == ']') return l; } }
        if (c == '"') { StringBuilder b = new StringBuilder(); i++;
            while (s.charAt(i) != '"') { char d = s.charAt(i++); if (d == '\\\\') { char e = s.charAt(i++);
                if (e == 'u') { b.append((char) Integer.parseInt(s.substring(i, i + 4), 16)); i += 4; } else b.append(e == 'n' ? '\\n' : e == 't' ? '\\t' : e == 'r' ? '\\r' : e == 'b' ? '\\b' : e == 'f' ? '\\f' : e); }
                else b.append(d); }
            i++; return b.toString(); }
        if (s.startsWith("true", i)) { i += 4; return Boolean.TRUE; }
        if (s.startsWith("false", i)) { i += 5; return Boolean.FALSE; }
        if (s.startsWith("null", i)) { i += 4; return null; }
        int st = i; while (i < s.length() && "+-0123456789.eE".indexOf(s.charAt(i)) >= 0) i++;
        String num = s.substring(st, i);
        if (num.contains(".") || num.contains("e") || num.contains("E")) return Double.parseDouble(num);
        return Long.parseLong(num);
    }
    void ws() { while (i < s.length() && Character.isWhitespace(s.charAt(i))) i++; }

    /* seeded inputs, identical to the Python harness and the problem generator */
    static long lcg(long s) { return (s * 1103515245L + 12345L) % 2147483648L; }
    static long num(Map<String, Object> d, String k, long def) { Object o = d.get(k); return o == null ? def : ((Number) o).longValue(); }
    static Object realize(Object o) {
        if (o instanceof Map && ((Map<?, ?>) o).containsKey("gen")) return gen((Map<String, Object>) o);
        if (o instanceof List) { List<Object> l = new ArrayList<>(); for (Object x : (List<Object>) o) l.add(realize(x)); return l; }
        return o;
    }
    static Object gen(Map<String, Object> d) {
        String k = (String) d.get("gen"); int n = (int) num(d, "n", 0);
        List<Object> out = new ArrayList<>();
        switch (k) {
            case "ints": { long s = num(d, "seed", 1), lo = num(d, "lo", 0), hi = num(d, "hi", 0); long[] a = new long[n];
                for (int i = 0; i < n; i++) { s = lcg(s); a[i] = lo + s % (hi - lo + 1); }
                if (Boolean.TRUE.equals(d.get("sorted"))) Arrays.sort(a);
                for (long x : a) out.add(x); return out; }
            case "str": { long s = num(d, "seed", 1); String al = d.containsKey("alpha") ? (String) d.get("alpha") : "abcdefghijklmnopqrstuvwxyz"; StringBuilder b = new StringBuilder();
                for (int i = 0; i < n; i++) { s = lcg(s); b.append(al.charAt((int) (s % al.length()))); } return b.toString(); }
            case "range": { long st = num(d, "start", 0), step = num(d, "step", 1); for (int i = 0; i < n; i++) out.add(st + i * step); return out; }
            case "const": { long v = num(d, "value", 0); for (int i = 0; i < n; i++) out.add(v); return out; }
            case "pairs": { for (int i = 0; i < 2 * n; i++) out.add((long) (i / 2 + 1)); return out; }
            case "srep": { String t = (String) d.get("s"); StringBuilder b = new StringBuilder(); for (int i = 0; i < n; i++) b.append(t); return b.toString(); }
            case "chain": { long o = num(d, "offset", 0); for (int i = 0; i < n - 1; i++) out.add(new ArrayList<>(List.of(i + o, i + 1 + o))); return out; }
            case "ivals": { long st = num(d, "start", 0), step = num(d, "step", 1), len = num(d, "length", 0), m = num(d, "mod", 0);
                for (int i = 0; i < n; i++) { long x = st + i * step; if (m > 0) x %= m; out.add(new ArrayList<>(List.of(x, x + len))); } return out; }
            case "concat": { List<Object> parts = (List<Object>) d.get("parts"); StringBuilder b = null;
                for (Object p : parts) { Object v = realize(p); if (v instanceof String) { if (b == null) b = new StringBuilder(); b.append((String) v); } else out.addAll((List<Object>) v); }
                return b != null ? b.toString() : out; }
        }
        throw new RuntimeException("unknown generator " + k);
    }

    /* input conversions */
    static int toInt(Object o) { return ((Number) o).intValue(); }
    static long toLong(Object o) { return ((Number) o).longValue(); }
    static double toDouble(Object o) { return ((Number) o).doubleValue(); }
    static boolean toBool(Object o) { return (Boolean) o; }
    static String toStr(Object o) { return (String) o; }
    static int[] toIntArr(Object o) { List<Object> l = (List<Object>) o; int[] a = new int[l.size()]; for (int i = 0; i < a.length; i++) a[i] = toInt(l.get(i)); return a; }
    static long[] toLongArr(Object o) { List<Object> l = (List<Object>) o; long[] a = new long[l.size()]; for (int i = 0; i < a.length; i++) a[i] = toLong(l.get(i)); return a; }
    static double[] toDoubleArr(Object o) { List<Object> l = (List<Object>) o; double[] a = new double[l.size()]; for (int i = 0; i < a.length; i++) a[i] = toDouble(l.get(i)); return a; }
    static boolean[] toBoolArr(Object o) { List<Object> l = (List<Object>) o; boolean[] a = new boolean[l.size()]; for (int i = 0; i < a.length; i++) a[i] = toBool(l.get(i)); return a; }
    static String[] toStrArr(Object o) { List<Object> l = (List<Object>) o; String[] a = new String[l.size()]; for (int i = 0; i < a.length; i++) a[i] = (String) l.get(i); return a; }
    static int[][] toInt2D(Object o) { List<Object> l = (List<Object>) o; int[][] a = new int[l.size()][]; for (int i = 0; i < a.length; i++) a[i] = toIntArr(l.get(i)); return a; }
    static ListNode toList(Object o) { ListNode d = new ListNode(0), t = d; for (Object x : (List<Object>) o) { t.next = new ListNode(toInt(x)); t = t.next; } return d.next; }
    static ListNode toCycle(Object o) { List<Object> l = (List<Object>) o; List<Object> vals = (List<Object>) l.get(0); int pos = toInt(l.get(1));
        ListNode d = new ListNode(0), t = d, at = null; for (int i = 0; i < vals.size(); i++) { t.next = new ListNode(toInt(vals.get(i))); t = t.next; if (i == pos) at = t; }
        if (at != null) t.next = at; return d.next; }
    static TreeNode toTree(Object o) { List<Object> a = (List<Object>) o; if (a.isEmpty() || a.get(0) == null) return null;
        TreeNode root = new TreeNode(toInt(a.get(0))); Deque<TreeNode> q = new ArrayDeque<>(); q.add(root); int i = 1;
        while (!q.isEmpty() && i < a.size()) { TreeNode n = q.poll();
            if (i < a.size() && a.get(i) != null) { n.left = new TreeNode(toInt(a.get(i))); q.add(n.left); } i++;
            if (i < a.size() && a.get(i) != null) { n.right = new TreeNode(toInt(a.get(i))); q.add(n.right); } i++; }
        return root; }
    static Set<GraphNode> originals = Collections.newSetFromMap(new IdentityHashMap<>());
    static GraphNode toGraph(Object o) { List<Object> adj = (List<Object>) o; originals.clear(); if (adj.isEmpty()) return null;
        GraphNode[] ns = new GraphNode[adj.size()]; for (int i = 0; i < ns.length; i++) { ns[i] = new GraphNode(i + 1); originals.add(ns[i]); }
        for (int i = 0; i < ns.length; i++) for (Object v : (List<Object>) adj.get(i)) ns[i].neighbors.add(ns[toInt(v) - 1]);
        return ns[0]; }

    /* results back to plain values */
    static Object fromList(ListNode h) { List<Object> l = new ArrayList<>(); int guard = 0;
        while (h != null) { if (++guard > 300000) return "CYCLE"; l.add((long) h.val); h = h.next; } return l; }
    static Object fromTree(TreeNode r) { List<Object> out = new ArrayList<>(); Deque<TreeNode> q = new ArrayDeque<>(); List<TreeNode> lvl = new ArrayList<>(); lvl.add(r);
        int guard = 0; while (!lvl.isEmpty()) { List<TreeNode> nx = new ArrayList<>(); for (TreeNode n : lvl) { if (++guard > 400000) return "CYCLE";
            if (n == null) out.add(null); else { out.add((long) n.val); nx.add(n.left); nx.add(n.right); } } lvl = nx; }
        while (!out.isEmpty() && out.get(out.size() - 1) == null) out.remove(out.size() - 1); return out; }
    static Object fromGraph(GraphNode g) { if (g == null) return new ArrayList<>();
        Map<Integer, GraphNode> byVal = new TreeMap<>(); Set<GraphNode> seen = Collections.newSetFromMap(new IdentityHashMap<>()); Deque<GraphNode> q = new ArrayDeque<>(); q.add(g); seen.add(g);
        while (!q.isEmpty()) { GraphNode n = q.poll(); if (originals.contains(n)) return "SAME_NODE"; byVal.put(n.val, n);
            for (GraphNode v : n.neighbors) if (seen.add(v)) q.add(v); }
        List<Object> out = new ArrayList<>(); for (GraphNode n : byVal.values()) { List<Object> nb = new ArrayList<>(); for (GraphNode v : n.neighbors) nb.add((long) v.val); out.add(nb); }
        return out; }

    /* canonical JSON, normalisation and hashing (must match the Python harness exactly) */
    static Object plain(Object o) {
        if (o == null || o instanceof String || o instanceof Boolean || o instanceof Long || o instanceof Double) return o;
        if (o instanceof Integer || o instanceof Short || o instanceof Byte) return ((Number) o).longValue();
        if (o instanceof Float) return ((Float) o).doubleValue();
        if (o instanceof Character) return String.valueOf(o);
        if (o instanceof int[]) { List<Object> l = new ArrayList<>(); for (int x : (int[]) o) l.add((long) x); return l; }
        if (o instanceof long[]) { List<Object> l = new ArrayList<>(); for (long x : (long[]) o) l.add(x); return l; }
        if (o instanceof double[]) { List<Object> l = new ArrayList<>(); for (double x : (double[]) o) l.add(x); return l; }
        if (o instanceof boolean[]) { List<Object> l = new ArrayList<>(); for (boolean x : (boolean[]) o) l.add(x); return l; }
        if (o instanceof Object[]) { List<Object> l = new ArrayList<>(); for (Object x : (Object[]) o) l.add(plain(x)); return l; }
        if (o instanceof Iterable) { List<Object> l = new ArrayList<>(); for (Object x : (Iterable<?>) o) l.add(plain(x)); return l; }
        return o.toString();
    }
    static Object normalize(Object o, boolean so, boolean si) {
        o = plain(o);
        if (!(o instanceof List)) return o;
        List<Object> l = (List<Object>) o;
        if (si) for (int i = 0; i < l.size(); i++) if (l.get(i) instanceof List) { List<Object> in = new ArrayList<>((List<Object>) l.get(i)); in.sort((a, b) -> cmp(a, b)); l.set(i, in); }
        if (so) { List<Object> c = new ArrayList<>(l); c.sort(Comparator.comparing(J::canon)); return c; }
        return l;
    }
    static int cmp(Object a, Object b) {
        if (a instanceof Number && b instanceof Number) return Double.compare(((Number) a).doubleValue(), ((Number) b).doubleValue());
        return canon(a).compareTo(canon(b));
    }
    static String canon(Object o) { StringBuilder b = new StringBuilder(); write(o, b); return b.toString(); }
    static void write(Object o, StringBuilder b) {
        if (o == null) b.append("null");
        else if (o instanceof Boolean) b.append(((Boolean) o) ? "true" : "false");
        else if (o instanceof Long) b.append((long) (Long) o);
        else if (o instanceof Double) { double d = (Double) o; if (d == Math.rint(d) && !Double.isInfinite(d) && Math.abs(d) < 1e15) b.append((long) d).append(".0"); else b.append(d); }
        else if (o instanceof String) { String s = (String) o; b.append('"');
            for (int i = 0; i < s.length(); i++) { char c = s.charAt(i);
                if (c == '"') b.append("\\\\\\""); else if (c == '\\\\') b.append("\\\\\\\\"); else if (c == '\\n') b.append("\\\\n"); else if (c == '\\t') b.append("\\\\t"); else if (c == '\\r') b.append("\\\\r");
                else if (c < 0x20 || c > 0x7e) b.append(String.format("\\\\u%04x", (int) c)); else b.append(c); }
            b.append('"'); }
        else if (o instanceof List) { b.append('['); boolean f = true; for (Object x : (List<Object>) o) { if (!f) b.append(','); f = false; write(x, b); } b.append(']'); }
        else write(plain(o), b);
    }
    static long fnv(String s) throws Exception { long h = 0x811c9dc5L; for (byte x : s.getBytes("UTF-8")) { h ^= (x & 0xff); h = (h * 0x01000193L) & 0xffffffffL; } return h; }
}
`, userLine };
  }

  /* ---------------- Python harness ---------------- */
  function pythonSource(p, code) {
    const conv = (t, v) => ({ ListNode: `_to_list(${v})`, ListCycle: `_to_cycle(${v})`, TreeNode: `_to_tree(${v})`, GraphNode: `_to_graph(${v})` }[t] || v);
    const back = { ListNode: '_from_list(r)', TreeNode: '_from_tree(r)', GraphNode: '_from_graph(r)' }[p.ret] || 'r';
    const args = p.params.map(([, t], i) => `    a${i} = ${conv(t, `_in[${i}]`)}`).join('\n');
    const expr = p.call ? p.call.python : `s.${p.fn}(${p.params.map((_, i) => 'a' + i).join(', ')})`;
    return `import sys, json, time, math, heapq, bisect, collections, itertools, functools
from typing import *
from collections import *
from heapq import *
from bisect import *
from functools import *
from itertools import *
sys.setrecursionlimit(20000)
class ListNode:
    def __init__(self, val=0, next=None): self.val, self.next = val, next
class TreeNode:
    def __init__(self, val=0, left=None, right=None): self.val, self.left, self.right = val, left, right
class GraphNode:
    def __init__(self, val=0, neighbors=None): self.val, self.neighbors = val, (neighbors if neighbors is not None else [])
Node = GraphNode

${code}

def _lcg(s):
    while True:
        s = (s * 1103515245 + 12345) % 2147483648
        yield s
def _gen(d):
    k, n = d['gen'], d.get('n', 0)
    if k == 'ints':
        g = _lcg(d.get('seed', 1)); lo, hi = d['lo'], d['hi']
        a = [lo + next(g) % (hi - lo + 1) for _ in range(n)]
        return sorted(a) if d.get('sorted') else a
    if k == 'str':
        g = _lcg(d.get('seed', 1)); al = d.get('alpha', 'abcdefghijklmnopqrstuvwxyz')
        return ''.join(al[next(g) % len(al)] for _ in range(n))
    if k == 'range': return [d['start'] + i * d['step'] for i in range(n)]
    if k == 'const': return [d['value']] * n
    if k == 'pairs': return [i // 2 + 1 for i in range(2 * n)]
    if k == 'srep': return d['s'] * n
    if k == 'chain':
        o = d.get('offset', 0); return [[i + o, i + 1 + o] for i in range(n - 1)]
    if k == 'ivals':
        m, out = d.get('mod', 0), []
        for i in range(n):
            s = d['start'] + i * d['step']
            if m: s %= m
            out.append([s, s + d['length']])
        return out
    if k == 'concat':
        parts = [_realize(p) for p in d['parts']]
        if isinstance(parts[0], str): return ''.join(parts)
        out = []
        for p in parts: out += p
        return out
    raise ValueError(k)
def _realize(a):
    if isinstance(a, dict) and 'gen' in a: return _gen(a)
    if isinstance(a, list): return [_realize(x) for x in a]
    return a
def _to_list(a):
    d = t = ListNode()
    for x in a: t.next = ListNode(x); t = t.next
    return d.next
def _to_cycle(a):
    vals, pos = a; d = t = ListNode(); at = None
    for i, x in enumerate(vals):
        t.next = ListNode(x); t = t.next
        if i == pos: at = t
    if at: t.next = at
    return d.next
def _to_tree(a):
    if not a or a[0] is None: return None
    root = TreeNode(a[0]); q = collections.deque([root]); i = 1
    while q and i < len(a):
        n = q.popleft()
        if i < len(a) and a[i] is not None: n.left = TreeNode(a[i]); q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None: n.right = TreeNode(a[i]); q.append(n.right)
        i += 1
    return root
_orig = set()
def _to_graph(adj):
    _orig.clear()
    if not adj: return None
    ns = [GraphNode(i + 1) for i in range(len(adj))]
    for i, nb in enumerate(adj): ns[i].neighbors = [ns[v - 1] for v in nb]
    _orig.update(id(x) for x in ns)
    return ns[0]
def _from_list(h):
    out = []
    while h is not None:
        out.append(h.val); h = h.next
        if len(out) > 300000: return 'CYCLE'
    return out
def _from_tree(r):
    out, lvl = [], [r]
    while lvl:
        nx = []
        for n in lvl:
            if n is None: out.append(None)
            else: out.append(n.val); nx += [n.left, n.right]
            if len(out) > 400000: return 'CYCLE'
        lvl = nx
    while out and out[-1] is None: out.pop()
    return out
def _from_graph(g):
    if g is None: return []
    seen, q, by = {id(g)}, collections.deque([g]), {}
    while q:
        n = q.popleft()
        if id(n) in _orig: return 'SAME_NODE'
        by[n.val] = n
        for v in n.neighbors:
            if id(v) not in seen: seen.add(id(v)); q.append(v)
    return [[v.val for v in by[k].neighbors] for k in sorted(by)]
def _plain(v):
    if isinstance(v, bool) or v is None or isinstance(v, (int, float, str)): return v
    if isinstance(v, (list, tuple, set, frozenset)): return [_plain(x) for x in v]
    return str(v)
def _canon(v): return json.dumps(v, separators=(',', ':'))
def _norm(v, so, si):
    v = _plain(v)
    if not isinstance(v, list): return v
    if si: v = [sorted(x, key=lambda y: (0, y) if isinstance(y, (int, float)) and not isinstance(y, bool) else (1, _canon(y))) if isinstance(x, list) else x for x in v]
    if so: v = sorted(v, key=_canon)
    return v
def _fnv(s):
    h = 0x811c9dc5
    for b in s.encode('utf-8'): h = ((h ^ b) * 0x01000193) & 0xffffffff
    return h
def _run(s, _in):
${args}
    t0 = time.perf_counter()
    r = ${expr}
    took = time.perf_counter() - t0
    return ${back}, took
def _main(text):
    root = json.loads(text)
    for i, tc in enumerate(root['tests']):
        try:
            out, took = _run(Solution(), [_realize(a) for a in tc['in']])
            c = _canon(_norm(out, root['so'], root['si']))
            ms = int(took * 1000)
            print(f'##H {i} {_fnv(c)} {len(c)} {ms}' if tc['hash'] else f'##T {i} {ms} {c}', flush=True)
        except RecursionError:
            print(f'##E {i} RecursionError (recursion too deep)', flush=True)
        except Exception as e:
            print(f'##E {i} {type(e).__name__}: {str(e)[:300]}'.replace('\\n', ' '), flush=True)
_main(__ytb_tests)
`;
  }

  /* ---------------- running ---------------- */
  const WANDBOX = 'https://wandbox.org/api';
  let javaCompiler = null;
  async function pickJava() {
    if (javaCompiler) return javaCompiler;
    const r = await fetch(`${WANDBOX}/list.json`);
    if (!r.ok) throw new Error('The Java compiler service is not answering (' + r.status + ')');
    const list = (await r.json()).filter((c) => c.language === 'Java');
    const stable = list.filter((c) => !/head|dev|nightly|snapshot/i.test(c.name + ' ' + c.version));
    const pool = (stable.length ? stable : list).sort((a, b) => String(b.version).localeCompare(String(a.version), undefined, { numeric: true }));
    if (!pool.length) throw new Error('No Java compiler available right now');
    return (javaCompiler = pool[0].name);
  }
  async function runJava(p, code, tests) {
    const compiler = await pickJava();
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 60000);
    let res, built;
    try {
      const r = await fetch(`${WANDBOX}/compile.json`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({ code: (built = javaSource(p, code)).src, stdin: payload(p, tests), compiler, save: false }) });
      if (!r.ok) throw new Error('The Java compiler service returned ' + r.status);
      res = await r.json();
    } catch (e) {
      throw new Error(e.name === 'AbortError' ? 'The Java compiler service timed out. Try again.' : `Couldn't reach the Java compiler service (${e.message}).`);
    } finally { clearTimeout(timer); }
    if (res.compiler_error && String(res.status) !== '0' && !res.program_output) {
      // show errors against the learner's own code: drop the harness part of the line numbers
      return { compileError: String(res.compiler_error).replace(/(?:prog|Main)\.java:(\d+)/g, (m, n) => (+n >= built.userLine ? `line ${+n - built.userLine + 1}` : `harness line ${n}`)) };
    }
    return { stdout: res.program_output || '', stderr: (res.program_error || '') + (res.signal ? `\nStopped: ${res.signal} (time or memory limit)` : '') };
  }

  let pyWorker = null, pyReady = null;
  function pyStart() {
    if (pyWorker) return pyReady;
    const src = `importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
const ready = loadPyodide();
self.onmessage = async (e) => {
  let py; try { py = await ready; } catch (err) { postMessage({ type: 'fatal', text: 'Could not load Python: ' + err }); return; }
  if (e.data.ping) { postMessage({ type: 'ready' }); return; }
  let out = '';
  py.setStdout({ batched: (s) => { out += s + '\\n'; } });
  py.setStderr({ batched: (s) => { out += s + '\\n'; } });
  try {
    const ns = py.globals.get('dict')();
    ns.set('__ytb_tests', e.data.tests);
    await py.runPythonAsync(e.data.code, { globals: ns });
    ns.destroy();
    postMessage({ type: 'done', stdout: out });
  } catch (err) {
    let msg = String(err && err.message ? err.message : err);
    const i = msg.lastIndexOf('File "<exec>"'); if (i > 0) msg = msg.slice(i);
    postMessage({ type: 'done', stdout: out, stderr: msg });
  }
};`;
    pyWorker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    pyReady = new Promise((res, rej) => {
      pyWorker.onmessage = (e) => (e.data.type === 'ready' ? res() : e.data.type === 'fatal' ? rej(new Error(e.data.text)) : null);
      pyWorker.postMessage({ ping: true });
    });
    return pyReady;
  }
  async function runPython(p, code, tests) {
    await pyStart(); pyLoaded = true;
    const limit = 15000 + tests.length * 2000;
    return new Promise((resolve) => {
      const timer = setTimeout(() => { pyWorker.terminate(); pyWorker = null; pyReady = null; resolve({ stdout: '', stderr: `Stopped after ${Math.round(limit / 1000)} s: your code took too long (an infinite loop, or too slow for the big tests).`, killed: true }); }, limit);
      pyWorker.onmessage = (e) => { if (e.data.type !== 'done') return; clearTimeout(timer); resolve({ stdout: e.data.stdout || '', stderr: e.data.stderr || '' }); };
      pyWorker.postMessage({ code: pythonSource(p, code), tests: payload(p, tests) });
    });
  }

  /* ---------------- comparing ---------------- */
  function fnv(s) {
    let h = 0x811c9dc5;
    for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function equal(a, b, tol) {
    if (typeof a === 'number' && typeof b === 'number') return tol ? Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)) : a === b;
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => equal(x, b[i], tol));
    return a === b;
  }
  const show = (v) => { const s = JSON.stringify(v); return s.length > 300 ? s.slice(0, 300) + '…' : s; };

  /* run(problem, 'java' | 'python', code, tests) → { results: [{ pass, ms, got, error, slow }], compileError, stderr } */
  async function run(p, lang, code, tests) {
    const raw = lang === 'java' ? await runJava(p, code, tests) : await runPython(p, code, tests);
    if (raw.compileError) return { compileError: raw.compileError };
    const lines = {};
    for (const line of raw.stdout.split('\n')) {
      const m = line.match(/^##([THE]) (\d+) (.*)$/); if (!m) continue;
      lines[+m[2]] = { kind: m[1], rest: m[3] };
    }
    const userOut = raw.stdout.split('\n').filter((l) => l && !/^##[THE] \d+ /.test(l)).join('\n');
    const results = tests.map((t, i) => {
      const l = lines[i];
      if (!l) return { pass: false, error: raw.killed ? 'Not run: stopped (too slow?)' : 'Not run: the program stopped before this test' };
      if (l.kind === 'E') return { pass: false, error: l.rest };
      let pass, got, ms;
      if (l.kind === 'H') {
        const [h, len, m] = l.rest.split(' ').map(Number); ms = m;
        pass = h === t.outHash && len === t.outLen; got = pass ? '(matches)' : '(different output)';
      } else {
        const sp = l.rest.indexOf(' '); ms = +l.rest.slice(0, sp);
        let v; try { v = JSON.parse(l.rest.slice(sp + 1)); } catch { v = l.rest.slice(sp + 1); }
        got = v; pass = equal(v, t.out, p.tol);
      }
      const slow = ms > TIME_LIMIT[lang];
      return { pass: pass && !slow, ms, got, slow, wrong: !pass };
    });
    return { results, stderr: raw.stderr, stdout: userOut };
  }

  /* checklist: one line per test group, in the order groups first appear */
  function checklist(tests, results) {
    const groups = [];
    tests.forEach((t, i) => {
      let g = groups.find((x) => x.label === t.check);
      if (!g) groups.push(g = { label: t.check, total: 0, passed: 0, ran: 0 });
      g.total++;
      if (results && results[i]) { g.ran++; if (results[i].pass) g.passed++; }
    });
    return groups.map((g) => ({ ...g, done: g.ran === g.total && g.passed === g.total }));
  }

  let pyLoaded = false;
  const warmPython = () => pyStart().then(() => { pyLoaded = true; });
  window.YTBJudge = { starter, run, checklist, show, javaSource, pythonSource, payload, TIME_LIMIT, warmPython, pythonReady: () => pyLoaded };
})();
