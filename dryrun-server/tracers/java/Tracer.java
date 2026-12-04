import com.sun.jdi.*;
import com.sun.jdi.connect.*;
import com.sun.jdi.event.*;
import com.sun.jdi.request.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

/**
 * Dry-run tracer for Java. Launches Main in a debuggee JVM, steps line by line through user classes
 * and prints one JSON document: { steps: [...], out, error, cut } in the same shape as the Python tracer.
 * Usage: java Tracer <classDir> <maxSteps> <stdinFile>
 */
public class Tracer {
    static final String[] EXCLUDE = {"java.*", "javax.*", "jdk.*", "sun.*", "com.sun.*", "kotlin.*"};
    static final StringBuilder OUT = new StringBuilder();
    static final List<String> STEPS = new ArrayList<>();
    static Set<String> userClasses = new HashSet<>();
    static ThreadReference mainThread;
    static volatile boolean timedOut = false;
    static int lastLine = 0;

    public static void main(String[] a) throws Exception {
        String dir = a[0];
        int max = Integer.parseInt(a[1]);
        byte[] stdin = a.length > 2 && Files.exists(Paths.get(a[2])) ? Files.readAllBytes(Paths.get(a[2])) : new byte[0];
        try (DirectoryStream<Path> ds = Files.newDirectoryStream(Paths.get(dir), "*.class")) {
            for (Path p : ds) userClasses.add(p.getFileName().toString().replace(".class", "").replace('$', '.'));
        }
        LaunchingConnector lc = Bootstrap.virtualMachineManager().defaultConnector();
        Map<String, Connector.Argument> args = lc.defaultArguments();
        String mainCls = a.length > 3 ? a[3] : "Main";
        args.get("main").setValue(mainCls);
        args.get("options").setValue("-cp " + dir + " -Xmx128m -XX:TieredStopAtLevel=1 -Xshare:auto");
        VirtualMachine vm = lc.launch(args);
        Process proc = vm.process();
        Thread reader = new Thread(() -> pump(proc.getInputStream()));
        Thread errReader = new Thread(() -> pump(proc.getErrorStream()));
        reader.setDaemon(true); errReader.setDaemon(true); reader.start(); errReader.start();
        try (OutputStream os = proc.getOutputStream()) { os.write(stdin); } catch (IOException ignored) {}

        long limitMs = Long.parseLong(System.getenv().getOrDefault("DR_TIMEOUT_MS", "8000"));
        Thread dog = new Thread(() -> {
            try { Thread.sleep(limitMs); } catch (InterruptedException e) { return; }
            timedOut = true;
            try { vm.exit(1); } catch (Exception ignored) {}
            try { proc.destroyForcibly(); } catch (Exception ignored) {}
        });
        dog.setDaemon(true); dog.start();
        EventRequestManager erm = vm.eventRequestManager();
        ClassPrepareRequest cpr = erm.createClassPrepareRequest();
        cpr.addClassFilter(mainCls);
        cpr.enable();
        ExceptionRequest exr = erm.createExceptionRequest(null, false, true);
        for (String x : EXCLUDE) exr.addClassExclusionFilter(x);
        exr.enable();

        String error = null; int errLine = 0; boolean cut = false;
        EventQueue q = vm.eventQueue();
        outer:
        while (true) {
            EventSet set;
            try { set = q.remove(); } catch (VMDisconnectedException e) { break; }
            for (Event ev : set) {
                if (ev instanceof ClassPrepareEvent) {
                    ReferenceType rt = ((ClassPrepareEvent) ev).referenceType();
                    for (Method m : rt.methodsByName("main")) {
                        if (m.location() != null) {
                            List<Location> locs = m.allLineLocations();
                            if (!locs.isEmpty()) { BreakpointRequest bp = erm.createBreakpointRequest(locs.get(0)); bp.enable(); }
                        }
                    }
                } else if (ev instanceof BreakpointEvent) {
                    ThreadReference t = ((BreakpointEvent) ev).thread();
                    mainThread = t;
                    erm.deleteEventRequest(ev.request());
                    snap(t, "line", null);
                    step(erm, t);
                } else if (ev instanceof StepEvent) {
                    ThreadReference t = ((StepEvent) ev).thread();
                    erm.deleteEventRequest(ev.request());
                    snap(t, "line", null);
                    if (STEPS.size() >= max) { cut = true; try { vm.exit(0); } catch (Exception ignored) {} break outer; }
                    step(erm, t);
                } else if (ev instanceof ExceptionEvent) {
                    ExceptionEvent ee = (ExceptionEvent) ev;
                    Location loc = ee.catchLocation() == null ? ee.location() : null;
                    errLine = findUserLine(ee.thread(), loc);
                    error = ee.exception().referenceType().name().replaceAll(".*\\.", "") + messageOf(ee.thread(), ee.exception());
                } else if (ev instanceof VMDeathEvent || ev instanceof VMDisconnectEvent) {
                    break outer;
                }
            }
            try { set.resume(); } catch (VMDisconnectedException e) { break; }
        }
        try { proc.waitFor(2, java.util.concurrent.TimeUnit.SECONDS); } catch (Exception ignored) {}
        Thread.sleep(50);
        StringBuilder js = new StringBuilder("{\"steps\":[");
        js.append(String.join(",", STEPS)).append("],\"out\":").append(str(tail(OUT.toString(), 6000)));
        js.append(",\"cut\":").append(cut || timedOut);
        if (timedOut && error == null) { error = "Time limit reached: the program ran too long (endless loop?)"; errLine = STEPS.isEmpty() ? 0 : lastLine; }
        js.append(",\"error\":").append(error == null ? "null" : "{\"line\":" + errLine + ",\"msg\":" + str(error) + "}");
        js.append("}");
        System.out.println(js);
        System.exit(0);
    }

