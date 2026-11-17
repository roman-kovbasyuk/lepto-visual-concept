// Sample the two rims and the intervening walls in object space. The type stays
// attached to these samples as the view turns; each glyph faces the reader.
function makeExtrudedText({text,metrics,font,width,height,spacing,tail,angle,contrast,makeGlyph}){
  const left=metrics.actualBoundingBoxLeft,right=metrics.actualBoundingBoxRight;
  const top=metrics.actualBoundingBoxAscent,bottom=metrics.actualBoundingBoxDescent;
  const depth=Math.max(1,Math.min(tail,Math.min(width,height)*.32)/.72);
  const scale=Math.min((width*.87-depth*.6)/Math.max(1,left+right),
    (height*.68-depth*.5)/Math.max(1,top+bottom));
  const pitch=Math.max(2,Math.min(spacing,300*scale*.022)),pad=Math.ceil(pitch*2+2);
  const face=document.createElement('canvas');
  face.width=Math.ceil((left+right)*scale)+2*pad;
  face.height=Math.ceil((top+bottom)*scale)+2*pad;
  const ctx=face.getContext('2d',{willReadFrequently:true});
  ctx.scale(scale,scale);ctx.font=font;
  const ox=pad/scale+left,oy=pad/scale+top;
  ctx.fillText(text,ox,oy);
  const solid=ctx.getImageData(0,0,face.width,face.height).data;
  ctx.clearRect(0,0,face.width/scale,face.height/scale);
  ctx.lineJoin='round';ctx.lineWidth=pitch*1.25/scale;ctx.strokeText(text,ox,oy);
  const rim=ctx.getImageData(0,0,face.width,face.height).data;
  const stride=face.width,h=face.height;
  function inside(x,y){
    return x>=0&&y>=0&&x<stride&&y<h&&solid[(Math.floor(y)*stride+Math.floor(x))*4+3]>127;
  }
  const points=[],layers=Math.max(1,Math.ceil(depth/pitch));
  for(let row=0;(row+.5)*pitch<h;row++){
    const y=(row+.5)*pitch;
    for(let col=0;(col+.5)*pitch*.86<stride;col++){
      const x=(col+.5)*pitch*.86;
      const edge=rim[(Math.floor(y)*stride+Math.floor(x))*4+3]>=95;
      if(!edge&&!inside(x,y))continue;
      // Estimate the outward normal on straight stems and curved counters alike.
      let nx=0,ny=0;
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6,dx=Math.cos(a),dy=Math.sin(a);
        for(const radius of [pitch,2.8*pitch]){
          if(inside(x+dx*radius,y+dy*radius)){nx-=dx;ny-=dy;}
        }
      }
      const magnitude=Math.hypot(nx,ny),bevel=Math.min(.88,magnitude/9);
      if(magnitude){nx/=magnitude;ny/=magnitude;}
      const group=points.length;
      for(let layer=0;layer<=layers;layer+=edge?1:layers){
        const localZ=(layer/layers-.5)*depth;
        const cap=layer===0||layer===layers;
        const cell={x:layer*pitch,y:0,row:group,col:layer,section:group,
          base:makeGlyph(row,col+layer,cap?.72:Math.max(.06,.42-.38*ny-.22*nx)),ratio:1,z:.5,
          localX:x,localY:y,localZ,nx,ny,cap,edge,bevel};
        points.push(cell);
      }
    }
  }
  const heading=Math.asin(.72*Math.cos(angle*Math.PI/180));
  const sinElev=.72*Math.sin(angle*Math.PI/180)/Math.cos(heading);
  const cosElev=Math.sqrt(1-sinElev*sinElev);
  function turn(degrees){
    const yaw=heading+degrees*Math.PI/180,s=Math.sin(yaw),c=Math.cos(yaw);
    // Direction toward the viewer in the unrotated text volume.
    const vx=cosElev*s,vy=-sinElev,vz=-cosElev*c;
    const step=Math.max(1,pitch*.55);
    for(const p of points){
      const x=p.localX-stride/2,y=p.localY-h/2,z=p.localZ;
      p.x=width*.5+c*x+s*z;
      p.y=height*.51+sinElev*s*x+cosElev*y-sinElev*c*z;
      const nearCap=p.cap&&z*vz>0;
      p.hidden=!nearCap&&(!p.edge||p.nx*vx+p.ny*vy<-.005);
      // Trace toward the viewer to occlude the far wall and overlapping letters.
      if(!nearCap&&!p.hidden){
        let rx=p.localX+p.nx*pitch*.8,ry=p.localY+p.ny*pitch*.8,rz=z;
        for(;;){
          rx+=vx*step;ry+=vy*step;rz+=vz*step;
          if(Math.abs(rz)>depth*.5||rx<0||rx>=stride||ry<0||ry>=h)break;
          if(inside(rx,ry)){p.hidden=true;break;}
        }
      }
      if(p.hidden)continue;
      // Round the lip into the wall. The same fixed light grazes the outer rim
      // and the counters as the object turns under it.
      const bend=nearCap?p.bevel:1;
      const normalZ=nearCap?Math.sign(z)*Math.sqrt(1-bend*bend):0;
      const normalX=p.nx*bend,normalY=p.ny*bend;
      const screenX=c*normalX+s*normalZ;
      const screenY=sinElev*s*normalX+cosElev*normalY-sinElev*c*normalZ;
      const facing=vx*normalX+vy*normalY+vz*normalZ;
      const diffuse=Math.max(0,-.46*screenX-.64*screenY+.61*facing);
      const specular=Math.pow(Math.max(0,-.26*screenX-.36*screenY+.895*facing),16);
      const recess=nearCap?0:.12*Math.abs(z/depth-Math.sign(vz)*.5);
      const light=.16+.68*diffuse+.36*specular-recess;
      const shade=Math.max(.04,Math.min(1,.5+(light-.5)*(.61+contrast/100)));
      p.z=1-shade;
      p.ratio=pitch/spacing*(.34+1.02*shade);
      p.ink=Math.round(shade*4);
    }
  }
  // Reserve the full projected volume for surrounding glyphs, including during rotation.
  const yawRadius=Math.hypot(stride/2,depth/2);
  const halfHeight=cosElev*h/2+Math.abs(sinElev)*yawRadius;
  const sweep={left:width*.5-yawRadius,right:width*.5+yawRadius,
    top:height*.51-halfHeight,bottom:height*.51+halfHeight};
  return {points,turn,sweep,span:Math.min(height,(top+bottom)*scale+depth)};
}
