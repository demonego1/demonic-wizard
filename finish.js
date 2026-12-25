// Expanded tracks occupy the space above the transport only while editing timing.
let trackZoom=1,alignment=[],onsets=[],beatOffset=0
function goTime(t){
 pause();tNow=clamp(t,0,dur());if(isVid)media.currentTime=tNow
}
function tracks(){
 const active=tab==='Timeline'&&!panel.hidden&&media
 document.body.classList.toggle('timing',!!active)
 let box=$('tracks')
 if(!active){box?.remove();return}
 if(!box){box=el('div','',$('tl'));box.id='tracks'}
 const {scrollLeft,scrollTop}=box
 box.replaceChildren()
 const sheet=el('div','',box);sheet.style.width=trackZoom*100+'%'
 const pct=t=>100*t/dur()+'%'
 function lane(label){
 const row=el('div','',sheet);row.className='trackRow'
 const name=el('button',label,row),rail=el('div','',row);rail.className='rail'
 rail.onpointerdown=e=>{
 const r=rail.getBoundingClientRect()
 const scrub=e=>goTime((e.clientX-r.left)*dur()/r.width)
 scrub(e);rail.setPointerCapture(e.pointerId);rail.onpointermove=scrub;rail.onlostpointercapture=()=>rail.onpointermove=null
 }
 return {name,rail,row}
 }
 const ruler=lane('TIME / SEC')
 ruler.row.classList.add('ruler')
 const n=8*trackZoom
 for(let i=0;i<n;i++)el('small',(i*dur()/n).toFixed(1),ruler.rail).style.left=i*100/n+'%'
 for(const t of transientTimes())if(t<dur())el('em','',ruler.rail).style.left=pct(t)
 for(const p of [...parts].reverse()){
 const {name,rail,row}=lane((p.lock?'◆ ':'')+pname(p))
 if(p===sel)row.classList.add('chosen')
 name.onclick=()=>select(p)
 const clip=el('div','',rail);clip.className='clip'
 const left=el('i','',clip),right=el('i','',clip)
 const update=()=>{clip.style.left=pct(p.start||0);clip.style.width=pct(Math.max(0,(p.end||dur())-(p.start||0)))}
 update()
 const marks=(p.keys||[]).map(k=>{const node=el('b','',rail);node.style.left=pct(k.t);return {node,k}})
 function bind(node,action,keyframe){
 node.onpointerdown=e=>{
 e.stopPropagation();if(p.lock)return
 record();pause()
 const w=rail.clientWidth,x=e.clientX,start=p.start||0,end=p.end||dur(),times=marks.map(m=>m.k.t),old=keyframe?.t
 const min=Math.min(.04,dur()/4)
 node.setPointerCapture(e.pointerId)
 node.onpointermove=ev=>{
 let d=(ev.clientX-x)*dur()/w
 const tick=ev.altKey?0:1/30
 if(tick)d=Math.round(d/tick)*tick
 if(action==='key'){keyframe.t=clamp(old+d,0,dur());goTime(keyframe.t)}
 if(action==='left')p.start=clamp(start+d,0,end-min)
 if(action==='right')p.end=clamp(end+d,start+min,dur())
 if(action==='move'){
 d=clamp(d,-start,dur()-end);p.start=start+d;p.end=end+d
 marks.forEach(({k},i)=>k.t=clamp(times[i]+d,0,dur()))
 }
 marks.forEach(({node,k})=>node.style.left=pct(k.t));update()
 }
 node.onlostpointercapture=()=>{
 node.onpointermove=null
 if(keyframe){goTime(keyframe.t);Object.assign(p,pose(keyframe))}
 p.keys?.sort((a,b)=>a.t-b.t);select(p);record()
 }
 }
 }
 bind(clip,'move');bind(left,'left');bind(right,'right')
 for(const {k,node} of marks)bind(node,'key',k)
 }
 box.scrollLeft=scrollLeft;box.scrollTop=scrollTop
}
function tickTracks(){
 const box=$('tracks');if(box)box.style.setProperty('--head',100*tNow/dur()+'%')
}
function extent(p,axis){
 return (Math.abs(C(p.rot))*(axis==='x'?p.w:p.h)+Math.abs(S(p.rot))*(axis==='x'?p.h:p.w))/2
}
function snapAxis(axis,value){
 const size=axis==='x'?W:H,dist=6*W/Math.max(1,cv.clientWidth)
 const anchors=[0,size/2,size]
 for(const p of parts)if(!chosen.has(p.id)&&!p.hidden&&tNow>=(p.start||0)&&tNow<=(p.end||dur())){
 const d=extent(p,axis);anchors.push(p[axis]-d,p[axis],p[axis]+d)
 }
 let best=dist,delta=0,hit
 for(const p of selected()){
 const d=extent(p,axis),v=value+p[axis]-sel[axis]
 for(const n of [v-d,v,v+d])for(const a of anchors)if(Math.abs(a-n)<best){best=Math.abs(a-n);delta=a-n;hit=a}
 }
 if(hit!==undefined)alignment.push({axis,hit})
 return value+delta
}
function distribute(axis){
 const list=selected().sort((a,b)=>a[axis]-b[axis])
 if(list.length<3)return note('Select at least three layers')
 const step=(list.at(-1)[axis]-list[0][axis])/(list.length-1)
 list.forEach((p,i)=>p[axis]=list[0][axis]+step*i)
}
function alignEdge(axis,sign){
 const list=selected(),values=list.map(p=>p[axis]+sign*extent(p,axis))
 const target=list.length===1?(sign<0?0:axis==='x'?W:H):(sign<0?Math.min(...values):Math.max(...values))
 list.forEach(p=>p[axis]=target-sign*extent(p,axis))
}
// Detect energy increases independently in bass, mid and treble envelopes.
function rhythm(samples){
 const flux=[],prev=[0,0,0];let lo=0,mid=0
 for(let i=0;i<samples.length;i+=240){
 const power=[0,0,0]
 for(let j=i;j<Math.min(i+240,samples.length);j++){
 const x=samples[j];lo+=.04*(x-lo);mid+=.39*(x-mid)
 power[0]+=lo*lo;power[1]+=(mid-lo)**2;power[2]+=(x-mid)**2
 }
 let sum=0
 power.forEach((v,k)=>{const level=Math.log1p(100*v);sum+=Math.max(0,level-prev[k]);prev[k]=level})
 flux.push(sum)
 }
 onsets=[];let peak=.01
 for(let i=0;i<flux.length;i++){
 const v=flux[i];peak=Math.max(v,peak)
 if(v<.08||v<(flux[i-1]||0)||v<(flux[i+1]||0))continue
 const window=flux.slice(Math.max(0,i-20),i+21)
 const avg=window.reduce((a,b)=>a+b,0)/window.length
 if(v<avg*1.6)continue
 if(onsets.length&&i-onsets.at(-1).i<9){if(onsets.at(-1).v>=v)continue;onsets.pop()}
 onsets.push({i,v})
 }
 onsets.forEach(o=>o.v/=peak)
 let best=0,period=50
 for(let lag=30;lag<=100;lag++){
 let score=0
 for(const {i,v} of onsets){
 for(const m of [1,2,3]){const j=i-lag*m;score+=v*Math.max(flux[j]||0,flux[j-1]||0,flux[j+1]||0)/m}
 }
 if(score>best){best=score;period=lag}
 }
 const phase=new Float32Array(period)
 for(const o of onsets)phase[o.i%period]+=o.v
 beatOffset=phase.indexOf(Math.max(...phase))/100
 return Math.round(6000/period)
}
function transientTimes(){return onsets.filter(o=>o.v>=(scene.sensitivity??.15)).map(o=>o.i/100)}
function transientPulse(t){
 let l=0,h=onsets.length
 while(l<h){const m=(l+h)>>1;if(onsets[m].i<=t*100)l=m+1;else h=m}
 const o=onsets[l-1];return o&&o.v>=(scene.sensitivity??.15)?o.v*Math.exp(-12*(t-o.i/100)):0
}
function onBeats(p,actual){
 const dt=60/(scene.bpm||120),times=actual?transientTimes():Array.from({length:Math.min(200,Math.ceil(dur()/dt))},(_,i)=>i*dt+beatOffset)
 const beats=times.filter(t=>t<dur()).slice(0,200)
 if(!beats.length)return note('No hits detected')
 beats.forEach((t,i)=>{const q=i?duplicate(p):p;q.start=t;q.end=Math.min(dur(),beats[i+1]||t+dt);q.intro='Pop';q.fade=(q.end-t)*.45})
 buildLayers()
}

