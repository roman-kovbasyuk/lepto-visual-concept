/* 10 Competition — Figma 452:874. A live comparison table; the Lepto column has a green-to-blue gradient border. */
(function () {
  const K = window.PDK;
  const LINE = 'rgba(255,255,255,.14)';
  // the table cells: x and width of each column (Figma "td" boxes, 96 px high)
  const COLS = [[80, 800], [880, 340], [1220, 380.094], [1600.094, 239.906]];
  const ROWS = [
    ['Energy Efficiency &gt;90%', 'o', 'o'],
    ['Light-weight', '–', '–'],
    ['Scalability and integration', '–', '–'],
    ['Tailored to customer specs', '–', '–'],
    ['Customer support', '–', 'o'],
  ];
  // a competitor mark: a red "o" or a grey dash, at the Figma left of the glyph
  const mark = (m, x, y, d) => m === 'o'
    ? K.t(x + 1.39, y + 21.92, 'font-size:50px;line-height:50px;letter-spacing:-0.8px;color:#ff7374', 'o', d)
    : K.t(x, y + 20.22, 'font-size:55px;line-height:55px;letter-spacing:-0.8px;color:rgba(255,255,255,.4)', '–', d);

  window.PD.competition = () => {
    let rows = '';
    ROWS.forEach(([label, a, b], i) => {
      const y = 364 + i * 96, d = .35 + i * .06;
      rows += COLS.map(([x, w]) => `<div class="rv" style="--d:${d}s;position:absolute;left:${x}px;top:${y}px;width:${w}px;height:96px;border:1px solid ${LINE}"></div>`).join('')
        + K.t(80, y + 24.34, 'font-size:40px;line-height:48px;letter-spacing:-0.8px', label, d)
        // the green plus, centred on x 1050.5
        + K.t(990.5, y + 22.81, 'width:120px;text-align:center;font-size:73px;line-height:48px;letter-spacing:-0.8px;color:#70ff81', '+', d)
        + mark(a, 1395.14, y, d) + mark(b, 1705.14, y, d);
    });
    return {
      html: K.logo() + K.h1('Competition')
        // the Lepto column: a tinted fill and a 4 px gradient border (Figma layer "rv")
        + `<div class="rv" style="--d:.25s;position:absolute;left:877px;top:249px;width:346px;height:631px;border-radius:20px;background:rgba(49,177,231,.08)">`
        + `<div style="position:absolute;inset:0;border-radius:20px;padding:4px;background:linear-gradient(180deg,#7adf9a 0%,rgb(22,60,94) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude"></div></div>`
        + K.t(80, 314.67, 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)', 'USP', .3)
        + K.img('media/pd/10/lepto-column.svg', 995, 295.67, 109.984, 44.656, .3)
        + K.t(1283.09, 301.8, 'font-size:35px;line-height:38.5px;letter-spacing:-0.7px;color:rgba(255,255,255,.8)', 'Nielson Scientific', .3)
        + K.t(1639.92, 301.8, 'font-size:35px;line-height:38.5px;letter-spacing:-0.7px;color:rgba(255,255,255,.8)', 'QMC Instr.', .3)
        + rows
        + K.t(80, 929.92, 'font-size:35px;line-height:47.25px;letter-spacing:-0.35px;color:rgba(255,255,255,.62)', 'Comparison of Lepto to main US and European competitors', .7)
        + K.foot('10').replace(/class="pd-t pd-(foot|pg) rv" style="/g, '$&top:1030.17px;'),
    };
  };
})();
