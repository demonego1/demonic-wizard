// TEXT MOTION — every letter moves on its own (like batch 30), 2D and 3D; survives text edits
(function(){const S=Math.sin,C=Math.cos,PI=Math.PI;
const ctr=shps=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;shps.forEach(s=>s.c.forEach(c=>{const n=c.length;if(c[0]==='O'){x0=Math.min(x0,c[1]-c[3]);x1=Math.max(x1,c[1]+c[3]);y0=Math.min(y0,c[2]-c[3]);y1=Math.max(y1,c[2]+c[3])}else if(n>=3){x0=Math.min(x0,c[n-2]);x1=Math.max(x1,c[n-2]);y0=Math.min(y0,c[n-1]);y1=Math.max(y1,c[n-1])}}));return[(x0+x1)/2,(y0+y1)/2]};
DW.letterAnim=(p,fx)=>{let cache=null,src=null;const info=()=>{const L=p.layers;if(src!==L){src=L;const g={};L.forEach(l=>{if(l.name&&l.name[0]==='g')(g[l.name]=g[l.name]||[]).push(l.shp)});const piv={};let n=0;for(const k in g){piv[k]=ctr(g[k]);n=Math.max(n,+k.slice(1)+1)}cache={piv,n}}return cache};
 DW.animLayers(p,(nm,t)=>nm[0]==='g'?fx(+nm.slice(1),t,info().n):null,nm=>info().piv[nm]);
 if(p.withText){const w=p.withText;p.withText=txt=>DW.letterAnim(w(txt),fx)}return p};
const F={
 wave:(i,t)=>({y:S(t*4-i*.7)*8}),
 jump:(i,t,n)=>{const k=(t*1.1)%1,d=k*n*1.6-i;return{y:d>0&&d<1?-S(d*PI)*16:0}},
 jitter:(i,t)=>({x:S(t*47+i*3)*1.6,y:S(t*53+i*5)*1.6,r:S(t*41+i)*.05}),
 pop:(i,t,n)=>{const k=(t*.9)%1,d=k*n*1.4-i;return{s:d>0&&d<1?1+S(d*PI)*.3:1}},
 type:(i,t,n)=>{const k=(t*.35)%1;return{o:i<k*(n+3)?1:0}},
 flick:(i,t)=>({o:DW.hash(Math.floor(t*12)+i*31)<.12?.15:1}),
 swing:(i,t)=>({r:S(t*3+i*.6)*.22}),
 drop:(i,t,n)=>{const k=(t*.5)%1,d=Math.min(1,Math.max(0,k*n*1.5-i));const e=1-Math.pow(1-d,3);return{y:-(1-e)*50,o:d>0?1:0}},
 flip:(i,t)=>({sx:C(t*3-i*.6)}),
 float:(i,t)=>({y:S(t*2+i*1.3)*5,r:S(t*1.6+i)*.08}),
 sway:(i,t)=>({r:S(t*1.5-i*.4)*.1,y:S(t*1.5-i*.4)*2}),
 punch:(i,t)=>{const k=(t*1.2)%1;return{s:k<.15?1.25-k:1}},
 glint:(i,t,n)=>{const k=(t*.8)%1,d=k*n*1.3-i;return{s:d>0&&d<1?1+S(d*PI)*.15:1,y:d>0&&d<1?-S(d*PI)*4:0}},
};
const MAP={tx_chrome:'glint',tx_rainbow:'wave',tx_banner:'jitter',tx_sticker:'jump',tx_balloon:'float',tx_serif:'sway',tx_neon:'flick',tx_ransom:'jitter',tx_script:'type',
 tx_bubblegum:'pop',tx_comic:'punch',tx_gothic:'drop',tx_type:'type',tx_blue:'flip',tx_label:'jitter',tx_lime:'jump',tx_futura:'wave',tx_outline2:'swing',tx_gold:'float'};
for(const id in MAP){const p=DW.byId[id];if(p)DW.letterAnim(p,F[MAP[id]])}
// pixel font (bitmap): the whole word hops letter-free
})();