// Both samples run forward. The offset sample hides the cut at the loop seam.
let loopVideo,loopSource
function seam(t,start,length){
 if(scene.wrap!=='Seamless'||length<=0)return null
 const u=clamp(t-start,0,length),edge=Math.min(u,length-u)
 const feather=Math.min(length*.49,scene.blend||.5)
 if(edge>=feather)return null
 return {time:start+(u+length*.5)%length,mix:.5+.5*C(PI*edge/feather)}
}
function blendLoop(ctx,w,h,t,second,src){
 const b=buffer('loop',w,h)
 renderScene(b,w,h,second.time,false,src)
 ctx.save();ctx.setTransform(1,0,0,1,0,0)
 ctx.globalCompositeOperation='destination-out';ctx.globalAlpha=second.mix;ctx.fillStyle='black';ctx.fillRect(0,0,w,h)
 ctx.globalCompositeOperation='lighter';ctx.drawImage(b.canvas,0,0);ctx.restore()
}
function previewLoop(ctx,w,h,t,start,length){
 const second=seam(t,start,length)
 if(!second)return
 if(isVid&&!alphaOnly){
 if(media!==loopSource){
 loopSource=media;loopVideo=document.createElement('video');loopVideo.muted=true;loopVideo.preload='auto';loopVideo.src=media.src
 }
 if(!loopVideo.readyState)return
 if(!loopVideo.seeking&&Math.abs(loopVideo.currentTime-second.time)>.03)loopVideo.currentTime=second.time
 if(loopVideo.readyState<2)return
 }
 blendLoop(ctx,w,h,t,second,isVid?loopVideo:media)
}
function easeKeys(a,b,k){
 if(a.ease==='Smooth')k=k*k*(3-2*k)
 if(a.ease==='Hold')k=k===1?1:0
 if(a.ease==='Ease in')k*=k
 if(a.ease==='Ease out')k=1-(1-k)**2
 return tween(pose(a),pose(b),k)
}
const knobs={
 'Glow':'Radius','VHS':'Bleed','CRT':'Line pitch','Scanlines':'Line pitch','Film Grain':'Grain','Tracking Error':'Band shift','RGB Split':'Separation','Pixelate':'Cell size','Glitch':'Block size','Datamosh':'Block size','Halftone':'Dot size','Dither':'Dither spread','Xerox':'Noise','Risograph':'Ink steps','Posterize':'Color steps','Liquid':'Ripple scale','Wave':'Wave height','Fisheye':'Lens','Twirl':'Turns','Melt':'Drip length','Bloom':'Radius','Neon':'Halo','Light Leak':'Light radius','Strobe':'Flash rate','Echo':'Spacing','Trails':'Spacing','Ghosting':'Spacing','Motion Blur':'Shutter','Duotone':'Color curve','Gradient Map':'Color curve','Threshold':'Cutoff','Color Cycle':'Hue speed','ASCII':'Glyph size','Gameboy':'Shade curve','8-bit':'Pixel grid','Old Windows':'Pixel grid','Shake':'Distance','Crash Zoom':'Zoom','Dutch Angle':'Roll','Whip Pan':'Distance'
}
function fxPanel(o){
 ;(o.fx||[]).forEach((name,i)=>{
 const cfg=(o.params??={})[name]??={}
 title(name)
 num('Opacity',cfg,'mix',1,0,1,.05)
 num(knobs[name]||'Scale',cfg,'scale',1,.1,3,.05)
 if(!['Threshold','Posterize','Dither','Fisheye','Twirl','Halftone','ASCII','Duotone','Gradient Map','RGB Split','Gameboy','8-bit','Pixelate','Old Windows','Risograph'].includes(name))num('Rate',cfg,'speed',1,0,4,.05)
 if(['Duotone','Gradient Map','Risograph','Light Leak','Glow','Neon'].includes(name)){
 for(const k of ['low','high']){
 const v=el('input','',el('label',k==='low'?'Color A':'Color B'));v.type='color';v.value=cfg[k]||(k==='low'?'#3216ff':'#ffb000');v.oninput=()=>cfg[k]=v.value
 }}
 if(name==='Datamosh'&&o===scene){
 hint('Preview simulates displacement. MP4 via Studio.command removes MPEG-4 keyframes during export.')
 num('GOP · frames',cfg,'gop',12,2,120,1)
 }
 buttons({'↑':()=>{if(i)o.fx.splice(i-1,0,...o.fx.splice(i,1))},'↓':()=>{if(i<o.fx.length-1)o.fx.splice(i+1,0,...o.fx.splice(i,1))},Remove:()=>o.fx.splice(i,1),Reset:()=>delete o.params[name]})
 })
}
function rgb(s){return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16))}

