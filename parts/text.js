// DEMONIC WIZARD — text → vector shapes (works with any installed font)
// Text is rendered big on a hidden canvas, its pixel edges are traced into closed outlines,
// simplified and smoothed, then returned as Shp objects (outer contours with their holes).
// The same shapes give the 2D drawing and the real 3D extrusion, so both forms always match.
(function(){
const DW=window.DW;
function traceMask(m,W,H){ // m: Uint8Array W*H (1=ink) -> loops of [x,y] (pixel corners), outer CW / holes CCW (y down)
 const at=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&m[y*W+x];const out=new Map();const key=(x,y)=>y*(W+1)+x;
 const addE=(x1,y1,x2,y2)=>{const k=key(x1,y1);let a=out.get(k);if(!a)out.set(k,a=[]);a.push([x2,y2])};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y*W+x]){
  if(!at(x,y-1))addE(x,y,x+1,y);if(!at(x+1,y))addE(x+1,y,x+1,y+1);if(!at(x,y+1))addE(x+1,y+1,x,y+1);if(!at(x-1,y))addE(x,y+1,x,y)}
 const loops=[];
 for(const [k0,arr] of out){while(arr.length){let [x,y]=[k0%(W+1),Math.floor(k0/(W+1))];const pts=[[x,y]];let px=x,py=y;
  let nx,ny;[nx,ny]=arr.pop();
  while(!(nx===pts[0][0]&&ny===pts[0][1])){const dx=nx-px,dy=ny-py;pts.push([nx,ny]);px=nx;py=ny;const a=out.get(key(nx,ny));if(!a||!a.length)break;
   let pick=0;if(a.length>1){ // prefer the right turn (keeps diagonal-touching pixels apart)
    const rx=-dy,ry=dx;pick=a.findIndex(([qx,qy])=>qx-nx===rx&&qy-ny===ry);if(pick<0)pick=0}
   [nx,ny]=a.splice(pick,1)[0]}
  if(pts.length>3)loops.push(pts)}}
 return loops}
const area=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2};
function rdp(p,e){if(p.length<3)return p;let d=0,i0=0;const [a,b]=[p[0],p[p.length-1]],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
 for(let i=1;i<p.length-1;i++){const q=p[i];const dd=Math.abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/L;if(dd>d){d=dd;i0=i}}
 if(d>e){const l=rdp(p.slice(0,i0+1),e),r=rdp(p.slice(i0),e);return l.slice(0,-1).concat(r)}return[a,b]}
function simplify(loop,e){const n=loop.length;let i0=0;for(let i=0;i<n;i++)if(loop[i][0]<loop[i0][0])i0=i; // split closed loop in two halves for RDP
 const r=loop.slice(i0).concat(loop.slice(0,i0)),h=r.length>>1;let s=rdp(r.slice(0,h+1),e).slice(0,-1).concat(rdp(r.slice(h).concat([r[0]]),e).slice(0,-1));
 // one Chaikin pass, but keep sharp corners (> 70°) sharp
 const o=[];for(let i=0;i<s.length;i++){const a=s[(i+s.length-1)%s.length],b=s[i],c=s[(i+1)%s.length];
  const v1=[b[0]-a[0],b[1]-a[1]],v2=[c[0]-b[0],c[1]-b[1]];const cos=(v1[0]*v2[0]+v1[1]*v2[1])/((Math.hypot(...v1)*Math.hypot(...v2))||1);
  if(cos<.35)o.push(b);else{o.push([b[0]-v1[0]*.25,b[1]-v1[1]*.25]);o.push([b[0]+v2[0]*.25,b[1]+v2[1]*.25])}}
 return o}
const inside=(pt,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>pt[1])!==(b[1]>pt[1]))&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// draw(ctx) paints ink on a W×H canvas; result is Shp[] mapped by map([x,y])->[x,y]
DW.traceDraw=(W,H,draw,map,eps=1.1)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle='#000';g.strokeStyle='#000';draw(g);const d=g.getImageData(0,0,W,H).data,m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=d[i*4+3]>127?1:0;
 const loops=traceMask(m,W,H).filter(l=>Math.abs(area(l))>6).map(l=>simplify(l,eps));
 const outer=loops.filter(l=>area(l)>0),holes=loops.filter(l=>area(l)<0);
 const shps=outer.map(o=>({o,s:DW.shp().poly(o.map(map)),a:area(o)}));
 for(const h of holes){const own=shps.filter(q=>inside(h[0],q.o)).sort((a,b)=>a.a-b.a)[0];if(own)own.s.hole(DW.shp().poly(h.map(map)))}
 return shps.map(q=>q.s)};
// text helper: returns {ar, glyphs:[{ch,shps}] } in the 100-high part box; perLetter splits letters
DW.textShapes=(txt,font,{perLetter=false,stroke=0,size=150,italicPad=.15,tracking=0,vpad=1.5}={})=>{
 const mc=document.createElement('canvas').getContext('2d');mc.font=font.replace('{S}',size+'px');
 const xs=[];let x=0;for(let i=0;i<txt.length;i++){xs.push(x);x+=mc.measureText(txt[i]).width+tracking*size}const tw=x;
 const pad=Math.ceil(size*(.25+italicPad)),W=Math.ceil(tw+pad*2),H=Math.ceil(size*vpad),k=100/H*1.25;
 const map=([px,py])=>[(px-W/2)*k,(py-H/2)*k];
 const paint=(g,s,x0)=>{g.font=font.replace('{S}',size+'px');g.textBaseline='middle';if(stroke){g.lineWidth=stroke;g.lineJoin='round';g.strokeText(s,x0,H/2)}else g.fillText(s,x0,H/2)};
 const glyphs=perLetter?[...txt].map((ch,i)=>({ch,i,shps:ch===' '?[]:DW.traceDraw(W,H,g=>paint(g,ch,pad+xs[i]),map)}))
  :[{ch:txt,i:0,shps:DW.traceDraw(W,H,g=>{for(let i=0;i<txt.length;i++)paint(g,txt[i],pad+xs[i])},map)}];
 return{ar:W*k/100,glyphs,w:W*k,h:H*k}};
})();
