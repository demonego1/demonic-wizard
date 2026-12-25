// BATCH 02 — Y2K desktop + flyer labels
(function(){
const {add,shp,COL,rpoly}=DW;const B=2;
const rr=(x,y,w,h,r)=>rpoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],r);
const txt=(t,x,y,size,col,o={})=>({txt:t,x,y,size,col,...o});

add({id:'errwin',batch:B,cat:'DESKTOP',name:'ERROR WINDOW',ar:1.6,layers:[
 {shp:rr(-78,-48,156,96,3),col:'#d9dbe3',base:1},
 {shp:shp().rect(-74,-44,148,22),col:'#1636d8'},
 {shp:rr(53,-41,17,16,2),col:COL.R},
 {shp:shp().circle(-54,4,12),col:COL.R},
 {shp:rr(30,22,38,16,2),col:'#f2f3f7'},
 txt('ERROR 404',-68,-33,13,'#fff',{align:'left'}),txt('×',61.5,-33,17,'#fff'),txt('×',-54,4,20,'#fff'),
 txt('NOT RESPONDING',-36,-2,11,COL.K,{align:'left'}),txt('Close the program?',-36,11,9,COL.K,{align:'left',bold:false}),txt('OK',49,30,9,COL.K)]});

add({id:'floppy',batch:B,cat:'DESKTOP',name:'FLOPPY DISK',layers:[
 {shp:rpoly([[-46,-46],[34,-46],[46,-34],[46,46],[-46,46]],4),col:COL.P,base:1},
 {shp:rr(-28,-46,56,30,2),col:'#d7dae3'},{shp:shp().rect(8,-42,12,22),col:'#3b3f4f'},
 {shp:rr(-34,2,68,44,3),col:'#fbfbf6'},{shp:shp().rect(-30,10,60,3),col:COL.B},{shp:shp().rect(-30,20,60,3),col:COL.B},
 txt('DEMO',0,34,11,COL.K)]});

add({id:'folder',batch:B,cat:'DESKTOP',name:'FOLDER',ar:1.15,layers:[
 {shp:rpoly([[-55,-38],[-18,-38],[-10,-28],[55,-28],[55,40],[-55,40]],5),col:'#f5b800',base:1},
 {shp:rpoly([[-55,-16],[55,-16],[55,40],[-55,40]],4),col:'#ffd84a'},
 {shp:shp().rect(-44,-24,88,6),col:'#ffffff'}]});

add({id:'crt',batch:B,cat:'DESKTOP',name:'CRT MONITOR',layers:[
 {shp:rpoly([[-48,-46],[48,-46],[48,26],[-48,26]],6),col:'#d8d4c6',base:1},
 {shp:rpoly([[-18,26],[18,26],[26,40],[-26,40]],2),col:'#bcb8aa',base:1},
 {shp:rpoly([[-36,-36],[36,-36],[36,14],[-36,14]],7),col:'#0f1a5c'},
 {shp:shp().rect(-28,-26,32,4),col:COL.G},{shp:shp().rect(-28,-16,44,4),col:COL.G},{shp:shp().rect(-28,-6,20,4),col:COL.G},
 {shp:shp().circle(38,20,3),col:COL.G}]});

const pb={x:-120,y:-14,w:240,h:28};
add({id:'progress',batch:B,cat:'DESKTOP',name:'LOADING BAR',ar:2.6,anim:true,layers:[
 {shp:rr(-128,-40,256,80,4),col:'#d9dbe3',base:1},{shp:shp().rect(pb.x,pb.y,pb.w,pb.h),col:'#ffffff'},
 {shp:shp().rect(pb.x+3,pb.y+3,pb.w-6,pb.h-6),col:'#1636d8',name:'fill'},
 txt('NOW LOADING… 87%',-120,-27,12,COL.K,{align:'left'})],
 draw2d(g,t){const k=(t*.3)%1.15;for(const L of this.layers){if(L.txt!=null){DW.text2d(g,L);continue}const p=L.shp.path2d();
  if(L.base){g.lineWidth=DW.OUT*2;g.strokeStyle=COL.K;g.stroke(p)}g.fillStyle=L.col;
  if(L.name==='fill'){g.save();g.beginPath();g.rect(pb.x,pb.y,pb.w*Math.min(1,k),pb.h);g.clip();for(let i=0;i<30;i++){g.fillRect(pb.x+3+i*12,pb.y+3,9,pb.h-6)}g.restore()}else g.fill(p)}},
 update3d(o,t){const k=Math.min(1,(t*.3)%1.15),m=o.getObjectByName('fill');m.scale.x=Math.max(.01,k);m.position.x=(pb.x+3)*(1-m.scale.x)}});

