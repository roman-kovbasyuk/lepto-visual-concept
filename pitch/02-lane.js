/* 02 Choose your lane — Figma 452:541. The traffic picture is the live traffic bottleneck scene. */
(function () {
  const K = window.PDK;
  window.PD.lane = () => ({
    html: K.t(80, 215.57, 'font-size:38px;line-height:51.3px;letter-spacing:-0.38px;color:rgba(255,255,255,.62)', '5G is full. 6G needs a new lane.', .25)
      + K.logo()
      + K.h1('Choose your lane!')
      // the outlined GHz and THz words (Figma: no fill, a thin white stroke, 30 % opacity)
      + K.t(80, 914, 'width:339px;font-size:169px;line-height:28px;color:transparent;-webkit-text-stroke:1px #fff;--o:.3', 'GHz', .45)
      + K.t(1121.26, 913.96, 'width:339px;font-size:169px;line-height:28px;color:transparent;-webkit-text-stroke:1px #fff;--o:.3', 'THz', .55)
      + K.foot(),
    scenes: [['pd-traffic-dark', [21.08, 13.69, 1920, 1080]]],
  });
})();