    static void pump(InputStream in) {
        try (Reader r = new InputStreamReader(in, StandardCharsets.UTF_8)) {
            char[] buf = new char[2048]; int n;
            while ((n = r.read(buf)) > 0) synchronized (OUT) { OUT.append(buf, 0, n); }
        } catch (IOException ignored) {}
    }

    static void step(EventRequestManager erm, ThreadReference t) {
        StepRequest sr = erm.createStepRequest(t, StepRequest.STEP_LINE, StepRequest.STEP_INTO);
        for (String x : EXCLUDE) sr.addClassExclusionFilter(x);
        sr.addCountFilter(1);
        sr.enable();
    }

    static boolean isUser(Location l) {
        if (l == null) return false;
        String n = l.declaringType().name().replace('$', '.');
        return userClasses.contains(n);
    }

    static int findUserLine(ThreadReference t, Location fallback) {
        try { for (StackFrame f : t.frames()) if (isUser(f.location())) return f.location().lineNumber(); } catch (Exception ignored) {}
        return fallback == null ? 0 : fallback.lineNumber();
    }

    static String messageOf(ThreadReference t, ObjectReference ex) {
        try {
            Field f = ex.referenceType().fieldByName("detailMessage");
            Value v = f == null ? null : ex.getValue(f);
            return v instanceof StringReference ? ": " + ((StringReference) v).value() : "";
        } catch (Exception e) { return ""; }
    }

    static void snap(ThreadReference t, String ev, Value ret) {
        try {
            List<StackFrame> frames = new ArrayList<>(t.frames());
            Collections.reverse(frames);
            List<String> stack = new ArrayList<>();
            int line = 0;
            // 1) read raw values for every user frame (no method invocation yet: that would invalidate frames)
            List<Object[]> raw = new ArrayList<>();
            for (StackFrame f : frames) {
                Location l = f.location();
                if (!isUser(l)) continue;
                LinkedHashMap<String, Value> vals = new LinkedHashMap<>();
                try {
                    ObjectReference self = f.thisObject();
                    if (self != null) vals.put("this", self);
                    for (LocalVariable lv : f.visibleVariables()) {
                        if (lv.name().equals("args")) continue;
                        vals.put(lv.name(), f.getValue(lv));
                    }
                } catch (AbsentInformationException ignored) {}
                String fn = l.method().name().equals("<init>") ? l.declaringType().name().replaceAll(".*[.$]", "") : l.method().name();
                raw.add(new Object[]{fn, l.lineNumber(), vals});
            }
            // 2) encode (may invoke toArray etc. on collections)
            for (Object[] r : raw) {
                line = (Integer) r[1];
                StringBuilder vars = new StringBuilder("{");
                boolean first = true;
                @SuppressWarnings("unchecked") LinkedHashMap<String, Value> vals = (LinkedHashMap<String, Value>) r[2];
                for (Map.Entry<String, Value> e : vals.entrySet()) {
                    if (!first) vars.append(',');
                    vars.append(str(e.getKey())).append(':').append(enc(t, e.getValue(), 0));
                    first = false;
                }
                vars.append('}');
                stack.add("{\"fn\":" + str((String) r[0]) + ",\"line\":" + line + ",\"vars\":" + vars + "}");
            }
            String out; synchronized (OUT) { out = tail(OUT.toString(), 3000); }
            lastLine = line;
            STEPS.add("{\"line\":" + line + ",\"ev\":\"" + ev + "\",\"stack\":[" + String.join(",", stack) + "],\"out\":" + str(out) + "}");
        } catch (IncompatibleThreadStateException e) { /* thread resumed: skip */ }
    }

    /* ---------- values, encoded like the Python tracer ---------- */
    static String p(String v) { return "{\"t\":\"p\",\"v\":" + str(v) + "}"; }

