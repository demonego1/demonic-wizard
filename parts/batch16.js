// BATCH 16 — chunky symbols (traced from fonts, real 3D)
(function(){const {add,COL}=DW;const B=16;
const sym=(id,name,ch,col,font='900 {S} "Arial Black", Impact, sans-serif')=>{let built=null;const get=()=>built||(built=(()=>{const t=DW.textShapes(ch,font,{italicPad:0});return{ar:t.ar,layers:t.glyphs.flatMap(g=>g.shps.map(s=>({shp:s,col,base:1})))}})());
 DW.add({id,batch:B,cat:'SYMBOL',name,get layers(){return get().layers},get ar(){return get().ar}})};
sym('sym_q','QUESTION MARK','?',COL.Y);sym('sym_ex','EXCLAMATION','!',COL.R);sym('sym_hash','HASHTAG','#','#2fb0ff');sym('sym_at','AT SIGN','@','#ff2fa8');
sym('sym_dollar','DOLLAR','$','#3fd13a');sym('sym_pct','PERCENT','%','#ff8a00');sym('sym_amp','AMPERSAND','&','#8a5cff','bold {S} Didot, "Bodoni 72", Georgia, serif');
sym('sym_plus','PLUS','+','#7dff2e');sym('sym_inf','INFINITY','∞','#ff7ad9','bold {S} Arial, sans-serif');sym('sym_num','NUMBER 1','1',COL.Y,'900 {S} Impact, sans-serif');
})();
