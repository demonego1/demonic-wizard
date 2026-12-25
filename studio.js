'use strict'
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('dw2'+k))??d}catch{return d}}
function persist(k,v){try{localStorage.setItem('dw2'+k,JSON.stringify(v))}catch{note('Storage full · Save project to disk')}}
let toast
function note(s){$('notice').textContent=s;clearTimeout(toast);toast=setTimeout(()=>$('notice').textContent='',3400)}
function guard(fn){return async(...args)=>{try{await fn(...args)}catch(e){note(e.message);console.warn(e)}}}
$('load').insertAdjacentHTML('beforebegin','<button id="undo" title="Undo · ⌘Z">↶</button><button id="redo" title="Redo · ⇧⌘Z">↷</button><button id="studio">✦ Studio 2</button>')
$('items').insertAdjacentHTML('beforebegin','<div id="finder"><input id="query" placeholder="Search all parts…"><button id="faves" title="Favorites · Right-click a part to star">★</button><button id="mine" title="My assets">＋</button></div>')
document.body.insertAdjacentHTML('beforeend','<aside hidden id="tools"><header>DW / <span id="who"></span><button id="closeTools">✕</button></header><main></main></aside><div id="notice"></div>')
const panel=$('tools'),main=panel.querySelector('main'),nav=$('dock')
const stars=new Set(read('stars',[])),chosen=new Set(),mine=[],assets={},undoStack=[],redoStack=[]
let canvasPress=false
let demoMedia=null,demoState
let tab='Project',shift=false,alphaOnly=false,scene={},snap=true,historyTimer,previous='',drawing='',pointer=false,source=null,soundFile=null,sourceName='',busy=false,blank=null
function studioList(){
 const q=$('query').value.toLowerCase().trim()
 return ($('faves').classList.contains('on')?DW.parts.filter(d=>stars.has(d.id)):q?DW.parts:LIB[curLib]).filter(d=>(d.name+' '+d.id).toLowerCase().includes(q))
}
function favorite(id){stars.has(id)?stars.delete(id):stars.add(id);persist('stars',[...stars]);buildLib()}
$('query').oninput=()=>{libPage=0;buildLib()}
$('faves').onclick=()=>{$('faves').classList.toggle('on');$('query').oninput()}
$('libTabs').addEventListener('click',()=>{$('query').value='';$('faves').classList.remove('on');buildLib()},true)
function changeSelection(p){
 if(sel!==p){drawing='';pathActive=false}
 if(!p||(!shift&&!(canvasPress&&chosen.has(p.id)&&chosen.size>1)))chosen.clear()
 if(p)for(const o of parts)if(o===p||p.group&&o.group===p.group)chosen.add(o.id)
}
const selected=()=>parts.filter(p=>chosen.has(p.id)&&!p.lock)
const plain=({def,...p})=>p
function hydrate(p){
 const def=DW.byId[p.pid]
 if(!Number.isInteger(p.id)||!['x','y','w','h','rot','op','spd','ph','amp'].every(k=>Number.isFinite(p[k]))||!(p.w>0&&p.h>0)||!def||!ANIMS[p.anim]||!DW.MOTION3D[p.m3])throw Error('Missing asset or incompatible project')
 return {...p,def:def.withText?def.withText(p.txt||' '):def}
}
const copyPart=p=>hydrate(structuredClone(plain(p)))
const snapshot=()=>JSON.stringify({version:2,mediaAudio:!!soundFile&&soundFile===source,width:W,height:H,blank,length:+$('imgDur').value,name:sourceName,scene,parts:parts.map(plain)})
function restore(data,fit=true){
 if(data.version!==2||!Array.isArray(data.parts)||!(data.width>0&&data.height>0))throw Error('Invalid project')
 const next=data.parts.map(hydrate)
 parts.forEach(p=>R3.drop(p.id));parts=next;scene=data.scene||{}
 uid=Math.max(uid,...parts.map(p=>p.id+1));$('imgDur').value=data.length||4
 if(fit)scaleParts(W/data.width,H/data.height)
 select(parts.at(-1)||null);tNow=0
}
function scaleParts(x,y){
 for(const p of parts)for(const o of [p,...p.keys||[],...p.path||[]]){
 o.x*=x;o.y*=y;if(o.w){o.w*=Math.min(x,y);o.h*=Math.min(x,y)}
 }
}
function beforeMedia(w,h){
 blank=null
 if(isVid)media.pause()
 if(media?.src?.startsWith('blob:'))URL.revokeObjectURL(media.src)
 playing=false;$('play').textContent='▶ PLAY'
 if(!restoring)scaleParts(w/W,h/H)
}
function record(){
 if(busy||restoring||!media)return
 const state=snapshot();if(state===previous)return
 if(previous)undoStack.push(previous)
 if(undoStack.length>60)undoStack.shift()
 previous=state;redoStack.length=0;autosave()
}
function usedAssets(){
 const ids=new Set(parts.map(p=>p.pid))
 return Object.fromEntries(Object.entries(assets).filter(([id])=>ids.has(id)))
}
function autosave(){if(media&&source)dbPut('draft',{state:previous,source,soundFile,assets:usedAssets()}).catch(()=>note('Auto save unavailable · Save to disk'))}
function travel(from,to){record();if(!from.length)return;to.push(previous);previous=from.pop();const state=JSON.parse(previous);if(blank&&state.blank)applyBlank(state.blank);restore(state);previous=snapshot();autosave()}
$('undo').onclick=()=>travel(undoStack,redoStack)
$('redo').onclick=()=>travel(redoStack,undoStack)
function shortcuts(e){
 if(e.key==='Escape'){drawing='';closeStudio();return true}
 if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||busy)return true
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click();return true}
 if((e.metaKey||e.ctrlKey)&&e.key==='s'){e.preventDefault();saveProject();return true}
 return !!sel?.lock&&e.key!==' '
}
document.addEventListener('pointerdown',e=>{canvasPress=e.target===cv;shift=e.shiftKey;pointer=true},true)
document.addEventListener('pointerup',()=>{canvasPress=false;pointer=false;setTimeout(()=>shift=false,0)},true)
for(const ev of ['input','click','pointerup','keydown','wheel','drop','change'])document.addEventListener(ev,()=>{clearTimeout(historyTimer);historyTimer=setTimeout(()=>{if(!pointer)record()},ev==='input'?450:ev==='wheel'?240:30)},true)
$('insp').addEventListener('click',e=>{if(sel?.lock){e.stopPropagation();note('Unlock in Studio → Layers')}},true)
function moveSelection(x,y,magnet=true){
 if(!sel||sel.lock)return
 alignment=[];if(snap&&magnet){x=snapAxis('x',x);y=snapAxis('y',y)}
 const dx=x-sel.x,dy=y-sel.y
 selected().forEach(o=>{o.x+=dx;o.y+=dy})
}
function guides(c){
 c.save();c.strokeStyle='#7dff2e';c.lineWidth=W/650
 if(drag?.m==='move'&&snap)for(const {axis,hit} of alignment){
 c.beginPath();c.moveTo(axis==='x'?hit:0,axis==='x'?0:hit);c.lineTo(axis==='x'?hit:W,axis==='x'?H:hit);c.stroke()
 }
 for(const p of selected())if(p!==sel&&!p.hidden)c.strokeRect(p.x-p.w/2,p.y-p.h/2,p.w,p.h)
 if(drawing&&sel?.path){c.beginPath();sel.path.forEach(v=>c.lineTo(v.x,v.y));c.stroke()}
 c.restore()
}
window.addEventListener('blur',()=>{pointer=shift=canvasPress=false;drag=null;record()})
const oldWheel=cv.onwheel;cv.onwheel=e=>{if(!sel?.lock)oldWheel(e)}

