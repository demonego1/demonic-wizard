(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 49 — retro gadgets (animated)
const B=49;
// CALCULATOR: keys press, display counts
P('g_calc','CALCULATOR','DESKTOP',[{shp:rr(-30,-46,60,92,8),col:'#3a3f52',base:1},{shp:rr(-22,-38,44,20,3),col:'#a8d878',name:'d'},
 ...[...Array(12)].map((_,i)=>({shp:rr(-22+(i%3)*16,-12+Math.floor(i/3)*14,12,10,2),col:i%3==2?'#ff8a00':'#e8e8f0',base:1,name:'k'+i}))],
 (n,t)=>{if(n==='d')return{o:.8+.2*S(t*8)};const i=+n.slice(1),on=Math.floor(t*4)%12===i;return{sy:on?.7:1,y:on?2:0}},n=>n==='d'?[0,-28]:[-16+(+n.slice(1)%3)*16,-2+Math.floor(+n.slice(1)/3)*14],{ar:.7});
// PRINTER: paper feeds out
P('g_printer','PRINTER','DESKTOP',[{shp:rr(-26,-40,52,40,2),col:'#ffffff',base:1,name:'pin'},{shp:rr(-44,-14,88,40,8),col:'#c9ccd6',base:1},{shp:rr(-30,10,60,6,2),col:K},{shp:shp().circle(34,0,4),col:'#3aff6a',name:'led'},
 {shp:rr(-24,12,48,38,2),col:'#ffffff',base:1,name:'p'},...[20,28,36].map(y=>({shp:rr(-18,y,36,3,1),col:'#9aa3b8',name:'p'}))],
 (n,t)=>{const k=ph(t,2.5);if(n==='led')return{o:AB(S(t*8))};if(n==='p')return{sy:cl(k*1.4),o:1};return{y:k*4}},n=>n==='p'?[0,12]:[0,0],{ar:1});
// KEYCAP: pressed with a click
P('g_keycap','KEYCAP','DESKTOP',[{shp:poly([[-40,20],[40,20],[34,40],[-34,40]]),col:'#8a8fa8',base:1,name:'s'},{shp:rr(-40,-30,80,52,8),col:'#e8e8f0',base:1,name:'k'},{shp:rr(-30,-24,60,36,6),col:'#ffffff',name:'k'},
 {shp:poly([[-6,-14],[6,-14],[6,-2],[14,-2],[0,10],[-14,-2],[-6,-2]]),col:'#ff2f6e',name:'k'}],
 (n,t)=>{const k=ph(t,1),p=k<.15?S(k/.15*PI):0;return n==='k'?{y:p*12}:{}},null,{ar:1});
// POLAROID: photo slides out and develops
P('g_polaroid','POLAROID','DESKTOP',[{shp:rr(-30,-10,60,58,3),col:'#ffffff',base:1,name:'ph'},{shp:rr(-24,-4,48,38,1),col:'#2a2a3a',name:'img'},{shp:shp().circle(10,8,8),col:'#ffd000',name:'img2'},{shp:poly([[-24,34],[-6,14],[10,34]]),col:'#3ac24a',name:'img2'},
 {shp:rr(-44,-46,88,44,8),col:'#f4f0e6',base:1},{shp:shp().circle(0,-24,14),col:K},{shp:shp().circle(0,-24,8),col:'#3a5aa8'},{shp:rr(26,-40,12,7,2),col:'#ff2a2a'},
 ...[0,1,2,3,4].map(i=>({shp:rr(-38+i*5,-40,3,10,1),col:['#ff2a2a','#ff8a00','#ffd000','#3ac24a','#2fb0ff'][i]}))],
 (n,t)=>{const k=ph(t,4),out=k<.3?ease(k/.3):1,dev=cl((k-.3)/.5);const y=-50+out*50;if(n==='img')return{y,o:1-dev*.7};if(n==='img2')return{y,o:dev};return{y}},null,{ar:1});
// WALKIE TALKIE: antenna wiggles, signal waves
P('g_walkie','WALKIE TALKIE','DESKTOP',[{shp:rr(10,-52,6,30,3),col:K,base:1,name:'ant'},{shp:rr(-24,-26,48,74,8),col:'#ffd000',base:1},{shp:rr(-16,-18,32,22,3),col:'#a8d878'},
 ...[0,1,2].map(i=>({shp:rr(-16,10+i*8,32,4,2),col:K})),...[0,1].map(i=>({shp:band(14,-48,12+i*10,8+i*10,-PI*.45,PI*.05,10),col:'#ff2f6e',name:'w'+i}))],
 (n,t)=>{if(n==='ant')return{r:S(t*10)*.08};const i=+n[1],k=ph(t-i*.2,.9);return{o:k<.5?1:0}},n=>n==='ant'?[13,-22]:[14,-48],{ar:.9});
// PAGER: vibrates and blinks
P('g_pager','PAGER','DESKTOP',[{shp:rr(-44,-26,88,52,10),col:'#2a2f42',base:1,name:'p'},{shp:rr(-34,-16,52,24,3),col:'#7ad08a',name:'p'},{shp:rr(-28,-8,30,6,1),col:'#1a4a2a',name:'txt'},
 {shp:shp().circle(32,-4,6),col:'#ff2a2a',name:'led'},{shp:rr(-30,14,20,6,3),col:'#9aa3b8',name:'p'},{shp:rr(-4,14,20,6,3),col:'#9aa3b8',name:'p'}],
 (n,t)=>{const k=ph(t,1.6),v=k<.5?S(t*70)*2:0;if(n==='led')return{x:v,o:k<.5&&S(t*20)>0?1:.25};if(n==='txt')return{x:v,sx:cl(k*3)};return{x:v}},n=>n==='txt'?[-28,-5]:[0,0],{ar:1.1});
// LAVA LAMP: blobs rise and fall
P('g_lava','LAVA LAMP','DESKTOP',[{shp:poly([[-12,-46],[12,-46],[20,-30],[-20,-30]]),col:'#c9ccd6',base:1},{shp:poly([[-20,-30],[20,-30],[26,26],[-26,26]]),col:'#7a3cff',base:1},
 ...[0,1,2].map(i=>({shp:ell(0,0,7+i*2,9+i*2),col:'#ff6a2a',name:'b'+i})),{shp:poly([[-26,26],[26,26],[18,48],[-18,48]]),col:'#c9ccd6',base:1}],
 (n,t)=>{const i=+n[1],k=ph(t*.35+i*.33,1);return{x:[-6,6,0][i]+S(t+i)*3,y:18-S(k*PI)*42,sx:1+S(t*2+i)*.15,sy:1-S(t*2+i)*.15}},null,{ar:.6});
// RADIO: speaker cone thumps, dial needle sweeps
P('g_radio','RADIO','DESKTOP',[{shp:wire([[-30,-26],[20,-50]],3),col:K},{shp:rr(-48,-26,96,64,10),col:'#c0502a',base:1},{shp:shp().circle(-20,6,20),col:'#f4e0c0',base:1,name:'sp'},
 ...[-8,0,8].map(r=>({shp:ring(-20,6,14-AB(r)*.5+ (r?0:0),12-AB(r)*.5),col:'#a08060',name:'sp'})),{shp:rr(8,-14,32,14,3),col:'#f4e0c0',base:1},{shp:rr(22,-13,2,12,1),col:'#ff2a2a',name:'nd'},
 {shp:shp().circle(16,20,7),col:'#f4e0c0',base:1,name:'kn'},{shp:shp().circle(34,20,7),col:'#f4e0c0',base:1}],
 (n,t)=>n==='sp'?{s:1+.07*Math.max(0,S(t*12))}:n==='nd'?{x:S(t*.8)*12}:{r:t},n=>n==='sp'?[-20,6]:n==='kn'?[16,20]:[0,0],{ar:1.05});
// TV REMOTE: buttons light, IR beam pulses
P('g_remote','TV REMOTE','DESKTOP',[{shp:poly([[0,-50],[8,-66],[-8,-66]]),col:'#ff2a2a',name:'ir'},{shp:rr(-18,-48,36,96,10),col:'#2a2f42',base:1},{shp:shp().circle(0,-34,6),col:'#ff2a2a',base:1},
 ...[...Array(9)].map((_,i)=>({shp:rr(-12+(i%3)*9,-18+Math.floor(i/3)*10,6,6,2),col:'#9aa3b8',name:'k'+i})),{shp:rr(-10,18,20,20,10),col:'#5a6078',base:1}],
 (n,t)=>{if(n==='ir'){const k=ph(t,.8);return{o:k<.3?1:0,sy:1+k}}const i=+n.slice(1);return{o:Math.floor(t*5)%9===i?.35:1}},()=>[0,-50],{ar:.6});
// MP3 PLAYER: wheel spins, song bar moves
P('g_mp3','MP3 PLAYER','DESKTOP',[{shp:rr(-28,-46,56,92,10),col:'#f4f4f8',base:1},{shp:rr(-20,-38,40,32,3),col:'#7ad0ff'},{shp:rr(-16,-14,32,3,1),col:'#ffffff'},{shp:rr(-16,-14,8,3,1),col:'#2f4bff',name:'bar'},
 {shp:shp().circle(0,20,18),col:'#c9ccd6',base:1,name:'w'},{shp:rr(-2,4,4,6,1),col:'#6a6f82',name:'w'},{shp:shp().circle(0,20,7),col:'#ffffff',base:1},
 {shp:shp().moveTo(-6,-30).lineTo(-6,-14).lineTo(8,-22),col:'#ffffff',name:'pl'}],
 (n,t)=>n==='bar'?{sx:1+ph(t,4)*3}:n==='w'?{r:S(t)*2}:{s:.8+.2*AB(S(t*4))},n=>n==='bar'?[-16,-12]:n==='w'?[0,20]:[0,-22],{ar:.65});
})();
