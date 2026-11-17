// Remove the temporary sprite frames that convert.figma.js added for these frames. Run it with use_figma.
// Replace __IDS__ with the converted frame ids. Sprite frames of other frames stay.
const IDS = __IDS__;
let page = await figma.getNodeByIdAsync(IDS[0]);
while (page && page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
const white = page.children.filter(c => c.name.startsWith('__deck_sprite ') && IDS.includes(c.name.split(' ')[1]));
const whiteIds = new Set(white.map(c => c.id));
const black = page.children.filter(c => c.name.startsWith('__deck_spriteK ') && whiteIds.has(c.name.split(' ')[1]));
const gone = [...white, ...black].map(c => { const id = c.id; c.remove(); return id; });
return { removed: gone.length };
