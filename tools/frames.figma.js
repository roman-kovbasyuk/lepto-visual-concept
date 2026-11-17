// List the slide frames on a Figma page in F-pattern order: sections from top to bottom, then rows from left to right.
// Run it with use_figma. Replace __PAGE__ with the page id or with the id of any node on the page, for example '19:722'.
// Returns {page, sections:[{name, frames:[{id,name,w,h}]}], skipped:[{id,name,w,h}]}. Slide frames are 1920x1080.
let page = await figma.getNodeByIdAsync(__PAGE__);
while (page && page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
const isSlide = n => (n.type === 'FRAME' || n.type === 'COMPONENT' || n.type === 'INSTANCE') && Math.abs(n.width - 1920) < 2 && Math.abs(n.height - 1080) < 2 && n.visible !== false;
const box = n => n.absoluteBoundingBox;
const fpattern = list => {  // rows: frames whose top edges are within half a frame height
  const sorted = [...list].sort((a, b) => box(a).y - box(b).y);
  const rows = [];
  for (const n of sorted) { const r = rows.find(r => Math.abs(box(r[0]).y - box(n).y) < box(r[0]).height / 2); r ? r.push(n) : rows.push([n]); }
  return rows.flatMap(r => r.sort((a, b) => box(a).x - box(b).x));
};
const info = n => ({ id: n.id, name: n.name, w: Math.round(n.width), h: Math.round(n.height) });
const sections = [], skipped = [];
const loose = [];
for (const c of page.children) {
  if (c.name.startsWith('__deck')) continue;
  if (c.type === 'SECTION') {
    const frames = [];
    for (const k of c.children) { if (isSlide(k)) frames.push(k); else if (k.type === 'FRAME' && k.width > 400) skipped.push(info(k)); }
    if (frames.length) sections.push({ name: c.name, y: box(c).y, x: box(c).x, frames: fpattern(frames).map(info) });
  } else if (isSlide(c)) loose.push(c);
  else if (c.type === 'FRAME' && c.width > 400) skipped.push(info(c));
}
sections.sort((a, b) => (Math.abs(a.y - b.y) < 200 ? a.x - b.x : a.y - b.y));
if (loose.length) sections.push({ name: 'Slides', frames: fpattern(loose).map(info) });
return { page: { id: page.id, name: page.name }, sections: sections.map(s => ({ name: s.name, frames: s.frames })), skipped };
