// MOTION PASS — every part moves on its own (2D and 3D). Parts that already have their own animation keep it.
(function(){const S=Math.sin,C=Math.cos,A=Math.abs;
const M={
 float:[t=>({y:S(t*2)*3})], pulse:[t=>({s:1+.06*S(t*3)})], beat:[t=>({s:1+.08*Math.max(0,S(t*6))})],
 hop:[t=>({y:-A(S(t*3))*5,sy:1-.03*A(C(t*3))}),[0,45]], wobble:[t=>({r:S(t*2.2)*.07})], sway:[t=>({r:S(t*1.8)*.08}),[0,45]],
 swing:[t=>({r:S(t*2)*.12}),[0,-45]], spin:[t=>({r:t*.8})], spinslow:[t=>({r:t*.35})], shake:[t=>({x:S(t*45)*1.5,r:S(t*38)*.03})],
 squash:[t=>({sx:1+.06*S(t*4),sy:1-.06*S(t*4)}),[0,45]], flap:[t=>({sx:.65+.35*A(C(t*6))})], rock:[t=>({r:S(t*1.5)*.15})],
 drift:[t=>({x:S(t*1.5)*5})], tilt:[t=>({r:S(t*2.6)*.05,y:S(t*2.6)*1.5})],
};
const BY_ID={star5:'spinslow',sparkle4:'pulse',spikestar:'spinslow',sun:'spinslow',gem:'wobble',crown:'hop',heart:'beat',orb:'float',eyeball:'float',eye:'float',
 pricetag:'swing',age21:'pulse',rating:'pulse',barcode:'pulse',warn:'beat',bolt:'shake',pixbolt:'shake',dice:'hop',cherries:'swing',palm:'sway',trophy:'hop',lips:'beat',
 key:'swing',padlock:'shake',magnet:'wobble',cactus:'sway',planet:'float',moon:'rock',rocket:'float',mic:'sway',cassette:'wobble',headphones:'beat',vinyl:'spin',cd:'spin',
 gamepad:'shake',joystick:'sway',speaker:'beat',bulb:'pulse',target:'pulse',swirl:'spin',asterisk:'spin',flowerstar:'spinslow',ringburst:'spin',halftone:'pulse',
 squiggle:'drift',zigzag:'drift',checkerwave:'float',daisy:'spinslow',sunflower:'spinslow',tulip:'sway',pine:'sway',mushroom:'squash',clover:'sway',leaf:'rock',earth:'spinslow',
 butterfly:'flap',snowflake:'spinslow',rainbow:'float',umbrella:'sway',bigdrop:'squash',thermo:'pulse',wind:'drift',donut:'spinslow',lollipop:'wobble',icecream:'wobble',
 burger:'squash',fries:'hop',hotdog:'wobble',taco:'wobble',soda:'tilt',watermelon:'wobble',banana:'rock',egg:'squash',cupcake:'hop',boombox:'beat',flipphone:'shake',camera:'hop',
 cookie:'spinslow',sushi:'tilt',avocado:'wobble',strawberry:'sway',checker:'float',mosaic:'pulse',testbars:'pulse',pixsun:'spinslow',pixheart:'beat',cloud:'drift',
 hourglass:'rock',errwin:'shake',floppy:'hop',folder:'hop',crt:'tilt',qr:'pulse',note:'tilt',note2:'tilt',safetypin:'swing',paperclip:'swing',bunting:'sway',pizza:'wobble',beer:'tilt',pretzel:'wobble',
 shades:'tilt',bomb:'shake',ufo:'float'};
const BY_CAT={SYMBOL:'pulse',DESKTOP:'hop',LABEL:'wobble',SIGN:'pulse',FOOD:'wobble',MUSIC:'beat',NATURE:'sway',SPACE:'float',OBJECT:'wobble',DECOR:'pulse',PATTERN:'float',PIXEL:'hop',TEXT:'float','3D':'wobble'};
// emojis: the face looks around (eyes and mouth drift on the head, also on the 3D sphere)
const look=t=>({x:S(t*1.3)*3.5,y:S(t*.9+1)*1.8});
for(const p of DW.parts){
 if(p.cat==='EMOJI'){const e=DW.emoRaw[p.id];if(e&&!e.anim){e.idle=look;p.anim=true}continue}
 if(p.anim||p.update3d)continue;
 const k=BY_ID[p.id]||(p.id.startsWith('sym_')?'hop':BY_CAT[p.cat])||'float';const m=M[k];DW.idle(p,m[0],m[1]||[0,0]);
}})();