// Build a textured relief with closed sides along transparent borders.
function relief(T,image,map,aspect){
 const w=Math.max(2,Math.round(132*Math.min(1,aspect))),h=Math.max(2,Math.round(132/Math.max(1,aspect)))
 const b=canvas(w,h).getContext('2d');b.drawImage(image,0,0,w,h)
 const pixels=b.getImageData(0,0,w,h).data
 const inside=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&pixels[4*(y*w+x)+3]>63
 const pos=[],uv=[],idx=[],stride=(w+1)*(h+1)
 for(let layer=0;layer<2;layer++)for(let y=0;y<=h;y++)for(let x=0;x<=w;x++){
 let sum=0,count=0
 for(let j=y-1;j<=y;j++)for(let i=x-1;i<=x;i++)if(inside(i,j)){
 const n=(j*w+i)*4;sum+=(pixels[n]+2*pixels[n+1]+pixels[n+2])/1020;count++
 }
 pos.push((x/w-.5)*100*aspect,(.5-y/h)*100,layer?-5:3+6*sum/(count||1));uv.push(x/w,1-y/h)
 }
 function edge(i,j){idx.push(i,j,j+stride,i,j+stride,i+stride)}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(inside(x,y)){
 const a=y*(w+1)+x,b=a+1,d=a+w+1,c=d+1
 idx.push(a,d,c,a,c,b,a+stride,b+stride,c+stride,a+stride,c+stride,d+stride)
 if(!inside(x,y-1))edge(a,b)
 if(!inside(x+1,y))edge(b,c)
 if(!inside(x,y+1))edge(c,d)
 if(!inside(x-1,y))edge(d,a)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere()
 return new T.Mesh(geo,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.4}))
}
let lightMap
function studioLighting(it,p){
 const T=THREE
 if(p.material&&p.material!=='Original'){
 if(!lightMap){
 const c=canvas(512,256),b=c.getContext('2d'),grad=b.createLinearGradient(0,0,0,256)
 ;['#fff','#899adc','#151522','#eaeaff','#101020','#777799'].forEach((v,i)=>grad.addColorStop(i/5,v))
 b.fillStyle=grad;b.fillRect(0,0,512,256);b.fillStyle='white'
 for(const x of [25,156,355,416])b.fillRect(x,30,26,110)
 const env=new T.CanvasTexture(c);env.mapping=T.EquirectangularReflectionMapping;env.encoding=T.sRGBEncoding
 const gen=new T.PMREMGenerator(R3.r);lightMap=gen.fromEquirectangular(env).texture;gen.dispose();env.dispose()
 }
 it.scene.environment=lightMap
 }else it.scene.environment=null
 if(p.floor&&!it.floor){
 R3.r.shadowMap.enabled=true;R3.r.shadowMap.type=T.PCFSoftShadowMap
 const l=it.keyLight=new T.DirectionalLight(0xffffff,.55)
 l.castShadow=true;l.shadow.mapSize.set(512,512);l.shadow.bias=-.0005
 Object.assign(l.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:1,far:1200});l.shadow.camera.updateProjectionMatrix()
 const floor=it.floor=new T.Mesh(new T.PlaneGeometry(420,420),new T.ShadowMaterial({opacity:.6,transparent:true}))
 floor.rotation.x=-PI/2;floor.receiveShadow=true
 it.obj.traverse(o=>{if(o.isMesh)o.castShadow=true})
 it.scene.add(floor,l)
 }
 if(it.floor){
 it.floor.visible=it.keyLight.visible=!!p.floor
 it.floor.position.y=-(p.ground??57);it.floor.material.opacity=p.shade??.6
 it.keyLight.position.set((p.lx??.35)*160,130+Math.abs(p.ly??.6)*100,135)
 it.keyLight.color.set(p.light||'#ffffff')
 }
}
function landing(p,x,y,u,d){
 const friction=p.dragForce||0
 if(friction){const s=(1-Math.exp(-friction*u))/(friction*u||1);x*=s;y*=s}
 if(p.bounce&&p.gravity!==0){
 const floor=H-p.y-p.h*.18
 if(y>floor){
 const period=Math.max(1,d*.5),r=(y-floor)/period
 y=floor-period*(p.elasticity??.65)*Math.abs(S(PI*r))*Math.exp(-r*.55)
 }}
 return {x,y}
}

