// Figma -> deck layout converter. Run it with use_figma. Replace __IDS__ with a JS array of frame ids (all on one page).
// Returns [{id, name, bg, els, sprites:[{id,w,h,black}], errors}]. Each sprite has a white ground and a black twin.
// It adds temporary frames named "__deck_sprite ..." to the page. Run tools/cleanup.figma.js when the deck is done.
const IDS = __IDS__;
let page = await figma.getNodeByIdAsync(IDS[0]);
while (page && page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const vis = n => n.visible !== false && (n.opacity === undefined || n.opacity > 0.001);
const hasText = n => n.type === 'TEXT' || ('children' in n && n.findOne(c => c.type === 'TEXT' && c.visible !== false) !== null);
const solidOnly = n => !('fills' in n) || !Array.isArray(n.fills) || n.fills.filter(f => f.visible !== false).every(f => f.type === 'SOLID');
const ownVisuals = n => { if (!('fills' in n)) return false; const f = Array.isArray(n.fills) && n.fills.some(p => p.visible !== false && (p.opacity === undefined || p.opacity > 0)); const s = Array.isArray(n.strokes) && n.strokes.some(p => p.visible !== false) && (typeof n.strokeWeight !== 'number' || n.strokeWeight > 0); /* strokeWeight is figma.mixed when the sides differ */ const e = Array.isArray(n.effects) && n.effects.some(p => p.visible !== false); return f || s || e; };
const overflows = n => { if (!('children' in n) || !n.clipsContent) return false; const b = n.absoluteBoundingBox; return n.children.filter(c => c.visible !== false).some(c => { const r = c.absoluteBoundingBox; if (!r) return false; return r.x < b.x - 0.5 || r.y < b.y - 0.5 || r.x + r.width > b.x + b.width + 0.5 || r.y + r.height > b.y + b.height + 0.5; }); };
const textRasterOnly = t => { if (Math.abs(t.rotation || 0) > 0.01) return true; const fills = t.fills === figma.mixed ? [] : t.fills; return fills !== figma.mixed && Array.isArray(fills) && fills.some(f => f.visible !== false && f.type !== 'SOLID'); };
const weightOf = fn => { if (fn.variationSettings && fn.variationSettings.wght) return fn.variationSettings.wght; const s = fn.style.toLowerCase().replace(/\s/g, ''); const m = { thin: 100, extralight: 200, light: 300, regular: 400, book: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 }; for (const k of Object.keys(m).sort((a, b) => b.length - a.length)) if (s.includes(k)) return m[k]; return 400; };
function textData(t, rel, op) {
  const segs = t.getStyledTextSegments(['fontName', 'fontSize', 'lineHeight', 'letterSpacing', 'textCase', 'textDecoration', 'fills']);
  return { k: 't', x: rel.x, y: rel.y, w: rel.w, h: rel.h, ar: t.textAutoResize, ah: t.textAlignHorizontal, av: t.textAlignVertical, ps: t.paragraphSpacing || 0, op: +(op * t.opacity).toFixed(3),
    s: segs.map(g => { const f = (g.fills || []).filter(p => p.visible !== false && p.type === 'SOLID').pop();
      return { t: g.characters, f: g.fontName.family, wt: weightOf(g.fontName), it: /italic/i.test(g.fontName.style) ? 1 : 0, sz: g.fontSize,
        lh: g.lineHeight.unit === 'AUTO' ? 'a' : [g.lineHeight.unit === 'PIXELS' ? 'px' : '%', +g.lineHeight.value.toFixed(3)],
        ls: [g.letterSpacing.unit === 'PIXELS' ? 'px' : '%', +g.letterSpacing.value.toFixed(3)], tc: g.textCase === 'ORIGINAL' ? 0 : g.textCase,
        td: g.textDecoration === 'NONE' ? 0 : g.textDecoration, c: f ? hex(f.color) : '#000000', co: f ? +((f.opacity === undefined ? 1 : f.opacity)).toFixed(3) : 1 }; }) };
}
async function loadFonts(root) { if (!('findAll' in root)) return; const seen = new Set(); for (const t of root.findAll(n => n.type === 'TEXT')) { const fns = t.fontName === figma.mixed ? t.getRangeAllFontNames(0, t.characters.length) : [t.fontName]; for (const fn of fns) { const k = fn.family + '|' + fn.style; if (seen.has(k)) continue; seen.add(k); try { await figma.loadFontAsync(fn); } catch (e) {} } } }
for (const c of [...page.children]) if (c.name.startsWith('__deck_sprite ') && IDS.includes(c.name.split(' ')[1])) c.remove();
let maxX = 0; for (const c of page.children) if (!c.name.startsWith('__deck_sprite')) maxX = Math.max(maxX, c.x + c.width);
let spriteY = 0; for (const c of page.children) if (c.name.startsWith('__deck_sprite')) spriteY = Math.max(spriteY, c.y + c.height + 400);
const out = [];
for (const id of IDS) {
  const slide = await figma.getNodeByIdAsync(id); const SB = slide.absoluteBoundingBox;
  await loadFonts(slide);
  let WB = null; const inWork = n => { for (let p = n; p; p = p.parent) if (p === work) return true; return false; };
  const relOf = n => { const r = n.absoluteBoundingBox, o = inWork(n) ? WB : SB; return { x: +(r.x - o.x).toFixed(2), y: +(r.y - o.y).toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2) }; };
  const relPos = new Map();
  const work = slide.clone(); work.x = maxX + 4000; work.y = spriteY; WB = work.absoluteBoundingBox;
  // loose layers that sit over the slide on the canvas (siblings in the section) become part of the copy
  if (slide.parent && slide.parent.type === 'SECTION') {
    const all = slide.parent.children, myIdx = all.indexOf(slide);
    for (const k of all) {
      if (k === slide || k.visible === false || k.name.startsWith('__deck')) continue;
      if (k.type === 'FRAME' && k.width >= 900 && k.height >= 500) continue;
      const b = k.absoluteBoundingBox; if (!b) continue;
      const cxm = b.x + b.width / 2, cym = b.y + b.height / 2;
      if (cxm < SB.x || cxm > SB.x + SB.width || cym < SB.y || cym > SB.y + SB.height) continue;
      if (all.indexOf(k) < myIdx) continue; // only layers drawn above the slide
      const c = k.clone(); work.appendChild(c);
      const cb = c.absoluteBoundingBox, wb = work.absoluteBoundingBox;
      c.x += (b.x - SB.x) - (cb.x - wb.x); c.y += (b.y - SB.y) - (cb.y - wb.y);
    }
  }
  let inst, guard = 0; while ('findOne' in work && (inst = work.findOne(n => n.type === 'INSTANCE')) && guard++ < 2000) inst.detachInstance();
  const M = new Map(); const mapT = (o, w) => { M.set(o.id, w); if ('children' in o && w && 'children' in w) o.children.forEach((c, i) => mapT(c, w.children[i])); }; mapT(slide, work);
  const twin = orig => M.get(orig.id);
  const els = [], blocks = [], errors = []; let pending = null;
  const flush = () => { if (pending) { blocks.push(pending); els.push(pending.el); pending = null; } };
  const SHAPES = ['VECTOR', 'LINE', 'RECTANGLE', 'ELLIPSE', 'POLYGON', 'STAR', 'BOOLEAN_OPERATION'];
  const addRaster = (orig, op) => { relPos.set(orig.id, relOf(orig)); const simple = SHAPES.includes(orig.type) && orig.width * orig.height < 200000; if (simple && pending && pending.simple && pending.parent === orig.parent && pending.op === op) { pending.nodes.push(orig); return; } flush(); pending = { parent: orig.parent, op, simple, nodes: [orig], box: null, el: { k: 'i', name: orig.name.slice(0, 30) } }; };
  let bg = null;
  if (solidOnly(slide) && 'children' in slide) { const f = slide.fills.filter(p => p.visible !== false).pop(); bg = f ? hex(f.color) : '#ffffff'; }
  else { blocks.push({ nodes: [], box: slide, op: 1, el: { k: 'i', name: 'background', bg: 1 } }); els.push(blocks[blocks.length - 1].el); }
  const visit = (n, op) => {
    if (!vis(n)) return;
    if (n.type === 'TEXT') { if (textRasterOnly(n)) return addRaster(n, op); flush(); els.push(textData(n, relOf(n), op)); return; }
    const container = 'children' in n && ['FRAME', 'GROUP', 'INSTANCE', 'COMPONENT', 'SECTION'].includes(n.type);
    const hasMask = container && n.children.some(c => c.isMask);
    if (!container || !hasText(n) || hasMask || overflows(n) || /^thumb\//.test(n.name) || (n.rotation && Math.abs(n.rotation) > 0.01)) return addRaster(n, op);
    if (n.type !== 'GROUP' && ownVisuals(n)) { relPos.set(n.id, relOf(n)); flush(); blocks.push({ nodes: [], box: n, op, el: { k: 'i', name: n.name.slice(0, 30) + ' (box)' } }); els.push(blocks[blocks.length - 1].el); }
    const o = op * (n.opacity === undefined ? 1 : n.opacity); for (const c of n.children) visit(c, o); flush();
  };
  if ('children' in slide) for (const c of slide.children) visit(c, 1);
  // overlay clones live only in the copy: visit them directly (they map to themselves)
  if ('children' in work) for (const c of work.children.slice(slide.children.length)) { const walk = n => { M.set(n.id, n); if ('children' in n) n.children.forEach(walk); }; walk(c); visit(c, 1); }
  flush();
  const sprites = []; let sp = null, cx = 0, cy = 0, rowH = 0, spW = 0; const PAD = 6, MAXW = 3200, MAXAREA = 12e6;
  const newSprite = () => { sp = figma.createFrame(); sp.name = '__deck_sprite ' + id + ' #' + sprites.length; sp.fills = []; sp.clipsContent = true; sp.x = maxX + 4000 + 2200; sp.y = spriteY; sprites.push(sp); cx = PAD; cy = PAD; rowH = 0; spW = 0; };
  newSprite();
  for (const b of blocks) {
    const cell = figma.createFrame(); cell.fills = []; cell.clipsContent = false; cell.resize(10, 10); sp.appendChild(cell); cell.x = 0; cell.y = 0;
    const moved = [];
    try {
      if (b.box) { const c = twin(b.box).clone(); if ('layoutMode' in c) c.layoutMode = 'NONE'; if ('children' in c) for (const ch of [...c.children]) ch.remove(); cell.appendChild(c); c.x = 0; c.y = 0; moved.push({ w: c, o: b.box, box: true }); }
      else { for (const o of b.nodes) { const w = twin(o); cell.appendChild(w); moved.push({ w, o }); } }
    } catch (e) { errors.push((b.el.name || '') + ': ' + e.message); cell.remove(); b.el.err = 1; continue; }
    let U = null;
    for (const m of moved) { if (b.op !== 1 && !m.box) m.w.opacity = (m.w.opacity === undefined ? 1 : m.w.opacity) * b.op; const ob = relPos.get(m.o.id) || relOf(m.o), wb = m.w.absoluteBoundingBox; m.w.x += ob.x - (wb.x - cell.absoluteTransform[0][2]); m.w.y += ob.y - (wb.y - cell.absoluteTransform[1][2]); }
    for (const m of moved) {
      const bb = m.w.absoluteBoundingBox, rb = m.w.absoluteRenderBounds;
      const ok = rb && bb && rb.x <= bb.x + 0.5 && rb.y <= bb.y + 0.5 && rb.x + rb.width >= bb.x + bb.width - 0.5 && rb.y + rb.height >= bb.y + bb.height - 0.5;
      let r = ok ? rb : bb; if (!r) continue;
      const fx = ('effects' in m.w && Array.isArray(m.w.effects)) ? m.w.effects.filter(e => e.visible !== false && e.type === 'DROP_SHADOW') : [];
      if (fx.length) { let l = 0, t = 0, rr2 = 0, b2 = 0; for (const e of fx) { const k = (e.radius || 0) * 1.75 + (e.spread || 0); l = Math.max(l, k - e.offset.x); rr2 = Math.max(rr2, k + e.offset.x); t = Math.max(t, k - e.offset.y); b2 = Math.max(b2, k + e.offset.y); } r = { x: bb.x - l, y: bb.y - t, width: bb.width + l + rr2, height: bb.height + t + b2 }; }
      const rr = { x: r.x - cell.absoluteTransform[0][2], y: r.y - cell.absoluteTransform[1][2], r: r.x + r.width - cell.absoluteTransform[0][2], b: r.y + r.height - cell.absoluteTransform[1][2] };
      U = U ? { x: Math.min(U.x, rr.x), y: Math.min(U.y, rr.y), r: Math.max(U.r, rr.r), b: Math.max(U.b, rr.b) } : rr;
    }
    if (!U) { cell.remove(); b.el.err = 1; continue; }
    if (U.r - U.x < 2) { U.x -= 1; U.r += 1; } if (U.b - U.y < 2) { U.y -= 1; U.b += 1; }
    U = { x: Math.max(0, Math.floor(U.x)), y: Math.max(0, Math.floor(U.y)), r: Math.min(SB.width, Math.ceil(U.r)), b: Math.min(SB.height, Math.ceil(U.b)) };
    if (U.r - U.x < 1 || U.b - U.y < 1) { cell.remove(); continue; }
    const w = U.r - U.x, h = U.b - U.y;
    if (cx + w + PAD > MAXW) { cx = PAD; cy += rowH + PAD; rowH = 0; }
    if ((Math.max(spW, cx + w + PAD)) * (cy + h + PAD) > MAXAREA && (cx > PAD || cy > PAD)) { sp.resize(Math.max(spW, 20), Math.max(cy + rowH + PAD, 20)); newSprite(); }
    for (const m of moved) { m.w.x -= U.x; m.w.y -= U.y; }
    cell.clipsContent = true; cell.resizeWithoutConstraints(w, h); cell.x = cx; cell.y = cy;
    Object.assign(b.el, { x: U.x, y: U.y, w, h, sp: sprites.length - 1, sx: cx, sy: cy });
    cx += w + PAD; rowH = Math.max(rowH, h); spW = Math.max(spW, cx);
  }
  sp.resize(Math.max(spW, 20), Math.max(cy + rowH + PAD, 20));
  spriteY += Math.max(...sprites.map(s => s.height), 1100) + 400;
  work.remove();
  const black = {};
  for (const s of sprites) { s.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }]; const k = s.clone(); k.name = '__deck_spriteK ' + s.id; k.fills = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }]; k.x = s.x + s.width + 300; k.y = s.y; black[s.id] = k.id; }
  out.push({ id, name: slide.name, bg, els, sprites: sprites.map(s => ({ id: s.id, w: Math.round(s.width), h: Math.round(s.height), black: black[s.id] })), errors });
}
return out;
