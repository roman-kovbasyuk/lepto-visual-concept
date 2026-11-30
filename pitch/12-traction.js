/* 12 Market expectation — Figma 452:998, with the PowerPoint changes of 26 Nov 2026. The ">25" figure, the partner list, a quote and a live stacked area chart (2026–2030). */
(function () {
  const K = window.PDK;
  // the chart frame: x 1066 to 1626 (560 px), the zero line at y 918.7, 200.24 px for each 1'000
  // (the PowerPoint stretched the Figma chart vertically by SY; the Figma paths keep their units and get scale(1, SY))
  const X0 = 1065.98, Y0 = 918.7, SY = 600.7 / 540;
  // the series from the bottom up: [legend label, fill, fill opacity, Figma path, y of the path start (the 2026 point)]
  // The paths are the Figma vectors 452:1027 … 452:1034; each band has a 0.35 black outline.
  const S = [
    ['filters', '#31B1E7', 1, 'M0.0288802 72.265L112.029 65.785L224.029 56.065L336.029 50.665L448.029 25.825L560.029 0.625V72.265H448.029H336.029H224.029H112.029H0.0288802Z', 72.265, 0.0289],
    ['polarizers', '#0F7BB5', 1, 'M0.0558973 148.036L112.056 135.436L224.056 115.276L336.056 104.116L448.056 54.7962L560.056 0.796153V76.3961L448.056 101.596L336.056 126.436L224.056 131.836L112.056 141.556L0.0558973 148.036Z', 148.036],
    ['gratings', '#86D2FB', 1, 'M112.056 201.471L224.056 178.791L336.056 157.191L448.056 77.9908L560.056 0.950795V66.8308L448.056 120.831L336.056 170.151L224.056 181.311L112.056 201.471Z', 214.071, 0.0559, 'M0.0558973 214.071L112.056 201.471M112.056 201.471L224.056 178.791L336.056 157.191L448.056 77.9908L560.056 0.950795V66.8308L448.056 120.831L336.056 170.151L224.056 181.311L112.056 201.471Z'],
    ['waveplates', '#E6F6FF', .85, 'M112.056 238.799L224.056 214.138L336.056 181.919L448.056 87.5985L560.056 1.0185V38.2785L448.056 115.318L336.056 194.518L224.056 216.118L112.056 238.799Z', 251.399, 0.0559, 'M0.0558973 251.399L112.056 238.799M112.056 238.799L224.056 214.138L336.056 181.919L448.056 87.5985L560.056 1.0185V38.2785L448.056 115.318L336.056 194.518L224.056 216.118L112.056 238.799Z'],
    ['beam splitters', '#31B1E7', .5, 'M112.056 277.33L224.056 251.589L336.056 216.31L448.056 113.529L560.056 1.20955V39.5495L448.056 126.13L336.056 220.45L224.056 252.67L112.056 277.33Z', 289.93, 0.0559, 'M0.0558973 289.93L112.056 277.33M112.056 277.33L224.056 251.589L336.056 216.31L448.056 113.529L560.056 1.20955V39.5495L448.056 126.13L336.056 220.45L224.056 252.67L112.056 277.33Z'],
    ['metalenses', '#0F7BB5', .55, 'M112.056 379.67L224.056 353.93L336.056 318.65L448.056 215.87L560.056 0.230461V103.55L448.056 215.87L336.056 318.65L224.056 353.93L112.056 379.67Z', 392.27, 0.0559, 'M0.0558973 392.27L112.056 379.67L224.056 353.93L336.056 318.65L448.056 215.87M448.056 215.87L560.056 0.230461V103.55L448.056 215.87Z'],
    ['filter sets', '#86D2FB', .45, 'M112.056 410.977L224.056 383.257L336.056 341.857L448.056 233.137L560.056 0.216677V31.5367L448.056 247.177L336.056 349.957L224.056 385.237L112.056 410.977Z', 423.577, 0.0559, 'M0.0558973 423.577L112.056 410.977M112.056 410.977L224.056 383.257L336.056 341.857L448.056 233.137L560.056 0.216677V31.5367L448.056 247.177L336.056 349.957L224.056 385.237L112.056 410.977Z'],
    ['platforms', '#FFFFFF', .3, 'M112.056 457.762L224.056 426.082L336.056 379.642L448.056 253.642L560.056 0.202104V47.0021L448.056 279.922L336.056 388.642L224.056 430.042L112.056 457.762Z', 470.362, 0.0559, 'M0.0558973 470.362L112.056 457.762M112.056 457.762L224.056 426.082L336.056 379.642L448.056 253.642L560.056 0.202104V47.0021L448.056 279.922L336.056 388.642L224.056 430.042L112.056 457.762Z'],
  ];
  // the legend squares (Figma 452:1003 … 452:1017), top to bottom: [fill, opacity]
  const KEY = [['#fff', .3], ['#86d2fb', .45], ['#0f7bb5', .55], ['#31b1e7', .5], ['#e6f6ff', .85], ['#86d2fb', 1], ['#0f7bb5', 1], ['#31b1e7', 1]];
  const AX = 'font-size:25px;line-height:30px;color:rgba(255,255,255,.45)';

  window.PD.traction = () => {
    // the grid lines at 0, 1'000, 2'000, 3'000 and the stacked bands
    let svg = [918.7, 718.45, 518.21, 318].map((y, i) => `<path d="M${X0} ${y}H${X0 + 560.06}" fill="none" stroke="#fff" stroke-opacity="${i ? .1 : .3}"/>`).join('');
    svg += '<g class="rv" style="--d:.5s">' + S.map(([, c, o, d, y0, x0 = 0.0559, outline]) => {
      const tf = `translate(${(X0 - x0 + 0.0559).toFixed(3)} ${(Y0 - y0 * SY).toFixed(3)}) scale(1 ${SY.toFixed(5)})`;
      return outline
        ? `<g transform="${tf}"><path d="${d}" fill="${c}"${o < 1 ? ` fill-opacity="${o}"` : ''}/><path d="${outline}" fill="none" stroke="#000" stroke-opacity=".35" vector-effect="non-scaling-stroke"/></g>`
        : `<path transform="${tf}" d="${d}" fill="${c}" stroke="#000" stroke-opacity=".35" vector-effect="non-scaling-stroke"/>`;
    }).join('') + '</g>';
    // the axis labels: values right-aligned at x 1051.97, years centred on their Figma boxes
    const yl = [['0', 899], ['1’000', 698.8], ['2’000', 498.5], ['3’000', 298.3]].map(([t, y]) => K.t(951.97, y, `width:100px;text-align:right;${AX}`, t, .45)).join('');
    const xl = [['2026', 1121.95], ['2027', 1233.98], ['2028', 1346.02], ['2029', 1457.99], ['2030', 1569.98]].map(([t, x]) => K.t(x - 50, 944.6, `width:100px;text-align:center;font-size:25px;line-height:30px;color:rgba(255,255,255,.6)`, t, .45)).join('');
    const legend = S.slice().reverse().map(([t], i) => {
      const y = 498.5 + i * 54.594;
      return `<div class="rv" style="--d:${(.55 + i * .04).toFixed(2)}s;--o:${KEY[i][1]};position:absolute;left:1666px;top:${(y + 22.66).toFixed(2)}px;width:16px;height:16px;border-radius:3px;background:${KEY[i][0]}"></div>`
        + K.t(1694, y, 'font-size:28px;line-height:54.6px;color:rgba(255,255,255,.85)', t, .55 + i * .04);
    }).join('');
    return {
      html: K.logo() + K.h1('Market expectation')
        + K.t(79, 271.1, 'font-size:173px;line-height:120px;letter-spacing:-4.8px;color:#31b1e7', '&gt;25', .25)
        + K.t(384.6, 269.1, 'width:470px;font-size:28px;line-height:33.7px;color:#fff', 'Lepto devices are in use at<br>world-leading THz research groups', .3)
        + K.t(79, 442, 'width:697.6px;font-size:28px;line-height:49.6px;color:rgba(255,255,255,.85)', '<b>PSI </b>- Centre for Photon Science<br><b>ETH</b> - Quantum Optoelectronics<br>Max Planck Institut für Kernphysik<br>CNRS', .35)
        + K.t(79, 775, 'width:697.6px;white-space:normal;font-style:italic;font-size:28px;line-height:40.3px;letter-spacing:-0.31px', '“Your highly selective narrowband THz filters were instrumental in adapting our THz source for applications in quantum information.”', .5)
        + K.t(79, 932.37, 'font-size:28px;line-height:28px;color:#86d2fb', 'Prof. Steven Johnson, PSI', .55)
        // the chart
        + K.t(1066, 232, 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)', 'SALES NUMBERS', .4)
        + `<svg class="rv" style="--d:.4s;position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible" viewBox="0 0 1920 1080">${svg}</svg>`
        + yl + xl
        // the rotated axis title: its box is x 933 to 963.6, y 490.9 to 739
        + `<div class="rv" style="--d:.45s;position:absolute;left:933px;top:490.9px;width:30.6px;height:248.1px;display:flex;align-items:center;justify-content:center"><p class="pd-t" style="position:static;flex:none;transform:rotate(-90deg);font-size:22px;line-height:27px;color:rgba(255,255,255,.45)">COMPONENTS SOLD</p></div>`
        + K.t(1297.8, 986.5, 'width:100px;text-align:center;font-size:22px;line-height:27px;color:rgba(255,255,255,.45)', 'YEAR', .45)
        + legend
        + K.foot('12').replace(/class="pd-t pd-(foot|pg) rv" style="/g, '$&top:1030.17px;'),
    };
  };
})();
