/* Turns an Excalidraw drawing into plain text an AI reviewer (or a person) can read:
   boxes with their labels, arrows between them with labels and arrowhead meaning, and loose notes.
   Used by practice/session.html; works in the browser and in Node (for tests). */
(function (root) {
  const SHAPES = new Set(['rectangle', 'ellipse', 'diamond', 'frame']);
  const HEADS = {
    arrow: 'arrow', triangle: 'filled triangle', triangle_outline: 'hollow triangle (inheritance / implements)',
    diamond: 'filled diamond (composition)', diamond_outline: 'hollow diamond (aggregation)',
    circle: 'filled circle', circle_outline: 'hollow circle', bar: 'bar',
    crowfoot_one: 'crow-foot one', crowfoot_many: 'crow-foot many', crowfoot_one_or_many: 'crow-foot one or many',
  };
  const clean = (t) => String(t || '').replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').trim();
  const center = (e) => [e.x + (e.width || 0) / 2, e.y + (e.height || 0) / 2];
  const inside = ([px, py], s, pad = 0) => px >= s.x - pad && px <= s.x + s.width + pad && py >= s.y - pad && py <= s.y + s.height + pad;

  function toText(elements) {
    const els = (elements || []).filter((e) => e && !e.isDeleted);
    if (!els.length) return '';
    const byId = new Map(els.map((e) => [e.id, e]));
    const shapes = els.filter((e) => SHAPES.has(e.type));
    const texts = els.filter((e) => e.type === 'text');
    const arrows = els.filter((e) => e.type === 'arrow' || e.type === 'line');
    const used = new Set();
    const label = new Map(); // element id -> its text

    // text bound to a shape or an arrow
    texts.forEach((t) => { if (t.containerId && byId.has(t.containerId)) { label.set(t.containerId, clean(t.text || t.originalText)); used.add(t.id); } });
    // loose text drawn inside a box counts as that box's text (smallest box wins)
    texts.filter((t) => !used.has(t.id)).forEach((t) => {
      const c = center(t);
      const box = shapes.filter((s) => inside(c, s)).sort((a, b) => a.width * a.height - b.width * b.height)[0];
      if (box) { label.set(box.id, [label.get(box.id), clean(t.text || t.originalText)].filter(Boolean).join('\n')); used.add(t.id); }
    });

    // number boxes top-to-bottom, left-to-right so the text reads in a stable order
    const ordered = [...shapes].sort((a, b) => (Math.abs(a.y - b.y) > 40 ? a.y - b.y : a.x - b.x));
    // a first line like <<interface>> or «enumeration» is a tag: the class name is the next line
    const STEREO = /^(<<.+>>|«.+»)$/;
    const linesOf = (s) => (label.get(s.id) || '').split('\n').map((l) => l.trim()).filter(Boolean);
    const name = new Map(), tag = new Map(), body = new Map();
    ordered.forEach((s, i) => {
      let ls = linesOf(s);
      if (ls.length > 1 && STEREO.test(ls[0])) { tag.set(s.id, ls[0].replace(/^<<|>>$|^«|»$/g, '').trim()); ls = ls.slice(1); }
      name.set(s.id, ls[0] || `Box ${i + 1}`); body.set(s.id, ls.slice(1));
    });
    // boxes inside another box (e.g. services inside a "VPC" frame)
    const parent = (s) => ordered.filter((o) => o !== s && o.width * o.height > s.width * s.height && inside(center(s), o))
      .sort((a, b) => a.width * a.height - b.width * b.height)[0];

    const nearest = ([px, py]) => {
      let best = null, bd = 60; // only snap to a box if the arrow end is close to it
      shapes.forEach((s) => {
        const dx = Math.max(s.x - px, 0, px - (s.x + s.width)), dy = Math.max(s.y - py, 0, py - (s.y + s.height));
        const d = Math.hypot(dx, dy);
        if (d < bd) { bd = d; best = s; }
      });
      return best;
    };

    const out = ['Drawn diagram (converted from the whiteboard to text)'];
    if (ordered.length) {
      out.push('', 'Boxes:');
      ordered.forEach((s) => {
        const p = parent(s);
        const kind = [tag.get(s.id), s.type === 'rectangle' || s.type === 'frame' ? '' : s.type].filter(Boolean).join(', ');
        out.push(`- ${name.get(s.id)}${kind ? ` (${kind})` : ''}${p ? ` [inside ${name.get(p.id)}]` : ''}`);
        body.get(s.id).forEach((l) => out.push(`    ${l}`));
      });
    }

    const rel = [];
    arrows.forEach((a) => {
      const pts = a.points && a.points.length ? a.points : [[0, 0], [a.width || 0, a.height || 0]];
      const p0 = [a.x + pts[0][0], a.y + pts[0][1]], p1 = [a.x + pts[pts.length - 1][0], a.y + pts[pts.length - 1][1]];
      const from = (a.startBinding && byId.get(a.startBinding.elementId)) || nearest(p0);
      const to = (a.endBinding && byId.get(a.endBinding.elementId)) || nearest(p1);
      const bits = [];
      const lbl = label.get(a.id);
      if (lbl) bits.push(`label "${lbl.replace(/\n/g, ' ')}"`);
      if (a.type === 'arrow') {
        if (a.endArrowhead) bits.push(`${HEADS[a.endArrowhead] || a.endArrowhead} at ${to ? name.get(to.id) || 'end' : 'end'}`);
        if (a.startArrowhead) bits.push(`${HEADS[a.startArrowhead] || a.startArrowhead} at ${from ? name.get(from.id) || 'start' : 'start'}`);
      } else bits.push('plain line');
      if (a.strokeStyle === 'dashed' || a.strokeStyle === 'dotted') bits.push(a.strokeStyle);
      const f = from ? name.get(from.id) : '(nothing)', t = to ? name.get(to.id) : '(nothing)';
      rel.push(`- ${f} → ${t}${bits.length ? ` (${bits.join('; ')})` : ''}`);
    });
    if (rel.length) out.push('', 'Arrows:', ...rel);

    const notes = texts.filter((t) => !used.has(t.id)).map((t) => clean(t.text || t.originalText)).filter(Boolean);
    if (notes.length) out.push('', 'Notes written on the board:', ...notes.map((n) => `- ${n.replace(/\n/g, ' / ')}`));
    return out.join('\n');
  }

  // keep what Excalidraw needs to redraw the board; drop deleted elements and noise
  function slim(elements) {
    return (elements || []).filter((e) => e && !e.isDeleted).map((e) => {
      const o = { ...e };
      delete o.versionNonce; delete o.updated; delete o.link; delete o.locked;
      return o;
    });
  }

  const api = { toText, slim };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.YTBDrawText = api;
})(typeof window !== 'undefined' ? window : globalThis);
