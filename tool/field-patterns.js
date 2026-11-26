// Each sampler maps a location on the type grid to a signal over time.
// A null sample is permanently empty. Sampled levels: 0 gap, 1 trace, 2 payload, 3 leading edge.
const fieldFraction=x=>x-Math.floor(x);
function fieldRandom(seed){
  let state=seed>>>0;
  return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
}

function fiveChannels(amount,seed){
  const random=fieldRandom(seed);
  const channels=Array.from({length:5},()=>({
    offset:random(),slots:2+Math.floor(random()*4),rate:.09+random()*.13,
    levels:Array.from({length:8},()=>.24+random()*.67)
  }));
  return (x,y)=>{
    const lane=Math.min(4,Math.floor(y*5)),local=fieldFraction(y*5);
    const distance=Math.abs(local-.5)*2,channel=channels[lane];
    if(distance>.88)return null;
    return time=>{
      const phase=x*channel.slots+channel.offset-time*channel.rate;
      const slot=Math.floor(phase),offset=fieldFraction(phase);
      const level=channel.levels[(slot%8+8)%8];
      if(offset>.23+.64*amount||distance>level)return distance<.085?1:0;
      return offset<.07?3:2;
    };
  };
}

// Sample the two curves at regular phase intervals. Each sample is one horizontal
// run of type. At a crossing, a grid cell prints only once.
function makeApertureRibbons({columns,rows,pitch,rowPitch,left,top,settings,ratio,alphabet,symbols,symbolCount,kinetic}){
  const random=fieldRandom(settings.seed);
  const tau=2*Math.PI,cycles=1.65+.55*random(),offset=tau*random();
  const amplitude=[.43,.20+.09*random()];
  const stride=Math.max(1,Math.round(columns/(cycles*30)));
  const wavelength=Math.max(8,Math.round(columns/(cycles*stride)))*stride;
  const count=settings.ribbonWidth;
  const capacity=2*(Math.ceil((columns+2*count)/stride)+4)*count;
  const points=Array.from({length:capacity},()=>({hidden:true,slotWidth:pitch,ratio}));
  // Build one period in each wave's own coordinates. The silhouette then moves
  // as a rigid strip of type, including when the other wave passes through it.
  const bands=amplitude.map((amp,band)=>{
    const mask=new Uint8Array(wavelength*rows),cells=[];
    const phase=offset;
    for(let source=0;source<wavelength;source+=stride){
      const angle=tau*source/wavelength+phase;
      const row=Math.round((.5+amp*(band===0?Math.sin(angle):Math.cos(angle)))*(rows-1));
      for(let k=0;k<count;k++){
        const col=(source+k-Math.floor(count/2)+wavelength*count)%wavelength;
        const key=row*wavelength+col;
        if(mask[key])continue;
        mask[key]=1;
        cells.push({col,row});
      }
    }
    return {mask,cells};
  });
  function coverage(band,row,col){
    if(row<0||row>=rows)return 0;
    const base=Math.floor(col),fraction=col-base;
    const i=(base%wavelength+wavelength)%wavelength;
    const start=row*wavelength,mask=bands[band].mask;
    return mask[start+i]*(1-fraction)+mask[start+(i+1)%wavelength]*fraction;
  }
  const cellCenter=col=>left+col*pitch;
  const glyph=i=>alphabet[((i%alphabet.length)+alphabet.length)%alphabet.length];
  // Measured in wavelengths per second, so resizing keeps the two motions distinct.
  const rates=[.08,.22];
  const marginX=Math.min(left/pitch,columns*.08),marginY=Math.min(top/rowPitch,rows*.11);
  const span=columns-1+2*marginX;
  const drifters=Array.from({length:symbolCount},()=>{
    const row=random()*(rows-1+2*marginY)-marginY;
    const letter=symbols[Math.floor(random()*symbols.length)];
    const point={y:top+row*rowPitch,z:.67,ink:2,ratio,letter,incoming:letter,shift:0,slotWidth:0};
    return {point,row:Math.round(row),offset:random(),speed:(.04+.12*random())*wavelength};
  });
  const allPoints=points.concat(drifters.map(d=>d.point));

  function position(time,phaseDegrees=settings.phaseShift){
    let used=0;
    const travel=rates.map(rate=>time*rate*wavelength);
    travel[1]-=phaseDegrees/360*wavelength;
    for(let band=0;band<bands.length;band++){
      for(const {col,row} of bands[band].cells){
        const offset=col+travel[band];
        const first=Math.ceil(-offset/wavelength);
        const relay=time*(band===0?1.45:2.1)+row*.067+band*.3;
        const whole=Math.floor(relay),slide=relay-whole;
        for(let repeat=first;;repeat++){
          const source=col+repeat*wavelength,x=source+travel[band];
          if(x>columns-1)break;
          const p=points[used++],index=source+Math.floor(count/2)+band*3-whole;
          p.hidden=false;p.x=cellCenter(x);p.y=top+row*rowPitch;
          p.letter=glyph(index);p.incoming=glyph(index-1);
          p.z=band===0?.07:.32;p.ink=band===0?4:3;
          p.shift=0;p.squeeze=1;
          p.visibility=Math.max(0,Math.min(1,x,columns-1-x));
          if(band===1)p.visibility*=1-coverage(0,row,x-travel[0]);
          if(kinetic==='slide')p.shift=slide;
          else{
            const blend=Math.min(1,slide*2);
            if(blend>=.5)p.letter=p.incoming;
            if(kinetic==='flip')p.squeeze=Math.max(.035,Math.abs(Math.cos(Math.PI*blend)));
            else if(blend>.3&&blend<.58)p.visibility*=.035;
          }
        }
      }
    }
    for(let i=used;i<points.length;i++)points[i].hidden=true;
    for(const d of drifters){
      const offset=fieldFraction(d.offset+time*d.speed/span)*span;
      const col=offset-marginX;
      d.point.x=cellCenter(col);
      const edgeFade=Math.min(1,offset/2,(span-offset)/2);
      const inside=Math.max(0,Math.min(1,col,columns-1-col));
      d.point.visibility=edgeFade*(1-inside*Math.max(coverage(0,d.row,col-travel[0]),coverage(1,d.row,col-travel[1])));
    }
  }
  return {points:allPoints,position};
}

