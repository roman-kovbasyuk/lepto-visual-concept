/* 05 The problem — Figma 452:590. The three icons are live signal scenes. */
(function () {
  const K = window.PDK;
  const head = (x, t, d) => K.t(x, 798, 'font-size:52px;line-height:62.4px;letter-spacing:-1.2px', t, d);
  const sub = (x, t, d) => K.t(x, 874.3, 'font-size:30px;line-height:36px;letter-spacing:-1.2px;color:rgba(255,255,255,.5)', t, d);
  window.PD.problem = () => ({
    html: K.logo()
      + K.h1('Problems with present THz devices')
      + head(200.5, 'High signal loss', .3) + sub(249.11, 'Absorptive materials', .35)
      + head(767.64, 'Limited scalability', .4) + sub(870.63, 'Restricted size', .45)
      + head(1375.11, 'Poor availability', .5) + sub(1444.88, 'Basic specs only', .55)
      + K.foot()
      + K.t(1828.88, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', '5', .5),
    // the boxes put the icon art of each scene on the Figma icon box ("image 19", "image 20", "lepto-signal-availability-transparent 1")
    scenes: [
      ['signal-loss-pitch-dark', [-0.5, 330, 748.8, 421.2]],
      ['signal-scalability-dark', [621.1, 355.8, 708.5, 398.5]],
      ['signal-availability-dark', [1117.9, 315.4, 829.1, 466.3]],
    ],
  });
})();
