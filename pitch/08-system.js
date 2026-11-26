/* 08 Components in a THz link — Figma 452:776. The link picture is a Blender render (media/pd/08);
   the labels, the blue lambda marks and the leader lines are live. */
(function () {
  const K = window.PDK;
  const GREY = 'font-size:20px;line-height:20px;color:rgba(255,255,255,.4)';
  // the p-ground of this slide: matrix(300 0 0 110 960 2050), r 10
  const GROUND = 'radial-gradient(3000px 1100px at 960px 2050px,'
    + 'rgb(134,210,251) 0%,rgb(101,166,205) 18%,rgb(67,121,159) 36%,rgb(50,99,135) 45%,rgb(34,77,112) 54%,'
    + 'rgb(17,54,89) 63%,rgb(0,32,66) 72%,rgb(0,16,33) 84.5%,rgb(0,8,17) 90.75%,rgb(0,0,0) 97%)';
  // the glow over the render (layer coordinates, opacity 0.92): matrix(0 -49.916 100.79 0 1039.5 1091), r 10
  const GLOW = 'radial-gradient(1007.9px 499.16px at 1039.5px 1091px,'
    + 'rgba(134,210,251,1) 0%,rgba(101,165,205,.75) 18.99%,rgba(67,121,158,.5) 37.981%,rgba(34,76,112,.25) 56.971%,'
    + 'rgba(0,32,66,0) 75.962%,rgba(0,0,0,0) 98.558%)';
  const LBL = 'font-size:29.596px;line-height:34.036px';
  const label = (x, y, t, d) => K.t(x, y, LBL, `${t}  <b style="color:#31b1e7">λ</b>`, d);
  // a leader line (SVG, 17.354 px wide) from the Figma box x, y
  const lead = (x, y, f, h, d) => K.img(`media/pd/08/lead-${f}.svg`, x - 0.5, y, 17.3536, h, d);
  const END = 'width:SIZEpx;text-align:center;font-weight:700;letter-spacing:1.6px;font-size:30px;line-height:36px';
  const end = (x, y, w, a, b, d) => K.t(x, y, END.replace('SIZE', w), `${a}\n<span style="font-size:22px;color:#767676">${b}</span>`, d);
  window.PD.system = () => ({
    ground: GROUND,
    html: `<div class="pd-img rv rv--bg" style="--d:0s;left:0;top:8.166px;width:1920px;height:1071.834px;overflow:hidden">`
      + `<img class="pd-img" style="left:0;top:0;width:1920px;height:1071.834px;object-fit:cover" src="media/pd/08/thz-link.webp" alt="" draggable="false">`
      + `<div style="position:absolute;left:0;top:0;width:1920px;height:1071.834px;background:${GLOW};opacity:.92"></div></div>`
      + end(1525.14, 125, 165.1, 'RECEIVER', '(ANTENNA)', .3)
      + end(44.7, 625, 232.64, 'SENDER', '(SIGNAL SOURCE)', .3)
      + `<img class="pd-img" style="left:1412.71px;top:288.89px;width:9.7627px;height:1px;transform:rotate(-90deg)" src="media/pd/08/line36.svg" alt="" draggable="false">`
      + label(1252, 662, 'Collector', .5) + label(566, 930, 'Collimator', .35) + label(1357, 575.5, 'Polarizer', .55)
      + label(701, 861.5, 'Beam Shaping', .4) + label(1458, 488.5, 'Filter', .6) + label(1525, 401.5, 'Antenna', .65)
      + lead(1225, 594, 86, 86.3536, .5) + lead(539, 862, 86, 86.3536, .35) + lead(1330, 516, 77, 77.8536, .55)
      + lead(674, 802, 77, 77.8536, .4) + lead(1431, 446, 60, 60.8536, .6) + lead(1498, 388, 31, 31.8536, .65)
      + K.t(1036.21, 891.49, 'width:709.47px;white-space:normal;font-size:45px;line-height:51.75px;letter-spacing:-0.9px', 'Lepto components will be indispensable for telecommunication', .7)
      + K.h1('Lepto Components in THz\nCommunication Systems')
      + K.t(80, 1030.17, GREY, 'Lepto AG · Powering 6G communication in space and on Earth.', .5)
      + K.t(1828.88, 1030.17, GREY, '8', .5),
  });
})();