// Each preset adds editable, separately timed supporting layers.
function accents(index){
 const small=Math.min(W,H)
 const add=(id,x,y,size,anim,rot=0)=>{
 const p=mkPart(id,W*x,H*y)
 p.h=small*size;p.w=p.h*(p.def.ar||1);p.rot=rot
 p.anim=Math.max(0,stackNames.indexOf(anim));p.intro='Pop';p.outro='Vanish';p.fade=Math.min(.35,dur()/6)
 return p
 }
 const caption=(txt,x,y,size)=>{
 const p=add('tx_banner',x,y,size,'STATIC')
 p.txt=txt;p.def=p.def.withText(txt);p.w=p.h*p.def.ar
 return p
 }
 const orbit=(id,n)=>{
 const p=add(id,.5,.5,.2,'STATIC')
 Object.assign(p,{emitter:'Orbit',count:n,velocity:1.14,life:dur()})
 return p
 }
 switch(index){
 case 0:
 for(const [x,id] of [[.12,'emo_devil'],[.88,'emo_grin']]){
 const p=add(id,x,.5,.23,'FLOAT')
 key(p,0,{...pose(p),y:-p.h});key(p,dur()*.19);key(p,dur()*.85);key(p,dur(),{...pose(p),y:H+p.h})
 }break
 case 1:caption('NEW VIDEOS',.5,.73,.067).start=dur()*.18;add('wifi',.17,.35,.2,'FLOAT',-.25);break
 case 2:add('emo_grin',.8,.24,.26,'DANCE',.25);add('emo_devil',.17,.74,.24,'DANCE',-.22);break
 case 3:orbit('spinner',12).react='Bass';caption('NOW PLAYING',.5,.22,.06);break
 case 4:caption('STEREO',.16,.15,.07);add('dice',.82,.75,.26,'FLOAT',.35).mode='3D';break
 case 5:{
 const live=caption('LIVE',.13,.13,.08);live.fx=['Glow']
 const crawl=caption('UPDATE',.8,.95,.055)
 key(crawl,0,{...pose(crawl),x:W+crawl.w/2});key(crawl,dur(),{...pose(crawl),x:-crawl.w/2});break}
 case 6:for(let j=0;j<5;j++){const p=add(j%2?'emo_devil':'emo_grin',.14+.18*j,.25+.51*(j%2),.16,'DANCE');p.start=j*dur()*.11}break
 case 7:caption('LIMITED EDITION',.5,.7,.07);add('spinner',.84,.23,.21,'FLOAT').fx=['Neon'];break
 case 8:orbit('dice',8);break
 case 9:caption('TONIGHT',.5,.18,.1);caption('DOORS OPEN',.5,.84,.07);add('spinner',.16,.34,.23,'FLOAT');break
 }
}
function keyPose(p){
 return p.keys?.length?pose(at(p.keys,clockTime(tNow))):pose(p)
}
function editKeys(){
 for(const p of selected())if(p.keys?.length)key(p,clockTime(tNow))
}
