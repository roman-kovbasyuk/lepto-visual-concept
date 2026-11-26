/* 06 Lepto's solution — Figma 452:607. The product photo fills the right half (white ground). */
(function () {
  const K = window.PDK;
  const ITEM = 'font-size:41.757px;line-height:64.166px';
  const BODY = 'font-size:45px;line-height:51.75px;letter-spacing:-0.9px';
  const GREY = 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)';
  window.PD.solution = () => ({
    html: K.img('media/pd/06/devices-photo.webp', 976, 0, 944, 1080, .05, 'object-fit:cover')
      + K.t(80, 234.1, BODY + ';color:#31b1e7', 'Lepto designs and manufactures\nultra-thin film THz components:', .25)
      + K.t(1389, 926, BODY + ';width:465.91px;white-space:normal;color:#010101', 'Design through production in our hands!', .55)
      + K.logo()
      + K.h1('Lepto’s Solution')
      // three rows: an icon and a text
      + K.img('media/pd/06/icon-energy.svg', 87.5625, 472.8984, 26.6559, 45.3426, .35)
      + K.t(167.06, 463, ITEM, 'Energy efficient', .35)
      + K.img('media/pd/06/icon-quill.svg', 80, 591.6768, 41.7862, 41.7862, .42)
      + K.t(167.06, 580, ITEM, 'Lightweight and scalable', .42)
      + K.img('media/pd/06/icon-compass.svg', 87.0859, 698, 41.7857, 53.1972, .49)
      + K.t(167.06, 698, ITEM, 'Tailored to customer specs', .49)
      // footer and page number (Figma: top 1030.17)
      + K.t(80, 1030.17, GREY, 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1828.88, 1030.17, GREY, '6', .5),
  });
})();