function switchboardField(amount,seed,{columns=30,rows=11}={}){
  const random=fieldRandom(seed);
  const routes=Array.from({length:6},(_,i)=>{
    const offset=((i+.5)/6-.5)*.76;
    return {start:.5+offset,end:.5+offset*(.28+.66*amount),
      knee:.14+random()*.45,offset:random(),rate:.13+random()*.13};
  });
  const packetWidth=Math.min(.16,6*2.6/columns);
  return (x,y)=>{
    const row=Math.floor(y*rows),nearby=[];
    let trace=0;
    for(const route of routes){
      const turn=Math.max(0,Math.min(1,(x-route.knee)/.23));
      const center=route.start+(route.end-route.start)*turn;
      const distance=Math.abs(row-Math.floor(center*rows));
      if(distance>1)continue;
      if(distance===0)trace=1;
      nearby.push(route);
    }
    if(!nearby.length)return null;
    // All three packet rows share one phase. A quiet route prints only its center line.
    return time=>{
      let level=trace;
      for(const route of nearby){
        const packet=fieldFraction(x*2.6+route.offset-time*route.rate);
        if(packet<packetWidth*.25)return 3;
        if(packet<packetWidth)level=2;
      }
      return level;
    };
  };
}

// Outline traced from the supplied 1561 × 2422 lambda, in source pixels.
const lambdaOutline=[
  [0,0],[0,197],[234,198],[296,204],[352,216],[385,227],[422,244],
  [453,263],[482,286],[505,309],[532,343],[552,375],[578,429],[671,661],
  [116,2026],[114,2031],[116,2032],[327,2032],[774,931],[775,931],[1349,2421],
  [1560,2421],[1557,2410],[869,623],[758,347],[726,281],[707,249],[686,218],
  [659,184],[637,160],[613,137],[584,113],[545,86],[521,72],[487,55],
  [445,38],[376,18],[341,11],[299,5],[231,0]
];
const lambdaPathData='M'+lambdaOutline.map(point=>point.join(' ')).join('L')+'Z';
const lambdaPath=new Path2D(lambdaPathData);
function lambdaScale(width,height,amount){
  return Math.min(width/1561,height/2422)*(.45+.55*amount);
}
function lambdaCutout(x,y,width,height,amount){
  const scale=lambdaScale(width,height,amount);
  const px=(x-width/2)/scale+780.5,py=(y-height/2)/scale+1211;
  if(px<0||px>1561||py<0||py>2422)return false;
  let inside=false;
  for(let i=0,j=lambdaOutline.length-1;i<lambdaOutline.length;j=i++){
    const [ax,ay]=lambdaOutline[j],[bx,by]=lambdaOutline[i];
    if((ay>py)!==(by>py)&&px<ax+(py-ay)*(bx-ax)/(by-ay))inside=!inside;
  }
  return inside;
}

