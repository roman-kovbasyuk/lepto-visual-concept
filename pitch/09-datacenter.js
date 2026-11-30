/* 09 Data center links — Figma 452:802. The racks and the four devices are renders (media/pd/09; the devices from the PowerPoint);
   the beams (SVG), the rack labels and the texts are live. */
(function () {
  const K = window.PDK;
  const GREY = 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)';
  const SUB = 'font-size:15.723px;line-height:23.307px;--o:.5';
  const NAME = 'font-size:29.596px;line-height:34.036px';
  const RACK = 'font-weight:700;font-size:20.348px;text-transform:uppercase';
  const pic = (src, x, y, w, h, st = '') => `<img class="pd-img" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}" src="media/pd/09/${src}" alt="" draggable="false">`;
  // Figma blurs each beam progressively: sharp at its start (left), soft at its end. The SVG export has no blur,
  // so three copies (no blur, half blur, full blur) cross-fade from left to right. b: the end blur in px.
  const MASK = g => `-webkit-mask-image:linear-gradient(90deg,${g});mask-image:linear-gradient(90deg,${g})`;
  const soft = (f, x, y, sw, sh, b) => b < 0
    ? pic(`beam-${f}.svg`, x, y, sw, sh, `filter:blur(${-b}px)`)
    : pic(`beam-${f}.svg`, x, y, sw, sh, MASK('#000 0%,transparent 50%'))
      + pic(`beam-${f}.svg`, x, y, sw, sh, `filter:blur(${b / 2}px);` + MASK('transparent 0%,#000 50%,transparent 100%'))
      + pic(`beam-${f}.svg`, x, y, sw, sh, `filter:blur(${b}px);` + MASK('transparent 50%,#000 100%'));
  // a beam: the Figma box (x, y, w, h) and the SVG size; the SVG is centred on the box (its filter margin overhangs)
  const beam = (f, x, y, w, h, sw, sh, b = 12) => soft(f, x + (w - sw) / 2, y + (h - sh) / 2, sw, sh, b);
  // a turned beam: the outer box, the inner box (iw, ih) turned by tf, the SVG size
  const turned = (f, x, y, w, h, iw, ih, tf, sw, sh, b = 12) =>
    `<div style="position:absolute;left:${x + (w - iw) / 2}px;top:${y + (h - ih) / 2}px;width:${iw}px;height:${ih}px;transform:${tf}">`
    + soft(f, (iw - sw) / 2, (ih - sh) / 2, sw, sh, b) + '</div>';
  // a GPU node bar and the THz Tx/Rx block of a rack
  const node = (x, y, t) => `<div style="position:absolute;left:${x}px;top:${y}px;width:107.287px;height:29.596px;border-radius:2.775px;background:#0c1c47;display:flex;align-items:center;justify-content:center;font:700 14.798px Arial,sans-serif;text-transform:uppercase;color:#fff;white-space:nowrap">${t}</div>`;
  const txrx = (x, y) => `<div style="position:absolute;left:${x}px;top:${y}px;width:104.512px;height:48.094px;border-radius:1.85px;background:#00342a;display:flex;flex-direction:column;gap:.925px;align-items:center;justify-content:center;font:400 14.798px Arial,sans-serif;text-transform:uppercase;color:#fff;white-space:nowrap"><b>THz Tx/Rx</b><span style="opacity:.6">300–350 GHz</span></div>`;
  const rack = (x, y, nx, ny, tx, ty, name, d) => `<div class="rv" style="--d:${d}s;position:absolute;left:0;top:0;width:1920px;height:1080px">`
    + node(nx, ny, 'GPU node 1') + node(nx, ny + 41.62, 'GPU node 2') + node(nx, ny + 83.24, 'GPU node 3') + txrx(tx, ty)
    + `<p class="pd-t" style="left:${x}px;top:${y}px;${RACK}">${name}</p>`
    + `<p class="pd-t" style="left:${x}px;top:${y + 21.08}px;font-size:15.723px;line-height:23.307px;opacity:.5">GPU server cluster</p></div>`;
  window.PD.datacenter = () => ({
    html: K.t(559, 863.96, 'width:801px;height:111px;white-space:normal;text-align:center;font-size:41.62px;line-height:47.863px;letter-spacing:-0.8324px', 'How Lepto\'s passive components sit in the optical beam path between GPU racks', .7)
      + K.t(1545.6, 539.82, 'font-size:16.648px;line-height:19.145px;color:#020833;--o:.75', '300–350 GHz', .4)
      // rack A
      + K.img('media/pd/09/rack-a.webp', 124.914, 407.089, 282.294, 345.81, .2)
      + rack(150.109, 458.05, 155.012, 515.202, 157.785, 640.062, 'Rack A', .25)
      // the beams
      + `<div class="rv" style="--d:.45s;position:absolute;left:0;top:0;width:1920px;height:1080px">`
      + beam(12, 396, 609.86, 228.636, 72.493, 256.382, 100.24)
      + beam(13, 590, 609.96, 263, 72, 290.747, 99.7466, -7)
      + beam(14, 817.08, 609.86, 276.928, 72.493, 304.674, 100.24)
      + turned(21, 1067.84, 494.51, 285.502, 198.421, 276.947, 84.15, 'rotate(-26.37deg)', 304.693, 111.897)
      + turned(23, 1298, 466.96, 250.538, 97.632, 246.069, 47.373, 'rotate(-12.03deg)', 273.815, 75.1197)
      + turned(24, 1304.98, 480.46, 259.286, 125.125, 249.162, 74.824, 'rotate(12.03deg) scaleY(-1)', 276.908, 102.571)
      + turned(24, 1305, 507.96, 259.286, 125.125, 249.162, 74.824, 'rotate(12.03deg) scaleY(-1)', 276.908, 102.571)
      + turned(22, 1067.84, 574.96, 447.634, 289.428, 450.127, 99.859, 'rotate(26.37deg) scaleY(-1)', 477.873, 127.606)
      + pic('beam-15.svg', 390.63, 498.0, 1119.371, 284.398)
      + `<p class="pd-t" style="left:${1255 + 49.197}px;top:${703.96 + 27.79}px;transform:translate(-50%,-50%) rotate(20.14deg);font-weight:700;font-size:15.723px;line-height:23.307px;opacity:.5">SPLIT BEAM</p>`
      + '</div>'
      // rack C (the dark texts lie under the rack picture, as in Figma)
      + `<div class="rv" style="--d:.35s;position:absolute;left:0;top:0;width:1920px;height:1080px">`
      + `<p class="pd-t" style="left:1538.6px;top:706.01px;font-size:24.047px;line-height:25.249px;color:#020833">Rack C</p>`
      + `<p class="pd-t" style="left:1538.6px;top:733.46px;font-size:16.648px;line-height:19.978px;color:#0f7bb5">Second destination</p>`
      + `<p class="pd-t" style="left:1538.6px;top:771.36px;font-size:20.348px;line-height:21.365px;color:#020833">THz Rx</p>`
      + pic('rack-c.webp', 1495.477, 669.955, 295.845, 179.517)
      + `<p class="pd-t" style="left:1554.15px;top:742.26px;${RACK}">Rack C</p>`
      + `<p class="pd-t" style="left:1652.49px;top:743.07px;font-size:15.723px;line-height:23.307px;opacity:.5">2nd destianation</p>`
      + `<p class="pd-t" style="left:1573px;top:791.77px;font-weight:700;font-size:14.798px;text-transform:uppercase">THz Tx/Rx</p></div>`
      + K.logo()
      + K.h1('THz free-space data center communication')
      // rack B: the rack A render, mirrored
      + `<div class="rv" style="--d:.3s;position:absolute;left:0;top:0;width:1920px;height:1080px">` + pic('rack-a.webp', 1491.319, 263.955, 282.294, 345.81, 'transform:scaleX(-1)') + '</div>'
      + rack(1550.148, 310.14, 1636.523, 371.366, 1636.523, 496.226, 'Rack B', .35)
      // the component names, the ticks and the devices
      + K.t(527.27, 438.47, NAME, 'Bandpass filter', .5) + K.t(555.48, 473.92, SUB, 'Isolates signal band', .5)
      + K.t(799.7, 438.47, NAME, 'Polarizer', .55) + K.t(786.29, 473.92, SUB, 'Controls polarization', .55)
      + K.t(1020.57, 438.47, NAME, 'Beamsplitter', .6) + K.t(1037.29, 473.92, SUB, 'Splits to multi-rack', .6)
      + K.t(1199, 363.96, NAME, 'Diffraction grating', .65) + K.t(1234, 400.96, SUB, 'Frequency multiplexing', .65)
      + K.img('media/pd/09/tick.svg', 624.47, 508.873, 1.38733, 36.9955, .5)
      + K.img('media/pd/09/tick.svg', 857.736, 508.873, 1.38733, 36.9955, .55)
      + K.img('media/pd/09/tick.svg', 1100.799, 508.873, 1.38733, 36.9955, .6)
      // the devices face the viewer (PowerPoint version of 26 Nov 2026)
      + K.img('media/pd/09/device-front.webp', 502.58, 515.12, 226.9, 233.56, .4)
      + K.img('media/pd/09/device-front.webp', 737.33, 515.12, 226.9, 233.56, .45)
      + K.img('media/pd/09/device-front.webp', 980.35, 515.12, 226.9, 233.56, .5)
      + K.img('media/pd/09/device-front.webp', 1197.33, 438.55, 202.28, 208.22, .55)
      + K.t(80, 1030.13, GREY, 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1828.88, 1030.17, GREY, '9', .5),
  });
})();
