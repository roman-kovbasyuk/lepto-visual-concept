/* 15 The founders — Figma 452:1174. Three portrait photos (WebP from the Figma fills), names, roles and e-mails. */
(function () {
  const K = window.PDK;
  const NAME = 'font-size:45px;line-height:45px;letter-spacing:-0.9px';
  const ROLE = 'font-size:28px;line-height:36.4px;color:#31b1e7';
  const MAIL = 'font-size:28px;line-height:36.4px;color:rgba(255,255,255,.62)';
  // one founder: photo x, the photo file, the name, the role, the x of the e-mail text, the e-mail, the delay
  const person = (x, src, name, role, mx, mail, d) =>
    K.img('media/pd/15/' + src, x, 290, 560, 560, d, 'border-radius:4px;object-fit:cover')
    + K.t(x, 879.63, NAME, name, d + .1)
    + K.t(x, 929.44, ROLE, role, d + .15)
    + K.t(mx, 929.44, MAIL, '· ' + mail, d + .15);

  window.PD.founders = () => ({
    html: K.logo()
      + K.h1('The founders')
      + person(80, 'elena-mavrona.webp', 'Elena Mavrona, PhD', 'CEO', 140.69, 'elena@lepto.ch', .25)
      + person(680, 'erwin-hack.webp', 'Erwin Hack, PhD', 'CTO', 738.61, 'erwin@lepto.ch', .35)
      + person(1280, 'nicolas-zaugg.webp', 'Nicolas Zaugg, MSc', 'COO', 1343.78, 'nicolas@lepto.ch', .45)
      + K.foot()
      + K.t(1817.75, 1030.17, 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)', '15', .5),
  });
})();