    static String enc(ThreadReference t, Value v, int d) {
        try {
            if (v == null) return p("null");
            if (v instanceof CharValue) return p("'" + ((CharValue) v).value() + "'");
            if (v instanceof PrimitiveValue) return p(v.toString());
            if (v instanceof StringReference) { String s = ((StringReference) v).value(); return "{\"t\":\"s\",\"v\":" + str(s.length() > 120 ? s.substring(0, 120) : s) + "}"; }
            if (d > 2) return p("…");
            if (v instanceof ArrayReference) {
                ArrayReference ar = (ArrayReference) v;
                int n = ar.length();
                List<Value> vals = n == 0 ? Collections.emptyList() : ar.getValues(0, Math.min(n, 40));
                StringBuilder b = new StringBuilder("{\"t\":\"l\",\"k\":\"list\",\"n\":" + n + ",\"v\":[");
                for (int i = 0; i < vals.size(); i++) { if (i > 0) b.append(','); b.append(enc(t, vals.get(i), d + 1)); }
                return b.append("]}").toString();
            }
            ObjectReference o = (ObjectReference) v;
            ReferenceType rt = o.referenceType();
            String name = rt.name();
            if (name.startsWith("java.lang.") && rt.fieldByName("value") != null && !name.equals("java.lang.String")) {
                Value inner = o.getValue(rt.fieldByName("value"));
                if (inner instanceof PrimitiveValue) return enc(t, inner, d);
            }
            if (rt instanceof ClassType && t == mainThread) {
                ClassType ct = (ClassType) rt;
                if (implementsIface(ct, "java.util.Map")) {
                    ArrayReference ks = (ArrayReference) call(t, call(t, o, "keySet"), "toArray");
                    ArrayReference vs = (ArrayReference) call(t, call(t, o, "values"), "toArray");
                    int n = ks.length();
                    StringBuilder b = new StringBuilder("{\"t\":\"d\",\"n\":" + n + ",\"v\":[");
                    for (int i = 0; i < Math.min(n, 30); i++) { if (i > 0) b.append(','); b.append('[').append(enc(t, ks.getValue(i), d + 1)).append(',').append(enc(t, vs.getValue(i), d + 1)).append(']'); }
                    return b.append("]}").toString();
                }
                if (implementsIface(ct, "java.util.Collection")) {
                    ArrayReference arr = (ArrayReference) call(t, o, "toArray");
                    int n = arr.length();
                    boolean isSet = implementsIface(ct, "java.util.Set");
                    String kind = name.replaceAll(".*\\.", "");
                    StringBuilder b = new StringBuilder(isSet ? "{\"t\":\"set\",\"n\":" + n + ",\"v\":[" : "{\"t\":\"l\",\"k\":" + str(kind.equals("ArrayList") ? "list" : kind) + ",\"n\":" + n + ",\"v\":[");
                    for (int i = 0; i < Math.min(n, 40); i++) { if (i > 0) b.append(','); b.append(enc(t, arr.getValue(i), d + 1)); }
                    return b.append("]}").toString();
                }
            }
            if (name.startsWith("java.") || name.startsWith("jdk.")) return p(name.replaceAll(".*\\.", "") + " object");
            StringBuilder b = new StringBuilder("{\"t\":\"o\",\"c\":" + str(name.replaceAll(".*[.$]", "")) + ",\"v\":[");
            int k = 0;
            for (Field f : rt.allFields()) {
                if (f.isStatic() || f.name().startsWith("this$")) continue;
                if (k++ >= 12) break;
                if (k > 1) b.append(',');
                b.append('[').append(str(f.name())).append(',').append(enc(t, o.getValue(f), d + 1)).append(']');
            }
            return b.append("]}").toString();
        } catch (Exception e) {
            return p("?");
        }
    }

    static boolean implementsIface(ClassType ct, String iface) {
        for (InterfaceType it : ct.allInterfaces()) if (it.name().equals(iface)) return true;
        return false;
    }

    static Value call(ThreadReference t, Value obj, String method) throws Exception {
        ObjectReference o = (ObjectReference) obj;
        Method m = null;
        for (Method x : ((ClassType) o.referenceType()).allMethods()) if (x.name().equals(method) && x.argumentTypeNames().isEmpty()) { m = x; break; }
        if (m == null) throw new Exception("no " + method);
        return o.invokeMethod(t, m, Collections.emptyList(), ObjectReference.INVOKE_SINGLE_THREADED);
    }

    static String tail(String s, int n) { return s.length() > n ? s.substring(s.length() - n) : s; }

    static String str(String s) {
        StringBuilder b = new StringBuilder("\"");
        for (char c : s.toCharArray()) {
            switch (c) {
                case '"': b.append("\\\""); break;
                case '\\': b.append("\\\\"); break;
                case '\n': b.append("\\n"); break;
                case '\r': b.append("\\r"); break;
                case '\t': b.append("\\t"); break;
                default: if (c < 0x20) b.append(String.format("\\u%04x", (int) c)); else b.append(c);
            }
        }
        return b.append('"').toString();
    }
}
