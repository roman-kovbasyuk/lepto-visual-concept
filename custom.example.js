/* Example of a project slide drawn by code. To use it:
   1. Rename this file to custom.js and add "custom.js" to "scripts" in deck.config.json.
   2. Add {"custom": "counter", "title": "Live counter"} to a section, or set "custom": "counter" in slideOptions of a Figma slide.
   The function gets the slide element and its data. It can return {enter(), leave(), key(e)}:
   enter/leave run when the slide opens and closes; key(e) returns true when the slide used the key. */
window.DECK_CUSTOM = window.DECK_CUSTOM || {};
window.DECK_CUSTOM.counter = (el, d) => {
  el.insertAdjacentHTML('beforeend', '<div class="rv" style="position:absolute;left:96px;top:400px;font:700 220px var(--head-font);color:var(--accent)">0</div>');
  const n = el.lastElementChild; let t = null, v = 0;
  return {
    enter() { v = 0; t = setInterval(() => { n.textContent = ++v; }, 1000); },
    leave() { clearInterval(t); },
  };
};
