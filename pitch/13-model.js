/* 13 Business model — Figma 452:1053 (coordinates relative to the frame).
   Supplies → three overlapping circles with the lambda badge → customers, and a price bar chart.
   The Figma text in Inter is set in Arial (the brand font) in the same boxes. */
(function () {
  const K = window.PDK;
  const M = 'media/pd/13/';
  // a vector in a box; the image offset (ix, iy, iw, ih) is relative to the box, tf turns or flips the image.
  // The transform is on the inner image because .rv sets transform on its own element.
  const vec = (src, x, y, w, h, d, ix = 0, iy = 0, iw = w, ih = h, tf = 'none') =>
    `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">`
    + `<img src="${M}${src}" alt="" draggable="false" style="position:absolute;display:block;max-width:none;left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px;transform:${tf}"></div>`;
  // a hatched panel: a 1.5 px blue border, radius 21, the hatch tile at 29 % opacity
  const panel = (x, y, w, h, d) => `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;box-sizing:border-box;border:1.5px solid #31b1e7;border-radius:21px;overflow:hidden">`
    + `<div style="position:absolute;inset:0;background:url(${M}hatch.png) 0 0/9.6px 9.6px;opacity:.29"></div></div>`;
  // centred text in a box of the Figma width
  const ct = (x, y, w, st, t, d) => K.t(x, y, `width:${w}px;text-align:center;${st}`, t, d);
  const LBL = 'font-size:25px;line-height:30px';
  const CAP = 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)';
  const SMALL = 'font-size:12px;line-height:28.6px;letter-spacing:1.44px;color:rgba(255,255,255,.55);text-transform:uppercase';
  const AXIS = 'font-size:22px;line-height:27px;color:rgba(255,255,255,.45)';
  const GREY = 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)';

  // the price axis: a tick and a label every 500 CHF (230 px)
  const axis = [0, 500, 1000, 1500, 2000, 2500, 3000].map((v, i) => {
    const x = 460 + i * 230;
    return K.img(M + 'tick.svg', x - .5, 938, 1, 10, .7) + ct(x - 40, 952, 80, AXIS, String(v), .72);
  }).join('');

  window.PD.model = () => ({
    html: K.logo()
      + K.h1('Business Model')
      // supplies
      + panel(91, 265, 369, 165, .2) + panel(91, 552, 369, 165, .25)
      + K.img(M + 'layers.svg', 123, 323, 62, 50, .25)
      + vec('room.svg', 112, 596, 72, 72, .3, 0, 0, 72, 72, 'scaleY(-1)')
      + ct(233, 335, 166, LBL, 'Raw Materials', .3)
      + ct(228, 617, 128, LBL, 'Cleanroom', .35)
      + K.t(99, 482, CAP, 'SUPPLIES', .3)
      // the connector curves into and out of the circles
      + vec('curve-33.svg', 460, 348, 178, 139, .4, 0, -.5, 178, 142.387)
      + vec('curve-34.svg', 465.25, 502, 173, 139, .4, 0, -.5, 173, 142.387, 'scaleY(-1)')
      + vec('curve-39.svg', 1196, 363, 137, 177, .5, 0, -2.885, 137, 180.387, 'scaleX(-1)')
      + vec('curve-38.svg', 1196, 560, 137, 81, .5, 0, -2.88, 137, 84.387, 'rotate(180deg)')
      // the three circles (Venn), the lambda badge and the icons
      + vec('circle.svg', 729, 196, 365, 364, .3, -.75, -.75, 366.5, 365.5, 'scaleY(-1)')
      + vec('circle.svg', 628, 378, 365, 364, .35, -.75, -.75, 366.5, 365.5)
      + vec('circle.svg', 831, 378, 365, 364, .4, -.75, -.75, 366.5, 365.5)
      + K.img(M + 'intersect.svg', 853, 430, 116, 110, .5)
      + K.img(M + 'lambda.svg', 894, 457, 46, 73, .55)
      + K.img(M + 'atom.svg', 883, 246, 54, 60, .4)
      + K.img(M + 'microscope.svg', 755, 552, 73, 73, .45)
      + K.img(M + 'sales-person.svg', 951, 557, 108.48, 73, .5)
      + ct(832, 318, 161, LBL, 'Our expertise', .4)
      + ct(705, 641, 179, LBL, 'Our Production', .45)
      + ct(960, 643, 141, LBL, 'Direct Sales', .5)
      // customers
      + panel(1333, 265, 535, 195, .5) + panel(1333, 522, 535, 195, .55)
      + K.t(1360, 277, SMALL, 'Direct sales to <b style="font-weight:700">Research organizations</b>', .55)
      + K.img(M + 'eth.png', 1360, 326, 134, 34, .6)
      + K.img(M + 'psi.png', 1524, 322, 117.594, 42, .6)
      + K.img(M + 'mit.png', 1688, 323, 77.344, 40, .6)
      + K.img(M + 'kth.png', 1360, 393, 80, 40, .62)
      + K.img(M + 'harvard.png', 1474, 391, 154, 44, .62)
      + K.img(M + 'mpi.png', 1658, 396, 170, 34, .62)
      + K.t(1532, 482, CAP, 'CUSTOMERS', .55)
      + K.t(1360, 537, SMALL, 'Direct sales to OEMs Space, Telecom', .6)
      + K.img(M + 'thales-alenia-space.png', 1360, 591, 128.547, 52, .65)
      + K.img(M + 'hamamatsu.png', 1531, 615, 181.891, 40, .65)
      + K.img(M + 'nokia.png', 1365, 663, 118.984, 28, .67)
      + K.img(M + 'ericsson.png', 1756, 609, 61.656, 54, .67)
      // the price chart
      + K.t(80, 810, 'font-size:30px;line-height:39px', 'Cost price', .6)
      + K.t(80, 880, 'font-size:30px;line-height:39px', 'Sales price', .65)
      + K.t(259, 815, 'width:181px;text-align:right;font-size:28px;line-height:34px', '100–300 CHF', .6)
      + K.t(262, 885, 'width:216px;text-align:right;font-size:28px;line-height:34px', '1000–3000 CHF', .65)
      + K.img(M + 'cost-dash.svg', 597.5, 802, 1, 130, .7)
      + K.img(M + 'bar-cost.svg', 506, 810, 92, 44, .65)
      + K.img(M + 'bar-sales.svg', 506, 880, 1334, 44, .7)
      + K.img(M + 'bar-sales-hi.png', 920, 880, 920, 44, .75)
      + K.t(948, 888, 'font-size:22px;line-height:27px;font-weight:700;color:#020833', '1000–3000 CHF', .8)
      + K.img(M + 'axis.svg', 460, 937.5, 1380, 1, .7)
      + axis
      + K.t(80, 960.17, CAP, 'CHF PER COMPONENT', .7)
      + K.t(80, 1030.17, GREY, 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1817.75, 1030.17, GREY, '13', .5),
  });
})();
