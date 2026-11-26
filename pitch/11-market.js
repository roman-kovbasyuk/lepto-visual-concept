/* 11 Market — Figma 452:929. Thin concentric rings, three market figures and a live stacked bar chart (2026–2032). */
(function () {
  const K = window.PDK;
  // a Figma inset box (top, right, bottom, left in % of the 1920 x 1080 frame) in slide pixels
  const box = (t, r, b, l) => ({ x: l * 19.2, y: t * 10.8, w: 1920 - (l + r) * 19.2, h: 1080 - (t + b) * 10.8 });
  const pos = (o) => `left:${o.x.toFixed(2)}px;top:${o.y.toFixed(2)}px;width:${o.w.toFixed(2)}px;height:${o.h.toFixed(2)}px`;

  // a ring or disc layer: the outer box, the inner transform (Figma rotation and flip), the picture insets (%)
  const ring = (src, ins, tf, [it, ir, ib, il], d) => {
    const o = box(...ins);
    return `<div class="rv" style="--d:${d}s;position:absolute;${pos(o)};display:flex;align-items:center;justify-content:center;pointer-events:none">`
      + `<div style="flex:none;position:relative;width:${o.h.toFixed(2)}px;height:${o.w.toFixed(2)}px;transform:${tf}">`
      + `<img src="${src}" alt="" draggable="false" style="position:absolute;display:block;max-width:none;left:${il}%;top:${it}%;width:${100 - il - ir}%;height:${100 - it - ib}%"></div></div>`;
  };

  // the bar chart: x (% left) of each column, the year, the value label box, the bar parts
  // parts: [top %, path (97.4038 px wide, from the Figma vector), fill]
  const RR = (h) => `M91.5596 0H5.84423C2.61655 0 0 1.06189 0 2.37179V${(h - 2.37179).toFixed(4)}C0 ${(h - 1.06189).toFixed(4)} 2.61655 ${h} 5.84423 ${h}H91.5596C94.7873 ${h} 97.4038 ${(h - 1.06189).toFixed(4)} 97.4038 ${(h - 2.37179).toFixed(4)}V2.37179C97.4038 1.06189 94.7873 0 91.5596 0Z`;
  const C1 = '#31B1E7', C2 = '#0F7BB5', C3 = '#86D2FB';
  const COLS = [
    [24.97, '26', '0.3M', [89.49, 69.45, 8.32, 24.47], [71.07, 26.09], [[92.27, 'M91.5596 0H5.84423C2.61655 0 0 0.353963 0 0.790598C0 1.22723 2.61655 1.5812 5.84423 1.5812H91.5596C94.7873 1.5812 97.4038 1.22723 97.4038 0.790598C97.4038 0.353963 94.7873 0 91.5596 0Z', C1]]],
    [32.28, '27', '0.5M', [89.33, 62.19, 8.48, 31.82], [63.87, 33.5], [[92.11, 'M91.5596 0H5.84423C2.61655 0 0 0.619435 0 1.38355C0 2.14766 2.61655 2.76709 5.84423 2.76709H91.5596C94.7873 2.76709 97.4038 2.14766 97.4038 1.38355C97.4038 0.619435 94.7873 0 91.5596 0Z', C1]]],
    [39.58, '28', '0.8M', [89.09, 54.89, 8.72, 39.13], [56.51, 40.75], [[91.87, 'M91.5596 0H5.84423C2.61655 0 0 1.06189 0 2.37179V3.00426C0 4.31417 2.61655 5.37605 5.84423 5.37605H91.5596C94.7873 5.37605 97.4038 4.31417 97.4038 3.00426V2.37179C97.4038 1.06189 94.7873 0 91.5596 0Z', C1]]],
    [46.89, '29', '2.7M', [87.56, 47.58, 10.25, 46.43], [49.15, 48], [[91.54, RR(8.8547), C1], [90.34, RR(11.4637), C2]]],
    [54.19, '30', '10.5M', [81.27, 39.67, 16.53, 53.13], [41.85, 55.31], [[90.5, RR(20.1602), C1], [86.47, RR(41.9017), C2], [84.06, RR(24.5085), C3]]],
    [61.5, '31', '23M', [71.21, 33.22, 26.6, 61.3], [34.7, 62.77], [[89.29, RR(33.2051), C1], [80.43, RR(94.0811), C2], [73.99, RR(67.9914), C3]]],
    [68.8, '32', '36M', [60.74, 25.92, 37.06, 68.6], [27.24, 69.92], [[87.68, RR(50.5983), C1], [73.99, RR(146.261), C2], [63.52, RR(111.474), C3]]],
  ];

  window.PD.market = () => {
    let bars = '', labels = '';
    COLS.forEach(([x, year, val, vb, [yr, yl], parts], i) => {
      const d = (.55 + i * .07).toFixed(2);
      bars += `<g class="rv" style="--d:${d}s">` + parts.map(([t, p, c]) => `<path transform="translate(${(x * 19.2).toFixed(2)} ${(t * 10.8).toFixed(2)})" d="${p}" fill="${c}"/>`).join('') + '</g>';
      const v = box(...vb), y = box(93.02, yr, 5, yl);
      // Inter in Figma; Arial here. The line box is the Figma "normal" line height of Inter (about 1.21).
      labels += K.t(v.x, v.y + v.h / 2 - 11, `width:${v.w.toFixed(2)}px;text-align:center;font-size:25px;line-height:30px`, val, d)
        + K.t(y.x, y.y + y.h / 2 - 9.5, `width:${y.w.toFixed(2)}px;text-align:center;font-size:22px;line-height:27px;color:rgba(255,255,255,.5)`, year, d);
    });
    const fig = (b, t, d) => { const o = box(...b); return K.t(o.x, o.y, `width:${o.w.toFixed(2)}px;text-align:center;font-weight:700;font-size:72px;line-height:72px;letter-spacing:-2.52px;color:#31b1e7`, t, d); };
    const sub = (b, t, d, st = 'text-align:center') => { const o = box(...b); return K.t(o.x, o.y, `width:${o.w.toFixed(2)}px;${st};font-weight:700;font-size:20px;line-height:26px`, t, d); };
    const TIER = 'font-weight:700;font-size:20px;line-height:26px;text-transform:uppercase';
    const line = (y, d) => `<div class="rv" style="--d:${d}s;position:absolute;left:1440px;top:${y - 1}px;width:153px;height:1px;background:#fff"></div>`;
    return {
      html:
        // the rings: Figma 452:932 … 452:938, largest first
        ring('media/pd/11/ring-a.svg', [-25.19, 17.45, -25.19, -2.03], 'rotate(90deg)', [0, -0.33, -0.67, -0.33], .1)
        + ring('media/pd/11/ring-b.svg', [-38.43, 10, -38.43, -9.48], 'rotate(90deg)', [0, -0.28, -0.57, -0.28], .1)
        + ring('media/pd/11/ring-c.svg', [-48.8, 4.17, -48.8, -15.31], 'rotate(90deg)', [0, -0.25, -0.51, -0.25], .1)
        + ring('media/pd/11/ring-d.svg', [3.33, 49.48, 3.33, -2.03], 'rotate(90deg)', [0, -0.54, -1.08, -0.54], .15)
        + ring('media/pd/11/dots-disc.webp', [5.83, 50.89, 5.83, -0.62], 'rotate(90deg)', [0, -0.57, -1.14, -0.57], .15)
        + ring('media/pd/11/ring-som.svg', [30.19, 80, 30.19, -2.45], 'rotate(90deg) scaleX(-1)', [-0.31, -1.59, -2.83, -1.59], .2)
        + ring('media/pd/11/som-disc.webp', [32.04, 81.04, 32.04, -1.41], 'rotate(-90deg) scaleX(-1)', [0, -1.4, -2.78, -1.4], .2)
        + K.logo() + K.h1('Rapid growth of THz market!')
        // the three market figures
        + fig([43.8, 86.41, 49.54, 3.65], '$ 50M', .3)
        + sub([51.85, 86.3, 43.33, 3.65], 'Serviceable Obtainable Market', .35, 'white-space:normal')
        + fig([43.8, 54.17, 49.54, 23.96], '&gt; $ 1.4 billion', .35)
        + sub([51.3, 63.96, 46.3, 27.76], 'THz Total Market', .4)
        + fig([43.8, 24.9, 49.54, 56.2], '$ 5.8 billion', .4)
        + sub([51.3, 35, 46.3, 56.72], 'THz Total Market', .45)
        + K.t(466, 658, 'font-size:30px;line-height:50px;color:#31b1e7', 'Data Centers<br>Space &amp; Telecom<br>Security &amp; Defense', .45)
        // the chart: the base line, the stacked bars, the labels, the tier keys
        + `<div class="rv" style="--d:.5s;position:absolute;left:0;top:${(92.41 * 10.8 - .5).toFixed(2)}px;width:1920px;height:1px;background:rgba(134,210,251,.34)"></div>`
        + `<svg style="position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible" viewBox="0 0 1920 1080">${bars}</svg>`
        + labels
        + line(746, .9) + line(872, .9) + line(978, .9)
        + K.t(1621, 733, TIER, 'Systems', .95) + K.t(1621, 854, TIER, 'Modules', .95) + K.t(1621, 962, TIER, 'Components', .95)
        + K.foot('11').replace(/class="pd-t pd-(foot|pg) rv" style="/g, '$&top:1030.17px;'),
    };
  };
})();
