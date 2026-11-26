'use strict';
const leptoPalette=Object.freeze(['#000000','#020833','#0f7bb5','#31b1e7','#86d2fb','#e6f6ff','#ffffff']);
const signalAccentColor='#ff5c60';
function fillMode(value){return value==='palette'?'palette':'solid';}
// Shared by the editor and standalone scene documents.
function createLeptoArtwork(params,events={}){
  const id=name=>document.getElementById(name);
  const canvas=id('art'),artboard={width:1920,height:1080};
  const stage=id('stage'),trafficCanvas=id('trafficArt');
  let pixelWidth=artboard.width,pixelHeight=artboard.height,exportingAtFullHD=false;
  function sizeCanvas(target){
    if(target.width!==pixelWidth)target.width=pixelWidth;
    if(target.height!==pixelHeight)target.height=pixelHeight;
  }
  function resizeSurface(){
    const rect=stage.getBoundingClientRect();
    if(!exportingAtFullHD&&(!rect.width||!rect.height))return;
    // Limit display buffers on very large screens while retaining the 16:9 artboard.
    const density=Math.min(window.devicePixelRatio||1,6144/rect.width);
    const w=exportingAtFullHD?artboard.width:Math.max(1,Math.round(rect.width*density));
    const h=exportingAtFullHD?artboard.height:Math.max(1,Math.round(rect.height*density));
    if(w===pixelWidth&&h===pixelHeight)return;
    pixelWidth=w;pixelHeight=h;
    output?.resize();
    draw();
  }
  function setExportResolution(enabled){
    exportingAtFullHD=enabled;
    resizeSurface();
  }
  function watchPixelDensity(){
    const query=matchMedia('(resolution: '+window.devicePixelRatio+'dppx)');
    query.addEventListener('change',()=>{resizeSurface();watchPixelDensity();},{once:true});
  }
  function textKey(){return params.shape==='text-3d'?'text3d':'text';}
  const letters = 'LEPTO';
  const fieldLetters='LEPTO·LE→PT…OLE–PTO:LEP+TO';
  const mixedLetters='LE01PTO·10LE→PT01…OLE–10PTO:01LEP+TO';
  const marks=['.·…', '….-', '–—:', ':;→', '←→↔', '↑↓→…', '+=↗—…', '→…—←#%·'];
  // the Latin letters and digits come last, for the news strip; the older glyphs keep their atlas slots
  const alphabet=[...new Set(letters+'01'+marks.join('')+'SKGHzX/\\○'+'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789')].join('');
  function mixedGlyph(row,col,light,letter){
    const n=Math.sin(row*127.1+col*311.7)*43758.5453;
    const grain=n-Math.floor(n);
    if(params.waveAlphabet==='mixed'&&grain>=.43&&grain<.66)return alphabet.indexOf(grain<.545?'0':'1');
    if(grain>=.43)return letter;
    const pool=marks[Math.min(marks.length-1,Math.floor(light*marks.length))];
    return alphabet.indexOf(pool[Math.floor(grain/.43*pool.length)]);
  }
  const filmGrid=createFilmGrid(id('filmLayer'),params);
  const photoOutlines=new Map();
  function isPhotoShape(){return params.shape==='satellite'||params.shape==='ground-antenna';}
  function shapePhoto(){return params.shape==='ground-antenna'?groundAntennaSamples:satelliteSamples;}
  function renderFilm(){
    const {width:w,height:h}=artboard;
    let silhouette=null;
    if(isPhotoShape()&&params.filmEnabled&&width>0&&height>0){
      const photo=shapePhoto();
      let outline=photoOutlines.get(photo);
      if(!outline){
        outline='';
        for(let y=0;y<photo.height;y++){
          let start=-1;
          for(let x=0;x<=photo.width;x++){
            const inside=x<photo.width&&photo.bytes[y*photo.width+x]!==0;
            if(inside&&start<0)start=x;
            if(!inside&&start>=0){outline+='M'+start+' '+y+'h'+(x-start)+'v1H'+start+'Z';start=-1;}
          }
        }
        photoOutlines.set(photo,outline);
      }
      const scale=photoFit(photo)*params.scale/100;
      const sx=(params.shape==='satellite'&&params.reverse?-1:1)*scale*w/width,sy=scale*h/height;
      const turn=params.shape==='satellite'&&params.reverse?reversedTurn:0,c=Math.cos(turn),s=Math.sin(turn);
      const m=[c*sx,s*sx,-s*sy,c*sy];
      const tx=w*(.5+params.x/100)-(m[0]*photo.width/2+m[2]*photo.height/2),ty=h*(.5+params.y/100)-(m[1]*photo.width/2+m[3]*photo.height/2);
      silhouette={path:outline,transform:'matrix('+[...m,tx,ty].join(' ')+')'};
    }
    filmGrid.render(w,h,silhouette);
  }
  function artIndex(char){
    const i=alphabet.indexOf(char);
    if(params.waveAlphabet!=='binary'||char==='1'||char==='0')return i;
    return alphabet.indexOf(i%2?'1':'0');
  }
  const mask=document.createElement('canvas'), m=mask.getContext('2d',{willReadFrequently:true});
  const atlas=document.createElement('canvas'); atlas.width=64*alphabet.length;atlas.height=64;
  const ink=atlas.getContext('2d');
  function font(size){return (params.italic?'italic ':'')+'400 '+size+'px "Fragment Mono", monospace';}
  function outlines(){return fragmentOutlines[params.italic?'italic':'regular'];}
  // Slots 0–6 hold the palette, 7–22 hold the volume ramp.
  const signalBaseInk=23, signalAccentInk=24;
  function updateAtlas(){
    ink.clearRect(0,0,atlas.width,atlas.height);
    ink.fillStyle='#fff';
    for(let i=0;i<alphabet.length;i++){
      ink.save();
      ink.translate(i*64+32,32);ink.scale(46,46);
      ink.fill(new Path2D(outlines()[alphabet[i]]));
      ink.restore();
    }
    params.palette.forEach((_,i)=>updateInk(i));
    updateInk(signalAccentInk,signalAccentColor);
    updateVolumeInks();
    output?.refreshFont?.();
  }
  function updateVolumeInks(){
    updateInk(signalBaseInk,compositionPalette()?params.palette[4]:params.first);
    const dark=params.colorMode==='solid'?params.first:params.second;
    for(let band=0;band<16;band++){
      const light=band/15;
      const hex=[1,3,5].map(offset=>{
        const low=parseInt(dark.slice(offset,offset+2),16),high=parseInt(params.first.slice(offset,offset+2),16);
        return Math.round((low+(high-low)*light)*(.25+.75*light)).toString(16).padStart(2,'0');
      }).join('');
      updateInk(7+band,'#'+hex);
    }
  }
  function inkIndex(p){return params.shape==='text-3d'&&!compositionPalette()?7+Math.round((1-p.z)*15):p.ink??0;}
  function usesInk(){return compositionPalette()||params.shape==='text-3d'||(params.shape==='field'&&isSignalIconScene(params.variant));}
  function updateInk(index,color=params.palette[index]){
    inkHex[index]=color;
    inkRgb[index]=[1,3,5].map(pos=>parseInt(color.slice(pos,pos+2),16)/255);
    const tile=coloredAtlases[index]??=document.createElement('canvas');
    tile.width=atlas.width;tile.height=atlas.height;
    const ctx=tile.getContext('2d');ctx.drawImage(atlas,0,0);
    ctx.globalCompositeOperation='source-in';ctx.fillStyle=color;ctx.fillRect(0,0,tile.width,tile.height);
  }
  let colorTop=0,colorBottom=1;
  let width=0,height=0,cells=[],output;


  let waveTime=0, waveModel,extrudedModel;
  let trafficTime=0,traffic;
  const fleetSeed=crypto.getRandomValues(new Uint32Array(1))[0];
  function isTraffic(){return ['traffic-bottleneck','traffic-slow','traffic-fast'].includes(params.shape);}
  const samplesPerBit=96;
  function makeTransmission(seed){
    // Permutations give the generator different messages with identical clock and bandwidth.
    let rank=((seed%120)-305476%120+120)%120;
    const remaining=[...letters];
    let payload='';
    for(const factorial of [24,6,2,1,1]){
      payload+=remaining.splice(Math.floor(rank/factorial),1)[0];
      rank%=factorial;
    }
    const bits=[...payload].map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join('');
    const levels=[...bits].map(bit=>bit==='1'?1:-1);
    const signal=new Float32Array(bits.length*samplesPerBit);
    // Raised-cosine pulse, in symbol periods. Handle both removable singularities.
    const beta=.35;
    function pulse(t){
      if(t===0)return 1;
      const sinc=Math.sin(Math.PI*t)/(Math.PI*t);
      const denominator=1-(2*beta*t)**2;
      return Math.abs(denominator)<1e-10?sinc*Math.PI/4:sinc*Math.cos(Math.PI*beta*t)/denominator;
    }
    for(let i=0;i<signal.length;i++){
      const t=i/samplesPerBit, symbol=Math.floor(t);
      for(let offset=-8;offset<=8;offset++){
        const k=symbol+offset;
        signal[i]+=levels[(k+bits.length)%bits.length]*pulse(t-k);
      }
    }
    return {payload,bits,signal};
  }
  function buildWave(){
    const {payload,bits,signal}=makeTransmission(params.waveSeed);
    const left=width*.042,length=width*.916;
    const span=width/height<.85?3.1:4.25;
    const columns=Math.ceil(length/(params.spacing*.63));
    const pitch=length/columns;
    const amplitude=Math.min(height*.20,width*.158);
    const mid=height*.49;
    const history=[1,2,3,5,7,8,10,13,16,19,22,25,28,31,34,37];
    const makeCell=()=>{
      const p={x:0,y:0,z:0,ratio:1,shift:0,slotWidth:0,letter:0,incoming:0};
      cells.push(p);
      return p;
    };
    const traces=history.map(delay=>({delay,points:Array.from({length:columns},makeCell)}));
    const live=Array.from({length:columns},()=>[makeCell(),makeCell(),makeCell()]);
    waveModel={payload,bits,signal,left,length,span,columns,pitch,amplitude,mid,traces,live,lastArrival:null};
    colorTop=mid-amplitude*1.35;colorBottom=mid+amplitude*1.35;
    events.payload?.(payload);
    positionWave();
  }
  function positionWave(){
    const {payload,bits,signal,left,length,span,columns,pitch,amplitude,mid,traces,live}=waveModel;
    // The clock at x falls behind the transmitter by the propagation time to x.
    const clock=waveTime*.76+6.2;
    const step=span/columns;
    const drift=(clock/step)%1;
    const wrap=n=>((n%bits.length)+bits.length)%bits.length;
    function sample(time){
      const index=wrap(time)*samplesPerBit;
      const i=Math.floor(index),f=index-i;
      return signal[i]*(1-f)+signal[(i+1)%signal.length]*f;
    }
    function payloadGlyph(bit){
      if(params.waveAlphabet==='binary'||(params.waveAlphabet==='mixed'&&bit%4<2))return bits[bit];
      return payload[Math.floor(bit/8)];
    }
    function place(p,x,y,character,ratio,z){
      p.x=x;p.y=y;p.letter=p.incoming=artIndex(character);p.ratio=ratio;p.z=z;
    }
    for(let col=0;col<columns;col++){
      const t=(col+drift)/columns, x=left+t*length, time=clock-t*span;
      const symbol=wrap(Math.floor(time+.5));
      const edge=Math.max(.04,Math.min(1,t/.024,(1-t)/.024));
      // Progressively reveal the clock-aligned histories, starting with the live signal alone.
      for(let j=0;j<traces.length;j++){
        const trace=traces[j], value=sample(time-trace.delay);
        const reveal=Math.max(0,Math.min(1,(t-.12-j*.013)/.32));
        const historyBit=wrap(Math.floor(time-trace.delay+.5));
        const char=j%5===0?payloadGlyph(historyBit):['·','–',':','.'][j%4];
        place(trace.points[col],x,mid-value*amplitude,char,Math.max(.006,edge*reveal*(j%5===0?.64:.58)),.75);
      }
      const value=sample(time), y=mid-value*amplitude;
      const char=payloadGlyph(symbol);
      // Offset the two halftone edges along the local normal so the stroke follows steep transitions.
      const slope=amplitude*(sample(time+.012)-sample(time-.012))/.024*span/length;
      const dy=pitch*.85/Math.hypot(1,slope), dx=-slope*dy;
      place(live[col][0],x+dx,y+dy,'·',.65*edge,.48);
      place(live[col][1],x-dx,y-dy,':',.56*edge,.56);
      place(live[col][2],x,y,char,1.15*edge,.02);
    }
    const arrived=Math.floor(clock-span);
    if(arrived!==waveModel.lastArrival){
      let register='';
      for(let i=arrived-7;i<=arrived;i++)register+=sample(i)>0?'1':'0';
      events.register?.(register);
      waveModel.lastArrival=arrived;
    }
  }
  const coloredAtlases=[], inkRgb=[], inkHex=[];
  function compositionPalette(){
    return params.colorMode==='palette';
  }
  // At the default glyph size, one monospaced advance occupies one grid column.
  function lineGlyphRatio(pitch){return pitch/(14*.60*46/50);}
  // Star field: one random character per star.
  // starSpacing: the mean distance between stars (px). randomness: 0 a regular grid, 100 free positions with gaps.
  // variation: 0 all stars the same; 100 mostly small and dim stars, a few large bright ones, and many twinkle.
  function buildStarField(w,h,settings){
    const S=Math.max(6,settings.starSpacing),R=settings.randomness/100,V=settings.variation/100;
    const random=fieldRandom(settings.seed);
    const alphabet=params.waveAlphabet==='binary'?'01':params.waveAlphabet==='mixed'?mixedLetters:fieldLetters;
    const chars=[...alphabet].filter(c=>c.trim());
    const cols=Math.max(1,Math.round(w/S)),rows=Math.max(1,Math.round(h/S));
    const pw=w/cols,ph=h/rows,left=(width-w)/2,top=(height-h)/2;
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const skip=random(),jx=random()-.5,jy=random()-.5,u=random(),b=random(),tw=random(),speed=.2+random()*.8,phase=random(),pick=random();
      if(skip<R*.45)continue;
      const x=left+(col+.5+jx*R*1.6)*pw,y=top+(row+.5+jy*R*1.6)*ph;
      if(x<left||x>left+w||y<top||y>top+h)continue;
      const size=1-V*.65+V*1.9*u*u*u;
      const level=b<.55*V?1:b>1-.18*V?3:2;
      const twinkle=tw<V*.6;
      const ratio=.72*size;
      const cell={row,col,x,y,base:artIndex(chars[Math.floor(pick*chars.length)]),ratio,z:0};
      cells.push(cell);
      fieldSamples.push({cell,ratio,sample:t=>{
        if(!twinkle)return level;
        const s=Math.sin(2*Math.PI*(t*speed+phase));
        return s>.8?3:s<-.85?1:level;
      }});
    }
    positionField();
  }
  // News strip: the words in capitals in one line, moving from right to left in a seamless loop, split by 1-4 random characters.
  // Glyph size sets the text size, Grid spacing the letter spacing, the scene slider (structure) the number of separators.
  const newsWords=['6G','medicine','non-invasive','characterization','security','sensing','detection','materials','imaging',
    'quantum physics','devices','biology','non-ionising','chemistry','infrared','vis','UV','X-ray'];
  const newsBright=new Set(['characterization','materials','devices']);
  const newsMarks='·…→:+↗/—#%○';
  let newsModel=null;
  function buildNews(w,h,settings){
    const random=fieldRandom(settings.seed),amount=settings.structure/100,k=width/artboard.width;
    const ratio=4*k,em=params.glyph*ratio*46/50,pitch=em*.618*params.spacing/11.5;
    const words=newsWords.slice();
    for(let i=words.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[words[i],words[j]]=[words[j],words[i]];}
    const seq=[];
    for(const word of words){
      for(const c of word.toUpperCase())seq.push(c===' '?null:{c,level:newsBright.has(word)?3:2});
      seq.push(null);
      const n=1+Math.floor(random()*(1+3*amount));
      for(let i=0;i<n;i++)seq.push({c:newsMarks[Math.floor(random()*newsMarks.length)],level:1});
      seq.push(null);
    }
    const loop=seq.length*pitch,copies=Math.ceil((w+pitch)/loop)+1,total=copies*loop;
    const left=(width-w)/2,y=height/2,items=[];
    for(let copy=0;copy<copies;copy++)seq.forEach((g,i)=>{
      if(!g)return;
      const index=alphabet.indexOf(g.c);
      const cell={row:0,col:i,x:0,y,base:index,letter:index,incoming:index,shift:0,slotWidth:0,ratio,
        z:g.level===3?.02:g.level===2?.3:.7,ink:g.level===3?6:g.level===2?4:2};
      cells.push(cell);items.push({cell,at:(copy*seq.length+i)*pitch});
    });
    const speed=110*k;
    newsModel={position(t){
      for(const {cell,at} of items){const x=((at-t*speed)%total+total)%total;cell.x=left+x+pitch/2;cell.hidden=x>w-pitch/2;}
    }};
    newsModel.position(fieldTime);
  }
  function buildSignalIcons(w,h,settings,selectedIcon){
    const lane=w/3;
    const size=Math.min(lane*.90,h)*(.65+.60*settings.structure/100);
    const baseCols=Math.max(76,Math.round(size/(params.spacing*.36)));
    const random=fieldRandom(settings.seed);
    const payload=params.waveAlphabet==='binary'?'0110100100110110':params.waveAlphabet==='mixed'?mixedLetters:fieldLetters;
    const bounds=[];
    for(let icon=0;icon<3;icon++){
      const squareGrid=icon!==0;
      const iconHeight=icon===2?size*.88:size;
      const span=icon===0?Math.min(size*1.25,width/2-size*.46):iconHeight;
      const gridCols=baseCols*span/size;
      const cols=squareGrid?2*Math.round(gridCols/2):Math.round(gridCols);
      const pitch=span/cols,rows=squareGrid?cols:Math.max(21,Math.round(baseCols/1.45)),leading=iconHeight/rows;
      const ratio=lineGlyphRatio(pitch)*(squareGrid?.80:1);
      const box={min:Infinity,max:-Infinity};
      bounds[icon]=box;
      for(let row=0;row<rows;row++){
        const phase=Math.floor(random()*payload.length);
        if(selectedIcon!==undefined && selectedIcon!==icon)continue;
        for(let col=0;col<cols;col++){
          const x=100*(col+.5)/cols;
          const part=signalIconPart(icon,x,100*(row+.5)/rows,rows,cols);
          if(!part)continue;
          const binary=icon===1 || (icon===0 && signalWaveCycle(x)>=2);
          const charColumn=part===signalParts.grid?Math.floor(col/2):col;
          const chars=binary?'01':payload;
          const left=col*pitch-span/2;
          box.min=Math.min(box.min,left);
          box.max=Math.max(box.max,left+pitch);
          cells.push({x:left+pitch/2,y:(height-iconHeight)/2+(row+.5)*leading,
            row,col,section:icon,base:artIndex(chars[(charColumn+phase)%chars.length]),
            ratio,ink:part.accent?signalAccentInk:signalBaseInk,z:1-part.tone,cellPitch:pitch});
        }
      }
    }
    if(selectedIcon!==undefined){
      const box=bounds[selectedIcon];
      const offset=(width-box.min-box.max)/2;
      for(const cell of cells)cell.x+=offset;
      return;
    }
    // Measure the two gaps from the occupied glyph cells and centre the whole row.
    const widths=bounds.map(box=>box.max-box.min);
    const contentWidth=widths[0]+widths[1]+widths[2];
    const gap=Math.max(0,Math.min(.75*(lane+bounds[2].min-bounds[1].max),(width-contentWidth)/(.85+1.25)));
    const leftGap=gap*.85, rightGap=gap*1.25;
    const left=(width-contentWidth-leftGap-rightGap)/2;
    const middle=left+widths[0]+leftGap;
    const starts=[left,middle,middle+widths[1]+rightGap];
    for(const cell of cells)cell.x+=starts[cell.section]-bounds[cell.section].min;

  }
  function buildPoster(w,h,settings){
    const pitch=w/43,rows=Math.max(6,Math.round(h/(params.spacing*1.36)));
    const left=(width-w+pitch)/2,top=(height-h)/2;
    const sequence=params.waveAlphabet==='mixed'?'LEPTO·01→LEPTO·10…':'LEPTO·LEPTO·LEPTO';
    const fold=.09+.42*settings.structure/100;
    const waist=.08+(settings.seed%19)*.006;
    for(let row=0;row<rows;row++){
      const v=row/(rows-1);
      const flare=Math.min(1,Math.max(0,(Math.abs(v-.5)-waist)/fold));
      const wordStart=2+Math.round(19*flare);
      const put=(col,char,section)=>cells.push({row,col,x:left+col*pitch,y:top+(row+.5)*h/rows,section,
        base:artIndex(char),ink:4,z:0,ratio:Math.min(pitch*1.65,h/rows*1.18)/12.9});
      put(0,'L',0);
      if(wordStart>4)put(Math.round(wordStart*.48),'E',1);
      for(let i=0;i<sequence.length;i++)put(wordStart+i,sequence[i],2);
      const end=wordStart+sequence.length;
      for(let k=1;k<=6;k++){
        const col=Math.round(end+(42-end)*k/6);
        if(col>end&&(k===6||col>Math.round(end+(42-end)*(k-1)/6)))put(col,'O',3+k);
      }
    }
  }
  let fieldTime=0,fieldSamples=[],fieldFrame=-1,ribbonModel;
  let aperturePhase=params.fieldSettings.aperture?.phaseShift??0;
  function positionField(){
    const frame=Math.floor(fieldTime*20);
    if(frame===fieldFrame||!fieldSamples.length)return;
    fieldFrame=frame;
    for(const {cell,sample,ratio} of fieldSamples){
      const level=sample(frame/20);
      cell.hidden=level===0;
      cell.ratio=ratio*(level===1?.55:1);
      cell.z=level===1?.78:level===3?.02:.24;
      cell.ink=level===1?2:level===3?6:4;
    }
  }
  let lambdaMask=null;
  function buildField(){
    const pattern=fieldPatterns.find(p=>p.id===params.variant);
    const settings=params.fieldSettings[pattern.id];
    const w=width*settings.width/artboard.width,h=height*settings.height/artboard.height;
    colorTop=(height-h)/2;colorBottom=colorTop+h;
    if(isSignalIconScene(pattern.id)){buildSignalIcons(w,h,settings,pattern.signalIcon);return;}
    if(pattern.id==='poster'){buildPoster(w,h,settings);return;}
    if(pattern.id==='starfield'){buildStarField(w,h,settings);return;}
    if(pattern.id==='newsstrip'){buildNews(w,h,settings);return;}
    const {spacing}=params;
    const columns=Math.max(8,Math.round(w/(spacing*.61)));
    const rowSpacing=spacing*(pattern.id==='switchboard'?.86:1.08);
    const rows=Math.max(5,Math.round(h/rowSpacing));
    const pitch=w/columns,rowPitch=h/rows;
    const left=(width-w+pitch)/2,top=(height-h+rowPitch)/2;
    const binary=params.waveAlphabet==='binary';
    const mixed=params.waveAlphabet==='mixed';
    const chars=mixed?mixedLetters:fieldLetters;
    if(pattern.id==='aperture'){
      ribbonModel=makeApertureRibbons({columns,rows,pitch,rowPitch,left,top,settings,
        ratio:lineGlyphRatio(pitch),alphabet:[...(binary?'0110100101':chars)].map(artIndex),kinetic:params.kinetic,
        symbols:[...(binary?'01':mixed?'·…→:–+↗LEPTO0101':'·…→:–+↗LEPTO')].map(artIndex),symbolCount:params.signalSymbols?params.symbolCount:0});
      cells=ribbonModel.points;ribbonModel.position(fieldTime,aperturePhase);return;
    }
    const random=fieldRandom(settings.seed);
    if(pattern.sampler){
      const sampleAt=pattern.sampler(settings.structure/100,settings.seed,{columns,rows});
      const ratio=lineGlyphRatio(pitch)*(pattern.id==='switchboard'?.90:1);
      for(let row=0;row<rows;row++){
        const start=Math.floor(random()*letters.length);
        for(let col=0;col<columns;col++){
          const sample=sampleAt((col+.5)/columns,(row+.5)/rows);
          if(!sample)continue;
          const char=binary?String(Number(random()>.45)):chars[(col+start)%chars.length];
          const cell={row,col,x:left+col*pitch,y:top+row*rowPitch,base:artIndex(char),ratio,z:0};
          cells.push(cell);fieldSamples.push({cell,sample,ratio});
        }
      }
      positionField();return;
    }
    // Cut the outline out of the finished ink so edge glyphs can be partially visible.
    const scale=lambdaScale(w,h,settings.structure/100);
    lambdaMask={x:width/2-780.5*scale,y:height/2-1211*scale,scale};
    // Printed rows share a repeating motif. Their fixed offsets form stepped
    // diagonals; the shared run animator moves only the characters inside them.
    const payload=binary?'0100110001000101010100000101010001001111':chars;
    const ratio=lineGlyphRatio(pitch);
    let firstRow=0;
    while(firstRow<rows){
      const bandHeight=4+Math.floor(random()*5);
      const period=15+Math.floor(random()*13);
      const offset=Math.floor(random()*period);
      const step=random()<.5?-2:2;
      const start=Math.floor(random()*payload.length);
      for(let row=firstRow;row<Math.min(rows,firstRow+bandHeight);row++){
        const line=row-firstRow;
        for(let col=0;col<columns;col++){
          const motif=col+offset+step*line;
          const beat=((motif%period)+period)%period;
          // Shorten rests behind the mark so its silhouette reads in every band.
          const centerDistance=Math.abs((col+.5-columns/2)*pitch)/(scale*780.5);
          const gap=Math.round(period*(.10+.23*Math.min(1,centerDistance)));
          if(beat>=period-gap)continue;
          const accent=beat<2;
          const index=(col+line+start)%payload.length;
          cells.push({row,col,x:left+col*pitch,y:top+row*rowPitch,
            section:Math.floor(motif/period),base:artIndex(payload[index]),
            ratio:ratio*(accent?.78:1),ink:accent?3:4,z:accent?.34:.10});
        }
      }
      firstRow+=bandHeight;
    }
  }
  function photoFit(photo){return Math.min(width*.9/photo.width,height*.76/photo.height);}
  // Satellite · reversed is the mirrored satellite turned 15 degrees clockwise (as seen after the mirror).
  // The cells are built in the space before the mirror, so there the turn is the other way.
  const reversedTurn=15*Math.PI/180;
  function photoAngle(){return params.shape==='satellite'&&params.reverse?-reversedTurn:0;}
  // a point of the turned picture (canvas space before the mirror) back to the unturned picture
  function photoUnturn(x,y){
    const a=photoAngle();if(!a)return [x,y];
    const c=Math.cos(a),s=Math.sin(a),cx=width/2,cy=height/2;
    return [cx+(x-cx)*c+(y-cy)*s,cy-(x-cx)*s+(y-cy)*c];
  }
  function buildPhoto(photo){
    const zoom=photoFit(photo);
    const left=width*.5-photo.width*zoom/2;
    const top=height*.5-photo.height*zoom/2;
    const turn=photoAngle(),hw=photo.width*zoom/2,hh=photo.height*zoom/2;
    const hx=Math.abs(hw*Math.cos(turn))+Math.abs(hh*Math.sin(turn)),hy=Math.abs(hw*Math.sin(turn))+Math.abs(hh*Math.cos(turn));
    colorTop=height/2-hy;colorBottom=height/2+hy;
    // Keep sufficient samples across the cylinder to resolve its metallic rim and hatch.
    const pitch=Math.max(2,params.spacing*(photo.pitch??(photo.sections?.length ? .43 : .62))), stepX=pitch*.82;
    const firstRow=Math.max(0,Math.floor(colorTop/pitch));
    const firstCol=Math.max(0,Math.floor((width/2-hx)/stepX));
    const etched=params.pattern==='hatch';
    const factor=pitch/params.spacing;
    for(let row=firstRow;(row+.5)*pitch<Math.min(height,colorBottom);row++){
      const y=(row+.5)*pitch;
      for(let col=firstCol;(col+.5)*stepX<Math.min(width,width/2+hx);col++){
        const x=(col+.5)*stepX,[px,py]=photoUnturn(x,y),u=Math.floor((px-left)/zoom),v=Math.floor((py-top)/zoom);
        if(u<0||u>=photo.width||v<0||v>=photo.height)continue;
        const sample=photo.bytes[v*photo.width+u];
        if(!sample)continue;
        // Lift dark metal into printable half-tones without flattening specular highlights.
        const light=Math.max(0,Math.min(.999,.5+(Math.sqrt(sample/255)-.5)*(.61+params.depth/100)));
        // Size and opacity preserve the photographed light across the mixed glyphs.
        const band=Math.floor(light*8);
        const letter=(etched ? Math.floor(col/5)+Math.floor(row/2)+band : col+2*row)%letters.length;
        const base=artIndex(alphabet[mixedGlyph(row,col,light,letter)]);
        const shade=etched ? band/7 : light;
        // Camera-space axes from the photograph: panels slope down to the right,
        // while the cylinder recedes up to the right. The rim is a foreshortened circle.
        const rx=(u-105)*.79+(v-97)*.61, ry=-(u-105)*.61+(v-97)*.79;
        const rim=Math.hypot(rx/32,ry/24);
        const section=photo.sections ? photo.sections[v*photo.width+u] : insidePanel(u,v,panels[0])?0:insidePanel(u,v,panels[1])?2:rim<1?3:1;
        cells.push({x,y,row,col,section,base,z:1-shade,
          ratio:factor*(.34+1.02*shade)});
      }
    }
  }
  let stars=[],starTime=0;
  const signalPhrases=['·–→','…',':·','→','–·–','…→','·'];
  function supportsSignalSymbols(){
    return isPhotoShape()||['wave','text','text-3d'].includes(params.shape);
  }
  function putSignalPhrase(target,x,y,phrase,ratio,row,depth){
    const pitch=params.glyph*ratio*.85;
    for(let col=0;col<phrase.length;col++){
      target.push({x:x+(col-(phrase.length-1)/2)*pitch,y,row,col,section:'signal',
        base:artIndex(phrase[col]),z:depth,ratio});
    }
  }
  // fixed signal positions around the old satellite picture; the 2026-11-25 satellite uses free positions (empty list)
  const satelliteAnchors=[];
  const oldSatelliteAnchors=[
      [.32,.29],[.39,.33],[.43,.27],[.47,.22],[.51,.20],[.57,.12],[.62,.07],
      [.89,.24],[.95,.22],[.90,.31],[.94,.37],[.87,.45],[.93,.50],[.82,.56],
      [.20,.76],[.07,.84],[.025,.94],[.16,.90],[.26,.96],[.05,1.07],[.13,1.21],
      [.18,1.35],[.27,1.44],[.35,1.39],[.39,1.24],[.46,1.31],[.49,1.06],[.57,1.13],[.64,1.03]
    ];
  function surroundingSignals(){
    if(!cells.length||params.symbolCount===0)return [];
    const satellite=params.shape==='satellite',photo=satellite?satelliteSamples:null,fit=photo?photoFit(photo):0;
    const photoWidth=photo?photo.width*fit:0,photoHeight=photo?photo.height*fit:0;
    const left=(width-photoWidth)/2,top=(height-photoHeight)/2;
    // Use the same full-size type as the illuminated face or primary signal trace.
    let ratio=0;
    let bounds={left:Infinity,right:-Infinity,top:Infinity,bottom:-Infinity};
    for(const p of cells){
      if(p.hidden)continue;
      ratio=Math.max(ratio,p.ratio);
      bounds.left=Math.min(bounds.left,p.x);bounds.right=Math.max(bounds.right,p.x);
      bounds.top=Math.min(bounds.top,p.y);bounds.bottom=Math.max(bounds.bottom,p.y);
    }
    if(!ratio)return [];
    if(extrudedModel)bounds=extrudedModel.sweep;
    if(params.shape==='wave'){
      const {left,length,mid,amplitude,pitch,signal}=waveModel;
      let peak=0;
      for(const value of signal)peak=Math.max(peak,Math.abs(value));
      const extent=peak*amplitude+pitch;
      bounds={left,right:left+length,top:mid-extent,bottom:mid+extent};
    }
    const random=fieldRandom(params.shape==='wave'?params.waveSeed:73519);
    const anchors=[],marks=[],em=params.glyph*ratio;
    for(let attempt=0;marks.length<params.symbolCount&&attempt<12000;attempt++){
      let x=width*(.025+.95*random()),y=height*(.025+.95*random());
      if(satellite&&attempt<satelliteAnchors.length){
        const [u,v]=satelliteAnchors[attempt];
        x=left+u*photoWidth;y=top+Math.min(1,v)*photoHeight+Math.max(0,v-1)*Math.min(photoHeight,top*1.9);
      }
      const phrase=signalPhrases[anchors.length%signalPhrases.length];
      const halfWidth=em*(1+.85*(phrase.length-1))/2;
      if(x-halfWidth<0||x+halfWidth>width||y-em/2<0||y+em/2>height)continue;
      if(satellite){
        const [qx,qy]=photoUnturn(x,y),px=(qx-left)/fit,py=(qy-top)/fit;
        const rx=(halfWidth+em)/fit,ry=em*1.5/fit;
        let occupied=false;
        for(let sy=Math.max(0,Math.floor(py-ry));sy<=Math.min(photo.height-1,Math.ceil(py+ry))&&!occupied;sy++){
          for(let sx=Math.max(0,Math.floor(px-rx));sx<=Math.min(photo.width-1,Math.ceil(px+rx));sx++){
            if(photo.bytes[sy*photo.width+sx]){occupied=true;break;}
          }
        }
        if(occupied)continue;
      }else{
        const dx=Math.max(bounds.left-x-halfWidth,x-halfWidth-bounds.right,0);
        const dy=Math.max(bounds.top-y-em/2,y-em/2-bounds.bottom,0);
        const distance=Math.hypot(dx,dy);
        if(distance<em*.65||distance>height*.25)continue;
      }
      const gap=attempt<1200?20:3;
      if(anchors.some(a=>Math.abs(a.x-x)<a.halfWidth+halfWidth+gap&&Math.abs(a.y-y)<em+gap))continue;
      anchors.push({x,y,halfWidth});
      putSignalPhrase(marks,x,y,phrase,ratio,-anchors.length,.35+.24*random());
    }
    return marks.slice(0,params.symbolCount);
  }
  function addStars(){
    const photo=satelliteSamples, zoom=Math.min(width*.9/photo.width,height*.76/photo.height);
    const left=(width-photo.width*zoom)/2, top=(height-photo.height*zoom)/2;
    let seed=91274;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<Math.min(320,width*height/5300);i++){
      const x=random()*width,y=random()*height;
      const [qx,qy]=photoUnturn(params.reverse?width-x:x,y),u=Math.floor((qx-left)/zoom),v=Math.floor((qy-top)/zoom);
      // Leave a clear rim around the sampled silhouette.
      let occupied=false;
      for(let dy=-3;dy<=3&&!occupied;dy++)for(let dx=-3;dx<=3;dx++){
        const px=u+dx,py=v+dy;
        if(px>=0&&py>=0&&px<photo.width&&py<photo.height&&photo.bytes[py*photo.width+px]){occupied=true;break;}
      }
      if(occupied)continue;
      const bright=random()>.87;
      const letter=artIndex(bright?'+':'·'), size=bright?.54:.20+.24*random();
      const point={x,y,z:.64,letter,incoming:letter,shift:0,slotWidth:0,ratio:size};
      stars.push({point,size,phase:random()*6.28,rate:.6+random()});cells.push(point);
    }
    positionStars();
  }
  function positionStars(){
    for(const {point,size,phase,rate} of stars)point.ratio=size*(1+.19*Math.sin(phase+starTime*rate));
  }
  function build(){
    // The glyph layout uses a fixed design space inside the Full HD artboard.
    width=1280;height=720;
    mask.width=width;mask.height=height;
    m.font=font(300);
    const txt=params[textKey()].trim(), metrics=m.measureText(txt);
    lambdaMask=null;cells=[];stars=[];extrudedModel=null;fieldSamples=[];fieldFrame=-1;ribbonModel=null;newsModel=null;
    const wave=params.shape==='wave',field=params.shape==='field';
    const alphabetDescription=({lepto:'LEPTO + symbols',binary:'binary digits',mixed:'LEPTO + binary + symbols'})[params.waveAlphabet];
    id('art').setAttribute('aria-label',field&&params.variant==='signal-icons'?'High signal loss, limited scalability and poor availability drawn in glyphs.':isPhotoShape()?((params.shape==='ground-antenna'?'Upright ground antenna with three stacked receiver panels and two reflectors':params.reverse?'Mirrored satellite':'Satellite')+' rendered in '+alphabetDescription+(params.shape==='satellite'&&params.stars?' with stars.':'.')):field?fieldPatterns.find(p=>p.id===params.variant).name+' typographic composition with staggered motion in local groups.':wave?'A digital signal travels left to right. Earlier clock-aligned traces form an eye diagram behind the live signal. Drawn with '+alphabetDescription+'.':(params.shape==='text-3d'?'Extruded outline of ':'Outline of ')+txt+' in letters, numbers, arrows and operators.');
    if(isPhotoShape())buildPhoto(shapePhoto());
    else if(isTraffic()){
      traffic=makeTraffic({width,height,spacing:params.spacing,fast:params.shape==='traffic-fast',bottleneck:params.shape==='traffic-bottleneck',fleetSeed,outline:outlines(),alphabet,glyphIndex:artIndex,alphabetMode:params.waveAlphabet});
      colorTop=height*.27;colorBottom=height*.75;
      id('trafficArt').setAttribute('aria-label',params.shape==='traffic-bottleneck'?'Three queues of cars accelerate into eight open lanes':params.shape==='traffic-fast'?'Fast traffic in eight lanes':'Three lanes of slow traffic');
    }else if(field)buildField();
    else if(wave)buildWave();
    else if(txt&&params.shape==='text-3d'){
      extrudedModel=makeExtrudedText({text:txt,metrics,font:font(300),width,height,
        spacing:params.spacing,tail:params.tail,angle:params.angle,contrast:params.depth,
        makeGlyph:(row,col,light)=>artIndex(alphabet[mixedGlyph(row,col,light,(col+2*row)%letters.length)])});
      cells=extrudedModel.points;
      colorTop=height*.51-extrudedModel.span/2;colorBottom=colorTop+extrudedModel.span;
    }else if(txt){
      const left=metrics.actualBoundingBoxLeft, right=metrics.actualBoundingBoxRight;
      const top=metrics.actualBoundingBoxAscent, bottom=metrics.actualBoundingBoxDescent;
      const pose=new DOMMatrix();
      if(params.pose==='tilted')pose.rotateSelf(7).skewXSelf(-15);
      const boxWidth=left+right,boxHeight=top+bottom;
      const spanX=Math.abs(pose.a)*boxWidth+Math.abs(pose.c)*boxHeight;
      const spanY=Math.abs(pose.b)*boxWidth+Math.abs(pose.d)*boxHeight;
      const angle=params.angle*Math.PI/180;
      const length=params.tail;
      const dx=length*Math.cos(angle),dy=-length*Math.sin(angle);
      const scale=Math.min((width*.86)/Math.max(1,spanX),(height*.63)/Math.max(1,spanY));
      const cx=width*.5,cy=height*.51;
      m.translate(cx,cy);m.scale(scale,scale);
      m.transform(pose.a,pose.b,pose.c,pose.d,0,0);
      colorTop=cy-scale*spanY/2;
      colorBottom=cy+Math.max(1,scale*spanY)/2;
      const originX=(left-right)/2, originY=(top-bottom)/2;
      const em=300*scale;
      const sy=Math.max(2,Math.min(params.spacing,em*.022)), sx=sy*.86;
      const core=Math.min(sy*.70,em*.011);
      // Express the screen-space trail vector in the posed letter's coordinates.
      const tail=pose.inverse().transformPoint(new DOMPoint(dx/scale,dy/scale));
      const layers=Math.ceil(length/Math.max(1,core*.8));
      m.lineJoin='round';
      m.lineWidth=2*core/scale;
      // Sweep a constant-width rim along a single ray. Red encodes proximity to the face.
      for(let layer=layers;layer>0;layer--){
        const distance=layer/layers;
        const tone=Math.round(245*(1-distance));
        m.strokeStyle='rgb('+tone+',0,0)';
        m.strokeText(txt,originX+tail.x*distance,originY+tail.y*distance);
      }
      // The front face occludes the trail and stays hollow.
      m.globalCompositeOperation='destination-out';
      m.fillText(txt,originX,originY);
      m.globalCompositeOperation='source-over';
      m.strokeStyle='#ff0000';m.strokeText(txt,originX,originY);
      const pixels=m.getImageData(0,0,width,height).data;
      const glyphScale=sy/params.spacing;
      for(let row=0;(row+.5)*sy<height;row++){
        const y=(row+.5)*sy;
        for(let col=0;(col+.5)*sx<width;col++){
          const x=(col+.5)*sx;
          const i=(Math.floor(y)*width+Math.floor(x))*4;
          if(pixels[i+3]<90)continue;
          const z=1-pixels[i]/255;
          const ratio=glyphScale*(.16+.84*Math.pow(1-z,1.15));
          const base=artIndex(alphabet[mixedGlyph(row,col,1-z,(col+2*row)%letters.length)]);
          cells.push({x,y,row,col,ratio,z,base});
        }
      }
    }
    runs=wave||isTraffic()||ribbonModel||newsModel?[]:makeRuns(cells);
    extrudedModel?.turn(params.turnAngle);
    if(params.signalSymbols&&supportsSignalSymbols()){
      const marks=surroundingSignals();
      runs.push(...makeRuns(marks));
      cells=cells.concat(marks);
    }
    if(params.shape==='satellite'){
      if(params.reverse)for(const p of cells)p.x=width-p.x;
      if(params.stars)addStars();
    }
    for(const p of cells){
      if(p.ink==null)p.ink=Math.round((1-Math.max(0,Math.min(1,p.z)))*4);
    }
    renderFilm();output?.resize();draw();
  }
  // The panel footprints use the same 252 x 138 coordinates as the photo samples.
  const panels=[
    [[1,61],[23,46],[91,66],[82,84],[3,65]],
    [[137,96],[159,85],[252,108],[252,114],[233,131],[141,103]]
  ];
  function insidePanel(x,y,polygon){
    let inside=false;
    for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
      const [ax,ay]=polygon[i], [bx,by]=polygon[j];
      if((ay>y)!==(by>y) && x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
    }
    return inside;
  }
  let runs=[];
  function makeRuns(points){
    const groups=[];
    let run=null, limit=0, previous=null;
    for(const p of points){
      if(!previous || p.row!==previous.row || p.col!==previous.col+1 ||
         p.section!==previous.section || run.cells.length>=limit){
        limit=4+Math.floor(Math.random()*6);
        run={cells:[],offset:0,direction:params.shape==='field'||Math.random()>=.5?1:-1,
          clock:-Math.random()*3.8,duration:.34+Math.random()*.23,steps:2};
        groups.push(run);
      }
      run.cells.push(p);
      p.letter=p.base;p.incoming=p.base;p.shift=0;p.slotWidth=0;
      previous=p;
    }
    const active=groups.filter(run=>run.cells.length>=3||run.cells[0].cellPitch);
    for(const run of active){
      const pitch=run.cells[0].cellPitch??(run.cells[1].x-run.cells[0].x);
      for(const p of run.cells)p.slotWidth=pitch;
    }
    return active;
  }
  function advance(dt){
    filmGrid.advance(dt);
    if(ribbonModel){
      fieldTime+=dt;
      const settings=params.fieldSettings.aperture;
      if(settings.animatePhase){
        aperturePhase+=dt*18;
        const angle=((Math.round(aperturePhase)+180)%360+360)%360-180;
        if(angle!==settings.phaseShift){
          settings.phaseShift=angle;
          events.phase?.(angle);
        }
      }
      ribbonModel.position(fieldTime,aperturePhase);
    }
    else if(newsModel){fieldTime+=dt;newsModel.position(fieldTime);}
    else if(fieldSamples.length){fieldTime+=dt;positionField();}
    if(extrudedModel&&params.autoRotate){
      params.turnAngle=(params.turnAngle+dt*36+540)%360-180;
      extrudedModel.turn(params.turnAngle);events.turn?.();
    }
    if(params.shape==='wave'){waveTime+=dt;positionWave();}
    if(isTraffic()){trafficTime+=dt;return;}
    if(stars.length){starTime+=dt;positionStars();}
    for(const run of runs){
      run.clock+=dt;
      if(run.clock<0)continue;
      const n=run.cells.length;
      const stagger=.085;
      const progress=run.clock/run.duration;
      for(let i=0;i<n;i++){
        const p=run.cells[i];
        const order=run.direction>0?i:n-1-i;
        const travel=Math.min(run.steps,Math.max(0,progress-order*stagger));
        const whole=Math.floor(travel), t=travel-whole;
        const source=(i-run.offset-run.direction*whole+3*n)%n;
        p.letter=run.cells[source].base;
        p.incoming=run.cells[(source-run.direction+n)%n].base;
        p.shift=0;p.squeeze=1;p.visibility=1;
        if(params.kinetic==='slide'){
          p.shift=run.direction*t*t*(3-2*t);
        }else{
          if(t>=.5)p.letter=p.incoming;
          if(params.kinetic==='flip')p.squeeze=Math.max(.035,Math.abs(Math.cos(Math.PI*t)));
          else if(t>.28&&t<.62)p.visibility=.035;
        }
      }
      if(progress>=run.steps+(n-1)*stagger){
        run.offset=(run.offset+run.direction*run.steps+n)%n;
        run.clock=-1.8-Math.random()*4.3;
        run.duration=.32+Math.random()*.28;
        run.steps=Math.random()<.65?1:2;
        if(params.shape!=='field'&&Math.random()<.34)run.direction*=-1;
      }
    }
  }
  function draw(){
    if(!output)return;
    if(isTraffic()){
      sizeCanvas(trafficCanvas);
      traffic.paint(trafficCanvas,trafficTime,params);return;
    }
    output.begin();
    for(const p of cells)if(!p.hidden)output.glyph(p);
    output.end();
  }
  function glyphTileSize(p){return params.glyph*p.ratio*64/50;}
  // The box of the visible glyphs after the view transform, as fractions of the frame, for the PNG and SVG export.
  // A glyph spans about 0.36 em to each side of its centre. null: no glyph cells (traffic), so the whole frame.
  function contentBox(){
    if(isTraffic()||!cells.length)return null;
    const zoom=params.scale/100,dx=width*(.5+params.x/100-.5*zoom),dy=height*(.5+params.y/100-.5*zoom);
    let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(const p of cells){
      if(p.hidden||(p.visibility??1)<=0)continue;
      const r=glyphTileSize(p)*46/64*.36+1,s=Math.max(r,(p.slotWidth||0)/2);
      x0=Math.min(x0,p.x-s);x1=Math.max(x1,p.x+s);y0=Math.min(y0,p.y-r);y1=Math.max(y1,p.y+r);
    }
    const X0=Math.max(0,dx+x0*zoom),Y0=Math.max(0,dy+y0*zoom),X1=Math.min(width,dx+x1*zoom),Y1=Math.min(height,dy+y1*zoom);
    if(!(X1>X0&&Y1>Y0))return null;
    return {x:X0/width,y:Y0/height,w:(X1-X0)/width,h:(Y1-Y0)/height};
  }
  function transparentSvg(){
    if(isTraffic())return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+artboard.width+'" height="'+artboard.height+'" viewBox="0 0 '+width+' '+height+'">'+filmGrid.snapshot(width,height)+traffic.svg(trafficTime,params)+'</svg>';
    const num=value=>Number(value.toFixed(4));
    const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
    const first=rgb(params.first), second=params.colorMode==='solid'?first:rgb(params.second);
    const definitions=[], shapes=[], used=new Set();
    for(const p of cells){
      if(p.hidden)continue;
      const tint=Math.max(0,Math.min(1,(p.y-colorTop)/(colorBottom-colorTop)));
      const white=isPhotoShape()&&params.pattern==='glow'?Math.max(0,1-p.z/.18)**2:0;
      const color=usesInk()?inkHex[inkIndex(p)].slice(1):first.map((from,i)=>{
        const value=from+(second[i]-from)*tint;
        return Math.round(value+(255-value)*white).toString(16).padStart(2,'0');
      }).join('');
      const tile=glyphTileSize(p), slot=p.slotWidth||tile;
      const em=tile*46/64;
      function add(letter,shift){
        const center=p.x+slot*shift;
        const from=Math.max(p.x-slot/2,center-slot/2,center-tile/2);
        const to=Math.min(p.x+slot/2,center+slot/2,center+tile/2);
        if(to<=from)return;
        used.add(letter);
        const use='<use xlink:href="#g'+letter+'" fill="#'+color+'" opacity="'+num((1-p.z*.48)*(p.visibility??1))+'"';
        if(slot>=tile && shift===0){
          shapes.push(use+' transform="translate('+num(center)+' '+num(p.y)+') scale('+num(em)+')"/>');
        }else{
          // A nested viewport clips both sliding glyphs at the same slot edges as the canvas.
          shapes.push('<svg x="'+num(from)+'" y="'+num(p.y-tile/2)+'" width="'+num(to-from)+'" height="'+num(tile)+'" viewBox="'+
            [num((from-center)/em),num(-tile/2/em),num((to-from)/em),num(tile/em)].join(' ')+'" preserveAspectRatio="none" overflow="hidden">'+use+'/></svg>');
        }
      }
      const squash=p.squeeze??1;
      if(squash!==1)shapes.push('<g transform="translate(0 '+num(p.y*(1-squash))+') scale(1 '+num(squash)+')">');
      add(p.letter,p.shift);
      if(p.shift)add(p.incoming,p.shift-Math.sign(p.shift));
      if(squash!==1)shapes.push('</g>');
    }
    for(const index of used){
      definitions.push('<path id="g'+index+'" d="'+outlines()[alphabet[index]]+'"/>');
    }
    const zoom=params.scale/100;
    const dx=width*(.5+params.x/100-.5*zoom),dy=height*(.5+params.y/100-.5*zoom);
    if(lambdaMask){
      const {x,y,scale}=lambdaMask;
      definitions.push('<mask id="lambdaVoid" maskUnits="userSpaceOnUse" x="0" y="0" width="'+width+'" height="'+height+'"><rect width="'+width+'" height="'+height+'" fill="white"/><path d="'+lambdaPathData+'" transform="translate('+x+' '+y+') scale('+scale+')" fill="black"/></mask>');
      shapes.unshift('<g mask="url(#lambdaVoid)">');shapes.push('</g>');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+artboard.width+'" height="'+artboard.height+'" viewBox="0 0 '+width+' '+height+'" preserveAspectRatio="none"><defs>'+
      definitions.join('')+'</defs>'+filmGrid.snapshot(width,height)+'<g transform="translate('+num(dx)+' '+num(dy)+') scale('+num(zoom)+')">'+shapes.join('')+'</g></svg>';
  }
  function canvasOutput(target){
    const ctx=target.getContext('2d');
    function paintCell(p){
      const size=glyphTileSize(p),slot=p.slotWidth||size;
      const left=p.x-slot/2,right=left+slot;
      function paintLetter(letter,shift){
        const center=p.x+slot*shift;
        const from=Math.max(left,center-slot/2,center-size/2);
        const to=Math.min(right,center+slot/2,center+size/2);
        if(from>=to)return;
        const source=letter*64+64*((from-center)/size+.5);
        const height=size*(p.squeeze??1), tile=usesInk()?coloredAtlases[inkIndex(p)]:atlas;
        ctx.drawImage(tile,source,0,64*(to-from)/size,64,from,p.y-height/2,to-from,height);
      }
      paintLetter(p.letter,p.shift);
      if(p.shift)paintLetter(p.incoming,p.shift-Math.sign(p.shift));
    }
    return {
      resize(){sizeCanvas(target);},
      begin(){ctx.setTransform(target.width/width,0,0,target.height/height,0,0);ctx.clearRect(0,0,width,height);
        ctx.translate(width*(.5+params.x/100),height*(.5+params.y/100));ctx.scale(params.scale/100,params.scale/100);
        ctx.translate(-width*.5,-height*.5);
      },
      glyph(p){ctx.globalAlpha=(1-p.z*.48)*(p.visibility??1);paintCell(p);},
      end(){
        ctx.globalAlpha=1;
        if(lambdaMask){
          ctx.save();ctx.translate(lambdaMask.x,lambdaMask.y);ctx.scale(lambdaMask.scale,lambdaMask.scale);
          ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.fill(lambdaPath);ctx.restore();
        }
        if(usesInk())return;ctx.globalCompositeOperation='source-in';
        const fill=ctx.createLinearGradient(0,colorTop,0,colorBottom);
        fill.addColorStop(0,params.first);fill.addColorStop(1,params.colorMode==='solid'?params.first:params.second);
        ctx.fillStyle=fill;ctx.fillRect(0,0,width,height);ctx.globalCompositeOperation='source-over';
        if(isPhotoShape() && params.pattern==='glow'){
          for(const p of cells){
            const white=Math.max(0,1-p.z/.18)**2;
            if(white>0){ctx.globalAlpha=white;paintCell(p);}
          }
          ctx.globalAlpha=1;
        }
      }
    };
  }
  function threeOutput(T,target){
    const renderer=new T.WebGLRenderer({canvas:target,alpha:true,antialias:true,powerPreference:'low-power'});
    renderer.setClearColor(0,0);
    const tex=new T.CanvasTexture(atlas);tex.generateMipmaps=true;
    const scene=new T.Scene(),camera=new T.Camera();
    const quad=new T.PlaneGeometry(1,1);
    const geo=new T.InstancedBufferGeometry();
    geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv);
    const uniforms={screen:{value:new T.Vector2()},atlas:{value:tex},topColor:{value:new T.Color()},bottomColor:{value:new T.Color()},bounds:{value:new T.Vector2()},preset:{value:0},glow:{value:0},viewTransform:{value:new T.Vector3()}};
    const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,depthTest:false,
      vertexShader:`uniform vec3 viewTransform;
        uniform vec2 screen,bounds;
        attribute vec4 placement,slideStyle,inkStyle;
        varying vec3 printInk; varying float depthAlpha;
        varying vec2 tileUv;
        varying vec4 glyphs;
        varying float tint,alpha;
        void main(){
          vec2 center=vec2(placement.x,screen.y-placement.y);
          vec2 dimensions=vec2(slideStyle.w,placement.z*inkStyle.w);
          printInk=inkStyle.rgb;
          vec2 clip=(center+position.xy*dimensions)/screen*2.-1.;
          gl_Position=vec4(clip*viewTransform.z+viewTransform.xy,0.,1.);
          tileUv=uv;
          glyphs=vec4(placement.w,slideStyle.y,slideStyle.z,slideStyle.w/placement.z);
          tint=clamp((placement.y-bounds.x)/(bounds.y-bounds.x),0.,1.);
          alpha=abs(slideStyle.x);depthAlpha=alpha; if(slideStyle.x<0.)alpha*=.035;
        }`,
      fragmentShader:`uniform sampler2D atlas;uniform vec3 topColor,bottomColor;uniform float glow,preset;varying vec3 printInk; varying float depthAlpha;
        varying vec2 tileUv;varying vec4 glyphs;varying float tint,alpha;
        void main(){
          float localX=tileUv.x-glyphs.z;
          float letter=(localX<0.||localX>=1.)?glyphs.y:glyphs.x;
          float u=(fract(localX)-.5)*glyphs.w+.5;
          // Take derivatives before wrapping the slide. Adjacent letters can be far apart in the atlas.
          vec2 atlasScale=vec2(glyphs.w/${alphabet.length}.,1.);
          vec2 dx=dFdx(tileUv)*atlasScale,dy=dFdy(tileUv)*atlasScale;
          if(u<0.||u>1.)discard;
          vec2 glyphUv=vec2((letter+u)/${alphabet.length}.,tileUv.y);
          float white=glow*pow(clamp(1.-(1.-depthAlpha)/.0864,0.,1.),2.);
          gl_FragColor=vec4(mix(mix(mix(topColor,bottomColor,tint),vec3(1.),white),printInk,preset),textureGrad(atlas,glyphUv,dx,dy).a*alpha);
        }`});
    const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;scene.add(mesh);
    const silhouette=new T.Shape(lambdaOutline.map(([x,y])=>new T.Vector2(x,y)));
    const cutoutMaterial=new T.ShaderMaterial({
      uniforms:{screen:uniforms.screen,viewTransform:uniforms.viewTransform,originScale:{value:new T.Vector3()}},
      transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.NoBlending,
      vertexShader:`uniform vec2 screen;uniform vec3 viewTransform,originScale;
        void main(){
          vec2 world=originScale.xy+position.xy*originScale.z;
          vec2 clip=vec2(world.x,screen.y-world.y)/screen*2.-1.;
          gl_Position=vec4(clip*viewTransform.z+viewTransform.xy,0.,1.);
        }`,
      fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
    });
    const cutout=new T.Mesh(new T.ShapeGeometry(silhouette),cutoutMaterial);
    cutout.frustumCulled=false;cutout.renderOrder=1;cutoutMaterial.forceSinglePass=true;
    scene.add(cutout);
    let placements,styles,inks,index=0;
    return {
      resize(){
        if(target.width!==pixelWidth||target.height!==pixelHeight)renderer.setSize(pixelWidth,pixelHeight,false);
        uniforms.screen.value.set(width,height);
        const needed=cells.length;
        if(!placements||placements.count<needed){
          const capacity=Math.max(1,needed);
          if(placements)geo.dispose();
          placements=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
          styles=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
          inks=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage);
          geo.setAttribute('inkStyle',inks);geo.setAttribute('placement',placements);geo.setAttribute('slideStyle',styles);
        }
      },
      refreshFont(){tex.needsUpdate=true;},
      begin(){
        cutout.visible=Boolean(lambdaMask);
        if(lambdaMask)cutoutMaterial.uniforms.originScale.value.set(lambdaMask.x,lambdaMask.y,lambdaMask.scale);
        uniforms.viewTransform.value.set(params.x/50,-params.y/50,params.scale/100);
        uniforms.preset.value=usesInk()?1:0;
        uniforms.glow.value=isPhotoShape()&&params.pattern==='glow'?1:0;
        index=0;uniforms.bounds.value.set(colorTop,colorBottom);
        uniforms.topColor.value.setStyle(params.first,T.LinearSRGBColorSpace);
        uniforms.bottomColor.value.setStyle(params.colorMode==='solid'?params.first:params.second,T.LinearSRGBColorSpace);
      },
      glyph(p){
        const size=glyphTileSize(p);
        placements.setXYZW(index,p.x,p.y,size,p.letter);
        const rgb=inkRgb[inkIndex(p)];inks.setXYZW(index,rgb[0],rgb[1],rgb[2],p.squeeze??1);
        const opacity=ribbonModel?(p.visibility??1):(p.visibility<1?-1:1);
        styles.setXYZW(index++,opacity*(1-p.z*.48),p.incoming,p.shift,p.slotWidth||size);
      },
      end(){placements.needsUpdate=true;styles.needsUpdate=true;inks.needsUpdate=true;geo.instanceCount=index;renderer.render(scene,camera);}
    };
  }

  function start(loadThree){
    resizeSurface();updateAtlas();output=canvasOutput(canvas);build();
    new ResizeObserver(resizeSurface).observe(stage);
    watchPixelDensity();
    Promise.all(['normal','italic'].map(style=>document.fonts.load(style+' 400 46px "Fragment Mono"')))
      .then(()=>{updateAtlas();build();}).catch(()=>{});
    loadThree().then(T=>{
      const gpuCanvas=canvas.cloneNode(false),gpu=threeOutput(T,gpuCanvas);
      gpu.resize();output=gpu;canvas.replaceWith(gpuCanvas);draw();
      gpuCanvas.addEventListener('webglcontextlost',e=>{
        e.preventDefault();gpuCanvas.replaceWith(canvas);output=canvasOutput(canvas);build();
      });
    }).catch(()=>{});
  }
  return {start,build,advance,draw,setExportResolution,filmGrid,renderFilm,isTraffic,isPhotoShape,supportsSignalSymbols,
    transparentSvg,contentBox,updateAtlas,updateVolumeInks,compositionPalette,
    get smooth(){return Boolean(lambdaMask||ribbonModel||newsModel);},
    turn(){extrudedModel?.turn(params.turnAngle);},
    setPhase(value){aperturePhase=value;},
    adjustPhase(value){aperturePhase+=((value-aperturePhase+180)%360+360)%360-180;},
    resetField(){fieldTime=0;},resetWave(){waveTime=0;}
  };
}
