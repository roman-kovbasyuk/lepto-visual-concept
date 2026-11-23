// The live layer and vector export use the same SVG geometry and animation phase.
function createFilmGrid(layer, settings){
  const ns='http://www.w3.org/2000/svg';
  const names=['Filter','Polarizer','Grating','Meta-lens','Wave plate'];
  const num=n=>Number(n.toFixed(3));
  function node(parent,name,attrs){
    const element=document.createElementNS(ns,name);
    for(const [key,value] of Object.entries(attrs))element.setAttribute(key,value);
    parent.append(element);
    return element;
  }
  function randomFrom(seed){
    let state=seed>>>0;
    return ()=>{
      state=(state+0x6d2b79f5)>>>0;
      let z=Math.imul(state^(state>>>15),1|state);
      z^=z+Math.imul(z^(z>>>7),61|z);
      return ((z^(z>>>14))>>>0)/4294967296;
    };
  }
  let patterns=[],phase=0,lastFrame=-1,layoutKey='';
  function motif(defs,kind,size,divisions,ox,oy){
    // Repeat a complete tile from the same origin as its frame. The frame
    // already draws the first and last lines, so draw only interior divisions.
    const pitch=size/divisions;
    const circleCount=Math.min(divisions,Math.floor(size/10));
    const waveCount=Math.max(1,Math.round(divisions/2));
    const w=kind===3?size/circleCount:kind===4?size/waveCount:size;
    const h=kind===3?w:kind===4?pitch:size;
    const pattern=node(defs,'pattern',{id:'film-'+kind,patternUnits:'userSpaceOnUse',
      x:ox,y:oy,width:w,height:h,viewBox:'0 0 '+w+' '+h,
      fill:'none',stroke:'currentColor','stroke-width':1});
    if(kind<3){
      const lines=[];
      for(let i=1;i<divisions;i++){
        const at=num(i*pitch);
        if(kind!==2)lines.push('M'+at+' 0V'+size);
        if(kind!==1)lines.push('M0 '+at+'H'+size);
      }
      node(pattern,'path',{d:lines.join('')});
      return;
    }
    const random=randomFrom(settings.filmSeed+kind*131);
    const offset=random()*2*Math.PI,speed=.20+.24*random();
    if(kind===3){
      // Allow enough room for the nine-pixel outside diameter even at maximum density.
      const circle=node(pattern,'circle',{cx:w/2,cy:h/2,r:4});
      patterns.push({element:circle,offset,speed,room:Math.min(2,(w-9)/2)});
    }else{
      patterns.push({element:node(pattern,'path',{}),offset,speed,w,h});
    }
  }
  function tileLayout(cols,rows,seed){
    const random=randomFrom(seed), count=cols*rows;
    if(count===1)return [Math.floor(random()*names.length)];
    // Reserve a neighboring pair. Shuffle all other slots, including intentional blanks.
    const horizontal=cols>1&&(rows===1||random()<.5);
    const a=horizontal?Math.floor(random()*rows)*cols+Math.floor(random()*(cols-1)):
      Math.floor(random()*(rows-1))*cols+Math.floor(random()*cols);
    const b=a+(horizontal?1:cols), repeated=Math.floor(random()*names.length);
    const maxBlanks=count>=names.length+2?count-names.length-1:count-2;
    const blanks=Math.min(maxBlanks,Math.max(1,Math.round(count*(.16+.15*random()))));
    const pool=Array(blanks).fill(-1);
    for(let i=1;i<names.length&&pool.length<count-2;i++)pool.push((repeated+i)%names.length);
    while(pool.length<count-2)pool.push(Math.floor(random()*names.length));
    for(let i=pool.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];
    }
    return Array.from({length:count},(_,i)=>i===a||i===b?repeated:pool.pop());
  }
  function updatePhase(){
    for(const p of patterns){
      const a=phase*p.speed+p.offset;
      if(p.room!==undefined){
        p.element.setAttribute('transform','translate('+num(p.room*Math.sin(a))+' '+num(p.room*Math.cos(a))+')');
        continue;
      }
      // A whole number of waves joins adjacent tiles at the same height and slope.
      const points=[];
      for(let i=0;i<=24;i++){
        const t=i/24;
        points.push((i?'L':'M')+num(p.w*t)+' '+num(p.h*(.5+.23*Math.sin(2*Math.PI*t+a))));
      }
      p.element.setAttribute('d',points.join(''));
    }
  }
  function render(width,height,silhouette){
    layer.style.display=settings.filmEnabled?'block':'none';
    if(!settings.filmEnabled||width<1||height<1)return;
    layer.setAttribute('viewBox','0 0 '+width+' '+height);
    layer.setAttribute('color',settings.filmColor);
    layer.setAttribute('opacity',settings.filmOpacity/100);
    const size=settings.filmTileSize,seed=settings.filmSeed;
    const key=[width,height,size,seed,settings.filmDivisions,settings.filmMarks,Boolean(silhouette)].join('/');
    if(key===layoutKey){
      if(silhouette)layer.querySelector('#film-silhouette').setAttribute('transform',silhouette.transform);
      return;
    }
    layoutKey=key;patterns=[];layer.replaceChildren();
    const defs=node(layer,'defs',{stroke:'currentColor'});
    const cols=Math.ceil(width/size),rows=Math.ceil(height/size);
    const ox=Math.round((width-cols*size)/2),oy=Math.round((height-rows*size)/2);
    for(let k=0;k<names.length;k++)motif(defs,k,size,settings.filmDivisions,ox,oy);
    const field=node(layer,'g',{});
    if(silhouette){
      const mask=node(defs,'mask',{id:'film-occlusion',maskUnits:'userSpaceOnUse',x:0,y:0,width,height,stroke:'none'});
      node(mask,'rect',{width,height,fill:'white'});
      node(mask,'path',{id:'film-silhouette',d:silhouette.path,transform:silhouette.transform,fill:'black','shape-rendering':'crispEdges'});
      field.setAttribute('mask','url(#film-occlusion)');
    }
    const tiles=node(field,'g',{'data-layer':'tiles'});
    const layout=tileLayout(cols,rows,seed);
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const k=layout[row*cols+col];
      if(k<0)continue;
      node(tiles,'rect',{x:ox+col*size,y:oy+row*size,width:size,height:size,
        fill:'url(#film-'+k+')',opacity:.55,'data-film':names[k]});
    }
    let boundaries='',joints='';
    for(let col=0;col<=cols;col++)boundaries+='M'+(ox+col*size)+' 0v'+height;
    for(let row=0;row<=rows;row++)boundaries+='M0 '+(oy+row*size)+'h'+width;
    node(field,'path',{d:boundaries,stroke:'currentColor','stroke-width':1,opacity:.62,fill:'none'});
    if(settings.filmMarks){
      for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
        const x=ox+col*size,y=oy+row*size;
        joints+='M'+(x-4)+' '+y+'h8M'+x+' '+(y-4)+'v8';
      }
      node(field,'path',{d:joints,stroke:'currentColor','stroke-width':1,fill:'none','data-layer':'joints'});
    }
    updatePhase();
  }
  return {
    render,
    reset(){phase=0;lastFrame=-1;layoutKey='';},
    advance(dt){
      if(!settings.filmEnabled||!settings.filmMotion)return;
      phase+=dt;
      const frame=Math.floor(phase*18);
      if(frame!==lastFrame){lastFrame=frame;updatePhase();}
    },
    snapshot(width,height){
      if(!settings.filmEnabled||settings.filmOpacity===0)return '';
      const copy=layer.cloneNode(true);
      for(const key of ['id','class','style','aria-hidden'])copy.removeAttribute(key);
      copy.setAttribute('width',width);copy.setAttribute('height',height);
      copy.setAttribute('preserveAspectRatio','none');
      return new XMLSerializer().serializeToString(copy);
    }
  };
}