// All geometry is in the same 100-unit design space, including the glyph masks.
const signalWaveCycles=5;
// Density at each rise and fall after the divider, down to silence.
const signalHalfCycleDensity=[.8,.7,.6,.55,.3,.15,0];
const signalWaveStart=2, signalWavePeriod=(100-2*signalWaveStart)/signalWaveCycles;
// The checkbox group is the optical height reference for all three icons.
const signalIconHalfHeight=36;
const signalWaveAmplitude=(signalIconHalfHeight-2)*.8*.88;
function signalWaveCycle(x){
  return Math.floor((x-signalWaveStart)/signalWavePeriod);
}
// After the divider (from the third cycle) the lost signal is drawn at half height.
const signalLossHeight=.5;
function signalWaveHeight(x,cycle){
  const phase=(x-signalWaveStart)/signalWavePeriod-cycle;
  const sine=-Math.cos(2*Math.PI*phase);
  const amplitude=signalWaveAmplitude*(cycle>=2?signalLossHeight:1);
  return 50-amplitude*sine*(1.4-.4*sine*sine);
}
// Measure the stroke in character cells, so its width follows the local normal.
let signalWaveGrid;
function buildSignalWaveGrid(rows,cols){
  const path=new Path2D();
  const steps=Math.max(64,Math.ceil(cols*signalWavePeriod/100)*4)*signalWaveCycles;
  for(let i=0;i<=steps;i++){
    const x=signalWaveStart+i*signalWavePeriod*signalWaveCycles/steps;
    const y=signalWaveHeight(x,signalWaveCycle(x))*rows/100;
    if(i===0)path.moveTo(x*cols/100,y);
    else path.lineTo(x*cols/100,y);
  }
  const cells=new Uint8Array(rows*cols);
  const divider=Math.floor((signalWaveStart+2*signalWavePeriod)*cols/100);
  const top=Math.ceil((50-signalIconHalfHeight)*rows/100-.5);
  const random=fieldRandom(291);
  let remainder=.5;
  for(let col=0;col<cols;col++){
    if(Math.abs(col-divider)<=2){
      if(col===divider){
        for(let row=top;row<rows && (row+.5)*100/rows<=50+signalIconHalfHeight;row+=2){
          cells[row*cols+col]=1;
        }
      }
      continue;
    }
    const x=(col+.5)*100/cols;
    const position=(x-signalWaveStart)/signalWavePeriod;
    if(position<0||position>=signalWaveCycles)continue;
    const candidates=[];
    for(let row=0;row<rows;row++){
      if(signalWaveHit.isPointInStroke(path,col+.5,row+.5))candidates.push(row);
    }
    let density=1;
    if(position>=2){
      const half=(position-2)*2, index=Math.floor(half);
      const start=signalHalfCycleDensity[index],end=signalHalfCycleDensity[index+1];
      density=start+(end-start)*(half-index);
    }
    // Carry fractional glyphs along x, allowing whole columns to vanish at the tail.
    const target=candidates.length*density+remainder;
    const count=Math.floor(target);
    remainder=target-count;
    const phase=random();
    for(let i=0;i<count;i++){
      const row=candidates[Math.floor((i+phase)*candidates.length/count)];
      cells[row*cols+col]=1;
    }
  }
  return {rows,cols,cells};
}
function signalWaveMask(x,y,rows,cols){
  if(x<0||x>=100||y<0||y>=100)return 0;
  if(signalWaveGrid?.rows!==rows||signalWaveGrid.cols!==cols)signalWaveGrid=buildSignalWaveGrid(rows,cols);
  return signalWaveGrid.cells[Math.floor(y*rows/100)*cols+Math.floor(x*cols/100)];
}
const signalParts={
  standard:{tone:1}, grid:{tone:.58}, inactive:{tone:.55},
  accent:{tone:1,accent:true}, question:{tone:.75,accent:true}
};
function dimensionArrow(along,across,length,head){
  const depth=Math.min(along,length-along);
  if(depth<0)return false;
  return Math.abs(across)<=1 || (depth<=head && Math.abs(Math.abs(across)-depth)<=1);
}
function binaryGridRing(x,y,rows,cols){
  const start=50-signalIconHalfHeight, end=50+signalIconHalfHeight, side=(end-start)/4;
  const column=Math.floor(x*cols/100), row=Math.floor(y*rows/100);
  const gridIndex=(v,count)=>Math.floor(v*count/100);
  const left=gridIndex(start,cols), right=gridIndex(end,cols);
  const top=gridIndex(start,rows), bottom=gridIndex(end,rows);
  const localX=column-left,localY=row-top;
  const head=Math.max(3,Math.round(Math.min(cols,rows)*.07));
  const inset=Math.ceil(head/2);
  if(dimensionArrow(localX-inset,localY,right-left-inset,head) ||
     dimensionArrow(localY-inset,localX,bottom-top-inset,head))return signalParts.accent;
  if(column<=left||column>right||row<=top||row>bottom)return null;
  const distance=Math.abs(Math.hypot(x-50,y-50)-signalIconHalfHeight*.72);
  if(distance<=2.8)return signalParts.standard;
  if(distance<=5.2)return null;
  const nearestLine=v=>start+side*Math.round((v-start)/side);
  const vertical=column<right && (row-top)%2===0 && column===gridIndex(nearestLine(x),cols);
  const horizontal=row<bottom && (column-left)%2===0 && row===gridIndex(nearestLine(y),rows);
  return vertical||horizontal ? signalParts.grid : null;
}
const signalWaveHit=document.createElement('canvas').getContext('2d');
signalWaveHit.lineJoin='round';
signalWaveHit.lineWidth=4;
const checkboxHit=document.createElement('canvas').getContext('2d');
checkboxHit.lineCap='round';
checkboxHit.lineJoin='round';
const checkboxTick=new Path2D('M-8 0l5.5 5.5L8 -6');
const checkboxQuestion=new Path2D('M-4.8 -4.3C-4.8 -10.6 5.4 -10.5 5.4 -4.6C5.4 -1 0 -1.2 0 3.2');
function checkboxMask(x,y,cols){
  // Place the four centres an integer number of cells from the centre of the group.
  const offset=Math.round(cols*.20)*100/cols;
  const dx=x-(x<50?50-offset:50+offset), dy=y-(y<50?50-offset:50+offset);
  const active=x<50 && y<50;
  // Measure inward from the outer edge in glyph cells on the square lattice.
  const pitch=100/cols;
  const halfSide=Math.round(.163*cols)*pitch;
  const radius=6.8;
  const qx=Math.abs(dx)-(halfSide-radius), qy=Math.abs(dy)-(halfSide-radius);
  const edge=Math.hypot(Math.max(0,qx),Math.max(0,qy))+Math.min(0,Math.max(qx,qy))-radius;
  if(edge<=0 && edge> -4*pitch)return active?signalParts.standard:signalParts.inactive;
  checkboxHit.lineWidth=active?3.5:2.8;
  if(checkboxHit.isPointInStroke(active?checkboxTick:checkboxQuestion,dx,dy))return active?signalParts.standard:signalParts.question;
  return !active && Math.hypot(dx,dy-7.2)<=1.7 ? signalParts.question : null;
}
function signalIconPart(icon,x,y,rows,cols){
  if(icon===0){
    if(!signalWaveMask(x,y,rows,cols))return null;
    const divider=Math.floor((signalWaveStart+2*signalWavePeriod)*cols/100);
    return Math.floor(x*cols/100)>divider?signalParts.accent:signalParts.standard;
  }
  if(icon===1)return binaryGridRing(x,y,rows,cols);
  return checkboxMask(x,y,cols);
}

