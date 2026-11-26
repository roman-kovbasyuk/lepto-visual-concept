/* 07 Patented technology — Figma 452:625. A micro photo and six component swatches:
   each swatch is a navy circle with its line pattern (SVG) clipped to the circle. */
(function () {
  const K = window.PDK;
  const GREY = 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)';
  const LABEL = 'width:224px;font-size:35px;line-height:42px;text-align:center';
  // a swatch: the circle at x, y (224 px), the pattern picture at its Figma offset (dx, dy) and size
  const swatch = (x, y, name, dx, dy, w, h, label, d) =>
    `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:${y}px;width:224px;height:224px">`
    + `<img class="pd-img" style="left:0;top:0;width:224px;height:224px" src="media/pd/07/swatch-ring.svg" alt="" draggable="false">`
    + `<div style="position:absolute;left:0;top:0;width:224px;height:224px;border-radius:50%;overflow:hidden">`
    + `<img class="pd-img" style="left:${dx}px;top:${dy}px;width:${w}px;height:${h}px" src="media/pd/07/pat-${name}.svg" alt="" draggable="false"></div></div>`
    + K.t(x, y + 239, LABEL, label, d + .05);
  window.PD.patent = () => ({
    html: swatch(948, 288, 'filters', -0.8, -0.8, 224.8, 224.8, 'Filters', .3)
      + swatch(1258, 288, 'polarizers', -0.8, 0, 222.6, 224, 'Polarizers', .36)
      + swatch(1568, 288, 'gratings', 0, -0.8, 224, 217.6, 'Gratings', .42)
      + swatch(948, 628, 'meta-lenses', 4.2, 4.2, 215.6, 215.6, 'Meta-lenses', .48)
      + swatch(1258, 628, 'waveplates', -0.8, -5.8, 225.172, 235.612, 'Waveplates', .54)
      + swatch(1568, 628, 'beam-splitters', 0, 0, 224, 224, 'Beam-Splitters', .6)
      // Figma "Group 115": a navy disc and the meta-lens grid picture (turned 180°) on the meta-lens swatch
      + `<div class="rv" style="--d:.48s;position:absolute;left:947.624px;top:627.627px;width:224.376px;height:224.376px">`
      + `<img class="pd-img" style="left:0.525px;top:0.523px;width:223.85px;height:223.85px" src="media/pd/07/ellipse.svg" alt="" draggable="false">`
      + `<img class="pd-img" style="left:0;top:0;width:224.376px;height:224.376px;transform:rotate(180deg);object-fit:cover" src="media/pd/07/meta-lens-grid.png" alt="" draggable="false"></div>`
      + K.img('media/pd/07/micro-photo.webp', 73, 281, 690, 354, .25, 'object-fit:cover')
      + K.t(1165, 217.86, 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)', 'OUR ULTRA-THIN FILM COMPONENTS:', .25)
      + K.t(80, 677, 'font-size:45px;line-height:51.75px;letter-spacing:-0.9px', 'Ultra-thin optical elements\nand production method thereof', .35)
      + K.t(78, 869, 'font-size:35px;line-height:42px', 'E. Mavrona, J. Graf, I. Shorubalko,\nE. Hack (Inventors).', .45)
      + K.t(78, 976, 'font-size:19px;line-height:23px', 'Patent pending', .5)
      + K.logo()
      + K.h1('Patented Technology')
      + K.t(80, 1030.17, GREY, 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1828.88, 1030.17, GREY, '7', .5),
  });
})();
