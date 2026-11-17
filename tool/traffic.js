// The outside edges of the roof and wheels span about 20.8 design units.
const sedanHeight=20.8;
function openLanePitch(height,scale){
  return Math.max(height*.086,sedanHeight*scale+height*.012);
}

// Fixed-step car following, in artboard units. The ring seam is outside each window.
function makeLaneFlow(panel,fast,lane,scale,spacing){
  let seed=9013+lane*317+Number(fast)*11003;
  function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
  const size=48*scale, margin=size;
  const pitch=fast?panel.w*(.32+rand()*.16):size+7+spacing*.7;
  const count=Math.max(fast?6:32,Math.ceil((panel.w+2*margin)/pitch)+2);
  const length=count*pitch, offset=rand()*pitch;
  const cars=Array.from({length:count},(_,i)=>{
    const cruise=fast?700+rand()*210:8+rand()*6;
    const bodyId=fast?-1:lane*256+i;
    return {bodyId,x:i*pitch+offset+(rand()-.5)*(fast?pitch*.36:6),v:cruise*(fast?.9:.35),
      cruise,a:fast?240+rand()*120:2.9+rand()*2.3,b:fast?400:6+rand()*2,
      rest:fast?10:2.5+rand()*3,headway:fast?.25:.62+rand()*.55,
      phase:rand()*12,cycle:7+rand()*4,trip:rand()*16,step:0};
  });
  function tick(t,dt){
    for(let j=0;j<count;j++){
      const c=cars[j],lead=cars[(j+1)%count];
      const gap=lead.x+(j===count-1?length:0)-c.x-size;
      let target=c.cruise;
      if(fast){
        target*=1+.09*Math.sin(t*.56+c.phase)+.045*Math.sin(t*.97+c.phase*2);
      }else if(j%3===0){
        // Hesitant drivers stop, then release the cars behind them one at a time.
        const phase=((t+c.phase)%c.cycle)/c.cycle;
        target*=Math.max(0,Math.min(1,(phase-.28)/.16,(1-phase)/.22));
      }
      const following=Math.max(0,lead.v+(gap-c.rest-c.headway*c.v)*.94);
      target=Math.min(target,following);
      const dv=Math.max(-c.b*dt,Math.min(c.a*dt,target-c.v));
      c.next=Math.max(0,c.v+dv);
      c.accelerating=dv>dt*(fast?1.5:.8);
      c.step=Math.max(0,Math.min((c.v+c.next)*.5*dt,gap-1.5));
    }
    for(const c of cars){c.x+=c.step;c.trip+=c.step;c.v=Math.min(c.next,c.step/dt+.5*c.a*dt);}
  }
  function visible(f,radius){
    const result=[];
    for(const c of cars){
      // Interpolate from the last completed step for both translation and wheel phase.
      const back=c.step*(1-f),local=((c.x-back)%length+length)%length-margin;
      if(local < -size/2 || local > panel.w+size/2)continue;
      const y=panel.y+panel.h/2+(fast?(lane-3.5)*openLanePitch(panel.h,scale):(lane-1)*30*scale);
      const pulse=c.accelerating&&c.v>0.3?1+Math.floor((c.trip-back)/(5*scale))%2:0;
      result.push({pulse,bodyId:c.bodyId,x:panel.x+local,y,scale,heading:0,angle:((c.trip-back)/(radius*scale))%(2*Math.PI)});
    }
    return result;
  }
  return {tick,visible};
}
// Each release slot describes one continuous trip, including its approach from offscreen.
function makeBottleneck(width,height,scale,spacing){
  const halfCar=24*scale;
  const pitch=2*halfCar+5*scale+spacing*.4;
  // Reserve three full car lengths per queue, including the gaps between cars.
  const gate=Math.max(width*.42,2*halfCar+3.2*pitch);
  const fanLength=(width-gate)*.185;
  const minCruise=760,laneSpeedStep=12,driverSpeedStep=14;
  const fastestCar=minCruise+7*laneSpeedStep+2*driverSpeedStep;
  // Stagger releases so a car is already launching as the previous car exits.
  const headway=Math.min(1.65,1.85*(width-gate)/fastestCar);
  const crawl=pitch/headway,omega=2*Math.PI/headway;
  const straightLaunch=(width-gate-fanLength)*.12;
  // Integral of the launch speed curve u + u² - u³ over a full ramp.
  const meanSpeedFraction=7/12;
  const destinations=[[0,2,1],[3,4],[6,5,7]];
  const outgoingPitch=Math.max(height*.075,sedanHeight*scale+height*.012);
  // Leave clearance for the middle queue as it moves half a lane in either direction.
  const incomingPitch=Math.max(30*scale,outgoingPitch/2+sedanHeight*scale);
  const arcSteps=256;
  const lanes=Array.from({length:8},(_,lane)=>{
    const queue=destinations.findIndex(group=>group.includes(lane));
    const incomingY=height*.5+(queue-1)*incomingPitch;
    const outgoingY=height*.5+(lane-3.5)*outgoingPitch;
    function yAt(u){return incomingY+(outgoingY-incomingY)*u*u*(3-2*u);}
    // Arc length lets the wheels roll through the bend at the vehicle's actual speed.
    const lengths=[0];
    for(let j=1;j<=arcSteps;j++){
      lengths.push(lengths[j-1]+Math.hypot(fanLength/arcSteps,yAt(j/arcSteps)-yAt((j-1)/arcSteps)));
    }
    const arcLength=lengths[lengths.length-1];
    function progressAt(distance){
      if(distance<=0)return 0;
      if(distance>=arcLength)return 1;
      let lo=0,hi=lengths.length-1;
      while(hi-lo>1){
        const mid=(lo+hi)>>1;
        if(lengths[mid]<=distance)lo=mid;else hi=mid;
      }
      return (lo+(distance-lengths[lo])/(lengths[hi]-lengths[lo]))/(lengths.length-1);
    }
    return {incomingY,outgoingY,yAt,arcLength,progressAt,launchLength:arcLength+straightLaunch};
  });
  const longestRamp=Math.max(...lanes.map(lane=>lane.launchLength))/(minCruise*meanSpeedFraction);
  function visible(time,radius,left=0,right=width){
    const cars=[];
    for(let queue=0;queue<destinations.length;queue++){
      // Start mid-flow. Include cars whose noses or tails extend into the visible road.
      const clock=time+headway*(.92+queue/destinations.length);
      const oldest=longestRamp+Math.max(0,right+halfCar-gate-fanLength)/minCruise;
      const youngest=Math.min(0,(left-halfCar-gate)/crawl-2*.94/omega);
      const first=Math.floor((clock-oldest)/headway);
      const last=Math.ceil((clock-youngest)/headway);
      for(let slot=first;slot<=last;slot++){
        const age=clock-slot*headway;
        const index=((slot%128)+128)%128,id=queue*128+index;
        const group=destinations[queue];
        const lane=group[(slot%group.length+group.length)%group.length];
        const path=lanes[lane],phase=queue*2.1-slot*.18;
        const entrySpeed=crawl*(1-.94*Math.cos(phase));
        const cruise=minCruise+lane*laneSpeedStep+(index%3)*driverSpeedStep;
        const ramp=path.launchLength/(entrySpeed+(cruise-entrySpeed)*meanSpeedFraction);
        let distance;
        if(age<0){
          // A delayed braking wave moves back along each queue.
          distance=crawl*(age-.94/omega*(Math.sin(omega*age+phase)-Math.sin(phase)));
        }else if(age<ramp){
          // Accelerate along the road from the gate, including through the bend.
          const t=age/ramp;
          distance=entrySpeed*age+(cruise-entrySpeed)*ramp*(t*t/2+t**3/3-t**4/4);
        }else{
          distance=path.launchLength+cruise*(age-ramp);
        }
        const u=path.progressAt(distance);
        const travel=Math.min(0,distance)+u*fanLength+Math.max(0,distance-path.arcLength);
        const x=gate+travel;
        if(x < left-halfCar||x > right+halfCar)continue;
        const accelerating=age<0?Math.sin(omega*age+phase)>.18:age<ramp;
        const pulse=accelerating?1+Math.floor(Math.abs(distance)/(5*scale))%2:0;
        // Derivative of the same smoothstep used to draw this lane.
        const slope=(path.outgoingY-path.incomingY)*6*u*(1-u)/fanLength;
        cars.push({bodyId:age<0?id:~id,pulse,x,y:path.yAt(u),heading:Math.atan(slope),scale,
          angle:(distance/(radius*scale)+id)%(2*Math.PI)});
      }
    }
    return cars;
  }
  function guidePath(left,right,wheelBase){
    const end=gate+fanLength;
    const paths=destinations.map(group=>{
      const y=lanes[group[0]].incomingY+wheelBase;
      return 'M'+Math.min(left,gate)+' '+y+'H'+gate;
    });
    for(const {incomingY,outgoingY} of lanes){
      const a=incomingY+wheelBase,b=outgoingY+wheelBase;
      paths.push('M'+gate+' '+a+'C'+(gate+fanLength/3)+' '+a+' '+(end-fanLength/3)+' '+b+' '+end+' '+b+'H'+Math.max(end,right));
    }
    return paths.join('');
  }
  return {visible,guidePath};
}
function makeTraffic({width,height,spacing,fast,bottleneck,fleetSeed,outline,alphabet,glyphIndex,alphabetMode}){
  const panel={x:0,y:0,w:width,h:height};
  // One Unicode character per square; spaces are empty material, not a smaller advance.
  const sedan=['  ———   ',' /L T\\  ','–**## — ','·○————○·'];
  const pitch=6,em=6.3,radius=pitch*.38,wheelY=pitch*1.5;
  const bodies=new Map();
  function bodyFor(car){
    const {bodyId:id,pulse,leftward}=car;
    const key=[id,pulse,Number(leftward)].join('_');
    if(bodies.has(key))return bodies.get(key);
    const openRoad=fast||id<0;
    const path=new Path2D(),marks=[],wheelX=[];
    let seed=Math.imul(id^fleetSeed,2654435761)>>>0;
    const decorations='·:–…+←→↔#%';
    function nextMark(){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return decorations[Math.floor(seed/4294967296*decorations.length)];
    }
    for(const [r,row] of sedan.entries()){
      for(const [c,template] of [...row].entries()){
        let symbol=template;
        const label=r===2&&(c===3||c===4);
        if(label)symbol=c===4?'G':openRoad?'6':'5';
        else if(template==='*'){
          symbol=alphabetMode==='mixed'?'LEPTO'[(seed+c)%5]:openRoad?'—':nextMark();
          if(pulse===c)symbol=leftward?'←':'→';
        }
        else if('LEPTO'.includes(template)){
          symbol=template==='L'?'LEPTO'[seed%5]:openRoad?'·':nextMark();
          if(alphabetMode==='mixed')symbol=template==='L'?'0':'1';
        }
        // Reverse the profile while preserving each glyph and the reading order of the badge.
        let column=leftward?7-c:c;
        if(leftward&&label)column=c;
        if(leftward&&symbol==='/')symbol='\\';
        else if(leftward&&symbol==='\\')symbol='/';
        if(symbol==='○'){wheelX.push((column-3.5)*pitch);continue;}
        if(symbol===' ')continue;
        const wheelDot=r===3&&symbol==='·';
        if(alphabetMode==='binary'&&label)symbol=(c===4)===openRoad?'0':'1';
        else if(alphabetMode==='binary'||(!label&&!wheelDot&&template!=='←'))symbol=alphabet[glyphIndex(symbol)];
        const d=outline[symbol],x=(column-3.5)*pitch,y=(r-1.5)*pitch;
        marks.push({d,x,y});
        path.addPath(new Path2D(d),new DOMMatrix([em,0,0,em,x,y]));
      }
    }
    const body={path,marks,wheelX,key};
    bodies.set(key,body);
    return body;
  }
  const rim='M 1 0 A 1 1 0 1 0 -1 0 A 1 1 0 1 0 1 0 Z';
  const spokes='M 0 -0.83 L 0 0 L .719 .415 M 0 0 L -.719 .415';
  const wheel=new Path2D(rim+' '+spokes);
  const dt=1/60;
  let lanes,lastTime,clock,remainder,lastScale;
  let route,guide;
  function placements(time,settings){
    const scale=height*(settings.carHeight/100)/sedanHeight;
    const leftward=settings.trafficDirection==='left';
    function orient(cars){
      for(const car of cars){
        car.leftward=leftward;
        if(leftward){car.x=width-car.x;car.angle=-car.angle;car.heading=-car.heading;}
        // Rotate about the midpoint between the tire contact patches on the guide.
        const contact=(wheelY+radius)*car.scale;
        car.x+=contact*Math.sin(car.heading);
        car.y+=contact*(1-Math.cos(car.heading));
      }
      return cars;
    }
    if(bottleneck){
      if(!route||lastScale!==scale){route=makeBottleneck(width,height,scale,spacing);lastScale=scale;}
      // Convert the canvas edges to road coordinates after pan, zoom and travel direction.
      const camera=view(settings);
      const left=-camera.x/camera.k,right=(width-camera.x)/camera.k;
      const start=leftward?width-right:left,end=leftward?width-left:right;
      if(guide?.route!==route||guide.start!==start||guide.end!==end){
        const d=route.guidePath(start,end,(wheelY+radius)*scale);
        guide={route,start,end,d,path:new Path2D(d)};
      }
      return orient(route.visible(time,radius,start,end));
    }
    if(!lanes||lastScale!==scale||time<lastTime){
      lastScale=scale;lastTime=time;clock=0;remainder=0;
      lanes=Array.from({length:fast?8:3},(_,i)=>makeLaneFlow(panel,fast,i,scale,spacing));
      for(let n=0;n<360;n++){
        for(const lane of lanes)lane.tick(clock,dt);
        clock+=dt;
      }
    }
    remainder+=time-lastTime;lastTime=time;
    while(remainder>=dt){
      for(const lane of lanes)lane.tick(clock,dt);
      clock+=dt;remainder-=dt;
    }
    return orient(lanes.flatMap(lane=>lane.visible(remainder/dt,radius)));
  }
  function view(s){const k=s.scale/100;return {k,x:width*(.5+s.x/100-.5*k),y:height*(.5+s.y/100-.5*k)};}
  function color(y,s){
    if(s.colorMode==='palette')return s.palette[4];
    if(s.colorMode==='solid')return s.first;
    const f=Math.min(1,Math.max(0,(y-height*.15)/(height*.7)));
    return '#'+[1,3,5].map(i=>Math.round(parseInt(s.first.slice(i,i+2),16)*(1-f)+parseInt(s.second.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
  }
  function paint(target,time,s){
    const ctx=target.getContext('2d'),v=view(s);
    ctx.setTransform(target.width/width,0,0,target.height/height,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.save();ctx.translate(v.x,v.y);ctx.scale(v.k,v.k);
    if(!bottleneck){ctx.beginPath();ctx.rect(0,0,width,height);ctx.clip();}
    const cars=placements(time,s);
    if(bottleneck){
      ctx.save();
      if(s.trafficDirection==='left'){ctx.translate(width,0);ctx.scale(-1,1);}
      ctx.strokeStyle=color(height*.5,s);ctx.globalAlpha=.32;
      ctx.lineWidth=width/(target.width*v.k);ctx.stroke(guide.path);ctx.restore();
    }
    for(const car of cars){
      const body=bodyFor(car);
      ctx.save();ctx.translate(car.x,car.y);ctx.rotate(car.heading);ctx.scale(car.scale,car.scale);
      ctx.strokeStyle=ctx.fillStyle=color(car.y,s);ctx.fill(body.path);
      for(const x of body.wheelX){
        ctx.save();ctx.translate(x,wheelY);ctx.rotate(car.angle);ctx.scale(radius,radius);
        ctx.lineWidth=.25;ctx.stroke(wheel);ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function svg(time,s){
    const v=view(s),n=x=>+x.toFixed(5);
    const cars=placements(time,s);
    const visibleBodies=new Set(cars.map(bodyFor));
    const defs=Array.from(visibleBodies,body=>'<g id="carBody'+body.key+'">'+body.marks.map(a=>
      '<path d="'+a.d+'" transform="translate('+a.x+' '+a.y+') scale('+em+')"/>').join('')+'</g>').join('')+
      '<path id="carWheel" d="'+rim+' '+spokes+'" fill="none" stroke="currentColor" stroke-width=".25"/>'+
      '<clipPath id="trafficFrame"><rect width="'+width+'" height="'+height+'"/></clipPath>';
    const shapes=cars.map(c=>{
      const ink=color(c.y,s);
      return '<g transform="translate('+n(c.x)+' '+n(c.y)+') rotate('+n(c.heading*180/Math.PI)+') scale('+n(c.scale)+')" fill="'+ink+'" color="'+ink+'"><use xlink:href="#carBody'+bodyFor(c).key+'"/>'+
        bodyFor(c).wheelX.map(x=>'<use xlink:href="#carWheel" transform="translate('+x+' '+wheelY+') rotate('+n(c.angle*180/Math.PI)+') scale('+radius+')"/>').join('')+'</g>';
    }).join('');
    const transform='translate('+n(v.x)+' '+n(v.y)+') scale('+v.k+')';
    const mirror=s.trafficDirection==='left'?' transform="translate('+width+' 0) scale(-1 1)"':'';
    const markings=bottleneck?'<path d="'+guide.d+'"'+mirror+' fill="none" stroke="'+color(height*.5,s)+'" stroke-width="1" stroke-opacity=".32" vector-effect="non-scaling-stroke"/>':'';
    const content=bottleneck?markings+shapes:'<g clip-path="url(#trafficFrame)">'+shapes+'</g>';
    return '<defs>'+defs+'</defs><g clip-path="url(#trafficFrame)"><g transform="'+transform+'">'+content+'</g></g>';
  }
  return {paint,svg};
}
