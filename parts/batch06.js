// BATCH 06 — text effects (word is a sample; in the tool the text will be editable)
(function(){
const {add,shp,rpoly,COL}=DW;const B=6;const K=COL.K;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
const TS=(a,b,o={})=>DW.textShapes(a,b,{...o,perLetter:true});
const lay=(t,col,o={})=>t.glyphs.flatMap(g=>g.shps.map(s=>({shp:s,col:typeof col==='function'?col(g.i):col,name:'g'+g.i,...o})));
// text parts are editable: p.withText(str) returns a fresh part built from the same recipe
const lazy=(base,txt,make)=>{let built=null;const get=()=>built||(built=make(txt));
 return{...base,txt,get layers(){return get().layers},get ar(){return get().ar}}};
const textPart=(id,name,def,make)=>{const base={id,batch:B,cat:'TEXT',name};const p=DW.add(lazy(base,def,make));
 p.withText=txt=>{const q=lazy(base,txt||' ',make);q.withText=p.withText;return q};return p};

// 1 chrome
textPart('tx_chrome','CHROME','WIZARD',txt=>{const t=TS(txt,'900 {S} Impact, "Arial Black", sans-serif');
 return{ar:t.ar,layers:lay(t,'#dfe4ef',{base:1,m:{metalness:.35,roughness:.18}})}});
// 2 rainbow italic
const RB=['#ff2a2a','#ff8a00','#ffd400','#3fd13a','#2fb0ff','#2f4bff','#b44dff'];
textPart('tx_rainbow','RAINBOW ITALIC','DELIGHT',txt=>{const t=TS(txt,'italic 900 {S} "Arial Black", sans-serif',{perLetter:true});
 return{ar:t.ar,layers:lay(t,i=>RB[i%RB.length],{base:1})}});
// 3 red banner
textPart('tx_banner','RED BANNER','NOT RESPONDING',txt=>{const t=TS(txt,'bold {S} Arial, sans-serif',{italicPad:0});const w=t.w-20,h=84;
 return{ar:t.ar,layers:[{shp:rr(-w/2,-h/2,w,h,2),col:COL.R,base:1},...lay(t,'#ffffff')]}});
// 4 yellow sticker
textPart('tx_sticker','YELLOW STICKER','FREE ENTRY',txt=>{const t=TS(txt,'900 {S} Impact, sans-serif',{italicPad:0});const w=t.w-16,h=86;
 return{ar:t.ar,layers:[{shp:rr(-w/2+5,-h/2+6,w,h,2),col:K,base:1},{shp:rr(-w/2-3,-h/2-3,w,h,2),col:COL.Y,base:1},...lay(t,K,{z:2})]}});
// 5 pixel font (own 5x7)
const F={A:[14,17,17,31,17,17,17],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],G:[14,17,16,23,17,17,15],I:[14,4,4,4,4,4,14],L:[16,16,16,16,16,16,31],N:[17,17,25,21,19,17,17],O:[14,17,17,17,17,17,14],'.':[0,0,0,0,0,12,12]};
const glyph=c=>{if(F[c])return F[c];const x=document.createElement('canvas').getContext('2d',{willReadFrequently:true});x.canvas.width=5;x.canvas.height=7;x.font='bold 8px monospace';x.textBaseline='top';x.fillText(c,0,-1);const d=x.getImageData(0,0,5,7).data;return[...Array(7)].map((_,y)=>{let v=0;for(let b=0;b<5;b++)if(d[(y*5+b)*4+3]>110)v|=1<<(4-b);return v})};
const pixWord=(w)=>{w=w.toUpperCase();const rows=[...Array(9)].map(()=>'');const ch=[...w];
 for(let y=-1;y<8;y++){let r='';ch.forEach((c,i)=>{const g=glyph(c);for(let b=4;b>=0;b--){const on=y>=0&&y<7&&(g[y]>>b)&1;r+=on?(y<3?'G':'H'):'.'}r+='.'});rows[y+1]=r}
 // black drop-shadow pixels (down-right) for the poster look
 const R=rows.map(r=>[...r+'.']);R.push([...'.'.repeat(R[0].length)]);for(let y=R.length-2;y>=0;y--)for(let x=R[0].length-2;x>=0;x--)if('GH'.includes(R[y][x])&&R[y+1][x+1]==='.')R[y+1][x+1]='K';
 return R.map(r=>r.join(''))};
const pixPart=txt=>{const rows=pixWord(txt||' ');const ar=rows[0].length/rows.length;return{id:'tx_pixel',batch:B,cat:'TEXT',name:'PIXEL FONT',txt,ar,bitmap:{size:100*ar,zk:1.2,map:{G:'#7dff2e',H:'#2fd11a',K:K},rows}}};
{const p=DW.add(pixPart('LOADING...'));p.withText=t=>Object.assign(pixPart(t),{withText:p.withText})}
// 6 balloon (puffy)
textPart('tx_balloon','BALLOON','WOW',txt=>{const t=TS(txt,'bold {S} "Arial Rounded MT Bold", "Arial Rounded", Arial, sans-serif',{perLetter:true});
 return{ar:t.ar,layers:lay(t,'#c9cfdc',{base:1,puff:6,m:{metalness:.3,roughness:.15}})}});
// 7 gold serif
textPart('tx_serif','GOLD SERIF','OPERA',txt=>{const t=TS(txt,'bold {S} Didot, "Bodoni 72", Georgia, serif',{italicPad:0});
 return{ar:t.ar,layers:lay(t,'#f0b628',{base:1,m:{metalness:.45,roughness:.22}})}});
// 8 neon outline
textPart('tx_neon','NEON OUTLINE','NEON',txt=>{const t=TS(txt,'900 {S} "Arial Black", sans-serif',{stroke:16,italicPad:0});
 return{ar:t.ar,layers:lay(t,'#ff3fd0',{dk:.55,m:{emissive:'#ff3fd0',emissiveIntensity:.15}})}});
// 9 ransom letters (each on its own paper tile)
textPart('tx_ransom','RANSOM TILES','TOASTERS',word=>{fonts=['Georgia','"Courier New"','Impact','"American Typewriter"','Futura','Didot','"Arial Black"','Rockwell'];
 const tiles=['#f4f1e8','#ffd400','#ffffff','#f4c9a8','#e8e8e8','#ff8ad8','#f4f1e8','#b9e3ff'];word=[...word].slice(0,40).join('');const L=[];const step=52;const x0=-(word.length-1)*step/2;
 [...word].forEach((ch,i)=>{const cx=x0+i*step,cy=(DW.hash(i)-.5)*10,rot=(DW.hash(i+9)-.5)*.35,cs=Math.cos(rot),sn=Math.sin(rot);
  const R=(x,y)=>[cx+x*cs-y*sn,cy+x*sn+y*cs];L.push({shp:DW.shp().poly([R(-23,-30),R(23,-30),R(23,30),R(-23,30)]),col:tiles[i%8],base:1,name:'g'+i});
  const W=200,H=200,k=60/H;const sh=DW.traceDraw(W,H,g=>{g.translate(W/2,H/2);g.rotate(rot);g.font=`bold 140px ${fonts[i%8]}`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,0,8)},([px,py])=>[cx+(px-W/2)*k,cy+(py-H/2)*k]);
  sh.forEach(s=>L.push({shp:s,col:K,name:'g'+i}))});
 return{ar:(word.length*step+20)/100,layers:L}});
// 10 script
textPart('tx_script','SCRIPT','featuring',txt=>{const t=TS(txt,'bold {S} "Snell Roundhand", "Brush Script MT", cursive',{italicPad:.3});
 return{ar:t.ar,layers:lay(t,'#ffffff',{base:1})}});
})();
