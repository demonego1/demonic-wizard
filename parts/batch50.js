(function(){const {add,shp,ell,COL,wire,animLayers:A,arcPts:ARC}=DW;const {rr,starAt,ring,band,poly,drop,petal,cloud,rot}=DW.KIT;const K=COL.K,S=Math.sin,C=Math.cos,PI=Math.PI,AB=Math.abs;
const ph=(t,p)=>((t%p)+p)%p/p,ease=k=>k*k*(3-2*k),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const P=(id,name,cat,layers,mot,piv,ex={})=>A(add({id,batch:B,cat,name,layers,...ex}),mot,piv||(()=>[0,0]));
// BATCH 50 — signs & hands (animated)
const B=50;
const oct=(r)=>poly([...Array(8)].map((_,i)=>[C(i*PI/4+PI/8)*r,S(i*PI/4+PI/8)*r]));
// STOP SIGN: sways on its pole, border flashes
P('g_stop','STOP SIGN','SIGN',[{shp:rr(-4,20,8,30,2),col:'#9aa3b8',base:1,name:'s'},{shp:oct(40),col:'#ffffff',base:1,name:'s'},{shp:oct(35),col:'#e0101a',name:'s'},
 ...DW.traceDraw(320,120,g=>{g.font='900 96px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',160,64)},([x,y])=>[(x-160)*.19,(y-60)*.19]).map(q=>({shp:q,col:'#ffffff',name:'txt'}))],
 (n,t)=>n==='txt'?{r:S(t*2)*.08,o:ph(t,1)<.6?1:0}:{r:S(t*2)*.08},()=>[0,50]);
// NO ENTRY: bar slides through
P('g_noentry','NO ENTRY','SIGN',[{shp:shp().circle(0,0,44),col:'#e0101a',base:1},{shp:rr(-30,-8,60,16,3),col:'#ffffff',name:'b'}],(n,t)=>({sx:.7+.3*AB(S(t*2.5))}));
// RECYCLE: arrows chase round
const ARW=i=>{const a0=i*PI*2/3-PI/2+.15,a1=a0+PI*2/3-.5;return[{shp:band(0,0,40,28,a0,a1,10),col:'#1fae4b',base:1,name:'a'},{shp:poly([[C(a1)*46,S(a1)*46],[C(a1)*22,S(a1)*22],[C(a1+.4)*34,S(a1+.4)*34]]),col:'#1fae4b',base:1,name:'a'}]};
P('g_recycle','RECYCLE','SIGN',[0,1,2].flatMap(ARW),(n,t)=>({r:t*1.2}));
// RADIATION: blades spin, glow
P('g_radiation','RADIATION','SIGN',[{shp:shp().circle(0,0,46),col:'#ffd000',base:1,name:'bg'},...[0,1,2].map(i=>({shp:band(0,0,38,12,i*PI*2/3-PI/2-.52,i*PI*2/3-PI/2+.52,10),col:K,name:'b'})),{shp:shp().circle(0,0,8),col:K,name:'b'}],
 (n,t)=>n==='b'?{r:t*.8}:{s:1+.04*S(t*5)});
// PAW PRINTS: steps appear one after another
const PW=[[-30,30,-.3],[-6,4,.2],[18,-22,-.2],[42,-46,.2]];
const paw=(x,y,a)=>[ell(x,y+6,10,8,a),ell(x-11,y-6,4,5,a),ell(x-4,y-12,4,5,a),ell(x+4,y-12,4,5,a),ell(x+11,y-6,4,5,a)];
P('g_paws','PAW PRINTS','SIGN',PW.flatMap(([x,y,a],i)=>paw(x,y,a).map(s=>({shp:s,col:'#5a3a2a',name:'p'+i}))),(n,t)=>{const i=+n[1],k=ph(t,3);const on=cl(k*5-i);return{o:on,s:.6+.4*on}},n=>PW[+n[1]],{ar:1.2});
// ---- hand kit: fingers are real capsules with rounded tips, nails and knuckle creases
const HSK='#ffc070',HSD='#e0964a',NAIL='#ffe0c0';
const CAP=(x1,y1,x2,y2,r)=>{const a=Math.atan2(y2-y1,x2-x1);return poly([...ARC(x1,y1,r,a+PI/2,a+PI*1.5,10),...ARC(x2,y2,r,a-PI/2,a+PI/2,10)])};
const FING=(x1,y1,x2,y2,r,nm,nail=1)=>{const a=Math.atan2(y2-y1,x2-x1),L=[{shp:CAP(x1,y1,x2,y2,r),col:HSK,base:1,name:nm}];
 if(nail)L.push({shp:ell(x2-C(a)*r*.35,y2-S(a)*r*.35,r*.55,r*.42,a),col:NAIL,name:nm});const mx=x1+(x2-x1)*.5,my=y1+(y2-y1)*.5;
 L.push({shp:wire([[mx-S(a)*r*.5,my+C(a)*r*.5],[mx+S(a)*r*.5,my-C(a)*r*.5]],1.6),col:HSD,name:nm});return L};
const CUFF=(x,y,w,h,col,nm)=>[{shp:rr(x,y,w,h,4),col,base:1,name:nm},{shp:rr(x+3,y+3,w-6,3,1.5),col:'#ffffff',name:nm}];
// THUMBS UP (classic emoji look): short thick thumb up on the left, back of the hand on the left,
// four curled fingers as stacked horizontal bars to the right (index on top, pinky shortest), cuff bottom-left; pumps
P('g_thumbsup','THUMBS UP','SIGN',[...FING(-14,-6,-8,-42,10.5,'h'),{shp:rr(-30,-14,32,58,13),col:HSK,base:1,name:'h'},
 ...[3,2,1,0].flatMap(i=>{const y=-6+i*12.5,r=6.8,x2=28-i*4;return[{shp:CAP(-16,y,x2,y,r),col:HSK,base:1,name:'h'},{shp:wire(ARC(x2-7,y,r*.75,-1,1,8),1.6),col:HSD,name:'h'}]}),
 ...CUFF(-34,42,34,13,'#2f4bff','h')],
 (n,t)=>{const k=ph(t,1.2),p=k<.25?S(k/.25*PI):0;return{y:-p*8,r:-p*.15}},()=>[-14,50],{ar:.85});
// ROCK HAND: index + pinky up, middle + ring folded under the thumb; headbangs
P('g_rock','ROCK HAND','SIGN',[...CUFF(-24,40,48,12,K,'h'),{shp:rr(-24,-6,48,48,14),col:HSK,base:1,name:'h'},
 ...FING(-14,-2,-17,-48,6.2,'h'),...FING(16,0,21,-42,5.4,'h'),
 ...FING(-4,0,-4,10,6,'h',0),...FING(7,0,7,10,6,'h',0),...FING(-26,24,8,10,7,'h')],
 (n,t)=>({r:S(t*8)*.1,y:-AB(S(t*8))*4}),()=>[0,48],{ar:.8});
// CLAPPING HANDS: two open hands with separate fingers and thumbs, clapping with a spark
const OPEN=(s,nm)=>[{shp:rr(-14,-6,28,40,10),col:HSK,base:1,name:nm},...[-10,-3.5,3.5,10].flatMap((x,i)=>FING(x,-2,x+(x*.12),-28-(i==1||i==2?6:0),3.6,nm)),...FING(-s*12,14,-s*24,-4,4.6,nm)].map(L=>({...L,shp:L.shp}));
P('g_clap','CLAPPING HANDS','SIGN',[...OPEN(1,'L'),...OPEN(-1,'R'),...[0,1,2].map(i=>({shp:wire([[0,-48],[0,-58]].map(([x,y])=>rot([[x,y]],(i-1)*.6)[0]),4),col:'#ffd000',name:'fx'}))],
 (n,t)=>{const k=ph(t,.6),c=k<.5?ease(k/.5):1-ease((k-.5)/.5);if(n==='fx')return{o:c>.9?1:0,s:1+(1-c)};const s=n==='L'?-1:1;return{x:s*(26-c*14),r:s*(.45-c*.3)}},n=>n==='fx'?[0,-30]:[0,34],{ar:1.1});
// POINTING FINGER: index points right, three fingers curled underneath, thumb on top; jabs
P('g_point','POINTING FINGER','SIGN',[...CUFF(-48,-22,14,46,'#ff2f6e','h'),{shp:rr(-36,-20,38,42,12),col:HSK,base:1,name:'h'},
 ...FING(-6,-12,46,-12,6.2,'h'),...[0,1,2].flatMap(i=>FING(-10,0+i*9,8-i*1.5,0+i*9,5,'h',0)),...FING(-26,-18,-2,-22,6.5,'h'),
 ...[0,1].map(i=>({shp:wire([[58,-22+i*20],[66,-26+i*28]],3),col:K,name:'fx'}))],
 (n,t)=>{const k=ph(t,1),j=k<.2?S(k/.2*PI):0;return n==='fx'?{x:j*8,o:j}:{x:j*8}},null,{ar:1.15});
})();
