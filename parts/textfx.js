// TEXT FX — editable text parts: one typeface + one look (stacked layers) + one per-letter motion. Same in 2D and 3D.
(function(){const {COL}=DW;const K=COL.K,S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI;
const ctr=shps=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;shps.forEach(s=>s.c.forEach(c=>{const n=c.length;if(c[0]==='O'){x0=Math.min(x0,c[1]-c[3]);x1=Math.max(x1,c[1]+c[3]);y0=Math.min(y0,c[2]-c[3]);y1=Math.max(y1,c[2]+c[3])}else if(n>=3){const x=c[n-2],y=c[n-1];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}));return[(x0+x1)/2,(y0+y1)/2,x1-x0,y1-y0]};
const mv=(s,dx,dy)=>{const o=DW.shp();o.c=s.c.map(c=>c[0]==='O'?['O',c[1]+dx,c[2]+dy,c[3]]:[c[0],...c.slice(1).map((v,i)=>v+(i%2?dy:dx))]);o.holes=s.holes.map(h=>mv(h,dx,dy));return o};
const lerp=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const pick=(c,i,n)=>Array.isArray(c)?(c.length===2&&n>1?lerp(c[0],c[1],i/(n-1)):c[i%c.length]):c;
// LOOK: returns, for one letter, the list of layers (back → front). f = fill shapes, st(w) = stroked shapes of width w
const LOOK={
 solid:(L,f,st,c)=>f.map(s=>({shp:s,col:c.fill,base:1})),
 shadow:(L,f,st,c)=>[...f.map(s=>({shp:mv(s,c.dx??5,c.dy??5),col:c.sh,base:1})),...f.map(s=>({shp:s,col:c.fill,base:1}))],
 longshadow:(L,f,st,c)=>[...[6,5,4,3,2,1].flatMap(k=>f.map(s=>({shp:mv(s,k*2,k*2),col:c.sh,base:k===6?1:0}))),...f.map(s=>({shp:s,col:c.fill,base:1}))],
 sticker:(L,f,st,c)=>[...st(c.w||16).map(s=>({shp:s,col:c.out,base:1})),...f.map(s=>({shp:s,col:c.fill}))],
 double:(L,f,st,c)=>[...st(c.w2||26).map(s=>({shp:s,col:c.out2,base:1})),...st(c.w||12).map(s=>({shp:s,col:c.out})),...f.map(s=>({shp:s,col:c.fill}))],
 neon:(L,f,st,c)=>st(c.w||7).map(s=>({shp:s,col:c.fill,dk:.5,m:{emissive:c.fill,emissiveIntensity:.35}})),
 outline:(L,f,st,c)=>st(c.w||6).map(s=>({shp:s,col:c.fill,base:1})),
 glitch:(L,f,st,c)=>[...f.map(s=>({shp:mv(s,-4,0),col:c.a||'#ff2a6a'})),...f.map(s=>({shp:mv(s,4,0),col:c.b||'#22e6ff'})),...f.map(s=>({shp:s,col:c.fill}))],
 stack:(L,f,st,c)=>[...c.cols.map((col,k)=>f.map(s=>({shp:mv(s,(c.cols.length-k)*4,(c.cols.length-k)*-4),col,base:1}))).flat(),...f.map(s=>({shp:s,col:c.fill,base:1}))],
 emboss:(L,f,st,c)=>[...f.map(s=>({shp:mv(s,3,3),col:c.dark})),...f.map(s=>({shp:mv(s,-2,-2),col:c.light})),...f.map(s=>({shp:s,col:c.fill}))],
 puff:(L,f,st,c)=>f.map(s=>({shp:s,col:c.fill,base:1,puff:c.p||4})),
 metal:(L,f,st,c)=>[...f.map(s=>({shp:mv(s,3,4),col:c.sh||'#3a3a48',base:1})),...f.map(s=>({shp:s,col:c.fill,base:1,m:{metalness:.75,roughness:.2}}))],
 deep:(L,f,st,c)=>f.map(s=>({shp:s,col:c.fill,base:1,dk:2.6})),
 stripes:(L,f,st,c)=>[...[30,22,14].map((w,k)=>st(w).map(s=>({shp:s,col:c.cols[k],base:k===0?1:0}))).flat(),...f.map(s=>({shp:s,col:c.fill}))],
 tile:(L,f,st,c,b)=>[{shp:DW.KIT.rr(b[0]-b[2]/2-6,b[1]-b[3]/2-6,b[2]+12,b[3]+12,c.r??4),col:c.tile,base:1,plate:1},...f.map(s=>({shp:s,col:c.fill}))],
 disc:(L,f,st,c,b)=>[{shp:DW.shp().circle(b[0],b[1],Math.max(b[2],b[3])/2+6),col:c.tile,base:1,plate:1},...f.map(s=>({shp:s,col:c.fill}))],
 hollow:(L,f,st,c)=>[...f.map(s=>({shp:mv(s,5,5),col:c.sh,base:1})),...st(c.w||6).map(s=>({shp:s,col:c.fill,base:1}))],
};
// MOTION per letter: (i,t,n)->{x,y,s,sx,sy,r,o}
const M={
 wave:(i,t)=>({y:S(t*4-i*.7)*9}), wobble:(i,t)=>({r:S(t*5+i*1.7)*.12,y:S(t*3+i)*2}), jump:(i,t,n)=>{const k=(t*1.1)%1,d=k*n*1.6-i;return{y:d>0&&d<1?-S(d*PI)*18:0}},
 jitter:(i,t)=>({x:S(t*47+i*3)*1.8,y:S(t*53+i*5)*1.8,r:S(t*41+i)*.05}), pop:(i,t,n)=>{const k=(t*.9)%1,d=k*n*1.4-i;return{s:d>0&&d<1?1+S(d*PI)*.32:1}},
 type:(i,t,n)=>({o:i<((t*.35)%1)*(n+3)?1:0}), flick:(i,t)=>({o:DW.hash(Math.floor(t*12)+i*31)<.14?.12:1}),
 swing:(i,t)=>({r:S(t*3+i*.6)*.25}), drop:(i,t,n)=>{const k=(t*.5)%1,d=Math.min(1,Math.max(0,k*n*1.5-i));return{y:-(1-(1-(1-d)**3))*55,o:d>0?1:0}},
 flip:(i,t)=>({sx:C(t*3-i*.6)}), float:(i,t)=>({y:S(t*2+i*1.3)*5,r:S(t*1.6+i)*.08}), sway:(i,t)=>({r:S(t*1.5-i*.4)*.1,y:S(t*1.5-i*.4)*2}),
 punch:(i,t)=>{const k=(t*1.2)%1;return{s:k<.15?1.25-k:1}}, glint:(i,t,n)=>{const k=(t*.8)%1,d=k*n*1.3-i;return{s:d>0&&d<1?1+S(d*PI)*.15:1,y:d>0&&d<1?-S(d*PI)*4:0}},
 spin:(i,t,n)=>{const k=(t*.6)%1,d=k*n*1.5-i;return{r:d>0&&d<1?d*2*PI:0}}, stretch:(i,t)=>({sy:1+.3*S(t*4-i*.8),sx:1-.12*S(t*4-i*.8)}),
 squash:(i,t)=>{const k=A(S(t*3+i*.5));return{sy:.75+.25*k,sx:1.15-.15*k,y:(1-k)*6}}, rise:(i,t,n)=>{const k=(t*.45)%1,d=Math.min(1,Math.max(0,k*n*1.4-i));return{y:(1-d)*30,o:d}},
 zoom:(i,t,n)=>{const k=(t*.5)%1,d=Math.min(1,Math.max(0,k*n*1.4-i));return{s:.01+d*.99+(d>0&&d<1?S(d*PI)*.3:0)}}, rubber:(i,t)=>({sx:1+.25*S(t*6+i),sy:1-.2*S(t*6+i)}),
 pendulum:(i,t)=>({r:S(t*2.2)*.3*(i%2?1:-1)}), orbit:(i,t)=>({x:C(t*3+i)*4,y:S(t*3+i)*4}), beat:(i,t)=>({s:1+.15*Math.max(0,S(t*7))**3}),
 tilt:(i,t)=>({r:(i%2?1:-1)*.12*S(t*2.5)}), stairs:(i,t,n)=>({y:((i+Math.floor(t*3))%n)*-3}), scatter:(i,t)=>{const k=A(S(t*1.2)),h=DW.hash(i*13)*2-1,v=DW.hash(i*7)*2-1;return{x:h*30*k,y:v*30*k,r:h*k}},
 erase:(i,t,n)=>{const k=(t*.3)%1,c=k<.5?k*2*(n+1):(1-k)*2*(n+1);return{o:i<c?1:0}}, shiver:(i,t)=>({x:S(t*70+i)*1.2}), bob:(i,t)=>({y:(i%2?1:-1)*S(t*3)*5}),
 roll:(i,t,n)=>{const k=(t*.5)%1,d=k*n*1.3-i;return{y:d>0&&d<1?-S(d*PI)*10:0,r:d>0&&d<1?d*PI*2:0}}, fade:(i,t)=>({o:.25+.75*A(S(t*2-i*.5))}),
};
DW.TXMO=M;
DW.txfx=(B,id,name,txt,font,look,c,mo,opt={})=>{const make=s=>{const T=DW.textShapes(s,font,{perLetter:true,italicPad:opt.ip??.15,...(opt.tracking?{tracking:opt.tracking}:{}),...(opt.vpad?{vpad:opt.vpad}:{})});
  const cache={};const st=w=>{if(!cache[w])cache[w]=DW.textShapes(s,font,{perLetter:true,italicPad:opt.ip??.15,stroke:w,...(opt.tracking?{tracking:opt.tracking}:{}),...(opt.vpad?{vpad:opt.vpad}:{})});return cache[w]};
  const n=T.glyphs.length,piv={};const layers=T.glyphs.flatMap(g=>{if(!g.shps.length)return[];const b=ctr(g.shps);piv['g'+g.i]=b;
   const cc={...c,fill:pick(c.fill,g.i,n),out:c.out&&pick(c.out,g.i,n),tile:c.tile&&pick(c.tile,g.i,n),sh:c.sh&&pick(c.sh,g.i,n)};
   return LOOK[look](g.i,g.shps,w=>st(w).glyphs[g.i].shps,cc,b).map(L=>({...L,name:'g'+g.i}))});
  layers.sort((a,b)=>(b.plate?1:0)-(a.plate?1:0));
  // fit: tall swashes (script fonts) must stay inside the part box (height 100) with room for motion
  {let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;layers.forEach(L=>{const b=ctr([L.shp]);x0=Math.min(x0,b[0]-b[2]/2);x1=Math.max(x1,b[0]+b[2]/2);y0=Math.min(y0,b[1]-b[3]/2);y1=Math.max(y1,b[1]+b[3]/2)});
   const k=Math.min(1,84/(y1-y0)),cy=(y0+y1)/2;if(k<1||Math.abs(cy)>4){const f=s=>{const o=DW.shp();o.c=s.c.map(c=>c[0]==='O'?['O',c[1]*k,(c[2]-cy)*k,c[3]*k]:[c[0],...c.slice(1).map((v,i)=>i%2?(v-cy)*k:v*k)]);o.holes=s.holes.map(f);return o};
    layers.forEach(L=>L.shp=f(L.shp));for(const q in piv)piv[q]=[piv[q][0]*k,(piv[q][1]-cy)*k];return{ar:Math.max(T.ar*k,(x1-x0)*k/100)*1.06,layers,piv,n}}}
  return{ar:T.ar*1.06,layers,piv,n}};
 const mk=s=>{let built=null;const get=()=>built||(built=make(s));const q={id,batch:B,cat:'TEXT',name,txt:s,get layers(){return get().layers},get ar(){return get().ar}};
  DW.animLayers(q,(nm,t)=>M[mo](+nm.slice(1),t,get().n),nm=>get().piv[nm]);q.withText=x=>mk(x||' ');return q};
 return DW.add(mk(txt))};
})();
