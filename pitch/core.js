/* pd — the Lepto pitch deck slides as live HTML at 1920 x 1080.
   Source: Figma HGS, page "Page 9" (node 452:524), frames "Lepto Pitch / NN …".
   Each slide file (pitch/slides-*.js) adds layouts to window.PD:
     PD.<layout> = () => ({ html: '…', scenes: [['pd-satellite-dark', [x, y, w, h]], …] })
   html is absolute-positioned markup in slide pixels; window.PDK has the shared parts.
   scenes: live generator scenes (scenes/<name>.html) on black, screened over the ground,
   between the ground and the text. A scene runs only while its slide is open. */
(function () {
  const css = document.createElement('style');
  css.textContent = `
.pd .pd-ground{position:absolute;left:0;top:0;width:1920px;height:1080px}
.pd .pd-scenes{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;pointer-events:none}
.pd .pd-scenes .gen-box{background:transparent;mix-blend-mode:screen}
.pd .pd-t{position:absolute;margin:0;font-family:Arial,sans-serif;font-weight:400;white-space:pre;color:#fff}
.pd .pd-h1{left:80px;top:111.17px;font-size:76px;line-height:80.56px;letter-spacing:-2.66px}
.pd .pd-foot{left:80px;top:1010.17px;font-size:20px;line-height:20px;color:rgba(255,255,255,.4)}
.pd .pd-pg{right:80px;top:1010.17px;font-size:20px;line-height:20px;color:rgba(255,255,255,.4);text-align:right}
.pd .pd-logo{position:absolute;display:block}
.pd .pd-img{position:absolute;display:block;max-width:none}
`;
  document.head.appendChild(css);

  // the space horizon gradient of the Figma "p-ground" layer (SVG radial gradient → CSS ellipse)
  const GROUND = 'radial-gradient(1559.8px 778.35px at 1039.5px 1374.7px,'
    + 'rgb(134,210,251) 0%,rgb(101,165,205) 18.99%,rgb(67,121,158) 37.981%,rgb(50,99,135) 47.476%,rgb(34,76,112) 56.971%,'
    + 'rgb(17,54,89) 66.466%,rgb(0,32,66) 75.962%,rgb(0,16,33) 87.26%,rgb(0,8,16) 92.909%,rgb(0,0,0) 98.558%)';
  const FOOT = 'Lepto AG · Powering 6G communication in space and on Earth.';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  window.PD = window.PD || {};
  const K = window.PDK = {
    GROUND,
    // the ground of the slide; pass a CSS background to use another gradient
    ground: (bg = GROUND) => `<div class="pd-ground" style="background:${bg}"></div>`,
    // the Lepto logo (media/pd/lepto-logo.svg: the Figma vector artwork in Lepto blue #31B1E7), top right by default
    logo: (x = 1728, y = 52, w = 112, d = .1) => `<img class="pd-logo rv" style="--d:${d}s;left:${x}px;top:${y}px;width:${w}px;height:${(w * 812 / 2000).toFixed(3)}px" src="media/pd/lepto-logo.svg" alt="Lepto">`,
    // the slide heading (H1) at the Figma position
    h1: (t, d = .15, st = '') => `<p class="pd-t pd-h1 rv" style="--d:${d}s;${st}">${t}</p>`,
    // a text layer: x, y (Figma top), CSS (font-size, line-height, colour …), the text (HTML allowed)
    t: (x, y, st, t, d = .3, cls = '') => `<p class="pd-t rv ${cls}" style="--d:${d}s;left:${x}px;top:${y}px;${st}">${t}</p>`,
    // a picture from media/pd at its Figma box
    img: (src, x, y, w, h, d = .25, st = '') => `<img class="pd-img rv" style="--d:${d}s;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}" src="${src}" alt="" draggable="false">`,
    // the footer line and the page number
    foot: (page) => `<p class="pd-t pd-foot rv" style="--d:.5s">${FOOT}</p>` + (page ? `<p class="pd-t pd-pg rv" style="--d:.5s">${page}</p>` : ''),
    esc,
  };

  window.DECK_CUSTOM = window.DECK_CUSTOM || {};
  window.DECK_CUSTOM.pd = (el, d) => {
    const o = d.data || {}, make = window.PD[o.layout];
    el.classList.add('pd');
    if (!make) { el.insertAdjacentHTML('beforeend', K.t(80, 480, 'font-size:40px', 'Missing layout: ' + esc(o.layout))); return null; }
    const r = make(o);
    el.insertAdjacentHTML('beforeend', (r.ground === false ? '' : K.ground(r.ground)) + '<div class="pd-scenes"></div>' + r.html);
    const layer = el.querySelector('.pd-scenes');
    const fx = (r.scenes || []).map(([name, box, opts]) => window.DECK_LIVE(el, 'scenes/' + name + '.html', box, { parent: layer, title: name, ...(opts || {}) }));
    return fx.length ? { enter() { fx.forEach(f => f.enter()); }, leave() { fx.forEach(f => f.leave()); } } : null;
  };
})();
