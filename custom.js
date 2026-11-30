/* Lepto deck: project slides. The deck code is the working document; Figma gets the changes at the end.
   kv    — a key visual: a ready generator scene full bleed (scenes/*.html), the logo, the tagline,
           an example label and, on the traffic slide, a note and large GHz / THz words. No video files.
   gen   — the live generator in a Figma slide: the Switchboard field on "From one glyph", the full app on "Visuals generator".
   fill  — the space gradient fills from black; the three colour dots open out of one circle: 1, 2, 3.
   site  — the website footer, built in HTML, with the live ground antenna scene in the call-to-action band.
   pd    — the pitch deck slides (pitch/core.js and pitch/*.js) as live HTML at full size, with live generator scenes.
   still — a still picture with captions (exhibition stand), no motion.
   build — "Drawn, not typed": guide lines draw in, then the ovals and stems, then the logo (all drawn in code).
   typefaces — "Typefaces" shows the brand font, Arial. All type on the slides is set in Arial.
   logo colours — the logo is Lepto blue (#31B1E7) on dark and on white grounds, white on blue grounds.
   compare — "Previous and new": the previous and the new logo on the same guides, with a switch: Previous · New · Overlay.
   A scene runs only while its slide is open. */
(function () {
  /* solo — "?solo" in the URL shows only the slide at 1920 x 1080, with no deck chrome and no transitions
     (for the Figma handover capture and for stills) */
  if (/[?&]solo\b/.test(location.search)) {
    document.documentElement.classList.add('solo');
    const so = document.createElement('style');
    so.textContent = 'html.solo,html.solo body{width:1920px;height:1080px;overflow:hidden;margin:0;background:#000}'
      + 'html.solo .rail,html.solo .strip,html.solo .navfloat,html.solo .notes,html.solo .pre,html.solo .tip{display:none!important}'
      + 'html.solo .app{position:static;display:block}html.solo .stage,html.solo .viewport{position:static}'
      + 'html.solo #frame{position:fixed!important;left:0!important;top:0!important;transform:none!important;border-radius:0!important;box-shadow:none!important}'
      + 'html.solo *,html.solo *::before,html.solo *::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important}';
    document.head.appendChild(so);
  }
  const css = document.createElement('style');
  css.textContent = `
.gen-box{position:absolute;overflow:hidden;background:#000;z-index:2}
.gen-box:not(.boxed){z-index:auto}
.gen-box.boxed{border-radius:12px;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.gen-box iframe{width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .6s ease}
.gen-box iframe.on{opacity:1}
.kv .kv-tag{z-index:3}
.kv-scrim{position:absolute;left:0;top:0;width:1200px;height:620px;z-index:2;pointer-events:none;background:radial-gradient(farthest-side at 0 0,rgba(0,0,0,.92) 45%,rgba(0,0,0,0))}
.kv-h1{position:absolute;left:120px;top:204px;z-index:3;margin:0;font:500 76px/79.8px Arial,sans-serif;letter-spacing:-2.66px;color:#31B1E7;white-space:pre}
.kv-screen .gen-box{background:transparent;mix-blend-mode:screen}
.kv-label{position:absolute;right:120px;top:100px;z-index:3;margin:0;font:500 22px/1.2 Arial,sans-serif;color:#86D2FB;text-align:right}
.kv-label span{color:rgba(255,255,255,.62);font-weight:400}
.kv-label span::before{content:"·";margin:0 .55em;color:rgba(255,255,255,.4)}
.kv-note{position:absolute;right:120px;top:146px;width:560px;z-index:3;margin:0;font:400 22px/1.45 Arial,sans-serif;color:rgba(255,255,255,.74)}
.kv-note.lead{font:500 44px/1.15 Arial,sans-serif;letter-spacing:-.01em;color:#fff}
.kv-note.lead span{color:rgba(255,255,255,.6)}
.kv-big{position:absolute;z-index:3;margin:0;font:500 200px/1 Arial,sans-serif;letter-spacing:-.035em;color:#fff}
.kv-big.outline{color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.5)}
.kv-head{position:absolute;left:120px;top:204px;z-index:3;margin:0;font:500 76px/80.56px Arial,sans-serif;letter-spacing:-2.66px;color:#fff;white-space:pre}
.gen-note{position:absolute;left:0;top:1016px;width:1920px;height:64px;box-sizing:border-box;padding:0 40px;display:flex;align-items:center;background:#000;border-top:1px solid rgba(255,255,255,.12);font:400 22px/1 Arial,sans-serif;color:rgba(255,255,255,.62);z-index:3}
.gen-note b{color:#86D2FB;font-weight:500;margin-right:16px}
.site{position:absolute;left:323px;top:14px;width:1729px;height:1446px;transform:scale(.73685);transform-origin:0 0;overflow:hidden;background:#010101;color:#fff;font-family:Arial,sans-serif}
.site *{box-sizing:border-box}
.site .s-band{position:absolute;left:0;top:0;width:1729px;height:797px;overflow:hidden;background:radial-gradient(2440px 1137px at 50% 1424px,#86D2FB 0%,#002042 76%,#000 98.6%)}  /* the space horizon gradient, full width */
.site .s-band .gen-box{background:transparent;mix-blend-mode:screen}
.site .s-fade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#010101 0%,rgba(1,1,1,.88) 30%,rgba(1,1,1,0) 56%),linear-gradient(0deg,#010101 0%,rgba(1,1,1,0) 22%)}
.site .s-v,.site .s-h{position:absolute;background:rgba(255,255,255,.12)}
.site .s-v{top:0;width:1px;height:1446px}.site .s-h{left:0;height:1px;width:1729px}
.site .s-arc{position:absolute;width:1249px;height:1249px;border:1px solid rgba(255,255,255,.12);border-radius:50%}
.site .s-t{position:absolute;margin:0;white-space:pre-line}
.site .s-btn{position:absolute;left:656px;top:612px;width:154px;height:53px;border-radius:999px;background:#fff;color:#010101;font:500 20.4px/53px Arial,sans-serif;text-align:center}
.site .s-cap{font-size:15.6px;letter-spacing:.08em;color:rgba(255,255,255,.5);line-height:22px}
.site .s-link{font-size:20.4px;line-height:41px;color:rgba(255,255,255,.9)}
.sec-num{position:absolute;left:120px;top:78px;margin:0;font:400 24px/28.8px Arial,sans-serif;color:rgba(255,255,255,.5)}
.sec-num b{color:#86D2FB;font-weight:500;margin-right:14px}
.sec-line{position:absolute;left:0;width:1920px;height:1px;background:rgba(255,255,255,.14)}
.sec-logo{position:absolute;left:1682px;top:70px;width:118px}
.sec-head{position:absolute;left:120px;top:204px;margin:0;font:500 76px/80.56px Arial,sans-serif;letter-spacing:-2.66px;color:#fff;white-space:pre}
.sec-lead{position:absolute;left:1040px;top:214px;width:760px;margin:0;font:400 26px/1.4 Arial,sans-serif;color:rgba(255,255,255,.74)}
/* palette — "Brand colors": the colors as a sphere rising from the bottom edge; ring areas follow the share of a page */
.pal-ring{position:absolute;left:960px;top:1080px;border-radius:50%;cursor:pointer;transform:translate(-50%,-50%) scale(0);transition:transform 1.4s cubic-bezier(.2,.7,.2,1) var(--d),opacity .35s ease,filter .35s ease}
.is-shown .pal-ring{transform:translate(-50%,-50%) scale(1)}
/* the other rings darken (opaque), so the picked ring shows only its own band */
.pal.pick .pal-ring:not(.on){filter:brightness(.26) saturate(.7)}
/* after the reveal (.ready): the picked ring grows, the others shrink, so its band gets wider on both sides */
.pal.ready .pal-ring{transition:transform .45s cubic-bezier(.2,.7,.2,1),filter .35s ease}
.pal.ready.pick .pal-ring{transform:translate(-50%,-50%) scale(.94)}
.pal.ready.pick .pal-ring.on{transform:translate(-50%,-50%) scale(1.06)}
/* the labels dim with a filter, so the reveal (opacity) keeps its own timing */
.pal .pal-tag{transition:opacity .7s var(--ease) var(--d,0s),transform .8s var(--ease) var(--d,0s),filter .35s ease}
.pal.pick .pal-tag{filter:opacity(0)}
/* the readout sits on the band of its color, centred on the sphere axis */
.pal-read{position:absolute;z-index:3;left:960px;margin:0;text-align:center;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%);
  font:400 30px/1.1 Arial,sans-serif;letter-spacing:-.4px;transition:top .45s cubic-bezier(.2,.7,.2,1),color .3s ease,opacity .7s var(--ease) var(--d,0s)}
.pal-read span{display:block;margin-top:6px;font-size:16px;letter-spacing:.6px;opacity:.75}
.pal-read em{display:block;margin-bottom:6px;font:500 13px/16px Arial,sans-serif;font-style:normal;letter-spacing:1.6px;text-transform:uppercase;opacity:.75}
.pal-read em:empty{display:none}
.pal-read{opacity:0}.is-shown .pal-read{opacity:1}
.pal-tag{position:absolute;bottom:34px;margin:0;text-align:center;font:400 22px/1.2 Arial,sans-serif;white-space:nowrap}
.pal-tag span{display:block;margin-top:4px;font-size:14px;letter-spacing:.6px;opacity:.7}
/* logo colors — two halves: the logo in Lepto blue on white and on black */
.lc-half{position:absolute;top:0;width:960px;height:1080px}
.lc-logo{position:absolute;top:470px;width:560px}
.lc-logo svg{display:block;width:100%}
.lc-tag{position:absolute;bottom:72px;margin:0;font:400 26px/1.2 Arial,sans-serif}
.lc-tag span{display:block;margin-top:6px;font-size:18px;letter-spacing:.6px;opacity:.6}
/* logo download — a pill under a logo: Download · SVG · PNG (the logo in the colour shown) */
.ldl{position:absolute;z-index:5;display:flex;align-items:center;gap:2px;padding:4px 4px 4px 26px;border-radius:999px;font:400 20px/24px Arial,sans-serif;translate:-50% 0;white-space:nowrap}
.ldl span{margin-right:14px;opacity:.6}
.ldl button{all:unset;cursor:pointer;padding:12px 24px;border-radius:999px;transition:background .3s}
.ldl.dark{color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.26)}
.ldl.dark button:hover,.ldl.dark button:focus-visible{background:rgba(255,255,255,.16)}
.ldl.light{color:#020833;box-shadow:inset 0 0 0 1px rgba(2,8,51,.22)}
.ldl.light button:hover,.ldl.light button:focus-visible{background:rgba(2,8,51,.08)}
.ldl a.ldl-a{color:inherit;text-decoration:none;padding:12px 24px;border-radius:999px;transition:background .3s}
.ldl.dark a.ldl-a:hover,.ldl.dark a.ldl-a:focus-visible{background:rgba(255,255,255,.16)}
.ldl.light a.ldl-a:hover,.ldl.light a.ldl-a:focus-visible{background:rgba(2,8,51,.08)}
.ldl.blue{color:#020833;background:#31B1E7;transition:background .3s}
.ldl.blue span{opacity:.75}
.ldl.blue a.ldl-a{background:rgba(2,8,51,.1)}
.ldl.blue a.ldl-a:hover,.ldl.blue a.ldl-a:focus-visible{background:rgba(2,8,51,.22)}
.bc{position:absolute;width:600px;height:600px;border-radius:10px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);transform-origin:0 0}
.bc-front.light{background:#fff;color:#000}
.bc-front.dark{background:#05070D;color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.35),inset 0 0 0 1px rgba(255,255,255,.08)}
.bc-flogo{position:absolute;left:56px;top:56px;width:150px}
.bc-flogo svg,.bc-logo svg{display:block;width:100%}
.bc-co{position:absolute;right:56px;top:64px;margin:0;font-size:26px;line-height:32px;opacity:.6}
.bc-name{position:absolute;left:56px;top:250px;margin:0;font-size:40px;line-height:46px;white-space:nowrap}
.bc-role{position:absolute;left:56px;top:304px;margin:0;font-size:26px;line-height:32px;opacity:.6;white-space:nowrap}
.bc-info{position:absolute;left:56px;bottom:50px;margin:0;font-size:26px;line-height:40px}
.bc-info span{display:block;white-space:nowrap}
.bc-info .bc-web{color:#31B1E7}
.bc-front .bc-name{color:#31B1E7}
.bc-back .gen-box{background:transparent}
.bc-ground{position:absolute;inset:0;opacity:0;transition:opacity .5s}
.bc-back.logo .bc-ground{opacity:1;z-index:2}
.bc-logo{position:absolute;left:56px;bottom:56px;width:180px;z-index:3;transition:all .5s cubic-bezier(.2,.7,.2,1)}
.bc-back.logo .bc-logo,.bc-back.white .bc-logo{left:150px;bottom:calc(300px - 60.9px);width:300px}
.bc-back.white{background:#fff}
.bc-back.white .gen-box{visibility:hidden}
/* the slogan on the back: centred at the bottom under the centred logo; at the top left when the lambda field is on (the logo is then at the bottom left) */
.bc-slogan{position:absolute;left:56px;right:56px;bottom:56px;z-index:3;margin:0;font-size:22px;line-height:28px;text-align:center;white-space:pre;color:rgba(255,255,255,.78)}
.bc-back.white .bc-slogan{color:rgba(0,0,0,.6)}
.bc-back.field .bc-slogan{top:56px;bottom:auto;text-align:left}
.bc-sw.off{opacity:.35;pointer-events:none}
.bc-form{position:absolute;width:440px;margin:0;display:flex;flex-direction:column;gap:14px;z-index:5}
.bc-form label{display:flex;flex-direction:column;gap:4px}
.bc-form label span{font-size:15px;line-height:18px;letter-spacing:1.8px;text-transform:uppercase;color:#86D2FB}
.bc-form input,.bc-form textarea{all:unset;display:block;white-space:pre-wrap;font-size:22px;line-height:30px;color:#fff;padding:6px 0 8px;border-bottom:1px solid rgba(255,255,255,.22);cursor:text}
.bc-form input:focus,.bc-form textarea:focus{border-bottom-color:#86D2FB}
.bc-dl{all:unset;position:absolute;translate:-50% 0;z-index:5;cursor:pointer;padding:21px 48px;border-radius:999px;background:#86D2FB;color:#000;font-size:30px;line-height:36px;text-align:center;white-space:nowrap;transition:background .3s}
.bc-dl b{font-weight:700}
.bc-dl small{display:block;font-size:21px;line-height:27px;opacity:.6;margin-top:3px}
.bc-dl:hover,.bc-dl:focus-visible{background:#b3e3fd}
.bc-dl.busy{opacity:.6;cursor:progress}
.bc-ctl{position:absolute;translate:-50% 0;display:flex;align-items:center;gap:16px;z-index:5;white-space:nowrap}
.bc-ctl b+.bc-sw+b{margin-left:20px}
.bc-ctl b{font-weight:400;font-size:20px;color:rgba(255,255,255,.62)}
.bc-sw{display:flex;gap:4px;padding:4px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.bc-sw button{all:unset;cursor:pointer;padding:10px 22px;border-radius:999px;font-size:18px;line-height:22px;color:rgba(255,255,255,.74);transition:background .3s,color .3s}
.bc-sw button:hover{color:#fff}
.bc-sw button[aria-pressed="true"]{background:#86D2FB;color:#000}
/* the business card slide on a light grey ground: dark type and controls */
.bcard .bc{box-shadow:0 24px 60px rgba(2,8,51,.16),0 0 0 1px rgba(2,8,51,.06)}
.bcard .bc-form label span{color:#0F7BB5}
.bcard .bc-form input,.bcard .bc-form textarea{color:#020833;border-bottom-color:rgba(2,8,51,.18)}
.bcard .bc-form input:focus,.bcard .bc-form textarea:focus{border-bottom-color:#0F7BB5}
.bcard .bc-ctl b{color:rgba(2,8,51,.6)}
.bcard .bc-sw{box-shadow:inset 0 0 0 1px rgba(2,8,51,.18)}
.bcard .bc-sw button{color:rgba(2,8,51,.7)}
.bcard .bc-sw button:hover{color:#020833}
.bcard .bc-sw button[aria-pressed="true"]{background:#020833;color:#fff}
.bcard .bc-dl{background:#31B1E7;color:#020833}
.bcard .bc-dl:hover,.bcard .bc-dl:focus-visible{background:#5cc3ee}
.sec-thumb{position:absolute;top:540px;margin:0}
.sec-thumb img{display:block;width:100%;border-radius:6px;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.sec-thumb figcaption{margin-top:14px;font:400 20px/1.3 Arial,sans-serif;color:rgba(255,255,255,.62)}
.sec-foot{position:absolute;left:120px;top:1000px;margin:0;font:400 20px/24px Arial,sans-serif;color:rgba(255,255,255,.5)}
.op-logo{position:absolute;left:120px;top:70px;width:150px;z-index:3}
.op-scrim{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;pointer-events:none;background:radial-gradient(900px 320px at 560px 464px,rgba(0,0,0,.72),rgba(0,0,0,0))}
.op-head{position:absolute;left:120px;top:356px;width:1680px;z-index:3;margin:0;text-align:left;font:500 104px/108px Arial,sans-serif;letter-spacing:-3.6px;color:#fff;white-space:pre}
.op-foot{position:absolute;left:120px;top:984px;width:1680px;z-index:3;margin:0;display:flex;justify-content:space-between;font:400 20px/24px Arial,sans-serif;color:rgba(255,255,255,.62)}
.op-foot b{font-weight:400;color:#fff}
.op .sec-line{z-index:3}
/* the horizon glow is drawn on the slide as well, so the star field can fade out above it: the stars stop where the glow starts */
.op-ground{position:absolute;left:0;top:0;width:1920px;height:1080px;background:radial-gradient(79% 66.5% at 54% 122% in srgb,#457ba1 33%,#012143 75%,#010101 100%)}
.op .gen-box{-webkit-mask-image:linear-gradient(#000 0,#000 440px,transparent 780px);mask-image:linear-gradient(#000 0,#000 440px,transparent 780px)}
.op-head.big{top:360px;font-size:180px;line-height:180px;letter-spacing:-6px}
.op-sub{position:absolute;left:120px;top:590px;z-index:3;margin:0;font:400 32px/1.4 Arial,sans-serif;color:rgba(255,255,255,.74)}
.toc{position:absolute;left:120px;top:384px;width:760px;margin:0;padding:0;list-style:none;z-index:5}
.toc li{border-top:1px solid rgba(255,255,255,.14)}
.toc li:last-child{border-bottom:1px solid rgba(255,255,255,.14)}
.toc a{display:flex;align-items:baseline;gap:28px;padding:18px 0 17px;color:#fff;text-decoration:none;font:400 34px/40px Arial,sans-serif;transition:color .3s}
.toc a b{width:40px;font-weight:500;font-size:22px;color:#86D2FB}
.toc a span{flex:1}
.toc a i{font-style:normal;font-size:22px;color:rgba(255,255,255,.5)}
.toc a:hover,.toc a:focus-visible{color:#31B1E7;outline:none}
.toc-note{position:absolute;left:1040px;top:392px;width:760px}
.toc-note p{margin:0 0 24px;font:400 28px/1.45 Arial,sans-serif;color:rgba(255,255,255,.82)}
.toc-note p.toc-label{margin-bottom:20px;font-size:18px;line-height:22px;letter-spacing:2px;text-transform:uppercase;color:#86D2FB}
.mock{position:absolute;transform-origin:0 0;pointer-events:none}
.mock>*{position:absolute;margin:0}
.lk-logo svg{display:block;width:100%}
.lk-div{width:1px}
/* the claim: Arial Regular in sentence case, no extra tracking (on "Logo with the claim" and on the mockups) */
.lk-claim{font-family:Arial,sans-serif;font-weight:400;letter-spacing:0;text-transform:none;white-space:nowrap}
.slide[data-id="262:19362"] .el.t span{font-weight:400!important;letter-spacing:0!important;text-transform:none!important}
.fabric .mock{opacity:.9}
.lg-set{position:absolute;left:0;top:0;width:1920px;height:1080px;pointer-events:none;transition:opacity .5s ease}
.still-img{position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover}
.still-img.contain{object-fit:contain}
.still-cap.center{transform:translateX(-50%);text-align:center}
.still-cap{position:absolute;margin:0;font:500 24px/1.3 Arial,sans-serif;color:#fff}
.still-cap span{display:block;font-weight:400;font-size:20px;color:rgba(255,255,255,.62);margin-top:4px}
.kv .kv-tag{position:absolute;left:120px;bottom:110px;margin:0;font:300 44px/1.45 Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fff;white-space:pre}
.bld .el.b-line{transform-origin:0 50%;transition:opacity .2s linear var(--d),transform 1s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-line{transform:scaleX(0);opacity:1}
.bld .el.b-stem{transform-origin:50% 0;transition:opacity .2s linear var(--d),transform .9s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-stem{transform:scaleY(0);opacity:1}
.bld .el.b-oval{transition:opacity .8s cubic-bezier(.2,.7,.2,1) var(--d),transform 1s cubic-bezier(.2,.7,.2,1) var(--d)}
.bld:not(.is-shown) .el.b-oval{transform:scale(.8)}
.lg-line{position:absolute;left:120px;width:1680px;height:2px;margin-top:-1px;background:rgba(134,210,251,.42)}
.lg-lab{position:absolute;left:120px;margin:0;font:500 15px/18px Arial,sans-serif;letter-spacing:1.8px;text-transform:uppercase;color:#86D2FB;white-space:nowrap}
.lg-lab.r{left:auto;right:120px;text-align:right}
.lg-logo{position:absolute}
.lg-logo svg{display:block;width:100%;height:100%}
.lg-oval{position:absolute;box-sizing:border-box;border:1.5px solid #0F7BB5;border-radius:50%}
.lg-stem{position:absolute;background:#0F7BB5}
.lg-stroke{position:absolute;margin:0;padding:3px 7px;background:#000;font:500 15px/16px Arial,sans-serif;color:#86D2FB;white-space:nowrap}
.cmp-lead{position:absolute;left:1080px;top:214px;width:720px;margin:0;font:400 24px/33.6px Arial,sans-serif;color:rgba(255,255,255,.74)}
.cmp .cmp-l,.cmp .cmp-lab{transition:top .9s cubic-bezier(.2,.7,.2,1)}
.cmp .cmp-val{margin-left:14px;color:rgba(255,255,255,.62)}
.cmp-ghost{position:absolute;left:120px;width:1680px;height:0;border-top:2px dashed rgba(134,210,251,.5);margin-top:-1px;opacity:0;transition:opacity .5s ease}
.cmp[data-mode="over"] .cmp-ghost{opacity:1}
.cmp-logo{transition:opacity .7s cubic-bezier(.2,.7,.2,1)}
.cmp .is-prev{opacity:1}.cmp .is-now,.cmp .is-outline{opacity:0}
.cmp[data-mode="now"] .is-prev{opacity:0}.cmp[data-mode="now"] .is-now{opacity:1}
.cmp[data-mode="over"] .is-outline{opacity:1}
.cmp[data-mode="over"] .is-prev path{fill:#0F7BB5}
.cmp.no-anim *{transition:none!important}
.cmp-switch{position:absolute;left:960px;top:872px;transform:translateX(-50%);display:flex;gap:4px;padding:4px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);z-index:5}
.cmp-switch button{all:unset;cursor:pointer;padding:12px 26px;border-radius:999px;font:500 20px/24px Arial,sans-serif;color:rgba(255,255,255,.74);transition:background .3s,color .3s}
.cmp-switch button b{font-weight:500;color:rgba(255,255,255,.4);margin-right:10px}
.cmp-switch button:hover{color:#fff}
.cmp-switch button[aria-checked="true"]{background:#86D2FB;color:#000}
.cmp-switch button[aria-checked="true"] b{color:rgba(0,0,0,.45)}
.cmp-switch button:focus-visible{outline:2px solid #86D2FB;outline-offset:2px}
/* the brand font: Arial for all type on the slides (the Figma text is in Kumbh Sans, Inter and JetBrains Mono) */
.slide *{font-family:Arial,sans-serif!important}
.slide .f-bold,.slide .f-bold *{font-weight:700!important}
.bld .el.b-logo{transition:opacity 1.2s cubic-bezier(.2,.7,.2,1) var(--d),transform 1.2s cubic-bezier(.2,.7,.2,1) var(--d)}`;
  document.head.appendChild(css);

  // the Lepto logo (version of 19 Nov 2026: taller ascender of t, deeper descenders), traced from the client file
  const LOGO = '<svg data-logo="1" viewBox="20 20 2000 812" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" fill="#31B1E7" d="M 20 51.4 L 20 82.7 62.8 83.3 C 106.1 83.9, 115 84.5, 129.7 88 C 160.8 95.3, 178.8 110.8, 194.4 143.5 C 197.3 149.6, 206.8 172.3, 215.5 194.1 L 231.3 233.7 224.7 250.1 C 212.5 280.4, 198.3 315.4, 192.5 329.5 C 183.9 350.7, 165.4 396, 150.4 433.2 C 139.5 460.1, 122.9 500.9, 118 513 C 113.8 523, 88.7 585, 70.2 630.8 L 59.1 658 91.9 658 L 124.7 658 128.3 649.2 C 130.3 644.4, 140.9 618.2, 152 591 C 163.1 563.8, 174.3 536.1, 177.1 529.5 C 179.8 522.9, 191 495.2, 202 468 C 221.5 420, 226.8 407, 235 387 C 237.2 381.8, 244.2 364.4, 250.7 348.4 C 257.2 332.4, 262.9 319.3, 263.5 319.1 C 264 319, 266.9 325.5, 270 333.7 C 279.6 358.7, 291.8 390.5, 300.5 413 C 305.1 424.8, 315.2 451.1, 323 471.5 C 330.8 491.9, 339.9 515.5, 343.2 524 C 350.6 543.2, 354.8 554, 364.6 579.5 C 368.8 590.5, 374.9 606.5, 378.2 615 C 381.5 623.5, 385.9 635, 388 640.5 C 390.1 646, 394.6 657.7, 398 666.5 C 401.4 675.3, 405.9 687, 408 692.5 C 410.1 698, 422 729, 434.5 761.5 C 447 794, 458.1 822.9, 459.2 825.8 L 461.1 831 493.6 831 C 514 831, 526 830.6, 526 830 C 526 829.5, 523.8 823.3, 521 816.3 C 510.8 789.8, 496.9 753.9, 490.5 737 C 474.3 694.9, 465.6 672.3, 439.5 604.5 C 424.2 564.9, 410.1 528, 408 522.5 C 405.9 517, 401.4 505.3, 398 496.5 C 394.6 487.7, 390.1 476, 388 470.5 C 385.9 465, 381.4 453.3, 378 444.5 C 374.6 435.7, 370.1 424, 368 418.5 C 365.9 413, 361.5 401.5, 358.2 393 C 350.1 372, 341.6 349.8, 326.5 310.5 C 319.5 292.4, 311.1 270.5, 307.8 262 C 304.5 253.5, 300.1 242, 298 236.5 C 292.4 221.6, 255.8 130.8, 251.6 121.3 C 242.9 101.7, 230.5 83.6, 215.5 68.5 C 187.7 40.7, 151.3 25.2, 104.5 21.1 C 97.9 20.5, 76.2 20, 56.2 20 L 20 20 20 51.4 M 1323.3 284.8 C 1323.6 531.9, 1323.7 548.9, 1325.3 555 C 1333.1 583.8, 1343.7 602.7, 1362.4 620.7 C 1378.8 636.7, 1397.7 647.2, 1420.8 653.2 C 1431.7 656.1, 1433.7 656.3, 1450.5 656.4 C 1469.8 656.5, 1477 655.5, 1492.6 650.4 C 1529.4 638.3, 1561.3 606.9, 1573.5 570.6 C 1579 554.2, 1580.1 547, 1580.7 522.8 L 1581.3 500 1550.6 500 L 1520 500 1520 515.2 C 1519.9 539.7, 1517.6 550.4, 1509.4 563.6 C 1494.5 587.6, 1466.6 599.9, 1438.8 594.6 C 1428.9 592.7, 1422.3 589.9, 1413.6 584.1 C 1401.1 575.6, 1392.6 564.5, 1387.3 549.5 L 1384.5 541.5 1384.2 405.8 L 1384 270 1464 270 L 1544 270 1544 239.5 L 1544 209 1464 209 L 1384 209 1384 115 L 1384 21 1353.5 21 L 1323 21 1323.3 284.8 M 616.6 210.1 C 561.9 213.8, 508.2 242.1, 472 286.5 C 451.9 311.1, 435.2 344, 427.5 374.3 C 422.1 395.7, 420.6 408.1, 420.6 432 C 420.5 445.9, 421 457.9, 421.8 463.5 C 433.1 539.1, 475.1 600.8, 538 633.8 C 595.9 664.1, 664.7 664.7, 723.5 635.3 C 758.8 617.6, 791.1 587.3, 811.8 552.3 C 815.1 546.9, 818.6 540.3, 819.8 537.7 L 822 532.8 810.7 527.5 C 804.6 524.6, 792.3 518.8, 783.6 514.6 C 774.9 510.4, 767.6 507, 767.4 507 C 767.3 507, 765.1 510.7, 762.7 515.3 C 755.7 528, 746.4 540.4, 736 551 C 690.7 597, 624.8 608.5, 568.6 580.3 C 552.6 572.2, 539.9 562.8, 527 549.4 C 511.4 533.2, 500 515, 491.9 493.5 C 488.6 484.6, 484.1 468.4, 484 464.8 C 484 464.3, 565.1 463.9, 664.2 463.8 L 844.5 463.5 844.3 439.8 C 844.2 414.6, 843.3 405, 839.4 385.1 C 830.1 337.8, 802.3 290.2, 766 259.5 C 722.8 223, 672.4 206.3, 616.6 210.1 M 873 520 L 873 831 903.5 831 L 934 831 934 711.4 L 934 591.8 941.8 599.1 C 975.6 630.8, 1013.3 649.3, 1057.1 655.5 C 1071 657.5, 1097.2 657.4, 1111.3 655.4 C 1180.2 645.5, 1239.2 601.5, 1271.1 536.5 C 1285.9 506.2, 1293.4 476.1, 1294.7 441 C 1296.6 387.6, 1280.5 335.7, 1248.7 293 C 1239.9 281.3, 1218.3 259.4, 1207.2 251.1 C 1144.3 203.8, 1064.6 195.7, 995.5 229.6 C 975.8 239.2, 961.6 249.1, 942.1 266.9 L 934 274.2 934 241.6 L 934 209 903.5 209 L 873 209 873 520 M 1784 210.1 C 1756.1 213.2, 1724.7 224.1, 1700.5 239 C 1680.1 251.5, 1654.3 275.1, 1640.4 294 C 1613.1 331, 1598 372.6, 1595.1 418.7 C 1589.9 501, 1628.1 579.3, 1695 623.7 C 1705.9 630.9, 1718.3 637.4, 1730.9 642.5 C 1744.6 648, 1752 650.2, 1768 653.5 C 1784.9 657.1, 1816.7 658.1, 1833.5 655.6 C 1899.2 646, 1953.9 608.6, 1988.2 550 C 2017.2 500.6, 2026.4 438.4, 2013.4 380.2 C 2005.8 346.1, 1989 312, 1966.6 285.3 C 1930.9 242.4, 1881.1 215.4, 1828.1 210 C 1816.2 208.8, 1795 208.9, 1784 210.1 M 1069 270.5 C 1068.2 270.7, 1064.1 271.4, 1060 272 C 1049.1 273.8, 1030.1 280.3, 1019.4 285.9 C 976.6 308.4, 945.4 351.9, 936.4 401.5 C 933.8 415.6, 933.8 450.3, 936.4 464.5 C 940.3 486.3, 950.8 512.1, 963.4 530.5 C 970.3 540.6, 985.3 556.7, 995 564.5 C 1014.7 580.2, 1038.8 590.8, 1063.5 594.6 C 1077.9 596.9, 1100.9 596, 1115.2 592.6 C 1178.3 577.9, 1225.9 520.7, 1232.9 451.1 C 1234.4 437.1, 1234.3 426.8, 1232.5 412 C 1224 339.4, 1172.1 282.4, 1104.5 271.5 C 1096.8 270.2, 1073.7 269.6, 1069 270.5 M 1792 270.5 C 1791.2 270.7, 1787.1 271.4, 1783 272 C 1764.7 274.9, 1742.2 284.3, 1724.6 296.3 C 1713.9 303.6, 1696.6 320.4, 1688.8 331.1 C 1666.8 361, 1656 394.5, 1656 433 C 1656 458.6, 1660 479.3, 1669.1 500.6 C 1691.4 552.6, 1735.6 587.5, 1788.9 595.1 C 1800 596.7, 1824.6 595.7, 1836.5 593.1 C 1845.9 591.2, 1862 585.5, 1870.3 581.3 C 1907.8 562.4, 1936.3 528.5, 1950 486.5 C 1955.4 469.7, 1957.1 459.4, 1957.7 439.4 C 1958.7 407.4, 1953.3 381.5, 1940.5 356.1 C 1918.7 312.8, 1880.8 282.8, 1834.5 272.5 C 1828.1 271, 1795.9 269.5, 1792 270.5 M 609.5 272.5 C 589.9 276.2, 567.9 285, 552.9 295.1 C 525.8 313.2, 504.7 339.9, 492.6 371.1 C 488.1 383, 483.5 400.4, 484.5 402 C 484.9 402.6, 538.9 403, 632.6 403 L 780 403 780 400.8 C 779.9 393.1, 772.7 371.3, 765.3 356.5 C 756.9 339.9, 749 329, 735 315 C 713 292.9, 692.9 281.6, 662 273.9 C 650.6 271.1, 621.4 270.3, 609.5 272.5"/></svg>';
  // the previous logo, for the comparison slide
  const LOGO_PREV = '<svg viewBox="0 0 620 233" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" fill="#31B1E7" d="M19.0781 0C47.3512 0 64.4592 12.5279 73.3633 34.6973L83.5576 60.0811L83.6084 60.208L150.07 232.837H129.712L74.501 89.4346L31.377 195.483H11.2998L10.9902 195.376L64.4951 63.5996L55.7314 41.7783C49.7193 26.8094 39.1894 19 19.0781 19H0V0H19.0781ZM329.266 55.8125C365.496 55.8125 394.867 87.0127 394.867 125.5C394.867 163.987 365.496 195.188 329.266 195.188C311.06 195.188 294.586 187.308 282.701 174.586V232.172H263.701V127.828C263.677 127.055 263.664 126.279 263.664 125.5C263.664 124.72 263.677 123.943 263.701 123.17V55.8682L282.701 55.8672V76.4121C294.586 63.6901 311.06 55.8125 329.266 55.8125ZM553.847 55.8125C590.3 55.8125 619.852 87.0127 619.852 125.5C619.851 163.987 590.3 195.188 553.847 195.188C517.393 195.188 487.842 163.987 487.842 125.5C487.842 87.0127 517.393 55.8125 553.847 55.8125ZM422.439 55.8115L472.254 55.8125V74.8125H422.439V155.008C422.44 166.654 431.881 176.096 443.527 176.096C455.174 176.096 464.615 166.654 464.615 155.008V146.192H483.615V155.008C483.615 177.148 465.667 195.096 443.527 195.096C421.388 195.096 403.44 177.148 403.439 155.008V18.8789H422.439V55.8115ZM189.013 55.9814C219.996 55.9814 245.494 78.3746 252.807 107.915C254.203 113.555 254.943 119.463 254.943 125.538V135.097H142.932C147.119 158.715 166.535 175.979 189.013 175.979C207.057 175.979 223.016 164.966 230.872 148.34L248.047 156.541C237.354 179.171 215.099 195.095 189.013 195.095C152.104 195.095 123.082 163.44 123.082 125.538C123.082 87.6358 152.104 55.9814 189.013 55.9814ZM329.266 74.8125C305.179 74.8125 283.706 95.3955 282.701 123.442V127.556C283.706 155.603 305.178 176.188 329.266 176.188C353.938 176.188 375.867 154.592 375.867 125.5C375.867 96.4082 353.938 74.8125 329.266 74.8125ZM553.847 74.8125C528.845 74.8125 506.842 96.5209 506.842 125.5C506.842 154.479 528.846 176.188 553.847 176.188C578.848 176.188 600.851 154.479 600.852 125.5C600.852 96.5209 578.848 74.8125 553.847 74.8125ZM189.013 75.0977C166.535 75.0977 147.119 92.362 142.932 115.98H235.087C234.879 114.815 234.635 113.665 234.354 112.531C228.935 90.6365 210.398 75.0977 189.013 75.0977Z"/></svg>';

  window.DECK_CUSTOM = window.DECK_CUSTOM || {};

  /* leading — the bigger the type, the tighter the lines (Arial): display 1.0, headings 1.05 to 1.15, subheads 1.2.
     Figma text from 28 px up gets the line height of its size, but never more than in Figma. The element moves down
     by half the change, so the first line stays where Figma has it. Body text (under 28 px) keeps its Figma values.
     This runs before the deck draws the slides. */
  const LEAD = sz => sz >= 96 ? 1 : sz >= 64 ? 1.05 : sz >= 48 ? 1.1 : sz >= 36 ? 1.15 : 1.2;
  const lineOf = g => g.lh === 'a' ? g.sz * 1.15 : g.lh[0] === '%' ? g.sz * g.lh[1] / 100 : g.lh[1];
  /* "Logo with the claim": the claim in two lines ("in space…" starts the second line), centred on the logo and the divider (y 540) */
  (window.DECK || []).filter(d => d.id === '262:19362').forEach(d => d.els.forEach(e => {
    if (e.k !== 't' || !/^Powering 6G communication in space/.test(e.s.map(g => g.t).join(''))) return;
    e.s = [Object.assign({}, e.s[0], { t: 'Powering 6G communication\nin space and on Earth' })];
    e.av = 'TOP'; e.y = 540 - (e.s[0].lh[0] === '%' ? e.s[0].sz * e.s[0].lh[1] / 100 : e.s[0].lh[1]);
    e.noLead = true;
  }));
  /* "Typefaces": the character set at twice the Figma size (26 -> 52 px); the caption moves down below it */
  (window.DECK || []).filter(d => d.id === '230:458').forEach(d => d.els.forEach(e => {
    if (e.k !== 't') return;
    const t = e.s.map(g => g.t).join('');
    if (t.startsWith('ABCDEFGHIJ')) { e.s.forEach(g => { g.sz *= 2; }); e.w *= 2; e.h *= 2; }
    if (t.startsWith('Headlines in Medium')) e.y = 926;
  }));
  (window.DECK || []).forEach(d => (d.els || []).forEach(e => {
    if (e.k !== 't' || !e.s || !e.s.length || (e.av && e.av !== 'TOP')) return;
    if (e.noLead) return;
    const f = e.s[0], old = lineOf(f);
    if (f.sz < 28 || old <= f.sz * LEAD(f.sz)) return;
    e.y = +(e.y + (old - f.sz * LEAD(f.sz)) / 2).toFixed(2);
    e.s.forEach(g => { if (g.sz >= 28 && lineOf(g) > g.sz * LEAD(g.sz)) g.lh = ['px', +(g.sz * LEAD(g.sz)).toFixed(2)]; });
  }));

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
        frame.addEventListener('load', () => {
          setTimeout(() => frame && frame.classList.add('on'), 250);
          // freeze: a still picture of the scene. After the scene has drawn, its animation loop stops (same origin).
          if (opts.freeze) setTimeout(() => {
            try {
              const w = frame.contentWindow; let next = null;
              w.requestAnimationFrame = cb => { next = cb; return 0; };  // the loop stops; keep its next frame for a copy
              // a copy of the still frame: WebGL keeps no picture after it shows a frame, so draw one more frame and copy it at once
              wrap._still = () => {
                const c = frame.contentDocument.querySelector('canvas'); if (!c) return null;
                if (next) { const cb = next; next = null; cb(w.performance.now()); }
                const out = document.createElement('canvas'); out.width = c.width; out.height = c.height;
                const g = out.getContext('2d'), stage = c.closest('#stage') || frame.contentDocument.querySelector('#stage') || frame.contentDocument.body;
                g.fillStyle = w.getComputedStyle(frame.contentDocument.body).backgroundColor || '#000'; g.fillRect(0, 0, out.width, out.height);
                // the scene's gradient is a CSS background of its stage: radial-gradient(rx% ry% at cx% cy%, colour stop%, …)
                const m = (w.getComputedStyle(stage).backgroundImage || '').match(/radial-gradient\(([\d.]+)% ([\d.]+)% at ([\d.]+)% ([\d.]+)%,(.*)\)$/);
                if (m) {
                  const [rx, ry, cx, cy] = m.slice(1, 5).map(Number), W = out.width, H = out.height;
                  g.save(); g.translate(cx / 100 * W, cy / 100 * H); g.scale(1, (ry / 100 * H) / (rx / 100 * W));
                  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx / 100 * W);
                  for (const st of m[5].matchAll(/(rgba?\([^)]+\)) ([\d.]+)%/g)) gr.addColorStop(Math.min(1, +st[2] / 100), st[1]);
                  g.fillStyle = gr; g.fillRect(-4 * W, -4 * H, 8 * W, 8 * H); g.restore();
                }
                g.drawImage(c, 0, 0); return out;
              };
            } catch (e) {}
          }, opts.freeze);
        });
        // after the app is used, give the keys back to the deck (arrows, clicker)
        if (opts.interactive) wrap.addEventListener('mouseleave', () => { if (document.activeElement === frame) { frame.blur(); window.focus(); } });
        wrap.appendChild(frame);
      },
      leave() { clearTimeout(timer); timer = setTimeout(() => { if (frame) { frame.remove(); frame = null; } }, 900); },
    };
  };
  window.DECK_LIVE = live;  // for pitch/core.js: the pitch slides use the same live scenes
  // ready scenes exported by the generator (previews/scenes): self-contained HTML with the designer's presets
  const scene = o => 'scenes/' + o.scene + '.html';

  window.DECK_CUSTOM.kv = (el, d) => {
    const o = d.data || {};
    el.classList.add('kv');
    // the main heading (H1) in Lepto blue, in the place of the main slide headings (x 120, y 204)
    // headScrim: a soft dark corner behind the heading, where the scene fills the whole frame with glyphs
    let html = (o.headScrim ? '<div class="kv-scrim"></div>' : '') + `<h1 class="kv-h1 rv" style="--d:.3s">${o.h1 || 'Key visuals'}</h1>` + (o.tag ? `<p class="kv-tag rv" style="--d:.6s;font-size:${o.size || 44}px">${o.tag}</p>` : '');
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
  /* Logo guides, shared by "Drawn, not typed" (build) and "Previous and new" (compare).
     Units: the logo drawn 2000 wide. Measured from the logo files; the letter widths, the bowls and the stroke did not change. */
  const GEO = {
    now:  { top: 0, asc: 1,  x: 189, base: 636, desc: 810, h: 812, svg: () => LOGO },
    // the previous logo sits 7 units lower, so that both baselines match (the bowls then match too)
    prev: { top: 7, asc: 68, x: 187, base: 636, desc: 758, h: 752, dy: 7, svg: () => LOGO_PREV },
  };
  const BOWLS = [400, 852, 1575], BOWL_W = 424, STROKE = 61, P_STEM = 853, T_STEM = 1304;
  const G0 = { x: 410, y: 390, k: 0.55 };  // the logo 1100 px wide, as on the Figma slide
  const gy = v => G0.y + v * G0.k, gx = v => G0.x + v * G0.k;
  const pct = g => ({ asc: Math.round((g.x - g.asc) / (g.base - g.x) * 100), desc: Math.round((g.desc - g.base) / (g.base - g.x) * 100) });
  // the geometry of one version as CSS boxes (slide pixels)
  const parts = g => {
    const bowlH = (g.base - g.x) * G0.k, bw = BOWL_W * G0.k, sw = STROKE * G0.k;
    return {
      lines: { top: gy(g.top), asc: gy(g.asc), x: gy(g.x), base: gy(g.base), desc: gy(g.desc) },
      ovals: BOWLS.flatMap(b => [[gx(b), gy(g.x), bw, bowlH], [gx(b) + sw, gy(g.x) + sw, bw - 2 * sw, bowlH - 2 * sw]]),
      stems: [[gx(P_STEM), gy(g.x), gy(g.desc) - gy(g.x)], [gx(P_STEM + STROKE), gy(g.x), gy(g.desc) - gy(g.x)],
              [gx(T_STEM), gy(g.asc), gy(g.base) - gy(g.asc)], [gx(T_STEM + STROKE), gy(g.asc), gy(g.base) - gy(g.asc)]],
    };
  };
  const box = (x, y, w, h) => `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;

  /* build — "Drawn, not typed": the guide lines draw in, then the ovals and stems, then the logo (the new logo). */
  window.DECK_CUSTOM.build = (el) => {
    el.classList.add('bld');
    const g = GEO.now, P = parts(g), L = P.lines;
    const guides = (labels, ovals, stems, stroke) => {
      let h = '';
      labels.forEach(([t, y, side], i) => {
        h += `<div class="el lg-line b-line" style="top:${y.toFixed(1)}px;--d:${(.15 + i * .1).toFixed(2)}s"></div>`
           + `<p class="lg-lab rv${side ? ' ' + side : ''}" style="top:${(y - 23).toFixed(1)}px;--d:${(.15 + i * .1).toFixed(2)}s">${t}</p>`;
      });
      ovals.forEach((o, i) => { h += `<div class="el lg-oval b-oval" style="${box(...o)};--d:${(.75 + Math.floor(i / 2) * .08).toFixed(2)}s"></div>`; });
      stems.forEach((t, i) => { h += `<div class="el lg-stem b-stem" style="${box(t[0] - 0.75, t[1], 1.5, t[2])};--d:${(1.2 + i * .08).toFixed(2)}s"></div>`; });
      return h + `<p class="lg-stroke rv" style="left:${(stroke[0] - 4).toFixed(1)}px;top:${(stroke[1] - 36).toFixed(1)}px;--d:1.5s">${stroke[2]}</p>`;
    };
    // λ logo
    const A = guides([['λ top · Ascender', L.top], ['x-height', L.x], ['Baseline', L.base], ['Descender', L.desc]], P.ovals, P.stems, [gx(T_STEM), L.asc, 'stroke 19']);
    el.insertAdjacentHTML('beforeend', `<div class="lg-set lg-a">${A}</div>`
      + `<div class="el lg-logo b-logo" style="${box(G0.x, G0.y, 2000 * G0.k, g.h * G0.k)};--d:1.75s">${g.svg()}</div>`);
    setTimeout(inlineLogos, 0);  // after all slides are built
    return null;
  };

  /* compare — "Previous and new": the same guides for both versions of the logo, with a switch:
     Previous · New · Overlay (keys 1, 2, 3). The guide lines move between the two sets of metrics.
     On entry the slide shows the previous logo, then changes to the new one. */
  window.DECK_CUSTOM.compare = (el) => {
    el.classList.add('cmp');
    const A = GEO.prev, B = GEO.now, pa = pct(A), pb = pct(B);
    const lines = [['top', 'λ top', 'l'], ['asc', 'Ascender', 'r'], ['x', 'x-height', 'l'], ['base', 'Baseline', 'l'], ['desc', 'Descender', 'r']];
    let h = `<img class="still-img" src="media/s/263-19391-0.webp" alt=""><p class="sec-num rv"><b>01</b>Logo</p><div class="sec-line" style="top:160px"></div><div class="sec-line" style="top:960px"></div>`
      + `<div class="sec-logo rv">${LOGO}</div>`
      + `<p class="sec-head rv" style="--d:.1s">Previous and new</p>`
      + `<p class="cmp-lead rv" style="--d:.2s">The letter widths, the x-height and the stroke stay the same. The&nbsp;t&nbsp;now rises to the top of&nbsp;λ, and the descenders of λ and p go deeper.</p>`
      + '<p class="sec-foot">Lepto · Visual identity</p>';
    // ghost lines: the previous ascender and descender, shown in the overlay
    ['asc', 'desc'].forEach(k => { h += `<div class="cmp-ghost" style="top:${gy(A[k]).toFixed(1)}px"></div>`; });
    lines.forEach(([k, t, side]) => {
      const val = k === 'asc' || k === 'desc' ? `<span class="cmp-val" data-k="${k}"></span>` : '';
      h += `<div class="lg-line cmp-l" data-k="${k}"></div><p class="lg-lab cmp-lab ${side}" data-k="${k}">${t}${val}</p>`;
    });
    const logo = (g, cls) => `<div class="lg-logo cmp-logo ${cls}" style="${box(G0.x, G0.y + (g.dy || 0) * G0.k, 2000 * G0.k, g.h * G0.k)}">${g.svg()}</div>`;
    h += logo(A, 'is-prev') + logo(B, 'is-now') + logo(B, 'is-outline');
    h += `<div class="cmp-switch" data-interactive role="radiogroup" aria-label="Logo version">`
      + [['prev', 'Previous'], ['now', 'New'], ['over', 'Overlay']].map(([m, t], i) => `<button type="button" role="radio" data-m="${m}"><b>${i + 1}</b>${t}</button>`).join('')
      + `</div>`;
    el.insertAdjacentHTML('beforeend', h);
    // the overlay draws the new logo as an outline
    el.querySelector('.is-outline path').setAttribute('fill', 'none');
    el.querySelector('.is-outline path').setAttribute('stroke', '#fff');
    el.querySelector('.is-outline path').setAttribute('stroke-width', '3.6');  // 2 px on the slide (1 unit = .55 px)
    const val = { asc: [pa.asc, pb.asc], desc: [pa.desc, pb.desc] };
    let mode = '', timer = 0;
    const set = m => {
      mode = m; el.dataset.mode = m;
      const g = m === 'prev' ? A : B;
      lines.forEach(([k]) => {
        const y = gy(g[k]);
        el.querySelector(`.cmp-l[data-k="${k}"]`).style.top = y.toFixed(1) + 'px';
        el.querySelector(`.cmp-lab[data-k="${k}"]`).style.top = (y - 23).toFixed(1) + 'px';
      });
      el.querySelectorAll('.cmp-val').forEach(n => { const [a, b] = val[n.dataset.k]; n.textContent = m === 'prev' ? `${a} % of x-height` : m === 'now' ? `${b} % of x-height` : `${a} → ${b} % of x-height`; });
      el.querySelectorAll('.cmp-switch button').forEach(b => b.setAttribute('aria-checked', b.dataset.m === m));
    };
    el.querySelectorAll('.cmp-switch button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); clearTimeout(timer); set(b.dataset.m); b.blur(); }));
    set('prev');
    return {
      enter() { clearTimeout(timer); el.classList.add('no-anim'); set('prev'); void el.offsetWidth; el.classList.remove('no-anim'); timer = setTimeout(() => set('now'), 1600); },
      leave() { clearTimeout(timer); },
      key(e) { const m = { 1: 'prev', 2: 'now', 3: 'over' }[e.key]; if (!m) return false; clearTimeout(timer); set(m); return true; },
    };
  };

  /* logo colours — the λ logo is Lepto blue (#31B1E7) on dark and on white grounds, and white on dark blue (#0F7BB5). Figma slides show the logo as <img>: draw it as inline SVG in the colour of its ground. */
  const PHOTO_FILL = { 'lepto.svg': '#31B1E7', 'lepto-f2.svg': '#31B1E7', 'lepto-blue.svg': '#31B1E7' };
  function inlineLogos() {
    document.querySelectorAll('.slide img').forEach(img => {
      const m = (img.getAttribute('src') || img.dataset.src || '').match(/media\/logo\/(lepto(?:-f2|-blue)?\.svg)$/);
      if (!m) return;
      const sid = (img.closest('.slide') || {}).dataset?.id;
      // "Logo on white, blue and navy": the top right panel is dark blue
      const onBlue = sid === '263:19473' && parseFloat(img.style.top) < 540 && parseFloat(img.style.left) > 960;
      const d = document.createElement('div');
      d.className = img.className; d.setAttribute('style', img.getAttribute('style') || ''); d.classList.add('logo-host');
      d.innerHTML = LOGO.replace('fill="#31B1E7"', `fill="${onBlue ? '#fff' : PHOTO_FILL[m[1]]}"`);
      img.replaceWith(d);
    });
  }

  /* typefaces — the brand font is Arial. "Typefaces" shows Arial in the left column (two weights: Regular, Bold)
     and hides the second column. "Type scale" names Arial. The CSS above sets all type on the slides in Arial. */
  const texts = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const a = []; while (w.nextNode()) a.push(w.currentNode); return a; };
  const leftOf = n => { const e = n.parentElement.closest('.el'); return e ? parseFloat(e.style.left) : 0; };
  const TYPEFACES = { 'Kumbh Sans': 'Arial', 'Light': 'Regular', 'Regular': 'Bold', 'Medium': '', 'Headlines in Medium, display and big numbers': 'Brand font: headlines, text and data' };
  const SCALE = t => t.replace(/Kumbh Sans Medium|Inter Medium|Inter Regular/g, 'Arial Regular');
  function applyFont() {
    document.querySelectorAll('.slide[data-id="230:458"], .slide[data-id="230:484"]').forEach(s => {
      if (s.dataset.font) return;
      s.dataset.font = 'arial';
      const tf = s.dataset.id === '230:458';
      if (!tf) { texts(s).forEach(n => { n.nodeValue = SCALE(n.nodeValue); }); return; }
      s.querySelectorAll('.el').forEach(e => { const x = parseFloat(e.style.left), y = parseFloat(e.style.top); if (x > 900 && y > 200 && y < 900) e.style.display = 'none'; });
      texts(s).forEach(n => {
        if (leftOf(n) > 900 || !(n.nodeValue in TYPEFACES)) return;
        if (n.nodeValue === 'Regular') n.parentElement.closest('.el').classList.add('f-bold');
        n.nodeValue = TYPEFACES[n.nodeValue];
      });
      // "Bold" follows "Regular" with the same gap as the Figma labels
      const row = [...s.querySelectorAll('.el.t')].filter(e => parseFloat(e.style.top) > 650 && parseFloat(e.style.top) < 680 && parseFloat(e.style.left) < 900)
        .sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left));
      if (row.length === 3) {
        const [a, b] = row, r = document.createRange(); r.selectNodeContents(a);
        const k = a.getBoundingClientRect().width / a.offsetWidth || 1;  // the stage is scaled; the text width in slide pixels
        b.style.left = (parseFloat(a.style.left) + r.getBoundingClientRect().width / k + 30).toFixed(1) + 'px';
      }
    });
  }
  window.DECK_CUSTOM.typefaces = () => { setTimeout(applyFont, 0); return null; };  // after all slides are built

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
      + t(145, 341, 640, 'font:400 62.46px/1.1 Arial,sans-serif;letter-spacing:-.03em', 'Need a custom THz\ncomponent?')
      + t(145, 605, 438, 'font:400 22.82px/1.4 Arial,sans-serif;color:rgba(255,255,255,.75)', 'Band-pass filters, polarizers and diffraction gratings, built to your specs.')
      + '<div class="s-btn">Get a quote</div>'
      + `<div style="position:absolute;left:144px;top:883px;width:145px">${LOGO}</div>`
      + t(145, 989, 456, 'font:400 21.62px/1.4 Arial,sans-serif;color:rgba(255,255,255,.75)', 'Advanced terahertz devices for telecom, space, imaging, sensing, and next-generation communication systems.')
      + col(720, 'COMPANY', ['About', 'News', 'Career', 'Contact'])
      + col(949, 'TECHNOLOGY', ['Products', 'Technology', 'Applications'])
      + col(1213, 'CONTACT', ['info@lepto.ch', 'Überlandstrasse 129', 'CH-8600 Dübendorf, Zurich', 'LinkedIn'])
      + t(144, 1268, 0, 'font:400 18px/1.4 Arial,sans-serif;color:rgba(255,255,255,.6);white-space:pre', 'Empa spin-off   ·   Supported by ESA BIC Switzerland   ·   Member of Space Innovation   ·   Member of esa-star')
      + t(144, 1378, 0, 'font:400 16.8px/1.4 Arial,sans-serif;color:rgba(255,255,255,.5)', '© 2026 Lepto AG. All rights reserved.')
      + t(1213, 1378, 0, 'font:400 16.8px/1.4 Arial,sans-serif;color:rgba(255,255,255,.5);white-space:pre', 'Privacy policy      Cookies policy      Imprint');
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
      + '<p class="sec-foot">Lepto · Visual identity</p>'
      + (o.files || []).map(f => filePill(...f)).join(''));  // file downloads, e.g. the pitch deck as PPT
    return null;
  };

  /* opening and thanks — the first and the last slide drawn in code: the live star field from the Lepto Visuals Generator
     (scenes/starfield-dark.html) over the horizon glow. The stars fade out where the glow starts. The header has the logo;
     the footer has three cells (left, centre, right). */
  const spaceSlide = (el, o, foot) => {
    el.classList.add('op');
    el.insertAdjacentHTML('beforeend', '<div class="op-ground"></div>');
    const fx = live(el, 'scenes/starfield-dark.html', [0, 0, 1920, 1080], { title: 'Star field scene' });
    el.insertAdjacentHTML('beforeend', '<div class="op-scrim"></div>'
      + `<div class="op-logo rv">${LOGO}</div>`
      + '<div class="sec-line" style="top:160px"></div><div class="sec-line" style="top:944px"></div>'
      + `<p class="op-head rv${o.big ? ' big' : ''}" style="--d:.2s">${o.head || ''}</p>`
      + (o.sub ? `<p class="op-sub rv" style="--d:.3s">${o.sub}</p>` : '')
      + `<p class="op-foot rv" style="--d:.4s">${foot.map((t, i) => `<span>${i === 2 ? `<b>${t || ''}</b>` : (t || '')}</span>`).join('')}</p>`);
    return fx;
  };
  window.DECK_CUSTOM.opening = (el, d) => { const o = d.data || {}; return spaceSlide(el, o, [o.credits, o.date, o.version]); };
  window.DECK_CUSTOM.thanks = (el, d) => { const o = d.data || {}; return spaceSlide(el, { ...o, big: true }, o.foot || ['', '', '']); };

  /* toc — the contents after the opening: the sections with their first slide number (a click opens that slide), and a
     short message from the design team on the right. Each item names the id of the first slide of its section, so the
     numbers stay correct when slides move. */
  window.DECK_CUSTOM.toc = (el, d) => {
    const o = d.data || {}, items = o.items || [];
    el.insertAdjacentHTML('beforeend', `<p class="sec-num rv"><b>${o.num || '00'}</b>${o.name || 'Contents'}</p>`
      + '<div class="sec-line" style="top:160px"></div><div class="sec-line" style="top:960px"></div>'
      + `<div class="sec-logo rv">${LOGO}</div>`
      + `<p class="sec-head rv" style="--d:.15s">${o.head || ''}</p>`
      + `<ol class="toc rv" style="--d:.25s" data-interactive>${items.map(it => `<li><a href="#" data-to="${it[2]}"><b>${it[0]}</b><span>${it[1]}</span><i></i></a></li>`).join('')}</ol>`
      + `<div class="toc-note rv" style="--d:.35s"><p class="toc-label">${o.noteLabel || ''}</p>${(o.note || []).map(t => `<p>${t}</p>`).join('')}</div>`
      + '<p class="sec-foot">Lepto · Visual identity</p>');
    const slides = () => [...document.querySelectorAll('#frame > section.slide')];
    const numberOf = id => slides().findIndex(x => x.dataset.id === id) + 1;
    const fill = () => el.querySelectorAll('.toc a').forEach(a => { const n = numberOf(a.dataset.to); a.querySelector('i').textContent = n > 0 ? String(n).padStart(2, '0') : ''; });
    setTimeout(fill, 0);
    el.querySelectorAll('.toc a').forEach(a => a.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const n = numberOf(a.dataset.to); if (n > 0) location.hash = '#' + n;
      setTimeout(() => a.blur(), 0);
    }));
    return { enter: fill, leave() {} };
  };

  /* palette — "Brand colors": the brand colors as a sphere of light that rises from the bottom edge, as on the horizon
     slides. White is the core; each ring is one color, and its area follows the share of a typical page.
     Black is the ground (the other half of the page). Lepto blue is the main color: the readout on its band names it.
     Point at a ring: the readout moves onto that band (name, hex, share) and the other rings darken. Click a ring to copy its hex code. */
  const PAL = [['Deep space', '#020833', 20, '#fff'], ['Dark blue', '#0F7BB5', 8, '#fff'], ['Lepto blue', '#31B1E7', 12, '#020833'],
    ['Pale blue', '#86D2FB', 5, '#020833'], ['Ice', '#E6F6FF', 3, '#020833'], ['White', '#FFFFFF', 2, '#020833']];
  const PAL_MAIN = 2;  // Lepto blue
  window.DECK_CUSTOM.palette = (el) => {
    el.classList.add('pal');
    const R = 720, total = PAL.reduce((t, c) => t + c[2], 0);
    let left = total, h = '<p class="sec-num rv"><b>02</b>Color</p><div class="sec-line" style="top:160px"></div>'
      + `<div class="sec-logo rv">${LOGO}</div><p class="sec-head rv" style="--d:.1s">Brand colors</p>`
      + '<p class="pal-read" style="--d:1.6s"><em></em><b style="font-weight:400"></b><span></span></p>';
    const radii = PAL.map(([, , p]) => { const r = R * Math.sqrt(left / total); left -= p; return r; });
    PAL.forEach(([, c, p, ink], i) => {
      const r = radii[i], rIn = radii[i + 1] || 0, cx = i === PAL.length - 1 ? 960 : 960 - (r + rIn) / 2;
      h += `<div class="pal-ring" data-i="${i}" data-interactive style="width:${(2 * r).toFixed(1)}px;height:${(2 * r).toFixed(1)}px;background:${c};--d:${(.3 + i * .12).toFixed(2)}s"></div>`
        + `<p class="pal-tag rv" data-i="${i}" style="left:${cx.toFixed(1)}px;transform:translateX(-50%);color:${ink};--d:${(1.2 + i * .08).toFixed(2)}s">${p} %<span>${c}</span></p>`;
    });
    h += '<p class="pal-tag rv" style="left:120px;text-align:left;color:#fff;--d:1.1s">50 %<span>#000000</span></p>';
    el.insertAdjacentHTML('beforeend', h);
    const read = el.querySelector('.pal-read');
    // the readout moves to the middle of the band of its color (the core: a little above the bottom edge)
    const show = (i, note) => {
      const up = picked === null ? 1 : 1.06, down = picked === null ? 1 : .94;  // the ring scales (see the CSS)
      const [name, c, p, ink] = PAL[i], mid = i === PAL.length - 1 ? radii[i] * up * .55 : (radii[i] * up + radii[i + 1] * down) / 2;
      read.querySelector('em').textContent = i === PAL_MAIN ? 'Main color' : '';
      read.querySelector('b').textContent = name;
      read.querySelector('span').textContent = note || `${c}  ·  ${p} %`;
      read.style.top = (1080 - mid).toFixed(1) + 'px'; read.style.color = ink;
    };
    let picked = null, ready = 0;
    const pick = i => {
      picked = i;
      el.classList.toggle('pick', i !== null);
      el.querySelectorAll('.pal-ring, .pal-tag[data-i]').forEach(n => n.classList.toggle('on', i !== null && +n.dataset.i === i));
      show(i === null ? PAL_MAIN : i);
    };
    el.querySelectorAll('.pal-ring').forEach(n => {
      n.addEventListener('mouseenter', () => pick(+n.dataset.i));
      n.addEventListener('mouseleave', () => pick(null));
      n.addEventListener('click', e => {
        e.stopPropagation();
        const i = +n.dataset.i;
        try { navigator.clipboard.writeText(PAL[i][1]).then(() => show(i, `${PAL[i][1]} copied`)).catch(() => {}); } catch (err) {}
      });
    });
    show(PAL_MAIN);
    return {
      enter() { pick(null); clearTimeout(ready); ready = setTimeout(() => el.classList.add('ready'), 2400); },  // after the rings grow in
      leave() { clearTimeout(ready); el.classList.remove('ready'); pick(null); },
    };
  };

  /* logocolors — "Logo colors": the logo is Lepto blue on white and on black */
  window.DECK_CUSTOM.logocolors = (el) => {
    const half = (x, bg, c, ink, name, d) => `<div class="lc-half" style="left:${x}px;background:${bg}"></div>`
      + `<div class="lc-logo rv" style="left:${x + 200}px;--d:${d}s">${LOGO.replace('fill="#31B1E7"', `fill="${c}"`)}</div>`
      + `<p class="lc-tag rv" style="left:${x + 120}px;color:${ink};--d:${d + .3}s">${name}<span>${c}</span></p>`;
    el.insertAdjacentHTML('beforeend', half(0, '#FFFFFF', '#31B1E7', '#020833', 'Lepto blue', .2) + half(960, '#000000', '#31B1E7', '#fff', 'Lepto blue', .35)
      + dlPill(480, 780, '#31B1E7', 'light', .6) + dlPill(1440, 780, '#31B1E7', 'dark', .75));
    wireDl(el);
    return null;
  };

  /* logo download — the logo as a file in the colour shown on the slide:
     SVG (2000 x 812) or transparent PNG (4000 x 1624). The files are made in the browser, so the download also works from file://. */
  const DL_NAME = { '#31B1E7': 'blue', '#fff': 'white' };
  const logoFile = c => LOGO.replace(' data-logo="1"', '').replace('viewBox=', 'width="2000" height="812" viewBox=').replace('fill="#31B1E7"', `fill="${c}"`);
  const save = (blob, name) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  async function downloadLogo(c, type) {
    const name = 'lepto-logo-' + (DL_NAME[c] || 'logo'), svg = new Blob([logoFile(c)], { type: 'image/svg+xml' });
    if (type === 'svg') return save(svg, name + '.svg');
    const url = URL.createObjectURL(svg), img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    const cv = document.createElement('canvas'); cv.width = 4000; cv.height = 1624;
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
    cv.toBlob(b => save(b, name + '.png'), 'image/png');
  }
  // x = the centre of the pill, y = its top; ground "dark" (white text) or "light" (deep space text)
  function dlPill(x, y, c, ground = 'dark', d = .6) {
    const what = `the Lepto logo in ${DL_NAME[c] === 'white' ? 'white' : 'Lepto blue'}`;
    return `<div class="ldl ${ground} rv" data-interactive data-c="${c}" style="left:${x}px;top:${y}px;--d:${d}s">`
      + `<span>Download</span><button type="button" data-t="svg" aria-label="Download ${what} as SVG">SVG</button>`
      + `<button type="button" data-t="png" aria-label="Download ${what} as PNG">PNG</button></div>`;
  }
  function wireDl(el) {
    el.querySelectorAll('.ldl button').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); downloadLogo(b.closest('.ldl').dataset.c, b.dataset.t).catch(err => console.error('logo download', err)); b.blur();
    }));
  }
  /* logodl — download pills on a Figma logo slide: data.pills = [[x, y, colour, ground], …] */
  const filePill = (x, y, href, ground = 'dark', label = 'Download', btn = 'File', d = .7) =>
    `<div class="ldl ${ground} rv" data-interactive style="left:${x}px;top:${y}px;--d:${d}s"><span>${label}</span><a class="ldl-a" href="${href}" download>${btn}</a></div>`;
  window.DECK_CUSTOM.logodl = (el, d) => {
    el.insertAdjacentHTML('beforeend', ((d.data || {}).pills || []).map(p => dlPill(...p)).join('')
      + ((d.data || {}).files || []).map(f => filePill(...f)).join(''));
    el.querySelectorAll('.ldl-a').forEach(a => a.addEventListener('click', e => { e.stopPropagation(); setTimeout(() => a.blur(), 0); }));
    wireDl(el);
    return null;
  };

  /* cards — square business cards (Brand in use), 50 x 50 mm, in four combinations: White · White, Dark · Dark, White · Dark,
     Dark · White. Front: the logo, "Lepto AG", the name, the role and the contacts. Back: the blue logo on white, or the white logo
     on the horizon gradient; "Lambda field" adds the lambda field from the generator (stopped on one frame, a still picture). People type their own details in the fields, and "Download for print"
     makes a PDF: front and back, 50 x 50 mm plus 3 mm bleed, 600 dpi. The PDF is made in the browser, so it works from file:// too. */
  const BC = { trim: 50, bleed: 3, dpi: 600 };
  const BC_FIELDS = [['company', 'Company'], ['name', 'Name'], ['role', 'Role'], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'], ['web', 'Website'], ['slogan', 'Slogan']];
  const BC_FRONT = {
    light: { bg: '#ffffff', logo: '#31B1E7', ink: '#000000', soft: 'rgba(0,0,0,.6)', web: '#31B1E7', name: '#31B1E7' },  // the name and the website in Lepto blue, the other type in black
    dark:  { bg: '#05070D', logo: '#31B1E7', ink: '#ffffff', soft: 'rgba(255,255,255,.62)', web: '#31B1E7', name: '#31B1E7' },
  };
  // the horizon gradient on a square card (600 units): the glow at the bottom edge
  const BC_GROUND = 'radial-gradient(1833px 856px at 50% 1071px,#86D2FB 0%,#002042 76%,#000 98.6%)';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // card layout, in units of the 600-unit card (the same numbers draw the preview and the print file)
  const BC_L = { pad: 56, logoW: 150, co: { top: 64, fs: 26, lh: 32 }, name: { top: 250, fs: 40, lh: 46 }, role: { top: 304, fs: 26, lh: 32 }, info: { bottom: 50, fs: 26, lh: 40 } };
  const sloganLines = v => (v.slogan || '').split('\n').map(t => t.trim()).filter(Boolean);
  const BC_SLOGAN = { pad: 56, fs: 22, lh: 28 };
  const infoLines = v => [v.email, v.phone, v.address, v.web].map(t => (t || '').trim()).filter(Boolean);

  // print: draw one side on a canvas (600 dpi, with bleed)
  const svgImage = (svg, w, h) => new Promise((res, rej) => {
    const img = new Image(); img.onload = () => res(img); img.onerror = rej;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(' data-logo="1"', '').replace('viewBox=', `width="${w}" height="${h}" viewBox=`));
  });
  async function bcSide(side, v, front, back, sceneCanvas) {
    const px = mm => Math.round(mm / 25.4 * BC.dpi);
    const full = px(BC.trim + 2 * BC.bleed), b = px(BC.bleed), k = px(BC.trim) / 600;
    const cv = document.createElement('canvas'); cv.width = cv.height = full;
    const g = cv.getContext('2d');
    const at = (x, y) => [b + x * k, b + y * k];
    const text = (t, x, top, st, color, align = 'left') => {   // CSS line box -> canvas baseline (Arial ascent .905, descent .212)
      g.font = `${st.fs * k}px Arial, Helvetica, sans-serif`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'alphabetic';
      const base = top + (st.lh - 1.117 * st.fs) / 2 + .905 * st.fs;
      g.fillText(t, ...at(x, base));
    };
    if (side === 'front') {
      const c = BC_FRONT[front];
      g.fillStyle = c.bg; g.fillRect(0, 0, full, full);
      const lw = BC_L.logoW * k, img = await svgImage(LOGO.replace('fill="#31B1E7"', `fill="${c.logo}"`), Math.round(lw), Math.round(lw * 812 / 2000));
      g.drawImage(img, ...at(BC_L.pad, BC_L.pad), lw, lw * 812 / 2000);
      text(v.company || '', 600 - BC_L.pad, BC_L.co.top, BC_L.co, c.soft, 'right');
      text(v.name || '', BC_L.pad, BC_L.name.top, BC_L.name, c.name);
      text(v.role || '', BC_L.pad, BC_L.role.top, BC_L.role, c.soft);
      const lines = infoLines(v), top0 = 600 - BC_L.info.bottom - lines.length * BC_L.info.lh;
      lines.forEach((t, i) => text(t, BC_L.pad, top0 + i * BC_L.info.lh, BC_L.info, t === (v.web || '').trim() ? c.web : c.ink));
    } else {
      if (back === 'white') {
        g.fillStyle = '#fff'; g.fillRect(0, 0, full, full);
      } else if (back === 'field' && sceneCanvas) {
        // the card shows the scene region x 232..832, y 0..600 (scene drawn at 1344 x 756); the bleed takes a little more around it
        const r = sceneCanvas.width / 1344, e = BC.bleed / BC.trim * 600;
        g.fillStyle = '#000'; g.fillRect(0, 0, full, full);
        g.drawImage(sceneCanvas, (232 - e) * r, 0, (600 + 2 * e) * r, (600 + 2 * e) * r, 0, 0, full, full);
      } else {
        g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, full, full);
        const [cx, cy] = at(300, 1071), rx = 1833 * k, ry = 856 * k;
        g.translate(cx, cy); g.scale(1, ry / rx);
        const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
        gr.addColorStop(0, '#86D2FB'); gr.addColorStop(.76, '#002042'); gr.addColorStop(.986, '#000');
        g.fillStyle = gr; g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore();
      }
      const field = back === 'field', lw = (field ? 180 : 300) * k, lh = lw * 812 / 2000;
      const img = await svgImage(LOGO.replace('fill="#31B1E7"', `fill="${back === 'white' ? '#31B1E7' : '#fff'}"`), Math.round(lw), Math.round(lh));
      const [x, y] = field ? at(BC_L.pad, 600 - BC_L.pad - 180 * 812 / 2000) : at(300 - 150, 300 - 150 * 812 / 2000);
      g.drawImage(img, x, y, lw, lh);
      const sl = sloganLines(v), P = BC_SLOGAN.pad, ink = back === 'white' ? 'rgba(0,0,0,.6)' : 'rgba(255,255,255,.78)';
      const top0 = field ? P : 600 - P - sl.length * BC_SLOGAN.lh;
      sl.forEach((t, i) => text(t, field ? P : 300, top0 + i * BC_SLOGAN.lh, BC_SLOGAN, ink, field ? 'left' : 'center'));
    }
    return cv;
  }
  // a small PDF writer: one full-page JPEG per page, with TrimBox and BleedBox
  async function bcPdf(canvases) {
    const pt = mm => +(mm / 25.4 * 72).toFixed(3), W = pt(BC.trim + 2 * BC.bleed), B = pt(BC.bleed), T = pt(BC.trim + BC.bleed);
    const jpgs = await Promise.all(canvases.map(cv => new Promise(r => cv.toBlob(bl => bl.arrayBuffer().then(a => r(new Uint8Array(a))), 'image/jpeg', .95))));
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const put = x => { const u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n`); body(); put('\nendobj\n'); };
    put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const kids = canvases.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
    obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
    obj(2, () => put(`<< /Type /Pages /Kids [${kids}] /Count ${canvases.length} >>`));
    canvases.forEach((cv, i) => {
      const n = 3 + i * 3, content = `q ${W} 0 0 ${W} 0 0 cm /Im0 Do Q`;
      obj(n, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${W}] /BleedBox [0 0 ${W} ${W}] /TrimBox [${B} ${B} ${T} ${T}] /Resources << /XObject << /Im0 ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`));
      obj(n + 1, () => put(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
      obj(n + 2, () => { put(`<< /Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgs[i].length} >>\nstream\n`); put(jpgs[i]); put('\nendstream'); });
    });
    const size = 3 + canvases.length * 3, xref = len;
    put(`xref\n0 ${size}\n0000000000 65535 f \n` + offs.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join(''));
    put(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  window.DECK_CUSTOM.cards = (el, d) => {
    const o = d.data || {}, v = Object.assign({}, o.fields || {});
    // four combinations of front and back: white or dark each. The dark back shows the logo on the horizon gradient,
    // or, with "Lambda field" on, the still lambda field with the logo.
    let front = 'light', tone = 'white', field = false;
    const backMode = () => tone === 'white' ? 'white' : field ? 'field' : 'logo';
    el.classList.add('static', 'bcard');
    const K = .8, X0 = 170, Y0 = 280, FX = X0 + 560, BX = FX + 480 + 60;  // form 440 wide, then the two cards (600 units at 80 %)
    const sw = (key, opts, cur) => `<div class="bc-sw" data-key="${key}">${opts.map(([m, t]) => `<button type="button" data-m="${m}" aria-pressed="${m === cur}">${t}</button>`).join('')}</div>`;
    el.insertAdjacentHTML('beforeend',
      `<form class="bc-form" data-interactive style="left:${X0}px;top:${Y0}px" autocomplete="off">`
      + BC_FIELDS.map(([k, t]) => `<label><span>${t}</span>${k === 'slogan' ? `<textarea name="${k}" rows="2" spellcheck="false">${esc(v[k] || '')}</textarea>` : `<input name="${k}" value="${esc(v[k] || '')}" spellcheck="false">`}</label>`).join('')
      + `</form>`
      + `<div class="bc bc-front light" style="left:${FX}px;top:${Y0}px;transform:scale(${K})"><div class="bc-flogo"></div><p class="bc-co"></p>`
      + `<p class="bc-name"></p><p class="bc-role"></p><p class="bc-info"></p></div>`
      + `<div class="bc bc-back field" style="left:${BX}px;top:${Y0}px;transform:scale(${K})"><div class="bc-ground"></div><div class="bc-logo">${LOGO.replace('fill="#31B1E7"', 'fill="#fff"')}</div><p class="bc-slogan"></p></div>`
      // a White / Dark switch above each side; the dark back can carry the lambda field
      + `<div class="bc-ctl" data-interactive style="left:${FX + 240}px;top:${Y0 - 64}px"><b>Front</b>${sw('front', [['light', 'White'], ['dark', 'Dark']], front)}</div>`
      + `<div class="bc-ctl" data-interactive style="left:${BX + 240}px;top:${Y0 - 64}px"><b>Back</b>${sw('tone', [['white', 'White'], ['dark', 'Dark']], tone)}`
      + `<b>Lambda field</b>${sw('field', [['on', 'On'], ['off', 'Off']], 'off')}</div>`
      // the print download (the two sides as selected), centred under the cards
      + `<button type="button" class="bc-dl" data-interactive style="left:${(FX + BX + 480) / 2}px;top:${Y0 + 560}px"><b>Download for print</b><small>PDF · ${BC.trim} × ${BC.trim} mm + ${BC.bleed} mm bleed</small></button>`);
    const $f = el.querySelector('.bc-front'), $b = el.querySelector('.bc-back');
    $b.querySelector('.bc-ground').style.background = BC_GROUND;
    const draw = () => {
      const c = BC_FRONT[front];
      $f.className = 'bc bc-front ' + front;
      $f.querySelector('.bc-flogo').innerHTML = LOGO.replace('fill="#31B1E7"', `fill="${c.logo}"`);
      $f.querySelector('.bc-co').textContent = v.company || '';
      $f.querySelector('.bc-name').textContent = v.name || '';
      $f.querySelector('.bc-role').textContent = v.role || '';
      $f.querySelector('.bc-info').innerHTML = infoLines(v).map(t => `<span${t === (v.web || '').trim() ? ' class="bc-web"' : ''}>${esc(t)}</span>`).join('');
      $b.className = 'bc bc-back ' + backMode();
      $b.querySelector('.bc-logo').innerHTML = LOGO.replace('fill="#31B1E7"', `fill="${tone === 'white' ? '#31B1E7' : '#fff'}"`);
      $b.querySelector('.bc-slogan').textContent = sloganLines(v).join('\n');
      el.querySelector('.bc-sw[data-key="field"]').classList.toggle('off', tone === 'white');
    };
    el.querySelectorAll('.bc-form input, .bc-form textarea').forEach(i => i.addEventListener('input', () => { v[i.name] = i.value; draw(); }));
    el.querySelectorAll('.bc-sw button').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); const key = b.parentNode.dataset.key;
      if (key === 'front') front = b.dataset.m; else if (key === 'tone') tone = b.dataset.m; else field = b.dataset.m === 'on';
      b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); b.blur(); draw();
    }));
    const dl = el.querySelector('.bc-dl');
    dl.addEventListener('click', async e => {
      e.stopPropagation(); dl.disabled = true; dl.classList.add('busy');
      try {
        const back = backMode(), box = $b.querySelector('.gen-box'), sc = back === 'field' && box && box._still ? box._still() : null;  // a 2D copy of the still scene
        const pages = [await bcSide('front', v, front, back), await bcSide('back', v, front, back, sc)];
        const name = ((v.name || 'card').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'card');
        save(await bcPdf(pages), `lepto-business-card-${name}.pdf`);
      } catch (err) { console.error('business card PDF', err); }
      dl.disabled = false; dl.classList.remove('busy'); dl.blur();
    });
    draw();
    // the scene draws for a 16:9 screen: show it at 1344 x 756 (70 % of the slide), the lambda in the right half; the card crops it
    return live(el, 'scenes/' + (o.scene || 'lambda') + '.html', [-232, 0, 1344, 756], { parent: $b, title: d.title, freeze: 1800 });
  };

  /* still — a still picture with captions; nothing moves */
  /* still — a still picture with captions. Options: "srcHelv", the picture with the type in Helvetica (the deck shows it, close to Arial);
     "size" [w, h] of the picture and "locks", the logo with the claim drawn live on the picture (picture pixels):
     { x, y, w (logo width), c (logo colour), cc (claim colour), dc (divider colour) }. The claim is live text, so it follows the font switch. */
  const lockup = l => {
    const w = l.w;
    return `<div class="lk-logo" data-anchor="fit" style="left:${l.x}px;top:${l.y}px;width:${w}px">${LOGO.replace('fill="#31B1E7"', `fill="${l.c || '#31B1E7'}"`)}</div>`
      + `<div class="lk-div" style="left:${(l.x + 1.165 * w).toFixed(1)}px;top:${(l.y + .04 * w).toFixed(1)}px;height:${(.29 * w).toFixed(1)}px;background:${l.dc || 'rgba(255,255,255,.2)'}"></div>`
      + `<p class="lk-claim" style="left:${(l.x + 1.333 * w).toFixed(1)}px;top:${(l.y + .03 * w).toFixed(1)}px;font-size:${(.064 * w).toFixed(2)}px;line-height:${(.096 * w).toFixed(2)}px;color:${l.cc || '#fff'}">Powering<br>6G communication<br>in space and on Earth</p>`;
  };
  window.DECK_CUSTOM.still = (el, d) => {
    const o = d.data || {};
    el.classList.add('static');
    if (o.fabric) el.classList.add('fabric');  // a print on fabric: a little softer
    let h = `<img class="still-img${o.contain ? ' contain' : ''}" src="${o.srcHelv || o.src}" alt="">`;
    if (o.size && o.locks) {
      const [W, H] = o.size, k = o.contain ? Math.min(1920 / W, 1080 / H) : Math.max(1920 / W, 1080 / H);
      h += `<div class="mock" style="left:${((1920 - W * k) / 2).toFixed(1)}px;top:${((1080 - H * k) / 2).toFixed(1)}px;width:${W}px;height:${H}px;transform:scale(${k.toFixed(5)})">${o.locks.map(lockup).join('')}</div>`;
    }
    h += (o.caps || []).map(c => `<p class="still-cap${c.center ? ' center' : ''}" style="left:${c.x}px;top:${c.y}px">${c.t}<span>${c.s || ''}</span></p>`).join('');
    el.insertAdjacentHTML('beforeend', h);
    return null;
  };
})();
