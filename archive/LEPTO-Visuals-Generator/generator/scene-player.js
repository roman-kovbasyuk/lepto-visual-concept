// The preset id is also the URL fragment selector. A one-scene file needs no fragment.
(()=>{
  const presets=JSON.parse(document.getElementById('lepto-presets').textContent);
  const query=new URLSearchParams(location.hash.slice(1));
  const requested=query.get('shape')==='field'?'field.'+(query.get('variant')||'lambda'):query.get('shape');
  const key=Object.hasOwn(presets,requested)?requested:Object.keys(presets)[0];
  const {name,settings}=presets[key];
  const field=key.startsWith('field.'),variant=field?key.slice(6):'';
  const params={...settings,shape:field?'field':key==='satellite-reversed'?'satellite':key,
    variant,reverse:key==='satellite-reversed',fieldSettings:field?{[variant]:settings.field}:{}};
  params.colorMode=fillMode(params.colorMode);params.palette=leptoPalette.slice();
  const stage=document.getElementById('stage');
  stage.dataset.shape=params.shape;document.title=name+' · LEPTO';
  stage.style.background=params.backgroundMode==='solid'?params.solidBackground:
    'radial-gradient(ellipse 79% 66.5% at 54% 122% in srgb,'+params.backgrounds.bottom+' 33%,'+params.backgrounds.middle+' 75%,'+params.backgrounds.top+' 100%)';
  const art=createLeptoArtwork(params);
  art.start(()=>import('lepto/three'));
  let last=null,frame=0;
  function tick(now){
    if(last!==null){art.advance(Math.min(.1,(now-last)/1000)*params.speed);art.draw();}
    last=now;frame=requestAnimationFrame(tick);
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function playback(){
    cancelAnimationFrame(frame);last=null;
    if(!document.hidden&&!reduced.matches&&params.speed>0)frame=requestAnimationFrame(tick);
  }
  reduced.addEventListener('change',playback);document.addEventListener('visibilitychange',playback);playback();
  if(Object.keys(presets).length>1)window.addEventListener('hashchange',()=>location.reload());
})();
