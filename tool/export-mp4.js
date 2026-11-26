import {ArrayBufferTarget,Muxer} from './vendor/mp4-muxer.mjs';

async function selectEncoder(width,height,fps){
  if(window.VideoEncoder&&window.VideoFrame){
    for(const [codec,track] of [['avc1.42002a','avc'],['vp09.00.41.08','vp9']]){
      const config={codec,width,height,framerate:fps,bitrate:Math.max(2000000,width*height*6),latencyMode:'realtime'};
      if(track==='avc')config.avc={format:'avc'};
      if((await VideoEncoder.isConfigSupported(config)).supported)return {config,track};
    }
  }
  throw new Error('MP4 encoding is unavailable in this browser. Open the local studio in Chrome or Safari to export.');
}

function background(width,height,colors,solidColor){
  const layer=document.createElement('canvas');
  layer.width=width;layer.height=height;
  const ctx=layer.getContext('2d');
  if(solidColor){
    ctx.fillStyle=solidColor;ctx.fillRect(0,0,width,height);return layer;
  }
  // Match the stage ellipse, including its center below the visible frame.
  const rx=width*.79,ry=height*.665;
  ctx.translate(width*.54,height*1.22);ctx.scale(rx,ry);
  const glow=ctx.createRadialGradient(0,0,0,0,0,1);
  glow.addColorStop(.33,colors.bottom);glow.addColorStop(.75,colors.middle);glow.addColorStop(1,colors.top);
  ctx.fillStyle=glow;ctx.fillRect(-width*.54/rx,-height*1.22/ry,width/rx,height/ry);
  return layer;
}

async function gridImage(svg){
  if(!svg)return null;
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  return image;
}

function compositor({width,height,colors,solidBackground,mat,gridSvg,artwork,transparent,readback}){
  const surface=document.createElement('canvas');
  surface.width=width;surface.height=height;
  const ctx=surface.getContext('2d',{alpha:!!transparent,willReadFrequently:!!readback});
  // transparent: no backdrop and no mat, only the grid and the artwork
  const backdrop=transparent?null:background(width,height,colors,solidBackground);
  let grid;
  async function paint(refreshGrid){
    if(refreshGrid)grid=await gridImage(gridSvg());
    if(backdrop)ctx.drawImage(backdrop,0,0);else ctx.clearRect(0,0,width,height);
    if(mat&&!transparent)ctx.drawImage(mat,0,0,width,height);
    if(grid)ctx.drawImage(grid,0,0,width,height);
    // Read WebGL immediately after its draw, before the framebuffer clears.
    ctx.drawImage(artwork(),0,0,width,height);
  }
  return {surface,ctx,paint};
}

export async function exportPng(options){
  const {surface,paint}=compositor(options);
  await paint(true);
  // crop: the box of the artwork as fractions of the frame, so the picture has the size of the object
  let out=surface;const c=options.crop;
  if(c){
    const x=Math.floor(c.x*surface.width),y=Math.floor(c.y*surface.height);
    const w=Math.max(1,Math.min(surface.width-x,Math.ceil(c.w*surface.width))),h=Math.max(1,Math.min(surface.height-y,Math.ceil(c.h*surface.height)));
    out=document.createElement('canvas');out.width=w;out.height=h;
    out.getContext('2d').drawImage(surface,x,y,w,h,0,0,w,h);
  }
  return new Promise((resolve,reject)=>out.toBlob(blob=>{
    if(blob)resolve(blob);else reject(new Error('PNG encoding failed.'));
  },'image/png'));
}

export async function exportVideo(options){
  const {width,height,animatedGrid,step,progress,seconds=10,fps=24}=options;
  const frameCount=seconds*fps;
  const {config,track}=await selectEncoder(width,height,fps);
  // readback: a canvas in main memory. The encoder gets plain pixels, not a GPU texture:
  // in some Chrome sessions a texture readback fails, and the video gets empty frames or trails.
  const {surface,ctx,paint}=compositor({...options,readback:true});
  const target=new ArrayBufferTarget();
  const muxer=new Muxer({target,video:{codec:track,width:surface.width,height:surface.height,frameRate:fps},fastStart:'in-memory'});
  let failure;
  const encoder=new VideoEncoder({
    output:(chunk,metadata)=>{
      try{muxer.addVideoChunk(chunk,metadata);}catch(error){failure=error;}
    },
    error:error=>{failure=error;}
  });
  try{
    encoder.configure(config);
    for(let i=0;i<frameCount;i++){
      if(failure)throw failure;
      step(i===0?0:1/fps);
      await paint(i===0||animatedGrid);
      const timestamp=Math.round(i*1e6/fps);
      const pixels=ctx.getImageData(0,0,surface.width,surface.height).data;
      const frame=new VideoFrame(pixels,{format:'RGBX',codedWidth:surface.width,codedHeight:surface.height,timestamp,duration:Math.round((i+1)*1e6/fps)-timestamp});
      try{encoder.encode(frame,{keyFrame:i%(fps*2)===0});}finally{frame.close();}
      if(encoder.encodeQueueSize>=8)await encoder.flush();
      if(i%8===0){
        progress(Math.round(i/frameCount*100));
        await new Promise(resolve=>setTimeout(resolve,0));
      }
    }
    await encoder.flush();
    if(failure)throw failure;
    muxer.finalize();
    return new Blob([target.buffer],{type:'video/mp4'});
  }finally{if(encoder.state!=='closed')encoder.close();}
}

export async function exportGif(options){
  const {GIFEncoder,quantize,nearestColorIndex}=await import('./vendor/gifenc.mjs');
  const {width,height,animatedGrid,step,progress,inkColors}=options;
  // Opaque frames with the scene background, as in the MP4. Some apps do not clear
  // a transparent GIF frame before they draw the next one, so moving glyphs leave trails.
  const {ctx,paint}=compositor({...options,transparent:false,readback:true});
  const gif=GIFEncoder();
  const delayMs=50;
  const frames=10000/delayMs;
  const pixelCount=width*height;
  const indices=new Uint8Array(pixelCount);
  // Cache exact RGB matches across frames so the gradient is stable as glyphs move.
  // Zero means unseen. Palette entries 0..254 are stored as 1..255.
  const colorCache=new Uint8Array(1<<24);
  let palette;
  for(let frame=0;frame<frames;frame++){
    step(frame===0?0:delayMs/1000);
    await paint(frame===0||animatedGrid);
    const rgba=ctx.getImageData(0,0,width,height).data;
    if(frame===0){
      const anchors=[...new Set(inkColors)].map(hex=>
        [1,3,5].map(start=>parseInt(hex.slice(start,start+2),16)));
      palette=quantize(rgba,255-anchors.length).concat(anchors);
    }
    for(let i=0,j=0;i<pixelCount;i++,j+=4){
      const r=rgba[j],g=rgba[j+1],b=rgba[j+2];
      const key=(r<<16)|(g<<8)|b;
      let entry=colorCache[key];
      if(entry===0)entry=colorCache[key]=1+nearestColorIndex(palette,[r,g,b]);
      indices[i]=entry-1;
    }
    // Each frame covers the full canvas, so the viewer does not need to clear it.
    gif.writeFrame(indices,width,height,{palette:frame===0?palette:null,repeat:0,delay:delayMs,dispose:1});
    progress(Math.round((frame+1)/frames*100));
    await new Promise(resolve=>setTimeout(resolve,0));
  }
  gif.finish();
  return new Blob([gif.bytesView()],{type:'image/gif'});
}