$('bDel').onclick=()=>{for(const p of selected())R3.drop(p.id);parts=parts.filter(p=>p.lock||!chosen.has(p.id));select(null)}
const db=new Promise((resolve,reject)=>{const r=indexedDB.open('dw-studio',1);r.onupgradeneeded=()=>r.result.createObjectStore('data');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})
async function dbPut(k,v){const d=await db;return new Promise((ok,no)=>{const tx=d.transaction('data','readwrite');tx.objectStore('data').put(v,k);tx.oncomplete=ok;tx.onabort=()=>no(tx.error)})}
async function dbGet(k){const d=await db;return new Promise((ok,no)=>{const r=d.transaction('data').objectStore('data').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
const dataURL=f=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})
function pick(accept,fn,multi=false){const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=multi;i.onchange=guard(()=>fn(multi?[...i.files]:i.files[0]));i.click()}
function decode(f){
 return new Promise((ok,no)=>{
 const v=f.type.startsWith('video'),m=v?document.createElement('video'):new Image()
 m[v?'onloadeddata':'onload']=()=>ok([m,v,m.videoWidth||m.naturalWidth,m.videoHeight||m.naturalHeight])
 m.onerror=()=>no(Error('Cannot decode media'));m.loop=true;m.playsInline=true;m.src=URL.createObjectURL(f)
 })
}
loadFile=guard(async f=>{
 const args=await decode(f)
 if(source&&source===demoMedia&&snapshot()===demoState){
 parts.forEach(p=>R3.drop(p.id));parts=[];select(null);scene={};demoMedia=null
 }
 if(soundFile===source)await analyze(null);source=f;sourceName=f.name;setMedia(...args);previous='';undoStack.length=redoStack.length=0;record();refresh()
})
// ---------- BLANK CANVAS ----------
// The page is a plain coloured canvas that stands in for loaded media. Its size and colour live in the
// project state, so undo, drafts, saved projects and the queue all rebuild it.
const BLANK_FILE=new File([Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='),c=>c.charCodeAt(0))],'Blank canvas.png',{type:'image/png'})
const PAGE_SIZES={'16:9 · 1920×1080':[1920,1080],'9:16 · 1080×1920':[1080,1920],'1:1 · 1080×1080':[1080,1080],'4:5 · 1080×1350':[1080,1350],'3:4 · 1080×1440':[1080,1440],'4:3 · 1440×1080':[1440,1080]}
const PAGE_COLORS=['#ffffff','#000000','#808080','#ff1e12','#ff7a00','#ffe500','#7dff2e','#00b140','#2f4bff','#7a2bff','#ff7ad9','#f4e6cf']
const pageSetup={w:1080,h:1080,color:'#ffffff',...read('blank',{})}
function paintBlank(){const b=media.getContext('2d');b.fillStyle=blank.color;b.fillRect(0,0,media.width,media.height)}
function applyBlank(next){
 const time=tNow,was=restoring;restoring=true
 try{setMedia(canvas(next.w,next.h),false,next.w,next.h)}finally{restoring=was}
 blank={w:next.w,h:next.h,color:next.color};paintBlank();tNow=time;flashStatus('BLANK CANVAS')
}
function fitParts(w,h){
 // Positions follow the page; sizes follow its short edge, so switching formats back and forth loses nothing.
 const x=W/w,y=H/h,k=Math.min(W,H)/Math.min(w,h)
 for(const p of parts)for(const o of [p,...p.keys||[],...p.path||[]]){o.x*=x;o.y*=y;if(o.w){o.w*=k;o.h*=k}}
}
function resizeBlank(w,h){
 pageSetup.w=Math.round(clamp(w||1080,64,4096));pageSetup.h=Math.round(clamp(h||1080,64,4096));persist('blank',pageSetup)
 if(blank&&(W!==pageSetup.w||H!==pageSetup.h)){const a=W,b=H;applyBlank({...pageSetup});fitParts(a,b);syncInsp();record()}
 refresh()
}
function colorBlank(color){pageSetup.color=color;persist('blank',pageSetup);if(blank){blank.color=color;paintBlank()}}
async function startBlank(){
 if(!blank){
 if(source&&source===demoMedia&&snapshot()===demoState){parts.forEach(p=>R3.drop(p.id));parts=[];select(null);scene={};demoMedia=null}
 if(soundFile===source)await analyze(null)
 const a=W,b=H,first=!media
 source=BLANK_FILE;sourceName='Blank canvas';applyBlank({...pageSetup});if(!first)fitParts(a,b)
 previous='';undoStack.length=redoStack.length=0;syncInsp();record()
 }
 openTab('Canvas')
}
function canvasPanel(){
 title(blank?'Blank canvas · Active':'Blank canvas')
 if(!blank){
 hint(media?'Replaces the current background. Your parts stay on the stage.':'Work without a photo or video.')
 buttons({'!Create blank canvas':startBlank})
 }
 title('Size · px')
 const size={preset:Object.keys(PAGE_SIZES).find(k=>PAGE_SIZES[k][0]===pageSetup.w&&PAGE_SIZES[k][1]===pageSetup.h)||'Custom',w:pageSetup.w,h:pageSetup.h}
 field('Format',size,'preset',[...Object.keys(PAGE_SIZES),'Custom']).onchange=e=>{const s=PAGE_SIZES[e.target.value];if(s)resizeBlank(...s)}
 num('Width',size,'w',1080,64,4096,1).onchange=e=>resizeBlank(+e.target.value,pageSetup.h)
 num('Height',size,'h',1080,64,4096,1).onchange=e=>resizeBlank(pageSetup.w,+e.target.value)
 buttons({'⇄ Swap width / height':()=>resizeBlank(pageSetup.h,pageSetup.w)})
 title('Color')
 const row=el('label','Pick'),input=el('input','',row);input.type='color';input.value=pageSetup.color
 const codeRow=el('label','Hex'),code=el('input','',codeRow);code.type='text';code.maxLength=7;code.value=pageSetup.color
 const box=el('div','');box.className='swatches'
 const use=c=>{colorBlank(c);input.value=code.value=c}
 input.oninput=()=>use(input.value)
 code.onchange=()=>{let c=code.value.trim().replace(/^#?/,'#').toLowerCase();if(/^#[0-9a-f]{3}$/.test(c))c='#'+[...c.slice(1)].map(v=>v+v).join('');if(/^#[0-9a-f]{6}$/.test(c))use(c);else{code.value=pageSetup.color;note('Use a hex color like #ff1e12')}}
 for(const c of PAGE_COLORS){const b=el('button','',box);b.style.background=c;b.title=c;b.setAttribute('aria-label','Color '+c);b.onclick=()=>use(c)}
 if(blank)hint('Set the length with IMG LEN below the stage. LOAD MEDIA replaces the blank canvas.')
}
$('blankStart').onclick=guard(startBlank)
const saveProject=guard(async()=>{
 if(!source)throw Error('Load media or start a blank canvas')
 const project={state:snapshot(),assets:usedAssets(),source:await dataURL(source),soundFile:soundFile&&soundFile!==source?await dataURL(soundFile):null}
 save(new Blob([JSON.stringify(project)],{type:'application/json'}),'Demonic.dw.json')
})
async function unpack(f){if(!f||typeof f!=='string')return f;if(!f.startsWith('data:'))throw Error('Embedded files only');return (await fetch(f)).blob()}
async function openProject(doc){
 if(!doc)throw Error('No draft yet')
 const data=JSON.parse(doc.state),file=await unpack(doc.source),args=await decode(file)
 for(const [id,a] of Object.entries(doc.assets||{}))await addAsset(a,id,false)
 await analyze(data.mediaAudio?file:await unpack(doc.soundFile))
 restoring=true
 try{source=file;sourceName=doc.batch?file.name:data.name;setMedia(...args);if(data.blank&&!doc.batch)applyBlank(data.blank);restore(data);previous='';undoStack.length=redoStack.length=0}finally{restoring=false}
 record()
}
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
async function addAsset(a,id='user_'+crypto.randomUUID().replaceAll('-',''),keep=true){
 if(assets[id])return
 if(!/^user_\w+$/.test(id))throw Error('Invalid asset')
 const f=await unpack(a.data)
 let def
 if(a.font){
 const font=new FontFace(id,await f.arrayBuffer());await font.load();document.fonts.add(font)
 const make=txt=>{const c=canvas(1,1).getContext('2d');c.font='80px '+id;return {id,name:a.name,txt,ar:Math.max(.2,c.measureText(txt).width/100),withText:make,draw2d(g){g.font='80px '+id;g.textAlign='center';g.fillStyle='white';g.fillText(txt,0,25)}}}
 def=make('DEMON')
 }else{
 const [im,,w,h]=await decode(f),ar=w/h,frames=[]
 if(f.type==='image/gif'&&window.ImageDecoder){
 const dec=new ImageDecoder({data:await f.arrayBuffer(),type:f.type});await dec.tracks.ready
 let end=0
 for(let i=0;i<dec.tracks.selectedTrack.frameCount;i++){
 const {image}=await dec.decode({frameIndex:i});end+=(image.duration||100000)/1e6
 frames.push({end,img:await createImageBitmap(image)});image.close()
 }dec.close()
 }
 def={id,name:a.name,ar,draw2d(g,t){const frame=frames.length?frames.find(v=>v.end>t%frames.at(-1).end)?.img:im;g.drawImage(frame||im,-50*ar,-50,100*ar,100)}}
 }
 def.build3d=T=>{
 const c=canvas( Math.max(1,Math.min(2048,512*def.ar)),512),g=c.getContext('2d');g.translate(c.width/2,256);g.scale(c.width/(def.ar*100),5.12);def.draw2d(g,0)
 const map=new T.CanvasTexture(c);map.encoding=T.sRGBEncoding
 return relief(T,c,map,def.ar)
 }
 if(a.font)def.no3d=true
 assets[id]=a;mine.push(DW.add(def));if(keep)await dbPut('assets',assets)
}
async function importAsset(f,font=false,cut=false){
 const blob=cut?await api('cut',f):f
 await addAsset({data:await dataURL(blob),name:f.name,font});if(media)mkPart(mine.at(-1));refresh();record()
}
const clamp=(v,l=0,h=1)=>Math.min(h,Math.max(l,v))
const clockTime=t=>(scene.wrap==='Ping-pong'||!scene.wrap&&scene.loop)?dur()*(1-C(TAU*t/dur()))/2:t
const pose=p=>({x:p.x,y:p.y,w:p.w,h:p.h,rot:p.rot,op:p.op})
function key(p,t=tNow,data=pose(p)){
 p.keys=[...(p.keys||[]).filter(k=>Math.abs(k.t-t)>.005),{...data,t,ease:p.easing||"Linear"}].sort((a,b)=>a.t-b.t)
}
function tween(a,b,k){const v={};for(const field of Object.keys(a))v[field]=a[field]+(b[field]-a[field])*k;return v}
function at(list,t){
 if(t<=list[0].t)return list[0]
 const i=list.findIndex(k=>k.t>=t)
 if(i<1)return list.at(-1)
 return easeKeys(list[i-1],list[i],(t-list[i-1].t)/(list[i].t-list[i-1].t))
}
function* instances(o,t){
 const start=o.start||0,end=o.end||dur()
 if(o.hidden||t<start||t>end)return
 const p={...o,local:t-start,left:end-t}
 if(o.keys?.length)Object.assign(p,at(o.keys,t))
 if(o.path?.length>1){
 let k=clamp(p.local/(end-start||1));if(o.ping)k=1-Math.abs(2*k-1);if(o.reverse)k=1-k
 let list=o.path
 if(o.curve==='Bezier'){while(list.length>1)list=list.slice(1).map((b,i)=>tween(list[i],b,k));Object.assign(p,list[0])}
 else {const v=k*(list.length-1),i=Math.floor(v);Object.assign(p,tween(list[i],list[i+1]||list[i],v-i))}
 }
 if(!p.emitter||p.emitter==='Off'){
 const trail=p.fx?.find(v=>['Trails','Ghosting','Echo','Motion Blur'].includes(v))
 if(trail){
 const cfg=p.params?.[trail]||{},n=trail==='Ghosting'?1:5,dt=(trail==='Motion Blur'?.014:.08)*(cfg.scale||1)*(cfg.speed??1)
 for(let i=n;i>0;i--){
 if(p.local<i*dt)continue
 const sample={...o,fx:[]}
 for(const q of instances(sample,t-i*dt))yield {...q,op:q.op*(p.strength??1)*(cfg.mix??1)*.45/i}
 }
 p.fx=p.fx.filter(v=>v!==trail)
 }
 yield p;return
 }
 const n=p.count||18,L=p.life||2
 for(let i=0;i<n;i++){
 const seed=p.seed+i,r=hash(seed),u=(p.local/L+(p.emitter==='Burst'?0:r))%1,a=(hash(seed+8)-.5)*(p.spread??360)*PI/180-PI/2
 const d=(p.velocity??1)*Math.min(W,H)*.6,gravity=(p.gravity??1)*d*u*u
 let x=C(a)*d*u,y=S(a)*d*u+gravity,scale=.15+.4*hash(seed+12)
 switch(p.emitter){
 case 'Rain':case 'Confetti':x=hash(seed+4)*W-p.x+(p.emitter==='Confetti'?S(u*20)*40:0);y=u*(H+p.h)-p.h/2-p.y;break
 case 'Orbit':case 'Spiral':{const angle=TAU*(i/n+p.local/L),radius=d*(p.emitter==='Spiral'?u:.52);x=C(angle)*radius;y=S(angle)*radius;break}
 case 'Fireworks':y-=d*(1-u);break
 case 'Fountain':x*=.3;y=-d*u+gravity;break
 case 'Trail':{const q=p.keys?.length?at(p.keys,Math.max(0,t-u*L)):p;x=q.x-p.x;y=q.y-p.y;break}
 }
 const offset=landing(p,x,y,u,d)
 yield {...p,x:p.x+offset.x,y:p.y+offset.y,rot:p.rot+u*TAU,w:p.w*scale,h:p.h*scale,op:p.op*(p.emitter==='Orbit'?1:1-u**4)}
 }
}
const stackNames=ANIMS.map(a=>a.name)
function transformAt(p,t){
 const f={...partTf(p,p.local)}
 for(const a of p.stack||[]){
 const b=partTf(a,p.local)
 for(const [k,v] of Object.entries(b))if(typeof v==='number')f[k]=['s','sx','sy','o','br','sat'].includes(k)?(f[k]??1)*v:(f[k]||0)+v
 }
 const scale=v=>f.s=(f.s??1)*v,fade=v=>f.o=(f.o??1)*v
 for(const [name,u] of [[p.intro,clamp(p.local/(p.fade||.5))],[p.outro,clamp(p.left/(p.fade||.5))]]){
 if(u>=1)continue
 const z=1-u
 switch(name){
 case 'Pop':scale(u+S(PI*u)*.4);break
 case 'Zoom':scale(1+3*z);fade(u);break
 case 'Drop':f.Y=-H*z*z;break
 case 'Elastic':scale(1-z*C(u*12));break
 case 'Typewriter':if(p.def.withText&&p.txt)p.def=p.def.withText(p.txt.slice(0,Math.ceil(p.txt.length*u))||' ');break
 case 'Materialize':case 'Dissolve':f.b=z*22;fade(u);break
 case 'Explode':scale(1+5*z);f.r=3*z;fade(u);break
 case 'Melt':f.sy=1+z*2;f.y=z;fade(u);break
 case 'Glitch':f.x=S(u*130)*z;f.h=360*z;fade(u);break
 case 'Black Hole':scale(u);f.r=z*12;break
 case 'Vanish':fade(u);break
 }
 }
 const audioTime=song?.duration?t%song.duration:t,band=bands[Math.floor(audioTime*60)]||[0,0],beat=((audioTime-beatOffset)*(scene.bpm||120)/60+1)%1,power=p.power??1
 if(p.react==='Transient')scale(1+power*transientPulse(audioTime))
 if(p.react==='Bass')scale(1+band[1]*power)
 if(p.react==='Kick')f.y=-((1-beat)**2)*power
 if(p.react==='Spin')f.r=TAU*(t*(scene.bpm||120)/60)*power
 if(p.react==='Color')f.h=band[0]*360*power
 if(p.react==='Pulse')scale(1+band[0]*power)
 return f
}
let pathActive=false
function point(e){const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
for(const name of ['pointerdown','pointermove','pointerup'])cv.addEventListener(name,e=>{
 if(!drawing||!sel||sel.lock)return
 e.stopImmediatePropagation()
 if(name==='pointerdown'){pathActive=true;cv.setPointerCapture(e.pointerId);if(drawing==='Trail'){sel.keys=[];sel.emitter='Trail';if(!playing)$('play').click()}}
 if(!pathActive)return
 const v=point(e)
 if(drawing==='Trail')key(sel,tNow,{...pose(sel),...v})
 else if(drawing==='Free'||name==='pointerdown')sel.path.push(v)
 if(name==='pointerup'){pathActive=false;if(drawing==='Free'||drawing==='Trail'||sel.path.length>=(drawing==='Line'?2:4)){drawing='';refresh()}}
},true)
const fxNames='Glow|VHS|CRT|Scanlines|Film Grain|Tracking Error|RGB Split|Pixelate|Glitch|Datamosh|Halftone|Dither|Xerox|Risograph|Posterize|Liquid|Wave|Fisheye|Twirl|Melt|Bloom|Neon|Light Leak|Strobe|Echo|Trails|Ghosting|Motion Blur|Duotone|Gradient Map|Threshold|Color Cycle|ASCII|Gameboy|8-bit|Old Windows|Shake|Crash Zoom|Dutch Angle|Whip Pan'.split('|')
const materials='Original|Chrome|Gold|Holographic|Plastic|Glass|Rubber|Clay|Liquid Metal|Iridescent|Glitter|Neon|Toon'.split('|')
const cacheCanvas=new Map()
function buffer(id,w,h){
 if(!cacheCanvas.has(id))cacheCanvas.set(id,canvas(w,h))
 const c=cacheCanvas.get(id);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 return c.getContext('2d',{willReadFrequently:true})
}
function effects(ctx,list,time,mix=1,params={}){
 if(!list?.length||!mix)return
 const c=ctx.canvas,w=c.width,h=c.height,b=buffer('fx',w,h)
 for(const name of list){
 const cfg=params[name]||{},a=mix*(cfg.mix??1),s=cfg.scale||1,t=time*(cfg.speed??1),z=w/850*s
 if(!a)continue
 const low=rgb(cfg.low||'#0010fa'),high=rgb(cfg.high||'#ffaa15')
 b.clearRect(0,0,w,h);b.drawImage(c,0,0)
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.filter='none';ctx.globalAlpha=clamp(a)
 const overlay=(color,step=0)=>{ctx.fillStyle=color;if(step)for(let i=0;i<h;i+=step)ctx.fillRect(0,i,w,step*.4);else ctx.fillRect(0,0,w,h)}
 switch(name){
 case 'VHS':case 'CRT':case 'Scanlines':
 if(name!=='Scanlines'){ctx.filter=name==='VHS'?'saturate(1.8) blur(1px)':'contrast(1.4)';ctx.drawImage(b.canvas,2*z,0);ctx.filter='none'}
 overlay('#0007',Math.max(3,4*z));break
 case 'Tracking Error':case 'Glitch':case 'Datamosh':case 'Wave':case 'Liquid':case 'Melt':{
 const col=name==='Melt',step=Math.max(1,Math.round(z*(/Glitch|Datamosh/.test(name)?24:3)))
 for(let i=0;i<(col?w:h);i+=step){
 const d=z*a*(name==='Tracking Error'?Math.abs(i/h-t%1)<.04?60:0:/Glitch|Datamosh/.test(name)?(hash(i+Math.floor(t*9))-.5)*100:S(i/z/32+t*5)*18)
 if(col)ctx.drawImage(b.canvas,i,0,step,h,i,Math.abs(d)*4,step,h)
 else ctx.drawImage(b.canvas,0,i,w,step,d,name==='Liquid'?i+d*.4:i,w,step)
 }break}
 case 'Pixelate':case '8-bit':case 'Old Windows':{
 const d=Math.max(2,Math.floor(10*z*a)),s=buffer('pixel',Math.ceil(w/d),Math.ceil(h/d));s.clearRect(0,0,w,h);s.drawImage(c,0,0,s.canvas.width,s.canvas.height);ctx.imageSmoothingEnabled=false
 if(name!=='Pixelate')ctx.filter=name==='8-bit'?'contrast(1.6) saturate(2)':'saturate(.6) contrast(1.4)'
 ctx.drawImage(s.canvas,0,0,w,h);break}
 case 'Glow':case 'Neon':case 'Bloom':case 'Motion Blur':case 'Color Cycle':
 ctx.filter=name==='Color Cycle'?'hue-rotate('+t*100*s+'deg)':name==='Motion Blur'?'blur('+6*z+'px)':'blur('+10*z+'px) saturate('+(name==='Neon'?5:2)+')'
 if(!['Motion Blur','Color Cycle'].includes(name))ctx.globalCompositeOperation='screen'
 ctx.drawImage(b.canvas,0,0)
 if(cfg.high||cfg.low){ctx.globalAlpha=a*.35;overlay(S(t)>0?cfg.high||'#ffb000':cfg.low||'#3216ff')}break
 case 'Strobe':overlay(S(t*16*s)>0?'#fff7':'#0006');break
 case 'Light Leak':{const gr=ctx.createRadialGradient(w*(.5+.5*S(t)),0,0,w/2,0,w*s);gr.addColorStop(0,(cfg.high||'#ff6500')+'bb');gr.addColorStop(1,(cfg.low||'#ff0000')+'00');overlay(gr);break}
 case 'Echo':case 'Trails':case 'Ghosting':
 for(let i=1;i<=(name==='Ghosting'?1:5);i++){ctx.globalAlpha=a*.4/i;ctx.drawImage(b.canvas,i*12*z*C(t),i*12*z*S(t),w*(name==='Echo'?1+i*.04:1),h)}break
 case 'Shake':case 'Crash Zoom':case 'Dutch Angle':case 'Whip Pan':{
 ctx.translate(w/2,h/2);const k=name==='Crash Zoom'?1+a*s*(1-t%1)**4:name==='Dutch Angle'?1.3:1.1;ctx.scale(k,k)
 if(name==='Dutch Angle')ctx.rotate(.14*a*s)
 if(name==='Shake')ctx.translate(w*.025*s*S(70*t),h*.03*s*C(51*t))
 if(name==='Whip Pan')ctx.translate(w*.5*s*S(t*4)**9,0)
 ctx.drawImage(b.canvas,-w/2,-h/2);break}
 case 'ASCII':case 'Halftone':{
 const d=Math.max(5,Math.round(z*10)),s=buffer('dots',Math.ceil(w/d),Math.ceil(h/d));s.clearRect(0,0,w,h);s.drawImage(c,0,0,s.canvas.width,s.canvas.height)
 const px=s.getImageData(0,0,s.canvas.width,s.canvas.height).data;ctx.clearRect(0,0,w,h);ctx.font=d+'px monospace'
 for(let i=0;i<px.length;i+=4){if(!px[i+3])continue;const x=i/4%s.canvas.width*d,y=Math.floor(i/4/s.canvas.width)*d;ctx.fillStyle='rgb('+px[i]+','+px[i+1]+','+px[i+2]+')'
 if(name==='ASCII')ctx.fillText(' .:-+*#%@'[px[i+1]>>5],x,y+d)
 else{ctx.beginPath();ctx.arc(x,y,d*(.16+.37*px[i+1]/255),0,TAU);ctx.fill()}}
 break}
 default:{
 const img=b.getImageData(0,0,w,h),p=img.data,src=['Twirl','Fisheye'].includes(name)?p.slice():null
 for(let i=0;i<p.length;i+=4){
 const x=i/4%w,y=Math.floor(i/4/w),l=(p[i]+p[i+1]*2+p[i+2])/4
 if(src){const X=x-w/2,Y=y-h/2,r=clamp(Math.hypot(X,Y)*2/Math.min(w,h)),angle=name==='Twirl'?(1-r)*3*a*s:0,f=name==='Fisheye'?1-.55*s*(1-r):1
 const j=(Math.floor(clamp(w/2+f*(X*C(angle)-Y*S(angle)),0,w-1))+w*Math.floor(clamp(h/2+f*(Y*C(angle)+X*S(angle)),0,h-1)))*4
 for(let k=0;k<4;k++)p[i+k]=src[j+k];continue}
 if(name==='RGB Split'){p[i]=p[i+4*Math.floor(7*z)]||0;p[i+2]=p[i-4*Math.floor(7*z)+2]||0;continue}
 if(name==='Film Grain'){const n=(hash(i+Math.floor(t*50))-.5)*85*s;for(let k=0;k<3;k++)p[i+k]+=n;continue}
 if(name==='Posterize'){for(let k=0;k<3;k++)p[i+k]=Math.round(p[i+k]/(64/s))*(64/s);continue}
 if(name==='Gameboy'){const v=Math.min(3,Math.floor(4*(l/255)**s));p[i]=15+v*46;p[i+1]=50+v*48;p[i+2]=15+v*14;continue}
 if(['Duotone','Gradient Map','Risograph'].includes(name)){const q=Math.max(1,Math.round(3*s)),v=name==='Risograph'?Math.round(l*q/255)/q:(l/255)**s
 for(let k=0;k<3;k++)p[i+k]=low[k]*(1-v)+high[k]*v
 if(name==='Gradient Map')p[i+1]+=145*S(PI*v)
 continue}
 const noise=name==='Dither'?((x%2)*2+y%2-1.5)*48*s:name==='Xerox'?(hash(i+Math.floor(t*28))-.5)*80*s:0
 p[i]=p[i+1]=p[i+2]=l+noise>(name==='Threshold'?Math.min(255,s*128):128)?255:0
 }
 b.putImageData(img,0,0);if(a>=1)ctx.clearRect(0,0,w,h);ctx.drawImage(b.canvas,0,0)
 }}
 ctx.restore()
 }
}
function sceneFX(c,w,h,t){effects(c,scene.fx,t,scene.strength??1,scene.params)}
function drawObject(c,p,t){
 if(p.mode!=='3D'){DW.draw2d(c,p.def,p.h,t);return}
 R3.init();const it=R3.item(p.id,p.def),m={...DW.MOTION3D[p.m3][1](t)}
 for(const k of ['x','y','z'])m[k]=(m[k]||0)+(p['angle'+k]||0)*PI/180
 it.cam.fov=p.fov||30;m.s=(m.s||1)*Math.tan(it.cam.fov*PI/360)/Math.tan(PI/12)
 it.spin.scale.z=p.depth??1
 const light=it.spin.children[2];light.color.set(p.light||'#ffffff');light.position.x=p.lx??.35;light.position.y=p.ly??.6
 if(!it.isolated){
 const clones=new Map()
 const clone=v=>{if(!clones.has(v)){
 const copy=v.isMeshStandardMaterial&&!v.isMeshPhysicalMaterial?new THREE.MeshPhysicalMaterial():v.clone()
 if(copy.isMeshPhysicalMaterial&&!v.isMeshPhysicalMaterial){THREE.MeshStandardMaterial.prototype.copy.call(copy,v);copy.defines={STANDARD:'',PHYSICAL:''}}
 clones.set(v,copy)
 }
 return clones.get(v)}
 it.obj.traverse(o=>{if(o.material)o.material=Array.isArray(o.material)?o.material.map(clone):clone(o.material)})
 it.isolated=true
 }
 studioLighting(it,p)
 const mat=p.material||'Original'
 if(it.mat!==mat||it.ior!==p.ior||it.wire!==p.wire||['Holographic','Iridescent','Glitter','Liquid Metal'].includes(mat)){
 it.mat=mat;it.ior=p.ior;it.wire=p.wire
 it.obj.traverse(o=>{for(const v of [].concat(o.material||[])){
 if(!v.color)continue
 const base=v.userData.dw??={color:v.color.clone(),opacity:v.opacity,transparent:v.transparent,roughness:v.roughness,metalness:v.metalness,emissive:v.emissive?.clone()}
 v.color.copy(base.color);v.wireframe=!!p.wire;v.opacity=mat==='Glass'?.42:base.opacity;v.transparent=mat==='Glass'||base.transparent
 const colors={'Chrome':0xcad8e9,Gold:0xffb719,Glass:0x90ecff,Clay:0xc56842,Rubber:0x35333d,'Liquid Metal':0xbccbea}
 if(colors[mat])v.color.set(colors[mat])
 if(['Iridescent','Holographic','Glitter'].includes(mat))v.color.setHSL((t*.22+o.id*.08)%1,.9,mat==='Glitter'?.5+.4*hash(o.id+Math.floor(t*8)):.64)
 if(v.emissive)v.emissive.copy(mat==='Neon'?v.color:base.emissive)
 if('roughness'in v){
 v.roughness=({Plastic:.13,Chrome:.12,Gold:.2,Rubber:.95,Clay:.87,Glass:.08,'Liquid Metal':.1})[mat]??base.roughness
 v.metalness=['Chrome','Gold','Liquid Metal'].includes(mat)?.58:base.metalness
 }
 if(v.isMeshPhysicalMaterial){
 v.transmission=mat==='Glass'?.87:0;v.thickness=mat==='Glass'?8:0;v.ior=p.ior||1.5
 v.clearcoat=['Plastic','Gold','Chrome'].includes(mat)?.8:0
 v.iridescence=['Iridescent','Holographic'].includes(mat)?1:0
 v.needsUpdate=true
 }
 if('shininess'in v)v.shininess=['Plastic','Chrome','Gold'].includes(mat)?110:mat==='Rubber'?2:30
 if(mat==='Toon')v.color.setHex(v.color.getHex()&0xc0c0c0)
 }})
 }
 if(mat==='Liquid Metal')it.spin.scale.z*=1+.45*S(t*4)
 R3.draw(c,p.id,p.def,p.w,p.h,t,m)
}
function paint(c,p,t,fl){
 if(p.shadow)c.filter=(fl+' drop-shadow(5px 12px 6px #0009)').trim()
 if(!p.fx?.length)return drawObject(c,p,t)
 const d=Math.ceil(Math.min(2048,Math.max(p.w,p.h)*2)),b=buffer('part',d,d)
 b.clearRect(0,0,d,d);b.save();b.translate(d/2,d/2);const f=d/(Math.max(p.w,p.h)*2);b.scale(f,f);drawObject(b,p,t);b.restore()
 effects(b,p.fx,t,p.strength??1,p.params);c.drawImage(b.canvas,-d/2/f,-d/2/f,d/f,d/f)
}
let bands=[],song=null
async function analyze(f){
 song?.pause();if(song)URL.revokeObjectURL(song.src);song=null;if(isVid)media.muted=false;soundFile=f;bands=[];onsets=[];beatOffset=0
 if(!f)return
 const ctx=new OfflineAudioContext(1,1,24000),audio=await ctx.decodeAudioData(await f.arrayBuffer()),x=audio.getChannelData(0)
 let bass=0,peak=.01,low=.01
 for(let i=0;i<x.length;i+=400){
 let v=0,b=0
 for(let j=i;j<Math.min(i+400,x.length);j++){bass+=.035*(x[j]-bass);v+=x[j]**2;b+=bass**2}
 bands.push([Math.sqrt(v),Math.sqrt(b)]);peak=Math.max(peak,Math.sqrt(v));low=Math.max(low,Math.sqrt(b))
 }
 bands.forEach(v=>{v[0]/=peak;v[1]/=low})
 scene.bpm=rhythm(x);song=new Audio(URL.createObjectURL(f));song.loop=true;song.muted=f===source;refresh()
}
function syncAudio(){if(!song||!song.duration)return
 if(isVid&&media.muted!==!song.muted)media.muted=!song.muted
 if(playing&&song.paused)song.play().catch(()=>{})
 if(!playing&&!song.paused)song.pause()
 if(Math.abs(song.currentTime-tNow%song.duration)>.12)song.currentTime=tNow%song.duration}
const native=location.hostname==='127.0.0.1'
async function api(cmd,body,params={}){
 if(!native)throw Error('Open with Studio.command for Mac tools')
 const r=await fetch('/'+cmd+'?'+new URLSearchParams(params),{method:'POST',body,headers:{'X-DW':'studio'}})
 if(!r.ok)throw Error(await r.text());return r.blob()
}
let cancelled=false,encodingID=null
$('prog').querySelector('.box').insertAdjacentHTML('beforeend','<button id="stopJob">Cancel</button>')
$('stopJob').onclick=()=>{cancelled=true;if(encodingID)api('stop','',{id:encodingID}).catch(()=>{})}
function check(){if(cancelled)throw Error('Cancelled')}
function pause(){playing=false;if(isVid)media.pause();song?.pause();$('play').textContent='▶ PLAY'}
async function job(fn){
 if(!media||busy)throw Error('Load media or start a blank canvas')
 record();pause();busy=exporting=true;cancelled=false;const old=tNow;prog(true,'WORKING',0)
 try{await fn()}finally{alphaOnly=busy=exporting=false;prog(false);if(isVid)media.currentTime=old;refresh();record()}
}
const blobOf=(c,type='image/png')=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('Cannot encode frame')),type,.95))
async function track(mode){
 if(!isVid)throw Error('Load a video first')
 const p=sel,c=canvas(480,Math.round(480*H/W)),b=c.getContext('2d',{willReadFrequently:true})
 let x=p.x/W,y=p.y/H,patch,dx,dy,keys=[]
 for(let t=tNow;t<Math.min(p.end||dur(),dur());t+=1/(p.trackFPS||(mode==='point'?10:4))){
 check();await seekTo(t);b.drawImage(media,0,0,c.width,c.height)
 if(mode==='point'){
 const img=b.getImageData(0,0,c.width,c.height).data
 let X=Math.round(x*c.width),Y=Math.round(y*c.height),best=Infinity,bx=X,by=Y
 const sample=(x,y)=>{const v=[];for(let j=-8;j<=8;j+=2)for(let i=-8;i<=8;i+=2)v.push(img[(clamp(y+j,0,c.height-1)*c.width+clamp(x+i,0,c.width-1))*4+1]||0);return v}
 if(patch)for(let j=-15;j<=15;j++)for(let i=-15;i<=15;i++){const q=sample(X+i,Y+j),score=q.reduce((s,v,k)=>s+Math.abs(v-patch[k]),Math.hypot(i,j));if(score<best){best=score;bx=X+i;by=Y+j}}
 patch=sample(bx,by);x=clamp(bx/c.width);y=clamp(by/c.height)
 }else{
 const pts=JSON.parse(await (await api(mode,await blobOf(c,'image/jpeg'))).text()),dist=q=>Math.hypot(q[0]-x,q[1]-y)
 if(!pts.length)continue
 ;[x,y]=pts.sort((a,b)=>dist(a)-dist(b))[0];dx??=p.x-x*W;dy??=p.y-y*H
 }
 keys.push({...pose(p),x:x*W+(dx||0),y:y*H+(dy||0),t});prog(true,'TRACKING',t/dur())
 }
 if(!keys.length)throw Error('No target detected')
 const radius=p.smoothing??1
 p.keys=keys.map((k,i)=>{
 const hood=keys.slice(Math.max(i-radius,0),i+radius+1)
 const mean=axis=>hood.reduce((sum,o)=>sum+o[axis],0)/hood.length
 return !i||i===keys.length-1?k:{...k,x:mean('x'),y:mean('y')}
 })
 note(keys.length+' tracked positions')
}
const modes=['Minimal Evil','Internet Brainrot','Y2K Overdose','Punk Riot','Digital Hell','Sticker Bomb','Dreamcore']
const templates=['YouTube Intro','Subscribe Animation','Meme Overlay','Music Visualizer','Album Cover Animation','Breaking News','Reaction Pack','Social Media Promo','Countdown','Animated Poster']
const gen={mode:modes[0],seed:42,density:8,palette:'Original',layout:'Ring',preset:templates[0]}
function randomize(p,r){
 p.anim=Math.floor(r()*ANIMS.length);p.spd=.5+r()*1.8;p.amp=.3+r();p.ph=r();p.m3=Math.floor(r()*DW.MOTION3D.length)
 p.mode=!p.def.no3d&&r()>.55?'3D':'2D';p.fx=[fxNames[Math.floor(r()*fxNames.length)]]
}
function summon(hell=false){
 let seed=gen.seed,r=()=>hash(seed++),idx=hell?4:modes.indexOf(gen.mode)
 const pool=[LIB.SHAPE,LIB.EMOJI,LIB.TEXT,LIB.TEXT,LIB.OBJECT,DW.parts,LIB.SHAPE][idx]
 const keep=parts.filter(p=>p.lock);parts.filter(p=>!p.lock).forEach(p=>R3.drop(p.id));parts=keep
 scene.fx=[[],['Shake'],['Bloom'],['Xerox'],['Glitch','RGB Split'],[],['Glow']][idx]
 for(let i=0;i<(hell?32:idx===0?Math.min(3,gen.density):gen.density);i++){
 const p=mkPart(pool[Math.floor(r()*pool.length)],(.1+r()*.8)*W,(.1+r()*.8)*H)
 randomize(p,r);p.seed=r()*100;p.rot=(r()-.5)*1.6;p.fx=[]
 if(idx===0||idx===6){p.anim=stackNames.indexOf('FLOAT');p.spd=.35}
 if(idx===2)p.material='Chrome'
 if(gen.palette!=='Original')p.fx=[gen.palette]
 }
}
function duplicate(p){const q=copyPart(p);q.id=uid++;parts.push(q);return q}
function multiply(ritual){
 const p=sel,n=gen.density
 for(let i=0;i<n;i++){
 const q=i?duplicate(p):p,k=i/n
 if(ritual||gen.layout==='Ring'){q.x=W/2+C(k*TAU)*W*.32;q.y=H/2+S(k*TAU)*H*.32}
 else {const cols=gen.layout==='Row'?n:Math.ceil(Math.sqrt(n));q.x=W*((i%cols)+.5)/cols;q.y=H*(Math.floor(i/cols)+.5)/Math.ceil(n/cols)}
 if(ritual){q.keys=[];for(let j=0;j<=32;j++)key(q,dur()*j/32,{...pose(q),x:W/2+C((k+j/32)*TAU)*W*.32,y:H/2+S((k+j/32)*TAU)*H*.32})}
 }buildLayers()
}
function template(){
 const i=templates.indexOf(gen.preset),txt=['WELCOME','SUBSCRIBE','BRUH','BEAT','SIDE A','BREAKING NEWS','WOW','OUT NOW','3','LIVE'][i]
 accents(i)
 for(let j=0;j<(i===8?3:1);j++){
 const p=mkPart(['tx_chrome','tx_banner','tx_ransom'][i%3],W/2,H*(i===5?.84:.5))
 p.txt=i===8?String(3-j):txt;p.def=p.def.withText(p.txt);p.w=W*.55;p.h=p.w/p.def.ar
 p.intro=['Zoom','Pop','Drop','Elastic','Materialize'][i%5];p.outro='Vanish';p.anim=[1,2,4,0,3,0,7,6,0,8][i]
 if(i===8){p.start=j*dur()/3;p.end=(j+1)*dur()/3}
 if(i===3)p.react='Kick'
 }buildLayers()
}
const pages=['Project','Canvas','Layers','Timeline','Motion','FX','3D','Chaos','Audio','Export']
for(const t of pages){
 const b=el('button',t,nav)
 b.onclick=()=>!panel.hidden&&t===tab?closeStudio():openTab(t)
}
function closeStudio(){panel.hidden=true;refresh()}
function openTab(t){tab=t;panel.hidden=false;main.scrollTop=0;refresh()}
$('studio').onclick=()=>panel.hidden?openTab(tab):closeStudio()
$('closeTools').onclick=closeStudio
$('mine').onclick=()=>openTab('Project')
function el(tag,text,parent=main){const o=document.createElement(tag);o.textContent=text;parent.append(o);return o}
const title=s=>el('h4',s),hint=s=>el('p',s)
function buttons(map){
 const row=el('section','')
 for(const [label,fn] of Object.entries(map)){
 const b=el('button',label.replace(/^!/,'')
 ,row);if(label.startsWith('!'))b.className='hot'
 b.onclick=guard(async()=>{record();await fn();record();refresh()})
 }}
function field(label,obj,k,options,def,min=0,max=100,step=.1){
 const row=el('label',label),select=Array.isArray(options),v=el(select?'select':'input','',row)
 if(select)for(const opt of options)v.add(new Option(opt,opt))
 else{v.type=options||'number';v.min=min;v.max=max;v.step=step}
 if(options==='checkbox')v.checked=!!obj[k];else{const raw=obj[k]??def??(select?options[0]:0);v.value=!select&&typeof raw==='number'?+raw.toFixed(3):raw}
 v.onchange=()=>{obj[k]=select?v.value:options==='checkbox'?v.checked:clamp(+v.value,min,max);record();refresh()}
 return v
}
function num(label,o,k,d,l=0,h=100,s=.1){return field(label,o,k,null,d,l,h,s)}
function toggle(label,o,k){field(label,o,k,'checkbox')}
function refresh(){
 tracks()
 for(const node of $('insp').querySelectorAll('input,select,button'))node.inert=!!sel?.lock
 for(const b of nav.children){
 const active=!panel.hidden&&b.textContent===tab
 b.classList.toggle('active',active)
 b.setAttribute('aria-pressed',String(active))
 }
 if(!panel||panel.hidden)return
 const scroll=main.scrollTop,p=sel
 main.replaceChildren();$('who').textContent=p?pname(p):'STUDIO'

 renderPanel(p);main.scrollTop=scroll
}
const fxChoice={target:'Scene',name:'Glow'},motionChoice={name:'FLOAT'}
function renderPanel(p){
 if(tab==='Project'){
 title(native?'Project · Mac Studio':'Project · Browser')
 if(!native)hint('Open Studio.command for Vision, frame-by-frame MP4, transparent WebM and PNG sequences.')
 buttons({'!Save ⌘S':saveProject,Open:()=>pick('.json',async f=>openProject(JSON.parse(await f.text()))),'Restore draft':async()=>openProject(await dbGet('draft')),'Save layout':()=>{const name=prompt('Template name');if(name)persist('layouts',{...read('layouts',{}),[name]:snapshot()})}})
 for(const [name,state] of Object.entries(read('layouts',{})))buttons({[name]:()=>restore(JSON.parse(state))})
 hint('Auto-save keeps the latest draft in this browser. Save before replacing your media.')
 title('My assets')
 buttons({'+ Sticker':()=>pick('image/*',f=>importAsset(f)),'+ Font':()=>pick('.ttf,.otf,.woff,.woff2',f=>importAsset(f,true)),'Cut subject · Mac':()=>pick('image/*',f=>importAsset(f,false,true))})
 for(const d of mine)buttons({[d.name]:()=>{if(media)mkPart(d)}})
 hint('PNG · SVG · GIF · Right-click a library item to favorite.')
 title('Templates');field('Style',gen,'preset',templates);buttons({'Add to stage':()=>{if(media)template()}})
 return
 }
 if(tab==='Canvas'){canvasPanel();return}
 if(!media){
 title(tab)
 hint(({Layers:'Group, lock and align parts.',Timeline:'Set layer timing and keyframes.',Motion:'Stack movements, draw paths and add particles.',FX:'Mix effects on the scene or a layer.','3D':'Adjust materials, depth and lighting.',Chaos:'Generate a composition from a seed.',Audio:'Make objects move to the beat.',Export:'Render stills, animation and batches.'})[tab])
 buttons({'!Try demo':()=>$('sample').click(),'Load media':()=>$('load').click(),'Blank canvas':startBlank})
 return
 }
 if(tab==='Layers'){
 title('Shift + click to select multiple')
 buttons({'Select all':()=>{parts.forEach(q=>chosen.add(q.id));buildLayers()},Group:()=>{const id=crypto.randomUUID();selected().forEach(q=>q.group=id)},Ungroup:()=>selected().forEach(q=>delete q.group),Delete:()=>$('bDel').click()})
 const opt={snap};toggle('Snap to edges & centers',opt,'snap');main.lastChild.lastChild.addEventListener('change',()=>snap=opt.snap)
 buttons({Left:()=>alignEdge('x',-1),Right:()=>alignEdge('x',1),Top:()=>alignEdge('y',-1),Bottom:()=>alignEdge('y',1),'Space X':()=>distribute('x'),'Space Y':()=>distribute('y')})
 buttons({'Align X':()=>selected().forEach(q=>q.x=W/2),'Align Y':()=>selected().forEach(q=>q.y=H/2)})
 for(const q of [...parts].reverse())buttons({[(chosen.has(q.id)?'!':'')+q.id+' '+pname(q).slice(0,12)]:()=>select(q),[q.lock?'Unlock':'Lock']:()=>{q.lock=!q.lock;buildLayers()},[q.hidden?'Show':'Hide']:()=>{q.hidden=!q.hidden;buildLayers()}})
 return
 }
 if(tab==='Timeline'){
 title('Timeline · '+trackZoom+'×')
 buttons({'− Zoom':()=>trackZoom=Math.max(1,trackZoom/2),'+ Zoom':()=>trackZoom=Math.min(8,trackZoom*2)})
 hint('Drag a clip, its edges or a diamond below. Alt frees the 30 fps grid.')
 field('Loop',scene,'wrap',['Off','Ping-pong','Seamless'])
 if(scene.wrap==='Seamless')num('Blend · sec',scene,'blend',.5,.05,10,.05)
  if(!p||p.lock)return
 field('Key easing',p,'easing',['Linear','Smooth','Ease in','Ease out','Hold'])
 buttons({'Apply easing to keys':()=>p.keys?.forEach(k=>k.ease=p.easing||'Linear')})
 num('Start',p,'start',0,0,dur(),.01);num('End · 0 = full',p,'end',0,0,dur(),.01)
 buttons({'Set in':()=>p.start=tNow,'Set out':()=>p.end=tNow,'!◆ Add key':()=>key(p,clockTime(tNow)),'Clear keys':()=>p.keys=[]})
 hint('Move, resize or rotate the selection box, then add a key at the playhead.')
 for(const k of (p.keys||[]).slice(0,60))buttons({['◆ '+k.t.toFixed(2)]:()=>{pause();if(isVid)media.currentTime=k.t;tNow=k.t;Object.assign(p,pose(k));syncInsp()},Remove:()=>p.keys.splice(p.keys.indexOf(k),1)})
 return
 }
 if(tab==='Chaos'){
 title('Generator · replaces unlocked layers')
 field('Mode',gen,'mode',modes);num('Seed',gen,'seed',42,1,999999,1);num('Density',gen,'density',8,1,40,1);field('Palette',gen,'palette',['Original','Duotone','Gameboy','Risograph','Gradient Map'])
 buttons({'!Summon':()=>summon(),'Hell mode':()=>summon(true),Curse:()=>scene.fx=['VHS','Glitch'],Exorcise:()=>{scene.fx=[];parts.filter(q=>!q.lock).forEach(q=>q.fx=[])}})
 if(!p||p.lock)return
 title('Selected part');field('Pattern',gen,'layout',['Ring','Row','Grid'])
 buttons({Possess:()=>randomize(p,Math.random),Mutate:()=>{const q=duplicate(p);q.x+=30;randomize(q,Math.random);select(q)},Multiply:()=>multiply(false),Ritual:()=>multiply(true),Infect:()=>parts.filter(q=>!q.lock).forEach(q=>q.fx=[...p.fx||[]])})
 return
 }
 if(tab==='FX'){
 field('Apply to',fxChoice,'target',['Scene','Layer'])
 const o=fxChoice.target==='Scene'?scene:p
 if(!o||o.lock)return hint('Select an unlocked layer.')
 field('Effect',fxChoice,'name',fxNames);num('Mix',o,'strength',1,0,1,.05)
 buttons({'!Add effect':()=>{if(!(o.fx??=[]).includes(fxChoice.name))o.fx.push(fxChoice.name)},Clear:()=>o.fx=[]})
 fxPanel(o)
 hint('Strobe and some glitch effects flash. Pixel effects can slow large previews.')
 return
 }
 if(tab==='Audio'){
 title('Soundtrack')
 buttons({'+ Audio':()=>pick('audio/*',async f=>{await analyze(f);record()}),'Analyze media':async()=>{await analyze(source);song.muted=true},Remove:()=>analyze(null)})
 num('BPM',scene,'bpm',120,30,300,1)
 if(!p||p.lock)return
 field('Reaction',p,'react',['Off','Bass','Kick','Spin','Color','Pulse','Transient']);num('Power',p,'power',1,0,4)
 num('Hit threshold',scene,'sensitivity',.15,0,1,.01)
 hint(transientTimes().length+' detected hits · lime markers on the timeline')
 buttons({'BPM grid':()=>onBeats(p,false),'Detected hits':()=>onBeats(p,true)})
  hint('Bass, Pulse and Color use audio analysis. Kick and Spin follow BPM. Mac exports include sound.')
 return
 }
 if(tab==='Export')return exportPanel()
 if(!p||p.lock)return hint('Select an unlocked layer.')
 if(tab==='3D'){
 if(p.def.no3d)return hint('This part supports 2D only.')
 buttons({'!Enable 3D':()=>$('b3d').click(),'2D':()=>$('b2d').click()})
 field('Surface',p,'material',materials)
 for(const k of ['x','y','z'])num(k.toUpperCase()+'°',p,'angle'+k,0,-360,360,1)
 num('Depth',p,'depth',1,0,6);num('Perspective',p,'fov',30,10,85,1)
 num('Light X',p,'lx',.35,-5,5);num('Light Y',p,'ly',.6,-5,5)
 const color=el('input','',el('label','Light'));color.type='color';color.value=p.light||'#ffffff';color.oninput=()=>p.light=color.value
 toggle('Wireframe',p,'wire');toggle('Drop shadow',p,'shadow')
 if(p.material==='Glass')num('Refraction · IOR',p,'ior',1.5,1,2.33,.01)
 toggle('3D ground shadow',p,'floor')
 if(p.floor){num('Ground level',p,'ground',57,0,90,1);num('Shadow opacity',p,'shade',.6,0,1,.05)}
 return
 }
 title('Transitions')
 field('In',p,'intro',['Off','Pop','Zoom','Drop','Elastic','Typewriter','Materialize'])
 field('Out',p,'outro',['Off','Explode','Melt','Vanish','Glitch','Dissolve','Black Hole'])
 num('Duration',p,'fade',.5,.05,30,.05)
 title('Animation stack')
 field('Motion',motionChoice,'name',stackNames)
 buttons({'!+ Stack':()=>{(p.stack??=[]).push({anim:stackNames.indexOf(motionChoice.name),spd:1,amp:1,ph:0})}})
 ;(p.stack||[]).forEach((v,i)=>{buttons({['× '+stackNames[v.anim]]:()=>p.stack.splice(i,1)});num('Speed',v,'spd',1,.1,5);num('Amount',v,'amp',1,0,4)})
 title('Draw path · Esc to stop')
 const draw=k=>{drawing=k;p.path=[];p.curve=k;note(k==='Bezier'?'Click 4 points':k==='Line'?'Click 2 points':'Drag on canvas')}
 buttons({Line:()=>draw('Line'),Bezier:()=>draw('Bezier'),Free:()=>draw('Free'),Clear:()=>{drawing='';p.path=[]}})
 toggle('Reverse',p,'reverse');toggle('Ping-pong',p,'ping')
 title('Particles')
 field('Emitter',p,'emitter',['Off','Rain','Confetti','Burst','Spiral','Orbit','Fountain','Fireworks','Trail'])
 num('Count',p,'count',18,1,120,1);num('Gravity',p,'gravity',1,-2,4);num('Speed',p,'velocity',1,.1,4);num('Life',p,'life',2,.1,20);num('Spread °',p,'spread',360,1,360,1)
 num('Air resistance',p,'dragForce',0,0,6)
 toggle('Floor bounce',p,'bounce')
 if(p.bounce)num('Elasticity',p,'elasticity',.65,0,1,.05)
 buttons({'Record mouse trail':()=>draw('Trail')})
 title('Tracking · replaces keys')
 num('Samples / sec',p,'trackFPS',6,1,24,1);num('Smoothing',p,'smoothing',1,0,6,1)
 hint('Place the part over the target. Tracking starts at the playhead and ends at the layer out point.')
 buttons({Point:()=>job(()=>track('point')),'Face · Mac':()=>job(()=>track('face')),'Hand · Mac':()=>job(()=>track('hand'))})
}
const output={format:native?'MP4':'Video',fps:'30',size:'1080',rate:12,start:0,end:0,transparent:false},queue=[]
function exportPanel(){
 title('Render settings')
 field('Format',output,'format',['Video','GIF','PNG','Animated WebP',...(native?['MP4','Alpha WebM','PNG sequence']:[])])
 field('Short edge',output,'size',['480','720','1080','1440','2160'])
 field('FPS',output,'fps',['12','24','25','30','50','60'])
 num('Mbps',output,'rate',12,1,160,1);num('From',output,'start',0,0,dur(),.01);num('To · 0 = end',output,'end',0,0,dur(),.01)
 toggle('Transparent BG',output,'transparent')
 const [w,h]=outSize(+output.size)
 hint(w+' × '+h+' · video estimate '+(Math.max(0,(output.end||dur())-output.start)*output.rate/8).toFixed(1)+' MB')
 if(!native)hint('Studio.command enables MP4, Alpha WebM, and PNG sequence.')
 buttons({'!Render':()=>job(()=>renderOutput(output)),'+ Queue':()=>queue.push({source,state:snapshot(),settings:{...output},soundFile}),'+ Batch':()=>pick('image/*,video/*',fs=>{for(const f of fs)queue.push({batch:true,source:f,state:snapshot(),settings:{...output},soundFile});refresh()},true)})
 if(queue.length){buttons({'Run queue':()=>job(runQueue),Clear:()=>queue.length=0});queue.forEach((q,i)=>buttons({['× '+(i+1)+' '+q.settings.format+' '+q.source.name]:()=>queue.splice(i,1)}))}
}
async function runQueue(){
 const undo=undoStack.slice(),redo=redoStack.slice()
 const original={state:snapshot(),source,soundFile}
 try{while(queue.length){check();const q=queue[0];await openProject(q);await renderOutput(q.settings);queue.shift()}}
 finally{await openProject(original);undoStack.push(...undo);redoStack.push(...redo);previous=snapshot()}
}
async function wav(file,start,len){
 const sr=24000,n=Math.ceil(len*sr),ac=new OfflineAudioContext(2,n,sr)
 let buf
 try{buf=await ac.decodeAudioData(await file.arrayBuffer())}catch{return null}
 const src=ac.createBufferSource();src.buffer=buf;src.loop=true;src.connect(ac.destination);src.start(0,start%buf.duration)
 const rendered=await ac.startRendering(),bytes=new ArrayBuffer(44+n*4),v=new DataView(bytes)
 const put=(i,s)=>[...s].forEach((c,k)=>v.setUint8(i+k,c.charCodeAt(0)))
 put(0,'RIFF');v.setUint32(4,n*4+36,true);put(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);put(36,'data');v.setUint32(40,n*4,true)
 for(let j=0;j<2;j++){const a=rendered.getChannelData(j);for(let i=0;i<n;i++){
 const q=seam(i/sr,0,len)
 const sample=q?(1-q.mix)*a[i]+q.mix*a[Math.min(n-1,Math.floor(q.time*sr))]:a[i]
 v.setInt16(44+i*4+j*2,clamp(sample,-1,1)*32767,true)
 }}
 return new Blob([bytes])
}
async function renderOutput(o){
 const {format,rate,start}=o,fps=+o.fps,D=Math.min(o.end||dur(),dur())-start,N=Math.ceil(D*fps)
 if(D<=0)throw Error('End must be after start')
 const [w,h]=outSize(+o.size),c=canvas(w,h),b=c.getContext('2d',{willReadFrequently:format==='GIF'})
 const name=(sourceName||'wizard').replace(/\.[^.]+$/,'')+'-'+Date.now()+'.'
 alphaOnly=format==='Alpha WebM'||(o.transparent&&['PNG','PNG sequence','Animated WebP'].includes(format))
 async function frame(t){
 check();await seekTo(t);renderScene(b,w,h,clockTime(t),false)
 const second=seam(t,start,D)
 if(second){if(isVid&&!alphaOnly)await seekTo(second.time);blendLoop(b,w,h,t,second,media)}
 }
 if(format==='PNG'){await frame(tNow);return save(await blobOf(c),name+'png')}
 if(format==='Video'){
 await frame(start);await seekTo(start)
 const stream=c.captureStream(fps),audio=song|| (isVid?media:null)
 if(audio?.captureStream)try{audio.captureStream().getAudioTracks().forEach(t=>stream.addTrack(t))}catch{}
 const mime=['video/mp4','video/webm'].find(m=>MediaRecorder.isTypeSupported(m)),rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:rate*1e6}),chunks=[]
 rec.ondataavailable=e=>chunks.push(e.data)
 const done=new Promise(ok=>rec.onstop=ok)
 try{if(song)song.currentTime=start%song.duration;if(isVid)await media.play();if(song)await song.play();rec.start(500)
 const begin=performance.now()
 for(;;){check();const t=(performance.now()-begin)/1000;if(t>=D)break;renderScene(b,w,h,clockTime(start+t),false);previewLoop(b,w,h,start+t,start,D);prog(true,'VIDEO',t/D);await new Promise(requestAnimationFrame)}
 }finally{pause();if(rec.state!=='inactive')rec.stop();stream.getTracks().forEach(t=>t.stop())}
 await done;return save(new Blob(chunks,{type:mime}),name+mime.split('/')[1])
 }
 if(format==='GIF'){
 const samples=[],small=canvas(100,70),s=small.getContext('2d',{willReadFrequently:true})
 for(let i=0;i<Math.min(N,8);i++){await frame(start+D*i/Math.min(N,8));s.drawImage(c,0,0,100,70);samples.push(s.getImageData(0,0,100,70).data)}
 const gif=new GifW(w,h,buildPalette(samples,+$('gCol').value),Math.round(100/fps)),chunks=[]
 for(let i=0;i<N;i++){await frame(start+i/fps);gif.frame(b.getImageData(0,0,w,h).data);chunks.push(new Uint8Array(gif.b));gif.b=[];prog(true,'GIF',(i+1)/N);await new Promise(r=>setTimeout(r,0))}
 save(new Blob([...chunks,gif.end()],{type:'image/gif'}),name+'gif');return
 }
 if(format==='Animated WebP')return save(await animatedWebP(c,N,fps,i=>frame(start+i/fps)),name+'webp')
 const id=await (await api('start','')).text()
 try{
 for(let i=0;i<N;i++){await frame(start+i/fps);await api('frame',await blobOf(c),{id,i});prog(true,'FRAME '+(i+1)+' / '+N,(i+1)/N)}
 if(['MP4','Alpha WebM'].includes(format)&&(soundFile||isVid)){const track=await wav(soundFile||source,start,N/fps);if(track)await api('audio',track,{id})}
 check();prog(true,'ENCODING',1)
 encodingID=id;const result=await api('finish','',{id,format,fps,rate,mosh:scene.fx?.includes('Datamosh')&&format==='MP4'?(scene.params?.Datamosh?.gop||12):0});check();save(result,name+({'PNG sequence':'zip','MP4':'mp4','Alpha WebM':'webm','Animated WebP':'webp'})[format])
 }finally{encodingID=null;await api('abort','',{id})}
}
$('goV').onclick=guard(()=>job(()=>renderOutput({...output,format:native?'MP4':'Video',size:segV('vRes'),start:0,end:0})))
$('goG').onclick=guard(()=>job(()=>renderOutput({...output,format:'GIF',size:segV('gRes'),fps:$('gFps').value,start:0,end:0})))
buildLib();buildAnims();syncInsp();buildLayers()
if(location.search.includes('demo'))demo()
guard(async()=>{for(const [id,a] of Object.entries(await dbGet('assets')||{}))await addAsset(a,id,false);refresh()})()
async function animatedWebP(c,N,fps,draw){
 const le=(n,k)=>Uint8Array.from({length:k},(_,i)=>(n>>>(8*i))&255)
 function chunk(tag,...parts){
 const data=new Blob(parts);return new Blob([tag,le(data.size,4),data,new Uint8Array(data.size%2)])
 }
 const dims=[le(c.width-1,3),le(c.height-1,3)]
 const body=['WEBP',chunk('VP8X',le(18,4),...dims),chunk('ANIM',le(0,6))]
 for(let i=0;i<N;i++){
 await draw(i)
 const blob=await blobOf(c,'image/webp')
 if(blob.type!=='image/webp')throw Error('Use Chrome for WebP')
 const raw=new Uint8Array(await blob.arrayBuffer()),view=new DataView(raw.buffer)
 const payload=[]
 for(let j=12;j+8<=raw.length;){
 const tag=String.fromCharCode(...raw.slice(j,j+4)),len=view.getUint32(j+4,true),end=j+8+len+len%2
 if(['ALPH','VP8 ','VP8L'].includes(tag))payload.push(blob.slice(j,end))
 j=end
 }
 const delay=Math.round((i+1)*1000/fps)-Math.round(i*1000/fps)
 body.push(chunk('ANMF',new Uint8Array(6),...dims,le(delay,3),le(2,1),...payload))
 prog(true,'WEBP',(i+1)/N)
 }
 return new Blob([chunk('RIFF',...body)],{type:'image/webp'})
}

// Show real library artwork on the empty stage.
const splash=$('splash').getContext('2d')
;['dice','emo_devil','emo_grin','spinner'].forEach((id,i)=>{
 splash.save();splash.translate([114,275,436,600][i],[104,77,80,102][i])
 splash.rotate([-.35,.18,-.18,.32][i]);DW.draw2d(splash,DW.byId[id],i===1||i===2?140:105,0);splash.restore()
})
$('openSaved').onclick=()=>pick('.json',async f=>openProject(JSON.parse(await f.text())))
$('resume').onclick=guard(async()=>openProject(await dbGet('draft')))
dbGet('draft').then(d=>{$('resume').hidden=!d}).catch(()=>{})
$('sample').onclick=guard(async()=>{
 if(media)return
 const target=panel.hidden?'Motion':tab
 demo()
 sel.stack=[{anim:stackNames.indexOf('FLOAT'),spd:1,amp:.45,ph:0}]
 sel.intro='Pop'
 const sampleMedia=media
 const blob=await blobOf(sampleMedia)
 if(media!==sampleMedia)return
 source=new File([blob],'Studio-demo.png',{type:'image/png'})
 sourceName=source.name;demoMedia=source
 previous=demoState=snapshot()
 openTab(target)
 if(!playing)$('play').click()
})
