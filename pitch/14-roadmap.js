/* 14 Roadmap — Figma 452:1132. Year columns, three rows of bars, milestone diamonds and a long arrow. */
(function () {
  const K = window.PDK;
  // an absolute box in slide pixels (bars, grid lines)
  const box = (x, y, w, h, st, d = .3) => `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;box-sizing:border-box;${st}"></div>`;
  const year = (x, t, d) => K.t(x, 315.87, 'font-size:32px;line-height:32px;color:rgba(255,255,255,.85)', t, d);
  // the bar text (Arial 28 / 32.2)
  const lbl = (x, y, t, c, d) => K.t(x, y, `font-size:28px;line-height:32.2px;color:${c}`, t, d);
  const GREY = 'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.26);border-radius:12px';
  const BLUE = 'background:rgba(49,177,231,.12);border:1px solid rgba(49,177,231,.55);border-radius:12px';
  // a milestone diamond: a 22 px square turned 45° in a 31.113 px box (the turn is on an inner element, .rv sets transform)
  const ms = (x, d) => `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:723.44px;width:31.113px;height:31.113px">`
    + '<div style="position:absolute;left:4.556px;top:4.556px;width:22px;height:22px;background:#31b1e7;transform:rotate(-45deg)"></div></div>';

  window.PD.roadmap = () => ({
    html: K.logo()
      + K.h1('Roadmap')
      + K.t(80, 320.17, 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)', 'YEAR', .2)
      + year(204.41, '2026', .2) + year(524.41, '2027', .22) + year(844.41, '2028', .24) + year(1164.41, '2029', .26) + year(1484.41, '2030', .28)
      // the column lines
      + [80, 400, 720, 1040, 1360, 1680].map(x => box(x, 356, 1, 560, 'background:rgba(255,255,255,.14)', .2)).join('')
      // row 1
      + box(84, 400, 856, 64, GREY, .3) + lbl(107, 415.44, 'Procure Equipment · Grow the team', '#fff', .32)
      + box(948, 400, 856, 64, GREY, .34) + lbl(971, 415.44, 'Scale Up Production', '#fff', .36)
      // row 2
      + box(84, 500, 302.391, 64, BLUE, .38) + lbl(107, 515.44, 'Product optimization', '#e6f6ff', .4)
      + box(394.39, 500, 545.594, 64, BLUE, .42) + lbl(417.39, 515.44, 'New products', '#e6f6ff', .44)
      + box(948, 500, 744, 64, BLUE, .46) + lbl(971, 515.44, 'Products for Telecom and Space', '#e6f6ff', .48)
      // row 3: funding
      + box(84, 600, 856, 64, 'background:#31b1e7;border-radius:12px', .5) + lbl(106, 615.44, 'Pre-seed funding 2 MCHF', '#020833', .52)
      + box(948, 600, 744, 64, 'background:rgba(49,177,231,.3);border-radius:12px', .54) + lbl(970, 615.44, 'Seed funding', '#fff', .56)
      // the milestone line, the diamonds and the labels
      + K.img('media/pd/14/line-40.svg', 81, 738, 1604, 1, .55)
      + ms(541.24, .6) + ms(877, .65) + ms(1268, .7)
      + K.t(473.44, 778.01, 'font-size:30px;line-height:37.5px', 'Market entry', .62)
      + K.t(807.73, 778.01, 'font-size:30px;line-height:37.5px', 'Revenue 1M', .67)
      + K.t(1095, 778.01, 'font-size:30px;line-height:37.5px', 'Own cleanroom', .72)
      // the long time arrow
      + K.img('media/pd/14/arrow-41.svg', 31, 900.77, 1811, 29.4558, .6)
      + K.t(80, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1817.75, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', '14', .5),
  });
})();
