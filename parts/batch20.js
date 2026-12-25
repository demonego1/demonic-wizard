// BATCH 20 — text effects 2 (editable, like batch 06)
(function(){const {COL,rpoly}=DW;const B=20,K=COL.K;const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
const TS=(a,b,o={})=>DW.textShapes(a,b,{...o,perLetter:true});
const lay=(t,col,o={})=>t.glyphs.flatMap(g=>g.shps.map(s=>({shp:s,col:typeof col==='function'?col(g.i):col,name:'g'+g.i,...o})));
const lazy=(base,txt,make)=>{let built=null;const get=()=>built||(built=make(txt));return{...base,txt,get layers(){return get().layers},get ar(){return get().ar}}};
const textPart=(id,name,def,make)=>{const base={id,batch:B,cat:'TEXT',name};const p=DW.add(lazy(base,def,make));p.withText=txt=>{const q=lazy(base,txt||' ',make);q.withText=p.withText;return q};return p};
const shift=(t,dx,dy)=>t.glyphs.flatMap(g=>g.shps.map(s=>s.clone?s.clone(dx,dy):null)).filter(Boolean);
textPart('tx_bubblegum','BUBBLEGUM','CANDY',txt=>{const t=TS(txt,'bold {S} "Arial Rounded MT Bold", Arial, sans-serif',{perLetter:true});const C=['#ff7ad9','#9fe8ff','#fff07a','#b0ffa0'];return{ar:t.ar,layers:lay(t,i=>C[i%4],{base:1,puff:5})}});
textPart('tx_comic','COMIC POW','POW!',txt=>{const t=TS(txt,'italic 900 {S} Impact, sans-serif',{italicPad:.2});return{ar:t.ar,layers:lay(t,COL.Y,{base:1})}});
textPart('tx_gothic','GOTHIC','DEMONIC',txt=>{const t=TS(txt,'bold {S} "Old English Text MT", "Luminari", "Apple Chancery", serif',{italicPad:0});return{ar:t.ar,layers:lay(t,'#2a1a2a',{base:1,m:{metalness:.3,roughness:.3}})}});
textPart('tx_type','TYPEWRITER','typed.txt',txt=>{const t=TS(txt,'bold {S} "American Typewriter", "Courier New", monospace',{italicPad:0});return{ar:t.ar,layers:lay(t,K)}});
textPart('tx_blue','BLUE CHROME','CYBER',txt=>{const t=TS(txt,'italic 900 {S} "Arial Black", sans-serif');return{ar:t.ar,layers:lay(t,'#5a8aff',{base:1,m:{metalness:.5,roughness:.15}})}});
textPart('tx_label','LABEL TAPE','LABEL',txt=>{const t=TS(txt,'bold {S} "Courier New", monospace',{italicPad:0});const w=t.w+10,h=80;return{ar:t.ar,layers:[{shp:rr(-w/2,-h/2,w,h,4),col:K,base:1},...lay(t,'#ffffff')]}});
textPart('tx_lime','LIME BLOCK','HYPER',txt=>{const t=TS(txt,'900 {S} Impact, sans-serif',{italicPad:0});const w=t.w-12,h=88;return{ar:t.ar,layers:[{shp:rr(-w/2,-h/2,w,h,0),col:'#7dff2e',base:1},...lay(t,K)]}});
textPart('tx_futura','FUTURA BOLD','future',txt=>{const t=TS(txt,'bold {S} Futura, "Century Gothic", sans-serif',{italicPad:0});return{ar:t.ar,layers:lay(t,'#ff1e12',{base:1})}});
textPart('tx_outline2','WHITE OUTLINE','OUTLINE',txt=>{const t=TS(txt,'900 {S} "Arial Black", sans-serif',{stroke:12,italicPad:0});return{ar:t.ar,layers:lay(t,'#ffffff',{base:1,dk:.6})}});
textPart('tx_gold','GOLD SCRIPT','lucky',txt=>{const t=TS(txt,'bold {S} "Snell Roundhand", "Brush Script MT", cursive',{italicPad:.3});return{ar:t.ar,layers:lay(t,'#f0b628',{base:1,m:{metalness:.5,roughness:.2}})}});
})();