// QR-like code (decorative, not a real link)
const qr=(()=>{const n=25,rows=[];for(let j=0;j<n;j++){let r='';for(let i=0;i<n;i++){
  const f=(a,b)=>{const x=i-a,y=j-b;if(x<0||y<0||x>6||y>6)return null;return(x===0||y===0||x===6||y===6||(x>1&&x<5&&y>1&&y<5))?'K':'W'};
  const v=f(0,0)??f(18,0)??f(0,18);r+=v??(i===7||j===7||i===17&&j<8||j===17&&i<8?'W':(DW.hash(i*31+j*7)>.5?'K':'W'))}rows.push(r)}return rows})();
add({id:'qr',batch:B,cat:'DESKTOP',name:'QR BLOCK',bitmap:{size:88,zk:.9,back:{w:100,h:100,col:'#ffffff'},map:{K:COL.K},rows:qr}});

const bars=[];{let x=-92,i=0;while(x<88){const w=1.5+Math.floor(DW.hash(i)*3)*1.6;bars.push(shp().rect(x,-34,w,i%9===0?56:48));x+=w+1.5+Math.floor(DW.hash(i+40)*3)*1.4;i++}}
add({id:'barcode',batch:B,cat:'LABEL',name:'BARCODE',ar:2,layers:[{shp:rr(-98,-46,196,92,2),col:'#ffffff',base:1},...bars.map(s=>({shp:s,col:COL.K})),
 txt('0 42069 13666 6',0,32,11,COL.K,{font:'"Courier New", monospace'})]});

add({id:'pricetag',batch:B,cat:'LABEL',name:'PRICE TAG $15',ar:1.2,layers:[
 {shp:rpoly([[-58,-30],[34,-30],[58,0],[34,30],[-58,30]],5).hole(shp().circle(36,0,6)),col:COL.Y,base:1},
 {shp:rpoly([[-52,-24],[31,-24],[51,0],[31,24],[-52,24]],4).hole(rpoly([[-48,-20],[29,-20],[46,0],[29,20],[-48,20]],3)),col:COL.K},
 txt('$15',-10,2,34,COL.K,{font:'Impact, "Arial Black", sans-serif',bold:false})]});

add({id:'age21',batch:B,cat:'LABEL',name:'21+ BADGE',layers:[
 {shp:shp().circle(0,0,46),col:COL.R,base:1},{shp:shp().circle(0,0,38).hole(shp().circle(0,0,34)),col:'#ffffff'},
 txt('21+',0,3,40,'#ffffff',{font:'Impact, "Arial Black", sans-serif',bold:false})]});

const st=(cx)=>rpoly([...Array(10)].map((_,i)=>{const r=i%2?16:36,a=-Math.PI/2+i*Math.PI/5;return[cx+Math.cos(a)*r,4+Math.sin(a)*r]}),2);
add({id:'rating',batch:B,cat:'LABEL',name:'STAR RATING',ar:2.7,layers:[
 {shp:rr(-134,-44,268,88,6),col:COL.Y,base:1},
 ...[-100,-50,0,50,100].map(x=>({shp:st(x),col:'#ffffff'})),...[-100,-50,0,50,100].map((x,i)=>({shp:st(x),col:COL.K,name:'k'+i}))]});
DW.animLayers(DW.byId.rating,(n,t)=>{if(n[0]!=='k')return null;const i=+n[1],k=(t*.45)%1,c=k<.5?k*2*5.99:(1-k)*2*5.99;const v=Math.max(0,Math.min(1,(c-i)*3));return{s:v}},n=>[[-100,-50,0,50,100][+n[1]],4]);
})();
