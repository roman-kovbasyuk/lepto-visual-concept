/* 01 Cover — Figma 452:525. The satellite picture is the live satellite scene. The partner logos are pictures. */
(function () {
  const K = window.PDK;
  const name = (x, t, d, st = '') => K.t(x, 979.41, 'font-size:24px;line-height:45.5px;' + st, t, d);
  window.PD.cover = () => ({
    html: K.logo(80, 80, 300, .1)
      + K.t(72.42, 392.5, 'width:678.898px;white-space:normal;font-size:70.335px;line-height:71.728px;letter-spacing:-0.383px', 'Powering 6G communication in space and on Earth.', .2)
      + K.img('media/pd/01/empa-spin-off.png', 80, 799.2, 198.085, 36.957, .35)
      + K.img('media/pd/01/esa-bic-switzerland.png', 396.77, 796.56, 298.819, 40.916, .4)
      // the thin rule above the founders line
      + '<div class="rv" style="--d:.45s;position:absolute;left:80px;top:900px;width:1760px;height:1px;background:rgba(255,255,255,.14)"></div>'
      + K.t(80, 989.78, 'font-size:20px;line-height:24px;letter-spacing:1.6px;color:rgba(255,255,255,.5)', 'CO-FOUNDERS', .5)
      + name(380, 'Elena Mavrona, PhD', .5)
      + name(695.4, 'Erwin Hack, PhD', .55)
      + name(921.9, 'Nicolas Zaugg, MSc', .6)
      + name(1755, 'lepto.ch', .6, 'color:#31b1e7'),
    // Figma layer "lepto-satellite 1" at (278, -148); the box is scaled so that the live satellite has the size of the Figma picture
    scenes: [['pd-satellite-dark', [345.9, -184.2, 1920, 1080]]],
  });
})();
