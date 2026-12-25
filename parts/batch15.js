// BATCH 15 — music & tech
(function(){const {add,shp,ell,COL,wire}=DW;const {rr,starAt,ring,band,poly}=DW.KIT;const B=15,K=COL.K;
add({id:'headphones',batch:B,cat:'MUSIC',name:'HEADPHONES',layers:[{shp:band(0,4,46,37,Math.PI,2*Math.PI),col:'#2a2d3a',base:1},
 {shp:rr(-50,-6,18,40,7),col:'#ff2fa8',base:1},{shp:rr(32,-6,18,40,7),col:'#ff2fa8',base:1},{shp:rr(-38,0,8,28,3),col:'#2a2d3a'},{shp:rr(30,0,8,28,3),col:'#2a2d3a'}]});
add({id:'gamepad',batch:B,cat:'MUSIC',name:'GAMEPAD',ar:1.6,layers:[{shp:shp().moveTo(-50,-24).lineTo(50,-24).bez(74,-24,80,30,62,34).bez(50,38,42,20,30,14).lineTo(-30,14).bez(-42,20,-50,38,-62,34).bez(-80,30,-74,-24,-50,-24),col:'#8a5cff',base:1},
 {shp:poly([[-50,-12],[-42,-12],[-42,-4],[-34,-4],[-34,4],[-42,4],[-42,12],[-50,12],[-50,4],[-58,4],[-58,-4],[-50,-4]]),col:K},
 {shp:shp().circle(44,-8,6),col:COL.R,base:1},{shp:shp().circle(56,4,6),col:COL.Y,base:1},{shp:shp().circle(32,4,6),col:'#2fb0ff',base:1},{shp:shp().circle(44,16,6),col:COL.G,base:1},
 {shp:rr(-14,-6,10,5,2),col:K},{shp:rr(4,-6,10,5,2),col:K}]});
add({id:'vinyl',batch:B,cat:'MUSIC',name:'VINYL RECORD',layers:[{shp:ring(0,0,48,3),col:'#1a1a22',base:1},{shp:ring(0,0,40,38.5),col:'#3a3a48'},{shp:ring(0,0,32,30.5),col:'#3a3a48'},{shp:ring(0,0,17,3),col:COL.R},{shp:ell(-10,-26,10,3,-.6),col:'#5a5a6a'}]});
add({id:'boombox',batch:B,cat:'MUSIC',name:'BOOMBOX',ar:1.6,layers:[{shp:band(0,-24,34,28,Math.PI,2*Math.PI),col:'#c9ccd6',base:1},{shp:rr(-74,-26,148,66,8),col:'#c9ccd6',base:1},
 {shp:ring(-44,12,22,8),col:K},{shp:shp().circle(-44,12,8),col:'#5a5f74'},{shp:ring(44,12,22,8),col:K},{shp:shp().circle(44,12,8),col:'#5a5f74'},
 {shp:rr(-18,-16,36,24,3),col:'#2a2d3a'},{shp:rr(-14,-12,28,8,2),col:'#7dff2e'},{shp:rr(-16,14,32,10,2),col:COL.R}]});
add({id:'flipphone',batch:B,cat:'DESKTOP',name:'FLIP PHONE',ar:.55,layers:[{shp:rr(-24,-50,48,48,8),col:'#c9ccd6',base:1},{shp:rr(-24,0,48,50,8),col:'#c9ccd6',base:1},
 {shp:rr(-17,-43,34,34,3),col:'#7dff2e'},...[0,1,2].flatMap(r=>[-12,0,12].map(c=>({shp:rr(c-4,8+r*12,8,8,2),col:'#5a5f74'})))]});
add({id:'camera',batch:B,cat:'OBJECT',name:'PHOTO CAMERA',ar:1.4,layers:[{shp:rr(-26,-38,30,14,3),col:'#2a2d3a',base:1},{shp:rr(-60,-28,120,66,8),col:'#2a2d3a',base:1},{shp:shp().rect(-60,-12,120,10),col:'#ff2fa8'},
 {shp:ring(4,8,26,12),col:'#c9ccd6',base:1},{shp:shp().circle(4,8,12),col:'#2fb0ff'},{shp:shp().circle(0,4,4),col:'#ffffff'},{shp:rr(36,-22,16,8,2),col:COL.Y}]});
add({id:'bulb',batch:B,cat:'OBJECT',name:'LIGHT BULB',ar:.7,layers:[{shp:rr(-14,24,28,20,4),col:'#8a90a0',base:1},{shp:shp().moveTo(-14,24).bez(-14,8,-34,0,-34,-18).bez(-34,-58,34,-58,34,-18).bez(34,0,14,8,14,24).lineTo(-14,24),col:'#ffef5a',base:1,m:{emissive:'#ffe23a',emissiveIntensity:.35}},
 {shp:wire([[-8,22],[-8,4],[0,-6],[8,4],[8,22]],3),col:'#c08a00'},{shp:ell(-16,-28,6,10,.4),col:'#fffbe0'},...[30,40].map(y=>({shp:shp().rect(-14,y,28,2.5),col:'#5a5f74'}))]});
add({id:'cd',batch:B,cat:'MUSIC',name:'CD DISC',layers:[{shp:ring(0,0,48,8),col:'#dfe4ef',base:1,m:{metalness:.4,roughness:.15}},{shp:band(0,0,44,20,-1.2,-.4),col:'#ff9ae0'},{shp:band(0,0,44,20,-.4,.3),col:'#9fe8ff'},{shp:band(0,0,44,20,.3,.9),col:'#fff07a'},
 {shp:band(0,0,44,20,1.9,2.7),col:'#b0ffa0'},{shp:ring(0,0,15,8),col:'#ffffff'}]});
add({id:'joystick',batch:B,cat:'MUSIC',name:'JOYSTICK',ar:.9,layers:[{shp:rr(-4,-26,8,46,3),col:'#2a2d3a',base:1},{shp:shp().circle(0,-34,14),col:COL.R,base:1},{shp:ell(-5,-39,4,2.5,-.5),col:'#ff9a9a'},
 {shp:shp().moveTo(-44,20).lineTo(44,20).lineTo(40,46).lineTo(-40,46).lineTo(-44,20),col:'#2a2d3a',base:1},{shp:shp().circle(28,14,8),col:COL.Y,base:1}]});
add({id:'speaker',batch:B,cat:'MUSIC',name:'SPEAKER',ar:.75,layers:[{shp:rr(-36,-48,72,96,6),col:'#5a3a1a',base:1},{shp:ring(0,-24,14,6),col:K},{shp:shp().circle(0,-24,6),col:'#8a90a0'},{shp:ring(0,18,24,10),col:K},{shp:shp().circle(0,18,10),col:'#8a90a0'}]});
})();
