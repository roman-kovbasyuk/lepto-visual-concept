/* Lepto deck: project slides. The deck code is the working document; Figma gets the changes at the end.
   kv    — a key visual: a ready generator scene full bleed (scenes/*.html), the logo, the tagline,
           an example label and, on the traffic slide, a note and large GHz / THz words. No video files.
   gen   — the live generator in a Figma slide: the Switchboard field on "From one glyph", the full app on "Visuals generator".
   fill  — the space gradient fills from black; the three colour dots open out of one circle: 1, 2, 3.
   site  — the website footer, built in HTML, with the live ground antenna scene in the call-to-action band.
   still — a still picture with captions (exhibition stand), no motion.
   build — "Drawn, not typed": guide lines draw in, then the ovals and stems, then the logo.
   A scene runs only while its slide is open. */
(function () {
  const css = document.createElement('style');
  css.textContent = `
.gen-box{position:absolute;overflow:hidden;background:#000;z-index:2}
.gen-box:not(.boxed){z-index:auto}
.gen-box.boxed{border-radius:12px;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.gen-box iframe{width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .6s ease}
.gen-box iframe.on{opacity:1}
.kv .kv-logo,.kv .kv-tag{z-index:3}
.kv-screen .gen-box{background:transparent;mix-blend-mode:screen}
.kv-label{position:absolute;right:120px;top:100px;z-index:3;margin:0;font:500 22px/1.2 Inter,sans-serif;color:#86D2FB;text-align:right}
.kv-label span{color:rgba(255,255,255,.62);font-weight:400}
.kv-label span::before{content:"·";margin:0 .55em;color:rgba(255,255,255,.4)}
.kv-note{position:absolute;right:120px;top:146px;width:560px;z-index:3;margin:0;font:400 22px/1.45 Inter,sans-serif;color:rgba(255,255,255,.74)}
.kv-note.lead{font:500 44px/1.2 "Kumbh Sans",sans-serif;letter-spacing:-.01em;color:#fff}
.kv-note.lead span{color:rgba(255,255,255,.6)}
.kv-big{position:absolute;z-index:3;margin:0;font:500 200px/1 "Kumbh Sans",sans-serif;letter-spacing:-.035em;color:#fff}
.kv-big.outline{color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.5)}
.kv-head{position:absolute;left:120px;top:204px;z-index:3;margin:0;font:500 76px/80.56px "Kumbh Sans",sans-serif;letter-spacing:-2.66px;color:#fff;white-space:pre}
.gen-note{position:absolute;left:0;top:1016px;width:1920px;height:64px;box-sizing:border-box;padding:0 40px;display:flex;align-items:center;background:#000;border-top:1px solid rgba(255,255,255,.12);font:400 22px/1 Inter,sans-serif;color:rgba(255,255,255,.62);z-index:3}
.gen-note b{color:#86D2FB;font-weight:500;margin-right:16px}
.site{position:absolute;left:323px;top:14px;width:1729px;height:1446px;transform:scale(.73685);transform-origin:0 0;overflow:hidden;background:#010101;color:#fff;font-family:Inter,sans-serif}
.site *{box-sizing:border-box}
.site .s-band{position:absolute;left:0;top:0;width:1729px;height:797px;overflow:hidden;background:radial-gradient(2440px 1137px at 50% 1424px,#86D2FB 0%,#002042 76%,#000 98.6%)}  /* the space horizon gradient, full width */
.site .s-band .gen-box{background:transparent;mix-blend-mode:screen}
.site .s-fade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#010101 0%,rgba(1,1,1,.88) 30%,rgba(1,1,1,0) 56%),linear-gradient(0deg,#010101 0%,rgba(1,1,1,0) 22%)}
.site .s-v,.site .s-h{position:absolute;background:rgba(255,255,255,.12)}
.site .s-v{top:0;width:1px;height:1446px}.site .s-h{left:0;height:1px;width:1729px}
.site .s-arc{position:absolute;width:1249px;height:1249px;border:1px solid rgba(255,255,255,.12);border-radius:50%}
.site .s-t{position:absolute;margin:0;white-space:pre-line}
.site .s-btn{position:absolute;left:656px;top:612px;width:154px;height:53px;border-radius:999px;background:#fff;color:#010101;font:500 20.4px/53px Inter,sans-serif;text-align:center}
.site .s-cap{font-size:15.6px;letter-spacing:.08em;color:rgba(255,255,255,.5);line-height:22px}
.site .s-link{font-size:20.4px;line-height:41px;color:rgba(255,255,255,.9)}
.sec-num{position:absolute;left:120px;top:78px;margin:0;font:400 24px/28.8px Inter,sans-serif;color:rgba(255,255,255,.5)}
.sec-num b{color:#86D2FB;font-weight:500;margin-right:14px}
.sec-line{position:absolute;left:0;width:1920px;height:1px;background:rgba(255,255,255,.14)}
.sec-logo{position:absolute;left:1682px;top:70px;width:118px}
.sec-head{position:absolute;left:120px;top:204px;margin:0;font:500 76px/80.56px "Kumbh Sans",sans-serif;letter-spacing:-2.66px;color:#fff;white-space:pre}
.sec-lead{position:absolute;left:1040px;top:214px;width:760px;margin:0;font:400 26px/1.4 Inter,sans-serif;color:rgba(255,255,255,.74)}
.sec-thumb{position:absolute;top:540px;margin:0}
.sec-thumb img{display:block;width:100%;border-radius:6px;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.sec-thumb figcaption{margin-top:14px;font:400 20px/1.3 Inter,sans-serif;color:rgba(255,255,255,.62)}
.sec-foot{position:absolute;left:120px;top:1000px;margin:0;font:400 20px/24px Inter,sans-serif;color:rgba(255,255,255,.5)}
.pitch-box{position:absolute;overflow:hidden;background:#000;box-shadow:0 12px 40px rgba(2,8,51,.18);isolation:isolate}
.pitch-box .gen-box{background:transparent}
.pitch-box.screened .gen-box{mix-blend-mode:screen}
.pitch-label{position:absolute;top:634px;z-index:4;transform:translateX(-50%);margin:0;text-align:center;white-space:nowrap}
.pitch-label b{display:block;font:400 35.66px/39.94px "Kumbh Sans",sans-serif;letter-spacing:-1.07px;color:#fff}
.pitch-label span{display:block;margin-top:14px;font:400 21.07px/29.92px Inter,sans-serif;color:rgba(255,255,255,.6)}
.pitch-logo{position:absolute;z-index:6;width:95.3px;padding:0}
.pitch-logo svg{display:block;width:100%}
.pitch-cover{position:absolute;z-index:5}
.pitch-text{position:absolute;left:0;top:0;width:100%;height:100%;mix-blend-mode:screen;pointer-events:none;z-index:3}
.still-img{position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover}
.still-img.contain{object-fit:contain}
.still-cap.center{transform:translateX(-50%);text-align:center}
.still-cap{position:absolute;margin:0;font:500 24px/1.3 Inter,sans-serif;color:#fff}
.still-cap span{display:block;font-weight:400;font-size:20px;color:rgba(255,255,255,.62);margin-top:4px}
.kv .kv-logo{position:absolute;left:120px;top:80px;width:170px}
.kv .kv-tag{position:absolute;left:120px;bottom:110px;margin:0;font:300 44px/1.45 "Kumbh Sans",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fff;white-space:pre}
.bld .el.b-line{transform-origin:0 50%;transition:opacity .2s linear var(--d),transform 1s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-line{transform:scaleX(0);opacity:1}
.bld .el.b-stem{transform-origin:50% 0;transition:opacity .2s linear var(--d),transform .9s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-stem{transform:scaleY(0);opacity:1}
.bld .el.b-oval{transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--d),transform 1s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-oval{transform:scale(.8)}
.bld .el.b-logo{transition:opacity 1.2s cubic-bezier(.2,.7,.2,1) var(--d),transform 1.2s cubic-bezier(.2,.7,.2,1) var(--d)}`;
  document.head.appendChild(css);

  const LOGO = '<svg viewBox="0 0 620 233" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" fill="#fff" d="M19.0781 0C47.3512 0 64.4592 12.5279 73.3633 34.6973L83.5576 60.0811L83.6084 60.208L150.07 232.837H129.712L74.501 89.4346L31.377 195.483H11.2998L10.9902 195.376L64.4951 63.5996L55.7314 41.7783C49.7193 26.8094 39.1894 19 19.0781 19H0V0H19.0781ZM329.266 55.8125C365.496 55.8125 394.867 87.0127 394.867 125.5C394.867 163.987 365.496 195.188 329.266 195.188C311.06 195.188 294.586 187.308 282.701 174.586V232.172H263.701V127.828C263.677 127.055 263.664 126.279 263.664 125.5C263.664 124.72 263.677 123.943 263.701 123.17V55.8682L282.701 55.8672V76.4121C294.586 63.6901 311.06 55.8125 329.266 55.8125ZM553.847 55.8125C590.3 55.8125 619.852 87.0127 619.852 125.5C619.851 163.987 590.3 195.188 553.847 195.188C517.393 195.188 487.842 163.987 487.842 125.5C487.842 87.0127 517.393 55.8125 553.847 55.8125ZM422.439 55.8115L472.254 55.8125V74.8125H422.439V155.008C422.44 166.654 431.881 176.096 443.527 176.096C455.174 176.096 464.615 166.654 464.615 155.008V146.192H483.615V155.008C483.615 177.148 465.667 195.096 443.527 195.096C421.388 195.096 403.44 177.148 403.439 155.008V18.8789H422.439V55.8115ZM189.013 55.9814C219.996 55.9814 245.494 78.3746 252.807 107.915C254.203 113.555 254.943 119.463 254.943 125.538V135.097H142.932C147.119 158.715 166.535 175.979 189.013 175.979C207.057 175.979 223.016 164.966 230.872 148.34L248.047 156.541C237.354 179.171 215.099 195.095 189.013 195.095C152.104 195.095 123.082 163.44 123.082 125.538C123.082 87.6358 152.104 55.9814 189.013 55.9814ZM329.266 74.8125C305.179 74.8125 283.706 95.3955 282.701 123.442V127.556C283.706 155.603 305.178 176.188 329.266 176.188C353.938 176.188 375.867 154.592 375.867 125.5C375.867 96.4082 353.938 74.8125 329.266 74.8125ZM553.847 74.8125C528.845 74.8125 506.842 96.5209 506.842 125.5C506.842 154.479 528.846 176.188 553.847 176.188C578.848 176.188 600.851 154.479 600.852 125.5C600.852 96.5209 578.848 74.8125 553.847 74.8125ZM189.013 75.0977C166.535 75.0977 147.119 92.362 142.932 115.98H235.087C234.879 114.815 234.635 113.665 234.354 112.531C228.935 90.6365 210.398 75.0977 189.013 75.0977Z"/></svg>';

  window.DECK_CUSTOM = window.DECK_CUSTOM || {};

  // A live generator page in a box. It loads when the slide opens and is removed after the slide closes.
  const live = (el, src, box, opts = {}) => {
    const wrap = document.createElement('div');
    wrap.className = 'gen-box' + (opts.boxed ? ' boxed' : '');
    Object.assign(wrap.style, { left: box[0] + 'px', top: box[1] + 'px', width: box[2] + 'px', height: box[3] + 'px' });
    if (opts.interactive) wrap.dataset.interactive = ''; else wrap.style.pointerEvents = 'none';
    (opts.before ? el.insertBefore(wrap, opts.before) : (opts.parent || el).appendChild(wrap));
    // scrim: the scene fades to black above this height, so the slide text stays clean
    if (opts.scrim) {
      const s = document.createElement('div');
      s.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;background:linear-gradient(to bottom,#000 0,#000 ${opts.scrim}px,rgba(0,0,0,0) ${opts.scrim + 140}px)`;
      wrap.after(s);
    }
    let frame = null, timer = 0;
    return {
      enter() {
        clearTimeout(timer);
        if (frame) return;
        frame = document.createElement('iframe');
        frame.title = opts.title || 'Lepto Visuals Generator'; frame.src = src;
        frame.addEventListener('load', () => setTimeout(() => frame && frame.classList.add('on'), 250));
        // after the app is used, give the keys back to the deck (arrows, clicker)
        if (opts.interactive) wrap.addEventListener('mouseleave', () => { if (document.activeElement === frame) { frame.blur(); window.focus(); } });
        wrap.appendChild(frame);
      },
      leave() { clearTimeout(timer); timer = setTimeout(() => { if (frame) { frame.remove(); frame = null; } }, 900); },
    };
  };
  // ready scenes exported by the generator (previews/scenes): self-contained HTML with the designer's presets
  const scene = o => 'scenes/' + o.scene + '.html';

  window.DECK_CUSTOM.kv = (el, d) => {
    const o = d.data || {};
    el.classList.add('kv');
    let html = `<div class="kv-logo rv" style="--d:.3s">${LOGO}</div>` + (o.tag ? `<p class="kv-tag rv" style="--d:.6s;font-size:${o.size || 44}px">${o.tag}</p>` : '');
    if (o.label) html += `<p class="kv-label rv" style="--d:.4s">${o.label[0]}<span>${o.label[1]}</span></p>`;
    if (o.head) html += `<p class="kv-head rv" style="--d:.45s">${o.head}</p>`;
    if (o.note) html += `<p class="kv-note rv${o.lead ? ' lead' : ''}" style="--d:.5s${o.notePos ? `;left:${o.notePos[0]}px;right:auto;top:${o.notePos[1]}px;width:${o.notePos[2]}px` : ''}">${o.note}</p>`;
    (o.big || []).forEach((b, i) => { html += `<p class="kv-big rv${b.outline ? ' outline' : ''}" style="--d:${(.7 + i * .35).toFixed(2)}s;top:${b.y}px;${b.right ? 'right:' + (1920 - b.x) : 'left:' + b.x}px">${b.t}</p>`; });
    el.insertAdjacentHTML('afterbegin', html);
    // shift: moves the scene down, so the text above stays clear of it (the slide clips the bottom)
    // ground: the scene on black is screened over this background (the space horizon gradient)
    if (o.ground) { el.style.background = o.ground; el.classList.add('kv-screen'); }
    return live(el, scene(o), [0, o.shift || 0, 1920, 1080], { before: el.firstChild, title: d.title });
  };

  window.DECK_CUSTOM.gen = (el, d) => {
    const o = d.data || {};
    // full: the scene fills the frame under the slide text and lines; otherwise it sits in a framed box
    const before = o.full ? el.querySelector('.el.t') : null;
    const fx = live(el, o.src, o.box, { boxed: !o.full, before, scrim: o.scrim, interactive: !!o.interactive, title: d.title });
    if (o.note) el.insertAdjacentHTML('beforeend', `<p class="gen-note"><b>Basic version</b>${o.note.replace(/^Basic version\.\s*/, '')}</p>`);
    return fx;
  };

  // Sort the converted pictures of the construction area by shape, then give each group its turn.
  window.DECK_CUSTOM.build = (el) => {
    el.classList.add('bld');
    const box = n => ({ x: parseFloat(n.style.left), y: parseFloat(n.style.top), w: parseFloat(n.style.width), h: parseFloat(n.style.height) });
    const pics = [...el.querySelectorAll('img.el')].map(n => ({ n, b: box(n) })).filter(p => p.b.y > 360 && p.b.y < 820);
    const set = (p, cls, d) => { p.n.classList.add(cls); p.n.style.setProperty('--d', d.toFixed(2) + 's'); };
    pics.filter(p => p.b.w > 1500 && p.b.h < 8).sort((a, b) => a.b.y - b.b.y).forEach((p, i) => set(p, 'b-line', .15 + i * .1));
    pics.filter(p => p.b.w < 8 && p.b.h > 200).forEach((p, i) => set(p, 'b-stem', 1.2 + i * .08));
    pics.filter(p => p.b.w > 150 && p.b.w < 300 && p.b.h > 150).sort((a, b) => a.b.x - b.b.x).forEach((p, i) => set(p, 'b-oval', .75 + i * .08));
    pics.filter(p => p.b.w > 1000 && p.b.h > 300).forEach(p => set(p, 'b-logo', 1.75));
    return null;
  };

  /* fill — "Space horizon gradient": the gradient grows from black (same centre and stops as Figma, the ellipse
     stretched horizontally, scaled from 0 to 1). The code draws it at all times. The three colour dots,
     top to bottom Ion, Orbit, Void, open out of the first circle: 1, 2, 3. */
  const G = { cx: 1709.5, cy: 1928.2, rx: 3300, ry: 1540.3 };  // stretched horizontally: a horizon, not a sphere
  window.DECK_CUSTOM.fill = (el) => {
    const px = (n, k) => parseFloat(n.style[k]);
    const all = [...el.querySelectorAll('.el')];
    const raster = all.find(n => n.tagName === 'IMG' && px(n, 'width') >= 1900 && px(n, 'height') >= 1000);
    const rail = all.find(n => n.tagName === 'IMG' && px(n, 'width') < 8 && px(n, 'height') > 100);
    const near = (n, x) => Math.abs(px(n, 'left') - x) < 4;
    const dots = all.filter(n => n.tagName === 'IMG' && near(n, 1681) && px(n, 'top') > 300).sort((a, b) => px(a, 'top') - px(b, 'top'));
    const tags = all.filter(n => n.tagName !== 'IMG' && near(n, 1359.5)).sort((a, b) => px(a, 'top') - px(b, 'top'));
    if (!raster || !rail || dots.length !== 3 || tags.length !== 3) return null;
    const bg = document.createElement('div');
    bg.style.cssText = 'position:absolute;left:0;top:0;width:1920px;height:1080px;transition:opacity .8s ease';
    raster.after(bg);
    const dTop = dots.map(n => px(n, 'top')), tTop = tags.map(n => px(n, 'top'));
    dots.forEach((n, i) => { n.style.zIndex = 3 - i; });
    rail.style.transformOrigin = '50% 0';
    let raf = 0;
    const grad = s => { const k = Math.max(s, 0.001); bg.style.background = `radial-gradient(${G.rx * k}px ${G.ry * k}px at ${G.cx}px ${G.cy}px,#86D2FB 0%,#002042 76%,#000 98.6%)`; };
    const items = [...dots, ...tags, rail];
    const finalState = () => {
      items.forEach(n => { n.style.transition = 'none'; n.style.opacity = ''; n.style.transform = ''; });
      dots.forEach((n, i) => { n.style.top = dTop[i] + 'px'; }); tags.forEach((n, i) => { n.style.top = tTop[i] + 'px'; });
      raster.style.visibility = 'hidden'; bg.style.transition = 'none'; bg.style.opacity = 1; grad(1);
    };
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    finalState();
    return {
      enter() {
        cancelAnimationFrame(raf);
        // start: all three dots sit in the first circle, the labels and the rail are hidden
        items.forEach(n => { n.style.transition = 'none'; });
        dots.forEach((n, i) => { n.style.top = dTop[0] + 'px'; n.style.opacity = i ? 0 : 0; n.style.transform = i ? 'none' : 'scale(.4)'; });
        tags.forEach((n, i) => { n.style.top = tTop[i] + 'px'; n.style.opacity = 0; });
        rail.style.transform = 'scaleY(0)';
        raster.style.visibility = 'hidden'; bg.style.transition = 'none'; bg.style.opacity = 1; grad(0);
        void el.offsetWidth; bg.style.transition = 'opacity .8s ease';
        const E = 'cubic-bezier(.2,.7,.2,1)';
        dots.forEach((n, i) => {
          const t = .5 + i * .6;
          n.style.transition = `top .8s ${E} ${t}s, opacity .3s ease ${i ? t : .5}s, transform .6s ${E} .5s`;
          n.style.top = dTop[i] + 'px'; n.style.opacity = 1; n.style.transform = 'none';
          tags[i].style.transition = `opacity .6s ease ${t + .35}s`; tags[i].style.opacity = 1;
        });
        rail.style.transition = `transform 1.4s ${E} 1.1s`; rail.style.transform = 'scaleY(1)';
        const t0 = performance.now(), DELAY = 0.2, DUR = 2.6;
        const tick = now => {
          const t = Math.min(1, Math.max(0, ((now - t0) / 1000 - DELAY) / DUR));
          grad(ease(t));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      leave() { cancelAnimationFrame(raf); finalState(); },
    };
  };

  /* site — the website footer from Figma (Frame 51, "Footer / Dark", 1729 × 1446), built in HTML and scaled into the slide.
     The call-to-action band shows the live ground antenna scene instead of the 6G picture. */
  window.DECK_CUSTOM.site = (el, d) => {
    const px = (n, k) => parseFloat(n.style[k]);
    const old = [...el.querySelectorAll('img.el')].find(n => Math.abs(px(n, 'width') - 1274) < 4);
    if (old) old.style.display = 'none';
    const w = document.createElement('div'); w.className = 'site';
    const t = (x, y, wd, css, txt) => `<p class="s-t" style="left:${x}px;top:${y}px;${wd ? 'width:' + wd + 'px;' : ''}${css}">${txt}</p>`;
    const col = (x, cap, links) => t(x, 888, 0, '', `<span class="s-cap">${cap}</span>`) + links.map((l, i) => t(x, 922 + i * 41, 0, '', `<span class="s-link">${l}</span>`)).join('');
    w.innerHTML = '<div class="s-band"></div>'
      + '<div class="s-arc" style="left:961px;top:917px"></div><div class="s-arc" style="left:1201px;top:917px"></div>'
      + '<div class="s-v" style="left:144px"></div><div class="s-v" style="left:1177px"></div>'
      + '<div class="s-h" style="top:797px"></div><div class="s-h" style="top:1230px"></div><div class="s-h" style="top:1338px"></div>'
      + '<svg style="position:absolute;left:1146px;top:1198px" width="62" height="62" viewBox="0 0 62 62"><path d="M31 0C31 17 45 31 62 31C45 31 31 45 31 62C31 45 17 31 0 31C17 31 31 17 31 0Z" fill="none" stroke="rgba(255,255,255,.5)"/></svg>'
      + t(145, 341, 640, 'font:400 62.46px/1.1 \'Kumbh Sans\',sans-serif;letter-spacing:-.03em', 'Need a custom THz\ncomponent?')
      + t(145, 605, 438, 'font:400 22.82px/1.4 Inter,sans-serif;color:rgba(255,255,255,.75)', 'Band-pass filters, polarizers and diffraction gratings, built to your specs.')
      + '<div class="s-btn">Get a quote</div>'
      + `<div style="position:absolute;left:144px;top:883px;width:145px">${LOGO}</div>`
      + t(145, 989, 456, 'font:400 21.62px/1.4 Inter,sans-serif;color:rgba(255,255,255,.75)', 'Advanced terahertz devices for telecom, space, imaging, sensing, and next-generation communication systems.')
      + col(720, 'COMPANY', ['About', 'News', 'Career', 'Contact'])
      + col(949, 'TECHNOLOGY', ['Products', 'Technology', 'Applications'])
      + col(1213, 'CONTACT', ['info@lepto.ch', 'Überlandstrasse 129', 'CH-8600 Dübendorf, Zurich', 'LinkedIn'])
      + t(144, 1268, 0, 'font:400 18px/1.4 Inter,sans-serif;color:rgba(255,255,255,.6);white-space:pre', 'Empa spin-off   ·   Supported by ESA BIC Switzerland   ·   Member of Space Innovation   ·   Member of esa-star')
      + t(144, 1378, 0, 'font:400 16.8px/1.4 Inter,sans-serif;color:rgba(255,255,255,.5)', '© 2026 Lepto GmbH. All rights reserved.')
      + t(1213, 1378, 0, 'font:400 16.8px/1.4 Inter,sans-serif;color:rgba(255,255,255,.5);white-space:pre', 'Privacy policy      Cookies policy      Imprint');
    el.appendChild(w);
    const band = w.querySelector('.s-band');
    // the antenna scene on black (scenes/ground-antenna-dark.html) is screened over the band's horizon gradient;
    // the antenna base sits at 88 % of the scene height, so the scene starts 96 px down: the base meets the band edge
    const fx = live(el, 'scenes/ground-antenna-dark.html', [312, 96, 1417, 797], { parent: band, title: 'Ground antenna scene' });
    return fx;
  };

  /* section — a section opener drawn in code: the header row, the heading, a lead text and a strip of thumbnails */
  window.DECK_CUSTOM.section = (el, d) => {
    const o = d.data || {}, n = (o.thumbs || []).length, W = n ? (1680 - (n - 1) * 24) / n : 0;
    el.insertAdjacentHTML('beforeend', `<p class="sec-num rv"><b>${o.num || ''}</b>${o.name || ''}</p>`
      + '<div class="sec-line" style="top:160px"></div><div class="sec-line" style="top:960px"></div>'
      + `<div class="sec-logo rv">${LOGO}</div>`
      + `<p class="sec-head rv" style="--d:.15s">${o.head || ''}</p>`
      + `<p class="sec-lead rv" style="--d:.25s">${o.lead || ''}</p>`
      + (o.thumbs || []).map((t, i) => `<figure class="sec-thumb rv" style="--d:${(.35 + i * .08).toFixed(2)}s;left:${(120 + i * (W + 24)).toFixed(1)}px;width:${W.toFixed(1)}px"><img src="${t[0]}" alt=""><figcaption>${t[1]}</figcaption></figure>`).join('')
      + '<p class="sec-foot">Lepto · Visual identity</p>');
    return null;
  };

  /* pitch — a pitch deck slide on its white frame (as in Figma, Section 57). With a scene, the slide is rebuilt:
     the live scene below, the Figma text layer (dark ground removed) screened on top. */
  window.DECK_CUSTOM.pitch = (el, d) => {
    const o = d.data || {};
    el.classList.add('static');
    // the logo without cutouts, in place of the Figma logo with cut e and o (top right of every pitch slide)
    const lg = o.logo || {}, logo = () => `${lg.cover ? `<div class="pitch-cover" style="left:1537px;top:151px;width:110px;height:51px;background:${lg.cover}"></div>` : ''}<div class="pitch-logo" style="left:1544.7px;top:158.7px">${LOGO.replace('fill="#fff"', `fill="${lg.color || '#fff'}"`)}</div>`;
    // extra logos in place of the word "Lepto" in the slide (e.g. the Lepto column of the competition table)
    const marks = () => (o.marks || []).map(m => `<div class="pitch-cover" style="left:${m.cover[0]}px;top:${m.cover[1]}px;width:${m.cover[2]}px;height:${m.cover[3]}px;background:${m.cover[4]}"></div><div class="pitch-logo" style="left:${m.x}px;top:${m.y}px;width:${m.w}px">${LOGO.replace('fill="#fff"', `fill="${m.color || '#fff'}"`)}</div>`).join('');
    if (!o.scene) { el.insertAdjacentHTML('beforeend', `<img class="still-img" src="${o.frame}" alt="">` + logo() + marks()); return null; }
    const [x, y, w, h] = o.box;
    const box = document.createElement('div'); box.className = 'pitch-box';
    Object.assign(box.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    if (o.ground) { box.style.background = o.ground; box.classList.add('screened'); }  // the scene on black is screened over this ground
    el.appendChild(box);
    const fx = live(el, 'scenes/' + o.scene + '.html', o.sceneBox || [0, 0, w, h], { parent: box, title: d.title });
    box.insertAdjacentHTML('beforeend', `<img class="pitch-text" src="${o.text}" alt="">`);
    // labels in code, each centred on its icon
    (o.labels || []).forEach(l => box.insertAdjacentHTML('beforeend', `<p class="pitch-label" style="left:${l.x}px"><b>${l.t}</b><span>${l.s}</span></p>`));
    el.insertAdjacentHTML('beforeend', logo());
    return fx;
  };

  /* still — a still picture with captions; nothing moves */
  window.DECK_CUSTOM.still = (el, d) => {
    const o = d.data || {};
    el.classList.add('static');
    el.insertAdjacentHTML('beforeend', `<img class="still-img${o.contain ? ' contain' : ''}" src="${o.src}" alt="">` + (o.caps || []).map(c => `<p class="still-cap${c.center ? ' center' : ''}" style="left:${c.x}px;top:${c.y}px">${c.t}<span>${c.s || ''}</span></p>`).join(''));
    return null;
  };
})();
