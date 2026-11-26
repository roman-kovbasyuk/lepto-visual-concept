(() => {
  'use strict';
  const id = name => document.getElementById(name);
  const alphabetModes=['lepto','binary','mixed'];
  const stage=id('stage'),artboard={width:1920,height:1080};
  const definitions = [
    ['symbolControls','symbolCount','Surrounding characters',0,120,1,48,''],
    ['type','spacing','Grid spacing',4,19,.5,11.5,''],
    ['type','glyph','Glyph size',3,22,.5,14,''],
    ['type','carHeight','Car height',3,10,.25,7,'%'],
    ['type','depth','Shadow depth',0,110,1,58,''],
    ['type','tail','Tail length',0,320,1,86,''],
    ['type','angle','Tail angle',5,85,1,32,'°'],
    ['filmRanges','filmTileSize','Square size',19,300,1,43,' px'],
    ['filmRanges','filmDivisions','Divisions per square',2,32,1,12,''],
    ['filmRanges','filmOpacity','Grid opacity',0,100,1,29,'%'],
    ['motion','speed','Speed',0,3,.05,.85,'×']
  ];
  const params = Object.fromEntries(definitions.map(d => [d[1],d[6]]));
  params.fieldSettings=Object.fromEntries(fieldPatterns.map(p=>[p.id,{
    width:p.size[0],height:p.size[1],structure:50,seed:305476
  }]));
  Object.assign(params.fieldSettings.aperture,{ribbonWidth:8,phaseShift:0,animatePhase:false});
  Object.assign(params.fieldSettings.starfield,{starSpacing:38,randomness:85,variation:70});
  const fieldLimits={width:[240,1920],height:[160,1080],structure:[0,100],ribbonWidth:[1,24],phaseShift:[-180,180],seed:[0,4294967295],starSpacing:[8,160],randomness:[0,100],variation:[0,100]};
  params.palette=leptoPalette.slice();
  params.backgrounds={top:'#010101',middle:'#012143',bottom:'#457ba1'};
  Object.assign(params,{backgroundMode:'gradient',solidBackground:'#010101',trafficDirection:'right'});
  const viewLimits={scale:[30,400],x:[-200,200],y:[-200,200]};
  Object.assign(params,{scale:100,x:0,y:0,shape:'satellite',variant:'lambda',kinetic:'slide',reverse:false,stars:false,pose:'upright',waveAlphabet:'lepto',waveSeed:305476,pattern:'dots',text:'6G',text3d:'6G',italic:false,colorMode:'solid',first:'#effaff',second:'#a79bff'});
  Object.assign(params,{filmEnabled:false,filmMarks:true,filmMotion:true,filmSeed:1729,filmColor:'#b1d9ed'});
  Object.assign(params,{signalSymbols:true,turnAngle:0,autoRotate:false});
  // Studio defaults remain shared by the other shapes. 3D letters have their own preset.
  const volumeDefaults={
    spacing:15,glyph:13,depth:42,tail:155,angle:42,speed:1.05,kinetic:'type',
    filmEnabled:false,italic:false,turnAngle:0,autoRotate:false,
    colorMode:'solid',first:'#ffffff',second:'#3c7dc3',
    backgroundMode:'gradient',solidBackground:'#010101',
    backgrounds:{top:'#010101',middle:'#012143',bottom:'#457ba1'}
  };
  const studioDefaults=structuredClone(params);
  let volumeSettings=structuredClone(volumeDefaults),sharedSettings;
  let volumeActive=false,controlsReady=false;
  function captureSettings(source=params){
    return Object.fromEntries(Object.keys(volumeDefaults).map(key=>[key,structuredClone(source[key])]));
  }
  function switchVolumeSettings(active){
    if(active===volumeActive)return;
    if(active){sharedSettings=captureSettings();Object.assign(params,structuredClone(volumeSettings));}
    else{volumeSettings=captureSettings();Object.assign(params,sharedSettings);}
    volumeActive=active;
  }
  let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{
    const saved=JSON.parse(localStorage.getItem('lepto.studio.v1')||'{}');
    for(const pattern of fieldPatterns){
      const previous=saved.fieldSettings;
      const values=previous?.[pattern.id]??(pattern.id==='lambda'?previous?.terraces:null);
      const settings=params.fieldSettings[pattern.id];
      if(pattern.id==='aperture'&&typeof values?.animatePhase==='boolean')settings.animatePhase=values.animatePhase;
      if(!values&&Number.isInteger(saved.waveSeed))settings.seed=saved.waveSeed>>>0;
      for(const [key,[min,max]] of Object.entries(fieldLimits)){
        if(key in settings&&Number.isInteger(values?.[key]))settings[key]=Math.max(min,Math.min(max,values[key]));
      }
    }
    if(saved.volumeSettings){
      const v=saved.volumeSettings;
      for(const [,key,,min,max] of definitions){
        if(key in volumeDefaults&&Number.isFinite(v[key]))volumeSettings[key]=Math.max(min,Math.min(max,v[key]));
      }
      for(const key of ['filmEnabled','italic','autoRotate'])if(typeof v[key]==='boolean')volumeSettings[key]=v[key];
      if(Number.isFinite(v.turnAngle))volumeSettings.turnAngle=Math.max(-180,Math.min(180,v.turnAngle));
      if(v.backgroundMode==='solid')volumeSettings.backgroundMode='solid';
      if(/^#[0-9a-f]{6}$/i.test(v.solidBackground))volumeSettings.solidBackground=v.solidBackground;
      if(['solid','gradient','palette'].includes(v.colorMode))volumeSettings.colorMode=fillMode(v.colorMode);
      if(['slide','type','flip'].includes(v.kinetic))volumeSettings.kinetic=v.kinetic;
      for(const key of ['first','second'])if(/^#[0-9a-f]{6}$/i.test(v[key]))volumeSettings[key]=v[key];
      for(const key of Object.keys(volumeDefaults.backgrounds)){
        if(/^#[0-9a-f]{6}$/i.test(v.backgrounds?.[key]))volumeSettings.backgrounds[key]=v.backgrounds[key];
      }
    }
    if(!Number.isFinite(saved.filmTileSize)&&Number.isFinite(saved.filmSize)){
      saved.filmTileSize=Math.round(saved.filmSize/3);
    }
    for(const [,key,,min,max] of definitions) if(Number.isFinite(saved[key])) params[key]=Math.min(max,Math.max(min,saved[key]));
    if(!Number.isFinite(saved.filmDivisions)&&Number.isFinite(saved.filmPitch)&&saved.filmPitch>0){
      const previousSize=Number.isFinite(saved.filmSize)?saved.filmSize:128;
      params.filmDivisions=Math.max(2,Math.min(32,Math.round(previousSize/saved.filmPitch)));
    }
    if(saved.trafficDirection==='left')params.trafficDirection='left';
    if(saved.backgroundMode==='solid')params.backgroundMode='solid';
    if(/^#[0-9a-f]{6}$/i.test(saved.solidBackground))params.solidBackground=saved.solidBackground;
    if(['dots','hatch','glow'].includes(saved.pattern))params.pattern=saved.pattern;
    if(['satellite','ground-antenna','field','traffic-bottleneck','traffic-slow','traffic-fast','text','text-3d'].includes(saved.shape))params.shape=saved.shape;
    for(const key of ['reverse','stars','signalSymbols','autoRotate','filmEnabled','filmMarks','filmMotion'])if(typeof saved[key]==='boolean')params[key]=saved[key];
    if(Number.isFinite(saved.turnAngle))params.turnAngle=Math.max(-180,Math.min(180,saved.turnAngle));
    if(fieldPatterns.some(p=>p.id===saved.variant))params.variant=saved.variant;
    if(['slide','type','flip'].includes(saved.kinetic))params.kinetic=saved.kinetic;
    if(['traffic','traffic-slow','traffic-fast'].includes(saved.shape))params.shape='traffic-bottleneck';
    if(saved.shape==='wave'||saved.shape==='planet')params.reverse=false;
    const savedAlphabet=saved.shape==='text-3d' ? saved.volumeSettings?.waveAlphabet??saved.waveAlphabet : saved.waveAlphabet;
    if(alphabetModes.includes(savedAlphabet))params.waveAlphabet=savedAlphabet;
    if(Number.isInteger(saved.filmSeed)&&saved.filmSeed>=0&&saved.filmSeed<=4294967295)params.filmSeed=saved.filmSeed;
    if(Number.isInteger(saved.waveSeed))params.waveSeed=saved.waveSeed>>>0;
    for(const key of Object.keys(viewLimits))if(Number.isFinite(saved[key]))setViewValue(key,saved[key]);
    if(['upright','tilted'].includes(saved.pose))params.pose=saved.pose;
    if(saved.shape==='text'&&saved.pose==='extruded'){
      params.shape='text-3d';params.text3d=typeof saved.text==='string'?saved.text.slice(0,12):'6G';
    }
    if(typeof saved.text3d==='string'&&(saved.volumeSettings||saved.text3d!=='6J'))params.text3d=saved.text3d.slice(0,12);
    if(typeof saved.italic==='boolean')params.italic=saved.italic;
    if(['solid','gradient','palette'].includes(saved.colorMode))params.colorMode=fillMode(saved.colorMode);
    for(const key of ['first','second','filmColor'])if(/^#[0-9a-f]{6}$/i.test(saved[key]))params[key]=saved[key];
    const oldBackground={top:'#010101',middle:'#0e2567',bottom:'#298dc7'};
    const usedOldDefault=!saved.backgroundVersion&&Object.entries(oldBackground).every(([key,color])=>saved.backgrounds?.[key]===color);
    if(!usedOldDefault){
      for(const key of Object.keys(params.backgrounds)){
        if(/^#[0-9a-f]{6}$/i.test(saved.backgrounds?.[key]))params.backgrounds[key]=saved.backgrounds[key];
      }
    }
    if(typeof saved.text==='string') params.text=saved.text.slice(0,12);
    if(typeof saved.playing==='boolean') playing=saved.playing;
  }catch{}
  let entrySettings,hasDesignDefault=false;
  let exportRevision=0;
  function designId(shape,variant){
    return shape==='field'?'field.'+variant:shape;
  }
  function activeDesignId(){
    return designId(params.shape==='satellite'&&params.reverse?'satellite-reversed':params.shape,params.variant);
  }
  function readDefault(key){
    const saved=JSON.parse(localStorage.getItem('lepto.design-default.v1.'+key));
    if(!saved&&key.startsWith('field.')&&isSignalIconScene(key.slice(6))){
      return {scale:100,x:0,y:0,colorMode:'solid',first:'#86d2fb',spacing:12,glyph:13,
        kinetic:'slide',speed:1,italic:false};
    }
    // the news strip and the star field start centred at 100 %, not at the view of the scene before
    if(!saved&&(key==='field.newsstrip'||key==='field.starfield'))return {scale:100,x:0,y:0,speed:1};
    return saved;
  }
  function designSnapshot(source=params){
    const {shape,reverse,variant,fieldSettings,...settings}=source;
    if(shape==='field')settings.field=fieldSettings[variant];
    return settings;
  }
  function restoreDesignDefault(){
    entrySettings=structuredClone(params);
    hasDesignDefault=false;
    try{
      const saved=readDefault(activeDesignId());
      if(!saved||typeof saved!=='object')return;
      for(const key of Object.keys(designSnapshot())){
        if(key==='field'){
          Object.assign(params.fieldSettings[params.variant],saved.field);
        }else if(Object.hasOwn(saved,key)&&saved[key]!==null&&typeof saved[key]===typeof params[key]){
          params[key]=saved[key];
        }
      }
      hasDesignDefault=true;
    }catch{}
  }
  function selectFromUrl(){
    // Remove the outgoing design's overrides before selecting the next design.
    if(hasDesignDefault)Object.assign(params,entrySettings);
    const query=new URLSearchParams(location.search),shape=query.get('shape');
    if(shape==='satellite-reversed'||shape==='satellite'){
      params.shape='satellite';params.reverse=shape==='satellite-reversed';
    }else if(['ground-antenna','field','traffic-bottleneck','text','text-3d'].includes(shape))params.shape=shape;
    else if(['traffic','traffic-slow','traffic-fast'].includes(shape)){
      params.shape='traffic-bottleneck';
      const url=new URL(location.href);url.searchParams.set('shape',params.shape);
      history.replaceState(null,'',url);
    }
    else if(shape==='wave'||shape==='planet'){
      params.shape='satellite';params.reverse=false;
      const url=new URL(location.href);url.searchParams.set('shape','satellite');
      history.replaceState(null,'',url);
    }
    if(shape==='field'){
      const variant=query.get('variant');
      params.variant=fieldPatterns.some(p=>p.id===variant)?variant:'lambda';
      if(variant&&variant!==params.variant){
        const url=new URL(location.href);
        url.searchParams.set('variant',params.variant);
        history.replaceState(null,'',url);
      }
    }
    if(shape==='text'&&query.get('pose')==='extruded'){
      params.shape='text-3d';params.text3d=query.get('text')?.slice(0,12)??params.text;
      const url=new URL(location.href);
      url.searchParams.set('shape','text-3d');url.searchParams.delete('pose');
      url.searchParams.set('text',params.text3d);history.replaceState(null,'',url);
    }
    switchVolumeSettings(params.shape==='text-3d');
    restoreDesignDefault();
    params.colorMode=fillMode(params.colorMode);params.palette=leptoPalette.slice();
    if(params.shape==='text'&&['upright','tilted'].includes(query.get('pose')))params.pose=query.get('pose');
    if(params.shape==='text-3d'&&query.get('rotate')==='1')params.autoRotate=true;
    if(query.has('text')&&['text','text-3d'].includes(params.shape))params[textKey()]=query.get('text').slice(0,12);
    if(controlsReady){
      resetExportResults();
      artwork.setPhase(params.fieldSettings.aperture.phaseShift);
      syncPresetControls();
      id('defaultStatus').textContent='';
    }
  }
  function textKey(){return params.shape==='text-3d'?'text3d':'text';}
  selectFromUrl();
  const previewUrl=new URL(location.href);
  if(previewUrl.searchParams.get('film')==='1'){
    params.filmEnabled=true;previewUrl.searchParams.delete('film');
    history.replaceState(null,'',previewUrl);save();
  }
  const artwork=createLeptoArtwork(params,{
    phase(value){fieldInputs.phaseShift.value=value;fieldInputs.phaseShift.parentElement.querySelector('output').value=value+'°';},
    turn:showTurnAngle,payload(value){id('txByte').textContent=value;},register(value){id('rxByte').textContent=value;}
  });
  const {build,advance,draw,filmGrid,renderFilm,isTraffic,isPhotoShape,supportsSignalSymbols,transparentSvg,contentBox,updateAtlas,updateVolumeInks,compositionPalette}=artwork;
  let lastTime=null,frame=0,exporting=false,videoUrl='';
  function save(){
    const session=hasDesignDefault?entrySettings:params;
    try{
      localStorage.setItem('lepto.studio.v1',JSON.stringify({...session,...(volumeActive?sharedSettings:{}),
        volumeSettings:volumeActive?captureSettings(session):volumeSettings,playing,backgroundVersion:2}));
    }catch{}
  }
  id('saveDefault').onclick=()=>{
    const status=id('defaultStatus');
    try{
      const key=activeDesignId(),snapshot=structuredClone(designSnapshot());
      localStorage.setItem('lepto.design-default.v1.'+key,JSON.stringify(snapshot));
    }catch{
      status.textContent='Could not save settings in this browser.';
      return;
    }
    hasDesignDefault=true;
    const url=new URL(location.href);
    for(const key of ['pose','rotate','text'])url.searchParams.delete(key);
    history.replaceState(null,'',url);
    save();
    status.textContent='Defaults saved for '+id('library').querySelector('[aria-current="page"]').textContent+'.';
  };
  document.querySelector('main').addEventListener('input',()=>{id('defaultStatus').textContent='';});
  function loop(now){
    frame=0;
    if(!playing||document.hidden||params.speed===0)return;
    if(artwork.smooth||lastTime===null||now-lastTime>=1000/40){
      if(lastTime!==null)advance(Math.min(.1,(now-lastTime)/1000)*params.speed);
      lastTime=now;draw();
    }
    frame=requestAnimationFrame(loop);
  }
  function playback(){
    id('play').textContent=playing?'Pause':'Resume';
    id('play').dataset.playing=String(playing);
    cancelAnimationFrame(frame);lastTime=null;
    if(!exporting&&playing&&!document.hidden&&params.speed>0)frame=requestAnimationFrame(loop);
  }
  for(const [group,key,label,min,max,step,,unit] of definitions){
    const box=document.createElement('label'), range=document.createElement('input'), value=document.createElement('output');
    Object.assign(range,{type:'range',id:key,min,max,step,value:params[key]});
    value.htmlFor=key;value.value=params[key]+unit;box.append(label,value,range);id(group).append(box);
    range.oninput=()=>{
      params[key]=range.valueAsNumber;value.value=params[key]+unit;
      if(group==='filmRanges')renderFilm();
      else if(['spacing','depth','tail','angle','symbolCount'].includes(key)||(key==='glyph'&&params.signalSymbols&&supportsSignalSymbols())||(key==='glyph'&&params.shape==='field'&&params.variant==='newsstrip')) build();else draw();
      if(key==='speed')playback();
    };range.onchange=save;
  }
  function setViewValue(key,value){
    const [min,max]=viewLimits[key];
    params[key]=Math.round(10*Math.max(min,Math.min(max,value)))/10;
  }
  function syncZoom(){
    id('zoomReset').textContent=params.scale+'%';
    id('zoomOut').disabled=params.scale<=viewLimits.scale[0];
    id('zoomIn').disabled=params.scale>=viewLimits.scale[1];
  }
  function zoomTo(scale,anchorX=0,anchorY=0){
    const previous=params.scale;
    setViewValue('scale',scale);
    const ratio=params.scale/previous;
    setViewValue('x',anchorX+(params.x-anchorX)*ratio);
    setViewValue('y',anchorY+(params.y-anchorY)*ratio);
    syncZoom();renderFilm();draw();save();
  }
  id('zoomIn').onclick=()=>zoomTo((Math.floor(params.scale/25)+1)*25);
  id('zoomOut').onclick=()=>zoomTo((Math.ceil(params.scale/25)-1)*25);
  id('zoomReset').onclick=()=>{params.x=0;params.y=0;zoomTo(100);};
  stage.addEventListener('wheel',event=>{
    event.preventDefault();
    const rect=stage.getBoundingClientRect();
    const unit=event.deltaMode===1?16:event.deltaMode===2?rect.height:1;
    const delta=Math.max(-500,Math.min(500,event.deltaY*unit));
    zoomTo(params.scale*Math.exp(-delta*.0025),
      ((event.clientX-rect.left)/rect.width-.5)*100,
      ((event.clientY-rect.top)/rect.height-.5)*100);
  },{passive:false});
  let drag=null;
  stage.addEventListener('pointerdown',event=>{
    if(event.button!==0 || drag || !event.isPrimary)return;
    drag={id:event.pointerId,startX:event.clientX,startY:event.clientY,x:params.x,y:params.y};
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('dragging');
  });
  stage.addEventListener('pointermove',event=>{
    if(drag?.id!==event.pointerId)return;
    setViewValue('x',drag.x+100*(event.clientX-drag.startX)/stage.clientWidth);
    setViewValue('y',drag.y+100*(event.clientY-drag.startY)/stage.clientHeight);
    renderFilm();draw();
  });
  stage.addEventListener('lostpointercapture',event=>{
    if(drag?.id!==event.pointerId)return;
    drag=null;stage.classList.remove('dragging');save();
  });
  function syncBackground(){
    const solid=params.backgroundMode==='solid';
    stage.dataset.background=params.backgroundMode;
    stage.style.setProperty('--bg-solid',params.solidBackground);
    id('backgroundMode').value=params.backgroundMode;
    id('solidBackground').value=params.solidBackground;
    id('solidBackground').parentElement.hidden=!solid;
    for(const stop of Object.keys(params.backgrounds))id('bg-'+stop).parentElement.hidden=solid;
  }
  for(const key of ['backgroundMode','solidBackground']){
    id(key).oninput=e=>{params[key]=e.target.value;syncBackground();save();};
  }
  id('trafficDirection').value=params.trafficDirection;
  id('trafficDirection').oninput=e=>{params.trafficDirection=e.target.value;draw();save();};
  syncBackground();
  for(const [stop,color] of Object.entries(params.backgrounds)){
    const input=id('bg-'+stop),property='--bg-'+stop;
    input.value=color;stage.style.setProperty(property,color);
    input.oninput=()=>{
      params.backgrounds[stop]=input.value;stage.style.setProperty(property,input.value);draw();save();
    };
  }
  function showColors(){
    id('firstRow').hidden=compositionPalette();
  }
  for(const key of ['italic','colorMode','first']){
    const el=id(key);
    if(key==='italic')el.checked=params.italic;else el.value=params[key];
    el.oninput=()=>{
      params[key]=key==='italic'?el.checked:el.value;
      if(key==='italic'){updateAtlas();build();}
      else{updateVolumeInks();showColors();draw();}
      save();
    };
  }
  showColors();
  id('kinetic').value=params.kinetic;
  id('kinetic').oninput=e=>{params.kinetic=e.target.value;build();save();};
  id('pattern').value=params.pattern;
  function syncPresetControls(){
    syncBackground();
    for(const [,key,,,,,,unit] of definitions){
      id(key).value=params[key];
      id(key).parentElement.querySelector('output').value=params[key]+unit;
    }
    for(const key of ['kinetic','colorMode','first'])id(key).value=params[key];
    id('alphabet').value=params.waveAlphabet;id('italic').checked=params.italic;
    for(const key of ['filmEnabled','filmMotion','filmMarks','stars','signalSymbols'])id(key).checked=params[key];
    for(const key of ['filmColor','filmSeed','pattern','trafficDirection'])id(key).value=params[key];
    syncFilmControls();
    for(const [stop,color] of Object.entries(params.backgrounds)){
      id('bg-'+stop).value=color;stage.style.setProperty('--bg-'+stop,color);
    }
    updateAtlas();playback();
  }
  function showShapeControls(){
    const flat=params.shape==='text',volume=params.shape==='text-3d',textMode=flat||volume;
    id('text').value=params[textKey()];
    id('textLabel').textContent=volume?'Letters':'Macro text';
    id('pose').value=params.pose;
    id('autoRotate').checked=params.autoRotate;showTurnAngle();
    id('pattern').options[0].textContent=isPhotoShape()?'Soft tones':'Dots and dashes';
    const field=params.shape==='field';
    showColors();
    stage.dataset.shape=params.shape;stage.dataset.variant=field?params.variant:'';
    id('kineticRow').hidden=params.shape==='wave'||isTraffic();
    id('starsRow').hidden=params.shape!=='satellite';
    id('symbolsRow').hidden=!(supportsSignalSymbols()||(field&&params.variant==='aperture'));
    id('symbolControls').hidden=id('symbolsRow').hidden||!params.signalSymbols;
    id('carHeight').parentElement.hidden=!isTraffic();
    id('trafficDirectionRow').hidden=!isTraffic();
    id('glyph').parentElement.hidden=isTraffic();
    id('turnControls').hidden=!volume;
    const activeShape=params.shape==='satellite'&&params.reverse?'satellite-reversed':params.shape;
    for(const {shape,variant,link} of routes){
      if(activeShape===shape&&(!variant||variant===params.variant))link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    id('designTitle').textContent=id('library').querySelector('[aria-current="page"]').textContent;
    id('exportSceneName').textContent=id('designTitle').textContent;
    syncZoom();
    id('waveControls').hidden=params.shape!=='wave'&&!field;
    id('fieldControls').hidden=!field;
    if(field)syncFieldControls();
    id('signalReadout').hidden=field;id('signalCaption').hidden=field;
    id('waveControls').querySelector('legend').textContent=field?'Character field':'Transmission';
    id('variation').textContent=field?'New field':'New packet';
    id('patternRow').hidden=!isPhotoShape();
    id('textRow').hidden=!textMode;
    id('poseRow').hidden=!flat;
    id('depth').parentElement.hidden=!isPhotoShape()&&!volume;
    id('tail').parentElement.hidden=!textMode;
    id('angle').parentElement.hidden=!textMode;
  }
  id('pattern').oninput=e=>{params.pattern=e.target.value;build();save();};
  id('alphabet').value=params.waveAlphabet;
  id('alphabet').oninput=e=>{params.waveAlphabet=e.target.value;build();save();};
  const fieldInputs={width:id('fieldWidth'),height:id('fieldHeight'),structure:id('fieldStructure'),ribbonWidth:id('ribbonWidth'),phaseShift:id('phaseShift'),seed:id('fieldSeed'),
    starSpacing:id('starSpacing'),randomness:id('starRandomness'),variation:id('starVariation')};
  function syncFieldControls(){
    const settings=params.fieldSettings[params.variant];
    const ribbon=params.variant==='aperture';
    const star=params.variant==='starfield';
    id('fieldStructure').parentElement.hidden=ribbon||star;
    for(const k of ['starSpacing','starRandomness','starVariation'])id(k).parentElement.hidden=!star;
    if(!ribbon&&!star)id('structureLabel').textContent=fieldPatterns.find(p=>p.id===params.variant).control;
    id('ribbonWidth').parentElement.hidden=!ribbon;
    id('phaseShift').parentElement.hidden=!ribbon;
    id('animatePhase').parentElement.hidden=!ribbon;
    id('animatePhase').checked=ribbon&&settings.animatePhase;
    const units={width:' px',height:' px',structure:'%',ribbonWidth:' chars',phaseShift:'°',starSpacing:' px',randomness:'%',variation:'%'};
    for(const [key,input] of Object.entries(fieldInputs)){
      if(!(key in settings))continue;
      input.value=settings[key];
      const out=input.parentElement.querySelector('output');
      if(out)out.value=settings[key]+units[key];
    }
  }
  id('animatePhase').onchange=e=>{
    params.fieldSettings.aperture.animatePhase=e.target.checked;
    save();
  };
  for(const [key,input] of Object.entries(fieldInputs)){
    const update=()=>{
      const value=input.valueAsNumber,[min,max]=fieldLimits[key];
      if(!Number.isInteger(value)||value<min||value>max){syncFieldControls();return;}
      params.fieldSettings[params.variant][key]=value;
      if(key==='phaseShift')artwork.adjustPhase(value);
      if(key==='seed')artwork.resetField();
      syncFieldControls();build();save();
    };
    if(key==='seed')input.onchange=update;else input.oninput=update;
  }
  id('variation').onclick=()=>{
    if(params.shape==='field'){
      params.fieldSettings[params.variant].seed=crypto.getRandomValues(new Uint32Array(1))[0];
      artwork.resetField();syncFieldControls();build();save();return;
    }
    const step=1+crypto.getRandomValues(new Uint32Array(1))[0]%119;
    params.waveSeed=(params.waveSeed+step)%120;
    artwork.resetWave();build();save();
  };
  const routes=[];
  function addRoute(container,name,shape,variant,pattern){
    const url=new URL(location.href);
    for(const key of ['pose','rotate','text'])url.searchParams.delete(key);
    url.searchParams.set('shape',shape);
    if(variant)url.searchParams.set('variant',variant);else url.searchParams.delete('variant');
    const link=document.createElement('a');
    link.href=url.href;
    if(pattern){
      const thumb=document.createElement('canvas');
      thumb.width=60;thumb.height=32;thumb.setAttribute('aria-hidden','true');
      const ctx=thumb.getContext('2d');ctx.fillStyle='#b8d8f6';
      const sampler=pattern.sampler?.(.5,305476);
      const visible=sampler?(x,y)=>(sampler(x,y)?.(0)??0)>0:pattern.mask;
      for(let y=0;y<32;y+=3)for(let x=0;x<60;x+=2){
        if(visible(x/60,y/32))ctx.fillRect(x,y,1.6,1.9);
      }
      link.append(thumb);
    }
    link.append(name);id(container).append(link);
    routes.push({shape,variant,link});
    link.onclick=event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      if(link.getAttribute('aria-current')==='page'){closeLibrary();return;}
      history.pushState(null,'',link.href);
      selectFromUrl();showShapeControls();build();save();closeLibrary();
    };
  }
  function closeLibrary(){id('library').classList.remove('open');id('browse').setAttribute('aria-expanded','false');}
  id('browse').onclick=()=>{
    const open=id('library').classList.toggle('open');id('browse').setAttribute('aria-expanded',String(open));
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&id('library').classList.contains('open')){closeLibrary();id('browse').focus();}});
  addRoute('objects','Satellite','satellite');
  addRoute('objects','Satellite · reversed','satellite-reversed');
  addRoute('objects','Ground antenna','ground-antenna');
  addRoute('objects','Macro text','text');
  addRoute('objects','3D letters','text-3d');
  for(const pattern of fieldPatterns)addRoute('fields',pattern.name,'field',pattern.id,pattern);
  addRoute('trafficDesigns','Traffic bottleneck','traffic-bottleneck');
  if(!new URLSearchParams(location.search).has('shape')){
    const initial=routes.find(r=>r.shape===(params.shape==='satellite'&&params.reverse?'satellite-reversed':params.shape)&&(!r.variant||r.variant===params.variant));
    if(initial)history.replaceState(null,'',initial.link.href);
  }
  window.addEventListener('popstate',()=>{selectFromUrl();showShapeControls();build();save();closeLibrary();});
  function syncFilmControls(){
    id('filmControls').hidden=!params.filmEnabled;
    id('filmEnabled').setAttribute('aria-expanded',String(params.filmEnabled));
    renderFilm();
  }
  for(const key of ['filmEnabled','filmMotion','filmMarks']){
    id(key).checked=params[key];
    id(key).onchange=e=>{params[key]=e.target.checked;syncFilmControls();save();};
  }
  id('filmColor').value=params.filmColor;
  id('filmColor').oninput=e=>{params.filmColor=e.target.value;renderFilm();save();};
  function changeFilmSeed(value){
    if(Number.isInteger(value)&&value>=0&&value<=4294967295){
      params.filmSeed=value;filmGrid.reset();renderFilm();save();
    }
    id('filmSeed').value=params.filmSeed;
  }
  id('filmSeed').value=params.filmSeed;
  id('filmSeed').onchange=e=>changeFilmSeed(e.target.valueAsNumber);
  id('filmShuffle').onclick=()=>changeFilmSeed(crypto.getRandomValues(new Uint32Array(1))[0]);
  syncFilmControls();
  id('stars').checked=params.stars;
  id('stars').onchange=e=>{params.stars=e.target.checked;build();save();};
  id('signalSymbols').checked=params.signalSymbols;
  id('signalSymbols').onchange=e=>{params.signalSymbols=e.target.checked;id('symbolControls').hidden=!params.signalSymbols;build();save();};
  showShapeControls();
  id('pose').value=params.pose;
  id('pose').oninput=e=>{
    params.pose=e.target.value;
    const url=new URL(location.href);if(hasDesignDefault)url.searchParams.delete('pose');else url.searchParams.set('pose',params.pose);
    history.replaceState(null,'',url);showShapeControls();build();save();
  };
  function showTurnAngle(){
    const value=Math.round(params.turnAngle);
    id('turnAngle').value=value;id('turnValue').value=value+'°';
  }
  id('turnAngle').oninput=e=>{
    params.turnAngle=e.target.valueAsNumber;artwork.turn();
    showTurnAngle();draw();
  };
  id('turnAngle').onchange=save;
  id('autoRotate').onchange=e=>{
    params.autoRotate=e.target.checked;
    const url=new URL(location.href);url.searchParams.delete('rotate');history.replaceState(null,'',url);
    save();
  };
  id('text').oninput=e=>{
    params[textKey()]=e.target.value;
    const url=new URL(location.href);if(hasDesignDefault)url.searchParams.delete('text');else url.searchParams.set('text',e.target.value);history.replaceState(null,'',url);
    build();save();
  };
  id('play').onclick=()=>{playing=!playing;playback();save();};
  id('toggle').onclick=()=>{
    const panel=id('settings');panel.hidden=!panel.hidden;
    const toggle=id('toggle');toggle.title=panel.hidden?'Show settings':'Hide settings';
    toggle.setAttribute('aria-label',toggle.title);toggle.setAttribute('aria-expanded',String(!panel.hidden));
  };
  const exportDialog=id('exportDialog');
  function resetExportResults(){
    exportRevision++;
    if(videoUrl)URL.revokeObjectURL(videoUrl);
    videoUrl='';
    for(const name of ['sceneExportStatus','archiveStatus','svgStatus','videoStatus']){
      const status=id(name);
      if(status.dataset.url)URL.revokeObjectURL(status.dataset.url);
      delete status.dataset.url;
      status.replaceChildren();
    }
  }
  id('openExport').onclick=()=>{
    if(!exporting&&!id('exportScene').disabled)resetExportResults();
    exportDialog.showModal();
  };
  exportDialog.addEventListener('click',event=>{
    if(event.target!==exportDialog)return;
    const box=exportDialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)exportDialog.close();
  });
  const tools=document.querySelectorAll('.tool');
  document.addEventListener('click',event=>{
    for(const tool of tools)if(!tool.contains(event.target))tool.open=false;
  });
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    for(const tool of tools)if(tool.open){tool.open=false;tool.querySelector('summary').focus();}
  });
  document.addEventListener('visibilitychange',playback);
  // save the artwork as a transparent .svg file
  // crop the SVG to the box of the artwork: the viewBox and the size become the object's box (in artboard pixels)
  function cropSvg(svg,box){
    const tag=svg.match(/^<svg[^>]*>/)?.[0],vb=tag?.match(/viewBox="([^"]+)"/);
    if(!box||!vb)return svg;
    const [,,W,H]=vb[1].split(/[ ,]+/).map(Number),n=v=>Number(v.toFixed(3));
    const t=tag.replace(/ width="[^"]*"/,' width="'+Math.round(box.w*artboard.width)+'"').replace(/ height="[^"]*"/,' height="'+Math.round(box.h*artboard.height)+'"')
      .replace(/viewBox="[^"]+"/,'viewBox="'+[box.x*W,box.y*H,box.w*W,box.h*H].map(n).join(' ')+'"');
    return t+svg.slice(tag.length);
  }
  function saveSvg(){
    const status=id('svgStatus');
    try{
      const file=new Blob([cropSvg(transparentSvg(),contentBox())],{type:'image/svg+xml'});
      const href=URL.createObjectURL(file),link=document.createElement('a');
      link.href=href;link.download='lepto-'+activeDesignId().replace(/^field\./,'')+'.svg';link.textContent=link.download;
      if(status.dataset.url)URL.revokeObjectURL(status.dataset.url);
      status.dataset.url=href;status.replaceChildren(link);link.click();
      return 'Saved '+link.download;
    }catch(error){status.textContent='SVG export failed. '+(error.message||'');return status.textContent;}
  }
  id('saveSvg').onclick=saveSvg;
  async function exportArtwork(format,seconds=10,transparent=format==='png'){
    if(exporting)return;
    const button=format==='mp4'?document.querySelector('[data-mp4-seconds="'+seconds+'"]'):id(format==='gif'?'exportGif':'exportPng');
    const status=id('videoStatus');
    const revision=exportRevision,slug=activeDesignId().replace(/^field\./,'');
    const {width,height}=artboard,route=location.href;
    const locked=document.querySelectorAll('main,#toggle,#browse,#exportDialog .export-group');
    exporting=true;button.disabled=true;id('openExport').firstChild.textContent='Exporting… ';playback();
    for(const element of locked)element.inert=true;
    status.textContent='Preparing '+format.toUpperCase()+'…';
    if(videoUrl){URL.revokeObjectURL(videoUrl);videoUrl='';}
    try{
      artwork.setExportResolution(true);
      const {exportVideo,exportGif,exportPng}=await import('./export-mp4.js?v=video-cpu-1');
      const encode={mp4:exportVideo,gif:exportGif,png:exportPng}[format];
      const blob=await encode({
        inkColors:[params.first,params.second,...params.palette,params.filmColor,...(params.shape==='field'&&isSignalIconScene(params.variant)?[signalAccentColor]:[])],
        transparent,crop:format==='png'?contentBox():null,width,height,seconds,fps:artwork.smooth?60:24,colors:params.backgrounds,
        solidBackground:params.backgroundMode==='solid'?params.solidBackground:null,
        animatedGrid:params.filmEnabled&&params.filmMotion&&params.speed>0,
        gridSvg:()=>filmGrid.snapshot(width,height),
        step:dt=>{
          if(route!==location.href)
            throw new Error('The composition changed. Start the export again.');
          if(dt)advance(dt*params.speed);
        },
        artwork:()=>{
          if(revision!==exportRevision)throw new Error('Scene changed.');
          draw();return id(isTraffic()?'trafficArt':'art');
        },
        progress:percent=>{if(revision===exportRevision)status.textContent='Rendering '+percent+'%';}
      });
      if(revision!==exportRevision)return;
      videoUrl=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=videoUrl;link.download='lepto-'+slug+(format==='png'?'.png':'-'+seconds+'s.'+format);
      link.textContent=link.download;status.replaceChildren(link);link.click();
    }catch(error){if(revision===exportRevision)status.textContent=error.message||'Export failed. Please try again.';}
    finally{
      artwork.setExportResolution(false);
      for(const element of locked)element.inert=false;
      button.disabled=false;exporting=false;id('openExport').firstChild.textContent='Export ';playback();
    }
  }
  function libraryPresets(){
    const presets={};
    for(const {shape,variant,link} of routes){
      const key=designId(shape,variant);
      const base={...studioDefaults,...(shape==='text-3d'?volumeDefaults:{}),shape,variant};
      const defaults=designSnapshot(base);
      let saved;
      try{saved=readDefault(key);}catch{}
      const settings={...defaults,...saved};
      if(defaults.field)settings.field={...defaults.field,...saved?.field};
      settings.colorMode=fillMode(settings.colorMode);settings.palette=leptoPalette.slice();
      presets[key]={name:link.textContent,settings};
    }
    return presets;
  }
  async function exportSceneHtml(onlyCurrent){
    const revision=exportRevision,key=activeDesignId();
    const status=id(onlyCurrent?'sceneExportStatus':'archiveStatus');
    const buttons=[id('exportScene'),id('exportScenes')];
    for(const control of buttons)control.disabled=true;
    status.textContent=onlyCurrent?'Preparing '+id('designTitle').textContent+'…':'Preparing scene files…';
    try{
      const presets=onlyCurrent?{
        [key]:{name:id('designTitle').textContent,settings:structuredClone(designSnapshot())}
      }:libraryPresets();
      const keys=Object.keys(presets);
      const assets=await loadSceneAssets(keys);
      const file=onlyCurrent?makeSceneHtml(key,presets[key],assets):await makeSceneArchive(presets,assets);
      if(revision!==exportRevision)return;
      const href=URL.createObjectURL(file);
      const download=document.createElement('a');
      download.href=href;
      download.download=onlyCurrent?key.replace(/^field\./,'')+'.html':'lepto-scenes.zip';
      download.textContent=onlyCurrent?download.download:'lepto-scenes.zip · '+keys.length+' scenes';
      if(status.dataset.url)URL.revokeObjectURL(status.dataset.url);
      status.dataset.url=href;
      status.replaceChildren(download);
      if(onlyCurrent){
        const code=document.createElement('details'),label=document.createElement('summary');
        label.textContent='View HTML code';code.append(label);
        code.ontoggle=async()=>{
          if(!code.open||code.querySelector('textarea'))return;
          const field=document.createElement('textarea');field.readOnly=true;
          field.setAttribute('aria-label','Standalone HTML code');field.value=await file.text();
          code.append(field);
        };
        status.append(code);
      }
      download.click();
    }catch(error){if(revision===exportRevision)status.textContent='HTML export failed. '+error.message;}
    finally{for(const control of buttons)control.disabled=false;}
  }
  id('exportScenes').onclick=()=>exportSceneHtml(false);
  id('exportScene').onclick=()=>exportSceneHtml(true);
  id('exportGif').onclick=()=>exportArtwork('gif');
  for(const button of document.querySelectorAll('[data-mp4-seconds]')){
    button.onclick=()=>exportArtwork('mp4',Number(button.dataset.mp4Seconds));
  }
  id('exportPng').onclick=()=>exportArtwork('png');
  // right-click on the canvas: export menu (SVG, PNG, 30 s video)
  const menu=id('canvasMenu'),toast=id('canvasToast'),items=[...menu.querySelectorAll('button')];
  let toastTimer=0,menuExport=false;
  function note(text,keep){
    clearTimeout(toastTimer);toast.textContent=text;toast.hidden=!text;
    if(text&&!keep)toastTimer=setTimeout(()=>{toast.hidden=true;},3000);
  }
  function closeMenu(){menu.hidden=true;}
  stage.addEventListener('contextmenu',event=>{
    event.preventDefault();
    for(const item of items)item.disabled=exporting&&item.dataset.export!=='svg';
    menu.hidden=false;
    menu.style.left=Math.max(8,Math.min(event.clientX,innerWidth-menu.offsetWidth-8))+'px';
    menu.style.top=Math.max(8,Math.min(event.clientY,innerHeight-menu.offsetHeight-8))+'px';
    items.find(item=>!item.disabled)?.focus();
  });
  document.addEventListener('pointerdown',event=>{if(!menu.contains(event.target))closeMenu();},true);
  addEventListener('blur',closeMenu);addEventListener('resize',closeMenu);
  menu.addEventListener('keydown',event=>{
    const live=items.filter(item=>!item.disabled),i=live.indexOf(document.activeElement);
    if(event.key==='Escape'||event.key==='Tab'){event.preventDefault();closeMenu();}
    else if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();live[(i+(event.key==='ArrowDown'?1:live.length-1))%live.length]?.focus();}
  });
  // show the progress of a menu export in the toast
  new MutationObserver(()=>{if(menuExport)note(id('videoStatus').textContent,true);})
    .observe(id('videoStatus'),{childList:true,characterData:true,subtree:true});
  menu.addEventListener('click',async event=>{
    const item=event.target.closest('button');if(!item||item.disabled)return;
    closeMenu();
    const kind=item.dataset.export;
    if(kind==='svg'){note(saveSvg());return;}
    menuExport=true;
    try{await (kind==='png'?exportArtwork('png'):exportArtwork('mp4',30));}
    finally{
      menuExport=false;
      const status=id('videoStatus'),link=status.querySelector('a');
      note(link?'Saved '+link.download:status.textContent);
    }
  });
  artwork.start(()=>import('./vendor/three.module.min.js'));controlsReady=true;playback();
})();
