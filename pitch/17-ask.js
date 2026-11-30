/* 17 The ask — Figma 452:1194. Pre-seed closed, seed 7M CHF, the ticket size, a timeline with two arrows and the partner logos.
   The Figma text in Inter is set in Arial (the brand font) in the same centred boxes. */
(function () {
  const K = window.PDK;
  // the p-ground of this slide: matrix(330 0 0 154 960 1931), r 10 → an ellipse 3300 x 1540 at (960, 1931)
  const GROUND = 'radial-gradient(3300px 1540px at 960px 1931px,'
    + 'rgb(134,210,251) 0%,rgb(101,166,205) 19%,rgb(67,121,159) 38%,rgb(50,99,135) 47.5%,rgb(34,77,112) 57%,'
    + 'rgb(17,54,89) 66.5%,rgb(0,32,66) 76%,rgb(0,16,33) 87.3%,rgb(0,8,17) 92.95%,rgb(0,0,0) 98.6%)';
  // centred text in a box of the Figma width
  const ct = (x, y, w, st, t, d) => K.t(x, y, `width:${w}px;text-align:center;${st}`, t, d);
  const BIG = 'font-size:149px;line-height:180px;letter-spacing:-7.45px';

  window.PD.ask = () => ({
    ground: GROUND,
    html: K.logo()
      + K.h1('Lepto AG')
      + K.t(80, 209.18, 'font-size:50px;line-height:67.5px;letter-spacing:-0.5px;color:#86d2fb', 'Powering 6G communication in space and on Earth.', .25)
      // the rounds
      + ct(80, 402, 188, 'font-size:42px;line-height:48px;--o:.4', 'Pre-Seed', .35)
      + ct(68, 439, 453, BIG + ';--o:.2', 'Closed', .4)
      + ct(724, 402, 102, 'font-size:42px;line-height:48px;--o:.4', 'Seed', .5)
      + ct(722, 439, 533, BIG + ';font-weight:700', '7M CHF', .55)
      + K.t(1458, 466, 'font-size:56px;line-height:56px;letter-spacing:-1.12px', 'Ticket size', .65)
      + K.t(1456, 527, 'font-size:56px;line-height:56px;letter-spacing:-1.12px;color:#31b1e7', '100 KCHF', .7)
      // the timeline
      + K.img('media/pd/17/arrow-30.svg', 80, 687.95, 621.5, 22.0919, .45)
      + K.img('media/pd/17/arrow-31.svg', 724, 687.95, 1015.5, 22.0919, .6)
      + ct(80, 727, 77, 'font-size:31px;line-height:38px', '2026', .5)
      + ct(1193, 742, 77, 'font-size:31px;line-height:38px', '2028', .65)
      // the partners
      + `<div class="rv" style="--d:.7s;position:absolute;left:80px;top:870px;width:1760px;height:1px;background:rgba(255,255,255,.14)"></div>`
      + K.img('media/pd/17/empa-spin-off.png', 80, 924.8, 251.9, 47.36, .75)
      + K.img('media/pd/17/esa-bic-switzerland.png', 482.8, 929, 314.8, 43.11, .8)
      + K.t(1817.75, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', '17', .5),
  });
})();
