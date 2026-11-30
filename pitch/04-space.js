/* 04 THz for space — Figma 452:572. The satellite picture is the live satellite scene. */
(function () {
  const K = window.PDK;
  const num = (y, t, d) => K.t(1095.89, y, 'font-size:38px;line-height:25px;color:#31b1e7', t, d);
  const row = (y, t, d) => K.t(1204.91, y, 'font-size:50px;line-height:55px;letter-spacing:-1.25px', t, d);
  window.PD.space = () => ({
    html: K.logo()
      + K.h1('THz for Space')
      + num(471.91, '01', .25) + row(458, 'Communication', .25)
      + num(601.22, '02', .35) + row(590.11, 'Astronomical observations', .35)
      + num(730.1, '03', .45) + row(722.03, 'Environmental monitoring', .45)
      + K.foot()
      + K.t(1828.88, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', '4', .5),
    // Figma layer "lepto-satellite 1" at (-446, 0); the same scale as slide 01
    scenes: [['pd-satellite-dark', [-406.1, 8.8, 1920, 1080]]],
  });
})();
