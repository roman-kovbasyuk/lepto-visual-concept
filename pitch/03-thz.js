/* 03 Why terahertz — Figma 452:552. The news strip and the antenna art are live scenes. */
(function () {
  const K = window.PDK;
  const num = (y, t, d) => K.t(91.07, y, 'font-size:38px;line-height:25px;color:#31b1e7', t, d);
  const row = (x, y, t, d, st = '') => K.t(x, y, 'font-size:50px;line-height:55px;letter-spacing:-1.25px;' + st, t, d);
  window.PD.thz = () => ({
    html: K.logo()
      + K.h1('Why Terahertz (THz)?')
      + num(394.22, '01', .25) + row(200.09, 376.6, 'High frequency', .25) + row(544.1, 376.6, '1 THz = 10¹² Hz', .3, '--o:.4')
      + num(557.93, '02', .35) + row(200.09, 543.87, 'Safe radiation', .35)
      + num(721.11, '03', .45) + row(200.09, 710.89, 'Augmenting infrared spectroscopy', .45)
      + K.foot(),
    scenes: [
      // Figma layer "lepto-newsstrip-transparent 1" at (0, 406); pd-newsstrip-small-dark has the smaller Figma glyph size
      ['pd-newsstrip-small-dark', [0, 406, 1920, 1080]],
      // Figma layer "2 501" (the antenna); the box is scaled so that the live antenna has the size and place of the Figma picture
      ['ground-antenna-dark', [522.7, 24.5, 2242.6, 1261.4]],
    ],
  });
})();