function signalIconMask(icon,x,y){
  return signalIconPart(icon,x,y,96,96)?.tone??0;
}

const signalIconScenes=[
  {id:'signal-loss',name:'Signal loss'},
  {id:'signal-scalability',name:'Limited scalability'},
  {id:'signal-availability',name:'Poor availability'}
].map((scene,signalIcon)=>({
  ...scene,signalIcon,control:'Icon size',size:[1740,500],
  mask:(x,y)=>signalIconMask(signalIcon,(x-.5)*(signalIcon===0?110:175)+50,(y-.5)*100+50)
}));
function isSignalIconScene(variant){
  return variant==='signal-icons'||signalIconScenes.some(scene=>scene.id===variant);
}

const fieldPatterns=[
  {id:'lambda',name:'Lambda field',control:'Lambda size',size:[1828,1020],mask:(x,y)=>!lambdaCutout(x*60,y*32,60,32,.5)},
  {id:'signal-icons',name:'Signal icons',control:'Icon size',size:[1740,500],mask:(x,y)=>signalIconMask(Math.min(2,Math.floor(x*3)),(x*3%1)*120-10,y*125-12.5)},
  ...signalIconScenes,
  {id:'poster',name:'Poster',control:'Fold width',size:[940,930],mask:(x,y)=>x<.045||Math.abs(x-.32*Math.abs(2*y-1))<.035||(x>.48*Math.abs(2*y-1)&&x<.54+.40*Math.abs(2*y-1))},
  {id:'c5',name:'C5',control:'Packet length',size:[1680,760],sampler:fiveChannels},
  {id:'aperture',name:'Aperture',size:[1720,860],mask:(x,y)=>Math.abs(y-.5-.43*Math.sin(12*x))<.09||Math.abs(y-.5-.24*Math.cos(12*x))<.08},
  {id:'switchboard',name:'Switchboard',control:'Output spread',size:[1710,820],sampler:switchboardField},
  // random characters scattered like a star field (artwork.js buildStarField); the mask only draws the library thumbnail
  // words in one line that move from right to left, split by random characters (artwork.js buildNews)
  {id:'newsstrip',name:'News strip',control:'Separators',size:[1920,160],mask:(x,y)=>Math.abs(y-.5)<.14&&fieldFraction(x*9.7)<.78},
  {id:'starfield',name:'Star field',size:[1920,1080],mask:(x,y)=>fieldFraction(Math.sin(x*127.1+y*311.7)*43758.5)<.12}
];
