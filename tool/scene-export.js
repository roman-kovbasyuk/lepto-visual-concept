// Package the renderer and scene data. The editor and its export tools stay in the studio.
async function makeSceneHtml(presets){
  const source=async path=>{
    const response=await fetch(path);
    if(!response.ok)throw new Error('Could not read '+path);
    return response;
  };
  const read=async path=>(await source(path)).text();
  const dataUri=blob=>new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(blob);
  });
  const font=async name=>dataUri(await (await source('fonts/FragmentMono-'+name+'.ttf')).blob());
  const moduleUri=js=>dataUri(new Blob([js],{type:'text/javascript'}));
  const keys=Object.keys(presets);
  const scripts=['fonts/outlines.js','field-patterns.js','film-grid.js'];
  if(keys.some(key=>key.startsWith('satellite')))scripts.push('satellite-samples.js');
  if(keys.includes('ground-antenna'))scripts.push('ground-antenna-samples.js');
  if(keys.includes('text-3d'))scripts.push('extruded-text.js');
  if(keys.includes('traffic-bottleneck'))scripts.push('traffic.js');
  scripts.push('artwork.js','scene-player.js');
  const [normal,italic,core,three,license,ofl,sources]=await Promise.all([
    font('Regular'),font('Italic'),read('vendor/three.core.min.js'),read('vendor/three.module.min.js'),
    read('vendor/LICENSE'),read('fonts/OFL.txt'),Promise.all(scripts.map(read))
  ]);
  const manifest=JSON.stringify(presets,null,2).replace(/</g,'\\u003c');
  const imports={'lepto/core':await moduleUri(core),'lepto/three':await moduleUri(three.replaceAll('./three.core.min.js','lepto/core'))};
  const code=sources.map(js=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>').join('\n');
  return new Blob([`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>LEPTO artwork</title>
<!-- Edit #lepto-presets to change the artwork. The stage uses a Full HD artboard. -->
<script type="application/json" id="lepto-presets">${manifest}</script>
<script type="application/json" id="licenses">${JSON.stringify([license,ofl]).replace(/</g,'\\u003c')}</script>
<script type="importmap">${JSON.stringify({imports})}</script>
<style>
@font-face{font-family:'Fragment Mono';src:url('${normal}') format('truetype')}
@font-face{font-family:'Fragment Mono';font-style:italic;src:url('${italic}') format('truetype')}
html,body{height:100%;margin:0;background:#000;overflow:hidden}body{display:grid;place-items:center}
#stage{position:relative;width:min(100vw,177.777778vh);aspect-ratio:16/9;overflow:hidden}
canvas,svg{display:block;position:absolute;inset:0;width:100%;height:100%}
#trafficArt,#stage[data-shape^="traffic"] #art{display:none}#stage[data-shape^="traffic"] #trafficArt{display:block}
</style></head><body><main id="stage"><svg id="filmLayer" aria-hidden="true"></svg><canvas id="art" width="1920" height="1080" role="img"></canvas><canvas id="trafficArt" width="1920" height="1080" role="img"></canvas></main>
${code}
</body></html>`],{type:'text/html;charset=utf-8'});
}
