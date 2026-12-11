/* ===== #057 -- WHAT IS ACTUALLY BURNING IN A CANDLE? ================
   WHAT IS IN THIS. The gate, every source and the full refusal list live
   in ../next20/057-candle/GATE.md; what follows is the short form that
   has to stay in front of anyone editing this file.

   THE ONE DIAGRAM: ONE FLAME CUT OPEN, WITH A TALL TEMPERATURE SCALE
   STANDING BEHIND IT. The marks set in row 5 -- the pool at eighty five,
   the boiling band four times higher -- are what rows 7, 14 and 15 are
   read against, and the flame outline lit in row 1 is the same outline
   that opens into three shells in row 11 and burns the specks away in
   row 16.

   THIS IS THE WEAKEST OF THE BATCH ON THAT TEST AND THE BEATS FILE SAYS
   SO. WATCH, LEAVES, WICK and TUBE bring in four instruments in four
   consecutive beats -- a balance, a melt pool, a braid, a glass tube.
   The fix is STAGING, not scripting: the flame stays in frame for every
   one of them, the balance keeps counting after row 3 is done with it,
   and the scale raised in row 5 stays up all the way to row 15 instead
   of being re-drawn there. Done that way it is one apparatus being
   worked along; done otherwise it is a tour of four demonstrations.

   THE SEAM IS ROW 11, which says out loud that the light is a different
   question. Rows 2-10 answer WHAT BURNS; rows 11-16 answer WHY IT GLOWS.
   Two independent mechanisms -- which is why the second one has to be
   measured on an instrument the first one already built.

   THREE SENTENCES HAVE NO EVENT OF THEIR OWN: rows 5, 10 and 13, and all
   three are rows where a NUMBER arrives. That is the standing failure
   mode. None can be fixed with a caption: row 5 draws the thermometer
   climbing instead of labelling it, row 10 holds a STEADY STATE as two
   flows balancing rather than two stopped bars, and row 13 swells one
   speck inside a caliper from twenty five to sixty as it is carried
   outward -- which is what soot does on that path, so the beat argues
   its own number.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that the wax burns, and NOT that the wick burns. Both are the
     folk answer and wrong the same way: the wick is a delivery pipe that
     survives, and the liquid in the cup at 82-85 C is nowhere near the
     350-430 C at which paraffin boils. Those two temperatures go on ONE
     scale and stay there.
   - NOT that the flame is 3,200 K. That number is in the 2020 soot paper
     and it is the temperature the LASER drives the particles to during
     its pulse. It is an instrument artefact, and quoting it is the
     single easiest way to get this piece wrong. The only flame
     temperature spoken is "about fourteen hundred", as a MAXIMUM, from a
     compilation.
   - NOT that the glow is a band gap, an electron transition, or anything
     the material chose. #009 glass spent what a material can absorb and
     #044 gold why a metal has a colour; both are energy levels. This is
     the opposite mechanism -- INCANDESCENCE, a solid speck heated until
     it radiates, where the temperature sets the light and the chemistry
     does not. If this build ever reuses a spectrum-with-a-gap picture it
     has become those two pieces and must be redrawn.
   - NOT a temperature for each of the three zones. No source read gives
     a measured dark-zone temperature. The zones are named by what is IN
     them -- unburnt vapour, glowing carbon, finished burning -- never by
     degrees.
   - NOT that a candle emits nothing. The claim is NIST's and no more: a
     steady flame does not visibly smoke because the particles made in
     the luminous zone are consumed in the outer one. A guttering or
     over-wicked candle does smoke, and the picture here is explicitly
     the draught-free laboratory candle.
   - NOT that Faraday discovered combustion, and NOT that this is
     history. The tube is used because it is the PROOF. One credit, no
     dates on screen, and he is never given the particle sizes -- the 25
     and 60 nanometres are 2020 numbers.  */
const PIECE={ no:57, slug:'candle', tags:['CHEMISTRY','PHYSICS'],
  strand:'WHAT IS IN THIS',
  verbatim:[0],
  myth:"not the wick",
  title:"what is actually burning in a candle",
  blurb:"A candle is losing a tenth of a gram a minute, the wick is not being consumed, and the flame never touches the wax. What burns is a gas the candle makes for itself: the pool melts at eighty five degrees, capillary action lifts it up the braid, and it turns to vapour at the only place hot enough -- which is why Faraday could put a tube into the dark middle of a flame, draw the unburnt fuel off, and light it somewhere else across the bench. One and three quarter milligrams a second, about seventy five watts, manufactured exactly as fast as it is consumed. The yellow is a second mechanism entirely and the piece says so out loud: in the bright zone the heat cracks that vapour into specks of solid carbon, twenty five nanometres across in the middle and sixty at the edges, and they are not burning -- they are simply hot, and hot things glow. Nothing about that colour was chosen by the material; put anything in at that temperature and it does the same. Then the outer skin, which is hotter, finishes the specks off, which is why a steady candle makes no smoke. The wax went up a piece of string, left as a gas, and the string is still there." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=97.6, VOHASH="ae4d0312a130";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.614,w:["What", "is", "actually", "burning", "in", "a", "candle?"],t:[0.8, 1.04, 1.16, 1.65, 2.07, 2.22, 2.26]},
  {b:'WATCH',a:6.114,z:11.229,w:["Watch", "one", "for", "an", "hour.", "The", "wick", "survives,", "and", "the", "flame", "never", "touches", "the", "wax."],t:[6.114, 6.454, 6.654, 6.844, 6.974, 7.494, 7.764, 8.114, 8.874, 9.114, 9.344, 9.764, 10.234, 10.724, 10.964]},
  {b:'WATCH',a:11.979,z:15.413,w:["The", "candle", "is", "losing", "a", "tenth", "of", "a", "gram", "every", "minute."],t:[11.979, 12.199, 12.649, 12.799, 13.249, 13.319, 13.729, 13.909, 13.989, 14.339, 14.809]},
  {b:'LEAVES',a:17.263,z:20.497,w:["So", "something", "is", "leaving", "the", "cup", "and", "climbing", "into", "the", "flame."],t:[17.303, 17.523, 18.173, 18.293, 18.773, 18.983, 19.213, 19.513, 19.903, 20.093, 20.223]},
  {b:'LEAVES',a:21.247,z:26.522,w:["That", "pool", "is", "at", "eighty", "five", "degrees.", "Wax", "does", "not", "boil", "until", "three", "hundred", "and", "fifty."],t:[21.247, 21.617, 22.007, 22.167, 22.407, 22.647, 22.887, 23.867, 24.137, 24.397, 24.627, 24.957, 25.303, 25.649, 25.996, 26.342]},
  {b:'WICK',a:28.372,z:31.732,w:["The", "wick", "carries", "the", "liquid", "up", "into", "the", "one", "place", "that", "is", "hot", "enough."],t:[28.382, 28.542, 28.862, 29.172, 29.332, 29.812, 29.822, 30.032, 30.192, 30.432, 30.852, 30.972, 31.072, 31.232]},
  {b:'WICK',a:32.482,z:37.394,w:["There", "it", "stops", "being", "liquid.", "What", "burns", "is", "a", "gas,", "made", "a", "moment", "before", "it", "is", "used."],t:[32.482, 32.642, 32.802, 33.122, 33.442, 34.042, 34.502, 35.092, 35.412, 35.572, 35.782, 36.062, 36.132, 36.552, 36.832, 37.112, 37.302]},
  {b:'TUBE',a:39.244,z:43.025,w:["Faraday", "put", "a", "tube", "into", "the", "dark", "middle", "and", "drew", "the", "gas", "off."],t:[39.334, 39.784, 40.014, 40.204, 40.394, 40.704, 40.934, 41.294, 42.004, 42.174, 42.394, 42.564, 42.734]},
  {b:'TUBE',a:43.775,z:47.629,w:["It", "lights", "at", "the", "other", "end.", "The", "same", "candle,", "burning", "somewhere", "else."],t:[43.775, 43.905, 44.305, 44.425, 44.615, 45.125, 45.355, 45.555, 45.825, 46.235, 46.925, 47.435]},
  {b:'TUBE',a:48.379,z:54.882,w:["One", "and", "three", "quarter", "milligrams", "a", "second,", "seventy", "five", "watts,", "made", "exactly", "as", "fast", "as", "it", "burns."],t:[48.389, 48.589, 48.849, 49.199, 49.659, 50.369, 50.489, 51.016, 51.542, 52.069, 52.659, 52.989, 53.569, 53.729, 54.059, 54.219, 54.379]},
  {b:'SHELLS',a:56.732,z:59.002,w:["Now", "look", "at", "the", "light,", "because", "that", "is", "a", "different", "question."],t:[56.732, 56.872, 57.062, 57.152, 57.292, 57.702, 57.952, 58.132, 58.212, 58.282, 58.612]},
  {b:'SHELLS',a:59.752,z:63.97,w:["In", "the", "bright", "part", "the", "heat", "is", "cracking", "that", "gas", "into", "specks", "of", "solid", "carbon."],t:[59.752, 59.952, 60.112, 60.482, 60.832, 61.252, 61.342, 61.432, 61.952, 62.332, 62.624, 62.915, 63.207, 63.498, 63.79]},
  {b:'SPECK',a:65.82,z:69.268,w:["Twenty", "five", "nanometres", "in", "the", "middle,", "sixty", "at", "the", "edges."],t:[65.82, 66.25, 66.68, 67.11, 67.24, 67.47, 68.015, 68.56, 68.7, 68.92]},
  {b:'SPECK',a:70.018,z:73.894,w:["They", "are", "not", "burning", "yet.", "They", "are", "simply", "hot,", "and", "hot", "things", "glow."],t:[70.018, 70.258, 70.498, 70.648, 71.288, 71.555, 71.821, 72.088, 72.878, 72.968, 73.068, 73.268, 73.648]},
  {b:'CONTROL',a:75.744,z:79.445,w:["Nothing", "here", "chose", "that", "colour.", "Put", "anything", "in", "and", "it", "does", "the", "same."],t:[75.744, 76.204, 76.464, 76.784, 77.194, 77.604, 77.794, 78.304, 78.464, 78.644, 78.754, 78.984, 79.425]},
  {b:'SMOKE',a:81.295,z:86.577,w:["The", "outer", "skin", "is", "hotter.", "It", "finishes", "them", "off,", "so", "a", "steady", "candle", "makes", "no", "smoke."],t:[81.305, 81.555, 81.985, 82.325, 82.495, 83.295, 83.435, 83.905, 84.225, 84.375, 84.535, 84.615, 85.245, 85.575, 85.895, 86.025]},
  {b:'END',a:88.427,z:92.953,w:["The", "wax", "went", "up", "a", "piece", "of", "string,", "left", "as", "gas,", "and", "the", "string", "is", "still", "there."],t:[88.427, 88.617, 88.807, 89.097, 89.197, 89.257, 89.577, 89.707, 90.267, 90.697, 91.127, 91.607, 91.767, 91.927, 92.237, 92.347, 92.617]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.614},
  WATCH:{sc:5.71,a:6.114,z:15.413},
  LEAVES:{sc:16.86,a:17.263,z:26.522},
  WICK:{sc:27.97,a:28.372,z:37.394},
  TUBE:{sc:38.84,a:39.244,z:54.882},
  SHELLS:{sc:56.33,a:56.732,z:63.97},
  SPECK:{sc:65.42,a:65.82,z:73.894},
  CONTROL:{sc:75.34,a:75.744,z:79.445},
  SMOKE:{sc:80.89,a:81.295,z:86.577},
  END:{sc:88.03,a:88.427,z:92.953},
};
const SENT={
  HOOK:[0],
  WATCH:[1,2],
  LEAVES:[3,4],
  WICK:[5,6],
  TUBE:[7,8,9],
  SHELLS:[10,11],
  SPECK:[12,13],
  CONTROL:[14],
  SMOKE:[15],
  END:[16],
};
/* ===== #057 candle -- THE ONE DIAGRAM ================================
   ONE FLAME CUT OPEN, WITH A TALL TEMPERATURE SCALE BEHIND IT.

   The flame is declared once and every later beat is that same outline
   read differently: three nested shells in SHELLS, a speck factory in
   SPECK, and an outer skin that eats its own specks in SMOKE. The scale
   is raised in LEAVES and is still standing in CONTROL fifty seconds
   later -- it is NOT re-drawn, because the whole argument is that the
   pool and the glow are read on one ruler.

   THE STAGING IS THE FIX. Four instruments arrive in four consecutive
   beats, so the flame burns behind every one of them and the balance
   keeps counting after its own beat is done with it. Nothing here is
   allowed to be a demonstration that packs up when its sentence ends. */

/* --- the arithmetic. Every spoken number is recomputed below. --- */
const MLR_GMIN = 0.105;          // g/min -- NIST 2005, measured mean mass loss
const MLR_MGS  = MLR_GMIN*1000/60;            // 1.75 mg/s
const HC_KJG   = 43.3;           // kJ/g, effective heat of combustion
const POWER_W  = MLR_GMIN*HC_KJG*1000/60;     // 75.8 W
const NIST_W   = 77, NIST_W_ERR = 9;          // the paper's own 77 +/- 9 W
const T_POOL   = 85;             // C, melted wax at the wick base (82-85)
const T_BOIL   = 350;            // C, paraffin boiling point (350-430)
const T_MAX    = 1400;           // C, MAXIMUM flame temp -- a compilation
const D_MID    = 25;             // nm, d32 in the middle of the luminous zone
const D_EDGE   = 60;             // nm, d32 at its edges
const FLAME_MM = 42;             // mm, mean flame height (NIST)

(()=>{ const bad=[];
  if(Math.abs(MLR_MGS-1.75)>0.01) bad.push(MLR_GMIN+' g/min is '+MLR_MGS.toFixed(2)+' mg/s, not 1.75');
  if(Math.abs(MLR_GMIN-0.1)>0.01) bad.push('"a tenth of a gram a minute" against '+MLR_GMIN);
  if(Math.abs(POWER_W-75)>2)      bad.push('that is '+POWER_W.toFixed(1)+' W, not "about seventy five"');
  /* the two independent routes to the power have to land inside the
     paper's own uncertainty, or the heat of combustion is the wrong one */
  if(Math.abs(POWER_W-NIST_W)>NIST_W_ERR)
    bad.push('computed '+POWER_W.toFixed(1)+' W vs published '+NIST_W+' +/- '+NIST_W_ERR);
  /* THE PIECE'S CENTRAL CLAIM: the pool is nowhere near boiling, and the
     storyboard's "four times higher" has to be what the scale shows. */
  if(!(T_POOL<T_BOIL))            bad.push('the pool must be below the boiling point');
  if(Math.round(T_BOIL/T_POOL)!==4)
    bad.push('boiling is '+(T_BOIL/T_POOL).toFixed(2)+'x the pool, not four times');
  if(T_MAX!==1400)                bad.push('the only flame temperature spoken is the 1400 C compilation');
  if(!(T_MAX>3*T_BOIL))           bad.push('the maximum must sit well above the boiling band');
  if(!(D_EDGE/D_MID>2))           bad.push('the specks must more than double from middle to edge');
  if(bad.length) console.error('CANDLE: '+bad.join('  '));
})();

/* ===== GEOMETRY ======================================================
   The candle owns the left, the scale owns the right, and the middle is
   where the tube crosses. Declared once; no beat may invent a fourth
   column. */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;             // 216 / 66
  const can  ={ x:IL+88, w:48, top:306, bot:472 };       // 128..176
  const fl   ={ cx:IL+88+24, base:306, tip:172, hw:35 }; // 152
  const sc   ={ x:IR-52, y0:560, y1:170, tmax:T_MAX };   // 340
  const bal  ={ cx:cx, y:492, w:190 };                   // 121..311
  const tube ={ a:[IL+88+24, 300], b:[IL+186, 300], c:[IL+186, 282],
                far:[IL+252, 282] };                     // far flame at 292
  return {cx, head, can, fl, sc, bal, tube,
          open:{cx:LW/2, cy:BOX[1]+126, s:50}};
})();

const RND=H.rng(570);
const JIT=Array.from({length:200},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const scY=(t)=>Q.sc.y0-(Q.sc.y0-Q.sc.y1)*H.clamp(t/Q.sc.tmax);

/* ===== THE FLAME =====================================================
   ONE outline, declared once. shell scales it; nothing else may draw a
   flame-shaped thing. A candle flame is never still, so the flicker is
   part of the outline and not an effect laid over it. */
function flamePts(m,o){
  o=o||{};
  const s=o.s===undefined?1:o.s;
  const base=Q.fl.base, tip=H.lerp(base,Q.fl.tip,s*(o.tipK||1));
  const hw=Q.fl.hw*s, pts=[];
  const lean=Math.sin(m*1.7)*1.6+Math.sin(m*4.3)*0.7;
  for(let i=0;i<=20;i++){
    const u=i/20, y=H.lerp(base,tip,u);
    const w=hw*Math.pow(Math.sin(Math.PI*u*0.86+0.22),0.55)*Math.pow(1-u,0.42);
    pts.push([Q.fl.cx+lean*u*u+w, y]);
  }
  for(let i=20;i>=0;i--){
    const u=i/20, y=H.lerp(base,tip,u);
    const w=hw*Math.pow(Math.sin(Math.PI*u*0.86+0.22),0.55)*Math.pow(1-u,0.42);
    pts.push([Q.fl.cx+lean*u*u-w, y]);
  }
  pts.push(pts[0]);
  return pts;
}
function flame(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  if(SCENE)SCENE.push({x:Q.fl.cx-Q.fl.hw-10,y:Q.fl.tip-10,
                       w:2*Q.fl.hw+20,h:(Q.fl.base-Q.fl.tip)+22,k:'flamebox'});
  B.save(); B.globalAlpha=k;
  /* the interior, row by row -- an outline alone reads as a leaf, and the
     glass pass eats a 2px line before it eats a filled shape */
  const P1=flamePts(m,{s:1}), n=(P1.length-1)/2;
  for(let i=1;i<n;i++){
    const R=P1[i], L=P1[2*n-i];
    const y=Math.round(R[1]);
    dline(y,Math.round(L[0]),Math.round(R[0]),
          H.rgba(H.mix(P.gold,P.ink,0.62)),H.rgba(H.mix(P.gold,P.ink,0.40)),0.62);
  }
  linePix(P1,H.rgba(H.mix(P.gold,P.ink,0.10)),2);
  if(o.shells){
    linePix(flamePts(m,{s:0.62,tipK:0.86}),H.rgba(H.mix(P.orange,P.ink,0.16)),2);
    linePix(flamePts(m,{s:0.30,tipK:0.70}),H.rgba(H.mix(P.cyan,P.ink,0.22)),2);
  }
  B.restore();
}
/* the three zones, NAMED BY WHAT IS IN THEM -- never by degrees, because
   no source read gives a measured dark-zone temperature. */
function shellLabels(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  const L=[['UNBURNT VAPOUR',Q.fl.base-58,P.cyan],
           ['GLOWING CARBON',Q.fl.base-92,P.gold],
           ['FINISHED BURNING',Q.fl.base-126,P.orange]];
  for(const [s,y,c] of L)
    px(s,Q.fl.cx+Q.fl.hw+12,y,14,H.rgba(H.mix(c,P.ink,0.22)),null,'"Silkscreen"');
  B.restore();
}

/* ===== THE CANDLE, THE POOL AND THE WICK ============================= */
function candle(m,o){
  o=o||{};
  const shrink=Math.round(44*H.clamp(o.burn||0));
  const top=Q.can.top+shrink;
  if(SCENE)SCENE.push({x:Q.can.x-8,y:Q.can.top-10,w:Q.can.w+16,
                       h:(Q.can.bot-Q.can.top)+20,k:'canbox'});
  rect(Q.can.x,top,Q.can.w,Q.can.bot-top,H.rgba(H.mix(P.bone,P.ink,0.56)));
  rect(Q.can.x,top,Q.can.w,2,H.rgba(H.mix(P.bone,P.ink,0.22)));
  /* the melted cup: a dish at the top, never the whole body */
  rect(Q.can.x+5,top+2,Q.can.w-10,7,H.rgba(H.mix(P.orange,P.ink,0.40)));
  /* THE WICK SURVIVES. It is drawn full length from the first frame and
     is never shortened -- that is half the piece's claim. */
  const wy=top-26;
  rect(Q.fl.cx-2,wy,4,(top+6)-wy,H.rgba(H.mix(P.earth,P.ink,0.34)));
  if(o.wet>0.01){
    const h=Math.round(((top+6)-wy)*H.clamp(o.wet));
    rect(Q.fl.cx-2,(top+6)-h,4,h,H.rgba(H.mix(P.orange,P.ink,0.22)));
  }
  return top;
}
/* the stream of vapour leaving the cup -- row 4, and it never stops */
function stream(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  for(let i=0;i<7;i++){
    const f=((m*0.6)+i/7)%1;
    const y=H.lerp(Q.can.top-2,Q.fl.base-66,f);
    const w=2+Math.round(3*(1-f));
    rect(Q.fl.cx-w/2+Math.sin((m+i)*2.1)*3,Math.round(y),w,2,
         H.rgba(H.mix(P.cyan,P.ink,0.30+0.45*f)));
  }
  B.restore();
}

/* ===== THE TEMPERATURE SCALE -- raised once, standing to the end ===== */
function tempScale(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const S=Q.sc;
  if(SCENE)SCENE.push({x:S.x-96,y:S.y1-18,w:112,h:(S.y0-S.y1)+32,k:'scalebox'});
  B.save(); B.globalAlpha=k;
  rect(S.x,S.y1,2,S.y0-S.y1,dimc(0.26));
  for(const [t,lab,c] of [[T_POOL,'85 C THE POOL',P.orange],
                          [T_BOIL,'350 C WAX BOILS',P.cyan],
                          [T_MAX,'1400 C MAX',P.gold]]){
    const y=Math.round(scY(t));
    rect(S.x-8,y,10,2,H.rgba(H.mix(c,P.ink,0.30)));
    px(lab,S.x-12,y-7,14,H.rgba(H.mix(c,P.ink,0.24)),'right','"Silkscreen"');
  }
  /* THE GAP IS THE ARGUMENT, so it is drawn as a gap and not inferred */
  if(o.gap) linePix([[S.x+6,scY(T_POOL)],[S.x+6,scY(T_BOIL)]],
                    H.rgba(H.mix(P.red,P.ink,0.26)),2);
  B.restore();
}
/* row 5: a thermometer in the pool whose column CLIMBS and then simmers.
   The number is drawn, not labelled -- the beat has no other event. */
function poolTherm(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const S=Q.sc, t=T_POOL*H.ease.inOut(H.clamp(o.rise||0));
  const sim=(o.rise>0.98)?Math.sin(m*5.1)*1.4+Math.sin(m*11.3)*0.6:0;
  B.save(); B.globalAlpha=k;
  const y=Math.round(scY(t)+sim);
  rect(S.x-3,y,8,S.y0-y,H.rgba(H.mix(P.orange,P.ink,0.34)));
  rect(S.x-4,y-2,10,3,H.rgba(P.orange));
  px(Math.round(t)+' C',S.x+10,y-7,14,H.rgba(H.mix(P.orange,P.ink,0.14)),
     null,'"Silkscreen"');
  B.restore();
}

/* ===== THE BALANCE -- it keeps counting after its own beat =========== */
function balance(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const Bl=Q.bal, mins=Math.max(0,(m-(o.t0||0))/2.4);
  const lost=mins*MLR_GMIN;
  if(SCENE)SCENE.push({x:Bl.cx-Bl.w/2-6,y:Bl.y-8,w:Bl.w+12,h:44,k:'balbox'});
  B.save(); B.globalAlpha=k;
  rect(Bl.cx-Bl.w/2,Bl.y,Bl.w,3,dimc(0.24));
  rect(Bl.cx-Bl.w/2+8,Bl.y+3,Bl.w-16,8,dimc(0.44));
  px('-'+lost.toFixed(2)+' G',Bl.cx,Bl.y+16,14,
     H.rgba(H.mix(P.green,P.ink,0.18)),'center','"Silkscreen"');
  B.restore();
}

/* ===== FARADAY'S TUBE, AND THE SECOND FLAME ========================== */
function faradayTube(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const Tb=Q.tube, ins=H.ease.inOut(H.clamp(o.in||0));
  if(SCENE)SCENE.push({x:Tb.a[0]-10,y:Tb.far[1]-54,
                       w:(Tb.far[0]+16)-(Tb.a[0]-10),h:92,k:'tubebox'});
  B.save(); B.globalAlpha=k;
  const ax=H.lerp(Tb.b[0],Tb.a[0],ins);
  const path=[[ax,Tb.a[1]],[Tb.b[0],Tb.b[1]],[Tb.c[0],Tb.c[1]],[Tb.far[0],Tb.far[1]]];
  linePix(path.map(p=>[p[0],p[1]-4]),dimc(0.30),2);
  linePix(path.map(p=>[p[0],p[1]+4]),dimc(0.30),2);
  /* the pale stream crossing the tube -- it never stops, not even once
     the far flame is lit. A steady state is two flows, not a photograph. */
  if(o.flow>0.01){
    const L=(Tb.b[0]-ax)+(Tb.a[1]-Tb.c[1])+(Tb.far[0]-Tb.c[0]);
    for(let i=0;i<5;i++){
      const f=((m*0.7)+i/5)%1, d=f*L;
      let x,y;
      if(d<Tb.b[0]-ax){ x=ax+d; y=Tb.a[1]; }
      else if(d<(Tb.b[0]-ax)+(Tb.a[1]-Tb.c[1])){ x=Tb.b[0]; y=Tb.b[1]-(d-(Tb.b[0]-ax)); }
      else { x=Tb.c[0]+(d-((Tb.b[0]-ax)+(Tb.a[1]-Tb.c[1]))); y=Tb.c[1]; }
      rect(Math.round(x)-1,Math.round(y)-1,3,3,
           H.rgba(H.mix(P.cyan,P.ink,0.20)));
    }
  }
  if(o.lit>0.01){
    B.save(); B.globalAlpha=k*H.clamp(o.lit);
    const fx=Tb.far[0]+8, fb=Tb.far[1], ft=fb-30;
    const pts=[];
    for(let i=0;i<=12;i++){ const u=i/12;
      const w=11*Math.pow(Math.sin(Math.PI*u*0.86+0.22),0.55)*Math.pow(1-u,0.42);
      pts.push([fx+w+Math.sin(m*2.4)*1.4*u*u, H.lerp(fb,ft,u)]); }
    for(let i=12;i>=0;i--){ const u=i/12;
      const w=11*Math.pow(Math.sin(Math.PI*u*0.86+0.22),0.55)*Math.pow(1-u,0.42);
      pts.push([fx-w+Math.sin(m*2.4)*1.4*u*u, H.lerp(fb,ft,u)]); }
    pts.push(pts[0]);
    linePix(pts,H.rgba(H.mix(P.gold,P.ink,0.16)),2);
    B.restore();
  }
  B.restore();
}
/* row 10: a STEADY STATE drawn as two flows that balance -- the power bar
   is refilled exactly as fast as it drains, so nothing stops. */
function steadyBars(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const x=IL+16, y=Q.sc.y0-8, w=112;
  if(SCENE)SCENE.push({x:x-6,y:y-58,w:w+12,h:92,k:'steadybox'});
  B.save(); B.globalAlpha=k;
  const wob=0.5+0.5*Math.sin(m*3.1);
  for(const [i,lab,c] of [[0,'MADE',P.cyan],[1,'BURNED',P.gold]]){
    const yy=y-30+i*28;
    rect(x,yy,w,8,H.rgba(H.mix(P.ink,c,0.14)));
    const f=0.82+0.10*(i?1-wob:wob);
    rect(x,yy,Math.round(w*f),8,H.rgba(H.mix(c,P.ink,0.40)));
    px(lab,x,yy-14,14,H.rgba(H.mix(c,P.ink,0.28)),null,'"Silkscreen"');
  }
  px(MLR_MGS.toFixed(2)+' MG/S  '+Math.round(POWER_W)+' W',x,y+14,14,
     H.rgba(H.mix(P.green,P.ink,0.18)),null,'"Silkscreen"');
  B.restore();
}

/* ===== THE SPECKS ====================================================
   Born in the bright zone, carried up, and eaten by the outer skin. From
   row 12 they never stop being made. */
function specks(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  for(let i=0;i<16;i++){
    const j=JIT[i], f=((m*0.42)+j[0])%1;
    const y=H.lerp(Q.fl.base-30,Q.fl.tip+8,f);
    const spread=(j[1]-0.5)*2*Q.fl.hw*0.52*(1-0.3*f);
    /* the outer skin finishes them off: past the eat line they go out */
    const gone=o.eat&&f>0.74;
    const s=1+Math.round(f*1.6);
    rect(Math.round(Q.fl.cx+spread)-s,Math.round(y)-s,2*s+1,2*s+1,
         H.rgba(H.mix(gone?P.ink:P.paper,P.ink,gone?0.70:0.10-0.0*f)));
  }
  B.restore();
}
/* row 13: ONE speck in a caliper, swelling from 25 to 60 as it is carried
   outward -- the beat argues its own number instead of printing it. */
function caliper(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const u=H.ease.inOut(H.clamp(o.out||0));
  const d=H.lerp(D_MID,D_EDGE,u);
  const cxp=Q.fl.cx+u*(Q.fl.hw*0.70), cyp=Q.fl.base-78;
  const r=Math.round(2+6*(d-D_MID)/(D_EDGE-D_MID));
  if(SCENE)SCENE.push({x:cxp-34,y:cyp-30,w:92,h:56,k:'calbox'});
  B.save(); B.globalAlpha=k;
  rect(cxp-r-1,cyp-r-1,2*r+3,2*r+3,H.rgba(H.mix(H.mix(P.gold,P.paper,0.3+0.6*u),P.ink,0.10)));
  linePix([[cxp-r-7,cyp-r-7],[cxp-r-7,cyp+r+7]],H.rgba(H.mix(P.green,P.ink,0.22)),2);
  linePix([[cxp+r+7,cyp-r-7],[cxp+r+7,cyp+r+7]],H.rgba(H.mix(P.green,P.ink,0.22)),2);
  px(Math.round(d)+' NM',cxp+r+12,cyp-7,14,
     H.rgba(H.mix(P.green,P.ink,0.16)),null,'"Silkscreen"');
  B.restore();
}
/* row 15: the control. A chip of something that CANNOT burn, taken to the
   same mark on the same scale -- which is the whole of "nothing here
   chose that colour". */
function control(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const u=H.ease.inOut(H.clamp(o.drop||0));
  const y=Math.round(H.lerp(Q.sc.y1-6,scY(T_MAX*0.92),u));
  if(SCENE)SCENE.push({x:Q.sc.x-80,y:y-22,w:96,h:40,k:'ctrlbox'});
  B.save(); B.globalAlpha=k;
  const c=H.mix(H.mix(P.bone,P.ink,0.50),P.gold,u*0.86);
  rect(Q.sc.x-16,y-5,12,11,H.rgba(c));
  if(u>0.72) px('NOT FUEL',Q.sc.x-22,y-7,14,
     H.rgba(H.mix(u>0.8?P.gold:P.bone,P.ink,0.24)),'right','"Silkscreen"');
  B.restore();
}

/* ===== THE COLD OPEN ================================================= */
function COLDOPEN(UU,gag){
  /* U IS THE HELPER BUNDLE, NOT A NUMBER (see _xhead.js). Arithmetic on
     it is NaN, rect() floors NaN to zero, and the object is drawn flat
     against the top edge or not at all. The progress comes from mp. */
  const U=UU.mp(0.30, VO[0].z+0.10);
  const o=Q.open;
  const base=o.cy+54, tip=H.lerp(base,o.cy-18,H.ease.out(H.clamp(U*1.5)));
  if(SCENE)SCENE.push({x:o.cx-44,y:tip-14,w:88,h:(base-tip)+58,k:'hookbox'});
  rect(o.cx-20,base+4,40,52,H.rgba(H.mix(P.bone,P.ink,0.56)));
  rect(o.cx-2,base-16,4,22,H.rgba(H.mix(P.earth,P.ink,0.34)));
  const pts=[];
  for(let i=0;i<=14;i++){ const u=i/14;
    const w=22*Math.pow(Math.sin(Math.PI*Math.min(0.999,u*0.92+0.04)),0.62)*(1-0.22*u);
    pts.push([o.cx+w+Math.sin(UU.M*4+u)*1.6*u*u, H.lerp(base,tip,u)]); }
  for(let i=14;i>=0;i--){ const u=i/14;
    const w=22*Math.pow(Math.sin(Math.PI*Math.min(0.999,u*0.92+0.04)),0.62)*(1-0.22*u);
    pts.push([o.cx-w+Math.sin(UU.M*4+u)*1.6*u*u, H.lerp(base,tip,u)]); }
  pts.push(pts[0]);
  linePix(pts,H.rgba(H.mix(P.gold,P.ink,0.16)),2);
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=15;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  S.push({n:16, x:BOX[0]+56, y:BOX[1]+16, s:14});
  return S; })();
/* THE POINTER, twice: row 1, where the claim is about a thing that is
   STILL THERE (an absence of damage, which nothing else can show), and
   row 14, where the argument is that the chip and the flame land on the
   SAME mark -- a comparison the eye has to be walked across. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[1].t[3]-0.25).toFixed(3), t1:+(VO[1].t[3]+1.05).toFixed(3),
          a:[Q.fl.cx, Q.can.top-30],
          b:[Q.fl.cx, Q.can.top+6], r:PARK});
  A.push({t0:+(VO[14].t[6]-0.25).toFixed(3), t1:+(VO[14].t[6]+1.05).toFixed(3),
          a:[Math.round(Q.fl.cx+Q.fl.hw+8), Math.round(scY(T_MAX*0.92))],
          b:[Math.round(Q.sc.x-10), Math.round(scY(T_MAX*0.92))], r:PARK});
  return A;
})();

const CAPS=[['THE WICK SURVIVES.',1,14],
            ['-'+MLR_GMIN.toFixed(2)+' G EVERY MINUTE.',2,10],
            ['SOMETHING LEAVES THE CUP.',3,10],
            ['POOL '+T_POOL+' C. WAX BOILS AT '+T_BOIL+'.',4,15],
            ['CAPILLARY LIFT, UP THE BRAID.',5,13],
            ['WHAT BURNS IS A GAS.',6,16],
            ['A TUBE INTO THE DARK MIDDLE.',7,12],
            ['IT LIGHTS SOMEWHERE ELSE.',8,11],
            [MLR_MGS.toFixed(2)+' MG/S, '+Math.round(POWER_W)+' W.',9,16],
            ['THE LIGHT IS A DIFFERENT QUESTION.',10,10],
            ['HEAT CRACKS IT INTO CARBON.',11,14],
            [D_MID+' NM INSIDE, '+D_EDGE+' AT THE EDGE.',12,9],
            ['NOT BURNING. JUST HOT.',13,12],
            ['PUT ANYTHING IN: SAME COLOUR.',14,12],
            ['THE OUTER SKIN EATS THEM.',15,15],
            ['UP A STRING, OUT AS GAS.',16,16]];
const BOOSTS=[[1,14,1.52,0.38],[2,10,1.50,0.36],[4,15,1.56,0.42],
              [6,16,1.54,0.40],[8,11,1.52,0.38],[9,16,1.48,0.34],
              [10,10,1.58,0.44],[12,9,1.50,0.36],[14,12,1.54,0.40],
              [16,16,1.50,0.36]];
const BEATLABEL=(T)=>
    T<BEAT.WATCH.sc   ? 'ONE FLAME'
  : T<BEAT.LEAVES.sc  ? 'THE WICK SURVIVES'
  : T<BEAT.WICK.sc    ? T_POOL+' C, NOT '+T_BOIL
  : T<BEAT.TUBE.sc    ? 'IT BECOMES A GAS'
  : T<BEAT.SHELLS.sc  ? 'FARADAYS TUBE'
  : T<BEAT.SPECK.sc   ? 'THREE ZONES'
  : T<BEAT.CONTROL.sc ? D_MID+'-'+D_EDGE+' NM'
  : T<BEAT.SMOKE.sc   ? 'NOT THE MATERIAL'
  : T<BEAT.END.sc     ? 'NO SMOKE' : 'UP A STRING';
const WINNAME='candle';
const MUSIC=[62,[130.81,164.81,196.00,174.61,164.81,146.83,130.81,123.47]];
function SCORE_EVENTS(add,w){
  add(BEAT.WATCH.sc+0.2,'click');
  add(w(1,4),'tag',1);                       // the flame never touches it
  add(w(2,6),'buzz',1);                      // the balance counting down
  add(w(3,6),'open');                        // the stream lifts
  add(w(4,0),'draw');                        // the column climbs
  add(w(4,8),'knock');                       // the boiling band, four up
  add(w(5,1),'mos');                         // capillary lift
  add(w(6,4),'zap');                         // it stops being liquid
  add(w(7,3),'draw');                        // the tube goes in
  add(w(8,0),'snap');                        // the far flame lights
  add(w(9,6),'tag',2);                       // the steady state
  add(w(10,4),'crack');                      // the seam
  for(let i=0;i<10;i++) add(VO[11].t[6]+i*0.09,'blip',i%8);   // specks born
  add(w(12,3),'click');                      // the caliper closes
  add(w(13,4),'zap');                        // hot things glow
  add(w(14,6),'sub');                        // the control lands
  for(let i=0;i<8;i++) add(VO[15].t[4]+i*0.11,'blip',4+i%4);  // eaten
  add(BEAT.END.sc,'mos');
}
/* ===== THE SHARED EXPLAINER SHELL, part 1 of 2 =====
   Every piece in this library opened with the same ~150 lines: the typing
   helpers, the caption stack, the boost table, the cold-open frame, the
   program window and the clip. Thirty-one copies of it drifted exactly the
   way honey and halloumi drifted before cathode-lib existed, which is the
   argument this file is the answer to.

   The piece supplies, from _body.js:
     COLDOPEN(U,gag)   draw the desktop object and its gag. The card, the
                       press and the myth stamp are HERE, not there.
     CAPS              [[text, sentence, word], ...] -- abridged clauses
     BOOSTS            [[sentence, word, amount, seconds], ...]
     BEATLABEL(T)      the status bar's middle segment
     WINNAME           the program window's title, through winTitle()
   ...and the beat bodies, in _beats.js, which is spliced in between this
   file and _xtail.js so it shares this function's scope.                 */
function explainer(ctx,W2,Hh,t){
  const T=Math.floor(t*12)/12, M=t;
  const mp=(a,b)=>H.clamp((M-a)/(b-a));
  const wordAt=(n,i)=>VO[n].t[i];
  const after=(n,i)=>t>=VO[n].t[i];
  const said=(n,a,b)=>{const v=VO[n];const lo=a||0,hi=(b===undefined?v.w.length:b);
    let o=[];for(let i=lo;i<hi;i++) if(t>=v.t[i]) o.push(v.w[i]);return o.join(' ');};
  let CARET=null;
  const typeLine=(n,x,y,size,col,shadow,font,a,b)=>{
    const str=said(n,a,b); const v=VO[n];
    const lo=a||0, hi=(b===undefined?v.w.length:b);
    const live=t>=v.t[lo]&&t<=v.z+0.25;
    const w=str?(shadow?pxShadow(str,x,y,size,col,shadow,null,font):px(str,x,y,size,col,null,font)):0;
    if(live) CARET={x:x+w+Math.round(size*0.35),y:y,h:size,col:col};
    return w;};
  const typeWrap=(n,x,y,size,col,shadow,font,perLine)=>{
    const ws=VO[n].w, lim=perLine||CAPCH;
    const rows=[]; let cur=[], len=0;
    ws.forEach((wd,i)=>{ if(len+wd.length+1>lim&&cur.length){rows.push(cur);cur=[];len=0;}
                         cur.push(i); len+=wd.length+1; });
    if(cur.length)rows.push(cur);
    rows.forEach((rw,k)=>
      typeLine(n,x,y+k*Math.round(size*1.5),size,col,shadow,font,rw[0],rw[rw.length-1]+1));
  };
  const capLine=(str,n,i,x,y,size,col,shadow,font,span)=>{
    if(!after(n,i)) return 0;
    const t0=VO[n].t[i], t1=t0+(span||Math.max(0.45,str.length*0.042));
    const cut=str.slice(0,Math.max(1,Math.round(H.clamp((t-t0)/(t1-t0))*str.length)));
    const w=shadow?pxShadow(cut,x,y,size,col,shadow,null,font):px(cut,x,y,size,col,null,font);
    if(t<t1+0.30) CARET={x:x+w+Math.round(size*0.35),y:y,h:size,col:col};
    return w;};
  /* The one line that centres a measured string. px(...,'center') centres the
     ADVANCE width, which is what you want; this exists so a caller that needs
     the x can have it without measuring twice. */
  const mid=(str,size,font)=>Math.round(LW/2-glyph(str,size,font||'"Silkscreen"').w/2);
  const CLICK=VO[VO.length-1].z+0.52, SHUT=CLICK+0.15;
  const LASTV=VO.length-1;

  /* ===== THE TAKEAWAY STACK -- abridged clauses, never the sentence.
     Three at a time, each typing in under the one before it and staying, the
     oldest dimming off the top, so a viewer who looks up mid-piece can see
     what has been established and a muted viewer has a running summary. ==== */
  const capStack=()=>{
    if(after(LASTV,0)) return;
    const fired=CAPS.filter(c=>after(c[1],c[2]));
    if(!fired.length) return;
    const show=fired.slice(-3);
    show.forEach((c,k)=>{
      const newest=(k===show.length-1), age=show.length-1-k;
      const y=CAPY+k*26;
      const col=newest?P.gold:H.mix(P.gold,P.ink,0.34+age*0.16);
      if(newest) capLine('· '+c[0],c[1],c[2],PX+26,y,CAPSZ,H.rgba(col),null,
                         '"VT323"',Math.max(0.5,c[0].length*0.040));
      else       px('· '+c[0],PX+26,y,CAPSZ,H.rgba(col),null,'"VT323"');
    });
  };

  let boost=1;
  for(const b of BOOSTS){ const t0=wordAt(b[0],b[1]);
    if(t>t0&&t<t0+(b[3]||0.32)) boost=b[2]; }

  const U={T:T,M:M,t:t,mp:mp,wordAt:wordAt,after:after,said:said,
           typeLine:typeLine,typeWrap:typeWrap,capLine:capLine,mid:mid,
           caret:(c)=>{CARET=c;}};
  const O=Q.open;
  const okT=VO[0].z+0.52;
  const FIRST=Object.keys(BEAT)[PIECE.part?2:1];
  const dlgOut=BEAT[FIRST].sc-0.30;
  const gag=H.clamp((M-(okT+0.72))/Math.max(0.001,(dlgOut-0.14)-(okT+0.72)));
  deskSky(T,O.ground);

  /* --- THE COLD OPEN. The object is already there, on the ground line, with
     the card above it; OK is pressed and the card closes on the press; half a
     second of nothing; then the object does its one trick. A SERIES PART has
     no card of its own -- its card asks the series question, and partCard()
     draws it LAST of the cold open, because a Win95 window is in front of the
     desktop, always. --- */
  if(T<dlgOut){
    if(!PIECE.part) mythStamp(t);
    COLDOPEN(U,gag);
    if(PIECE.part) partCard(T,M,t);
    else if(T<dlgOut-0.02&&M<okT+0.30){
      const rr=winFrame(DLG[0],DLG[1],DLG[2],DLG[3],'Good To Know Tho',true);
      winIcon(rr.x+10,rr.y+11,'?');
      INCHROME=true;
      typeWrap(0,rr.x+52,rr.y+14,16,'#000',null,'"Silkscreen"',24);
      button(rr.x+rr.w/2-32,rr.y+rr.h-28,64,20,'OK',M>=okT);
      INCHROME=false;
    }
  }

  if(T>=dlgOut&&T<SHUT){
    const done=T>=BEAT.END.sc;
    /* The program window's title bar is the STRAND badge (v4.21) -- the same
       slot a series part puts its series question in. */
    const r=winFrame(8,8,PW+8,PH+34,
                     PIECE.part?PIECE.part.series:winTitle(WINNAME),!done);
    const CX=r.x,CY=r.y,CWd=r.w,CHd=r.h-18;
    rect(CX,CY,CWd,CHd,P.ink);bevel(CX,CY,CWd,CHd,'field');
    statusBar(r,T,BEATLABEL(T));
    B.save();B.beginPath();B.rect(CX+2,CY+2,CWd-4,CHd-4);B.clip();
    const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
    const HEAD=(s)=>px(s,Q.cx,Q.head,16,dim(0.16),'center','"Silkscreen"');
    /* A CAPTION BELONGS TO ITS INSTRUMENT. These place from the live
       geometry of the thing they talk about, never from a constant. */
    const FLAMENOTE=(s,col)=>px(s,IL+4,Q.fl.tip-34,14,col||dim(0.26),
                                null,'"Silkscreen"');
    /* below the balance, which is the last thing in that column -- the
       candle's foot already carries the balance's own readout */
    const CANNOTE=(s,col)=>px(s,IL+4,Q.can.bot+4,14,col||dim(0.26),
                              null,'"Silkscreen"');
    /* measured: the note is 122px wide and the gap between the flame's right
       edge and the small flame is 100px, so it cannot sit beside the tube at
       all. Above the flame tip is clear from the headline down. */
    const TUBENOTE=(s,col)=>px(s,Q.tube.c[0],IT+70,14,col||dim(0.26),
                               'center','"Silkscreen"');

    /* ===== THE DRIVING VARIABLES =======================================
       Two. Where the fuel is, and how hot the thing being looked at is.
       Everything on screen is one of those read somewhere. */

    /* the candle shortens for the whole piece -- it is the free running
       motion the four demonstration beats are staged on top of */
    const burnAt=(m)=>H.clamp((m-BEAT.WATCH.sc)/((BEAT.END.sc+8)-BEAT.WATCH.sc));
    /* the wetted length of the braid: capillary lift, creeping, and once
       it reaches the tip it STAYS there -- the wick is a pipe, not fuel */
    const wetAt=(m)=>m<BEAT.WICK.sc?0:H.ease.inOut(mp(VO[5].t[1],VO[5].t[11]));
    const scaleK=(m)=>H.ease.inOut(H.clamp((m-(VO[4].t[0]-0.4))/1.2));
    const flameK=(m)=>H.clamp((m-(BEAT.WATCH.sc-1.0))/1.2);

    /* ===== THE ONE DIAGRAM =============================================
       One flame, one candle, one scale -- and from row 5 the scale never
       comes down again. The balance keeps counting after its own beat. */
    const FRAME=(o)=>{
      o=o||{};
      candle(M,{burn:burnAt(M), wet:wetAt(M)});
      flame(M,{k:flameK(M), shells:o.shells});
      if(T>=BEAT.WATCH.sc) balance(M,{t0:BEAT.WATCH.sc});
      if(T>=VO[4].t[0]-0.4){
        tempScale(M,{k:scaleK(M), gap:o.gap});
        poolTherm(M,{k:scaleK(M), rise:mp(VO[4].t[0],VO[4].t[5])});
      }
      if(T>=BEAT.LEAVES.sc) stream(M,{k:mp(VO[3].t[0],VO[3].t[6])});
      if(T>=BEAT.TUBE.sc)
        faradayTube(M,{k:mp(VO[7].t[0],VO[7].t[5]),
                       in:mp(VO[7].t[3],VO[7].t[9]),
                       flow:T>=VO[7].t[8]?1:0,
                       lit:T>=VO[8].t[0]?mp(VO[8].t[0],VO[8].t[4]):0});
      if(T>=VO[11].t[6]) specks(M,{k:mp(VO[11].t[6],VO[11].t[12]), eat:o.eat});
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ WATCH -- the candle as a MEASURED object. Both halves
       of the folk answer die here: the wick survives and the flame never
       touches the wax. ============================================== */
    if(T>=BEAT.WATCH.sc&&T<BEAT.LEAVES.sc){
      HEAD(after(2,0)?'A TENTH OF A GRAM A MINUTE':'THE WICK SURVIVES');
      FRAME();
      if(after(1,4)) FLAMENOTE('IT NEVER TOUCHES THE WAX',
                               H.rgba(H.mix(P.cyan,P.ink,0.22)));
      if(after(2,6)) CANNOTE('SO SOMETHING IS LEAVING',
                             H.rgba(H.mix(P.green,P.ink,0.20)));
    }

    /* ============ LEAVES -- the stream, and the scale raised behind it.
       Row 5 has no event of its own, so the number is DRAWN: the column
       climbs from cold, settles at eighty five and simmers there, with
       the boiling band cut in four times higher. ==================== */
    if(T>=BEAT.LEAVES.sc&&T<BEAT.WICK.sc){
      HEAD(after(4,0)?'NOWHERE NEAR BOILING':'SOMETHING IS CLIMBING');
      FRAME({gap:after(4,6)});
      if(after(4,8)) px('x4',Q.sc.x+12,Math.round((scY(T_POOL)+scY(T_BOIL))/2)-16,
                        32,H.rgba(P.red),null,'"Silkscreen"');
    }

    /* ============ WICK -- capillary lift, and the place where the
       liquid stops being liquid. The braid wets upward fibre by fibre
       and the break into gas runs at the tip for the whole of row 7. */
    if(T>=BEAT.WICK.sc&&T<BEAT.TUBE.sc){
      HEAD(after(6,0)?'IT STOPS BEING LIQUID':'UP INTO THE ONE HOT PLACE');
      FRAME();
      if(after(6,4)) FLAMENOTE('A GAS, MADE A MOMENT BEFORE',
                               H.rgba(H.mix(P.cyan,P.ink,0.18)));
    }

    /* ============ TUBE -- the proof. Unburnt fuel drawn out of the dark
       middle and lit across the bench. Row 10 is a STEADY STATE: the
       stream keeps crossing, both flames keep burning, and the bars are
       refilled exactly as fast as they drain. ====================== */
    if(T>=BEAT.TUBE.sc&&T<BEAT.SHELLS.sc){
      HEAD(after(9,0)?'MADE AS FAST AS IT BURNS'
          :after(8,0)?'THE SAME CANDLE, SOMEWHERE ELSE'
                     :'A TUBE INTO THE DARK MIDDLE');
      FRAME();
      if(after(8,3)) TUBENOTE('UNBURNT FUEL',H.rgba(H.mix(P.cyan,P.ink,0.20)));
      steadyBars(M,{k:after(9,0)?mp(VO[9].t[0],VO[9].t[6]):0});
    }

    /* ============ SHELLS -- the seam. The light is a different question,
       and the flame from row 1 opens into three zones NAMED BY WHAT IS
       IN THEM. No degrees: no source read gives a dark-zone temperature.
    */
    if(T>=BEAT.SHELLS.sc&&T<BEAT.SPECK.sc){
      HEAD(after(11,0)?'CRACKED INTO SOLID CARBON':'NOW LOOK AT THE LIGHT');
      FRAME({shells:true});
      shellLabels(M,{k:mp(VO[10].t[4],VO[10].t[9])});
    }

    /* ============ SPECK -- incandescence, measured on the scale the
       first half already built. Row 13's number is argued: one speck in
       a caliper swelling from twenty five to sixty as it goes outward. */
    if(T>=BEAT.SPECK.sc&&T<BEAT.CONTROL.sc){
      HEAD(after(13,0)?'NOT BURNING -- JUST HOT':'TWENTY FIVE, THEN SIXTY');
      FRAME({shells:true});
      caliper(M,{k:mp(VO[12].t[0],VO[12].t[3]),
                 out:H.ease.inOut(mp(VO[12].t[3],VO[12].t[8]))});
      if(after(13,4)) FLAMENOTE('HOT THINGS GLOW',
                                H.rgba(H.mix(P.gold,P.ink,0.14)));
    }

    /* ============ CONTROL -- the chip that cannot burn, taken to the
       same mark on the same scale. This is where the piece refuses to be
       #009 or #044: the temperature sets the light, the material does
       not get a say. ============================================== */
    if(T>=BEAT.CONTROL.sc&&T<BEAT.SMOKE.sc){
      HEAD('NOTHING CHOSE THAT COLOUR');
      FRAME({shells:true});
      control(M,{k:mp(VO[14].t[0],VO[14].t[3]),
                 drop:mp(VO[14].t[3],VO[14].t[10])});
    }

    /* ============ SMOKE -- the outer skin eats its own specks, which is
       why a steady candle does not visibly smoke. The best honest motion
       in the second half: they are consumed one by one, continuously. */
    if(T>=BEAT.SMOKE.sc&&T<BEAT.END.sc){
      HEAD('THE OUTER SKIN FINISHES THEM');
      FRAME({shells:true, eat:true});
      if(after(15,6)) FLAMENOTE('SO: NO SMOKE',
                                H.rgba(H.mix(P.green,P.ink,0.18)));
    }

    /* ============ END -- the shortened candle, the undamaged wick, and
       the far flame still burning on gas that came up a piece of string.
    */
    if(T>=BEAT.END.sc){
      HEAD('AND THE STRING IS STILL THERE');
      FRAME({shells:true, eat:true});
      if(after(16,8)) CANNOTE('SHORTER. THE WICK IS NOT.',
                              H.rgba(H.mix(P.green,P.ink,0.18)));
    }
    capStack();
    B.restore();
  }
  endCard(T,M,SHUT,'it is now safe to','close this window.');

  /* --- the pointer. Hold, then move: sit still and make one decisive move in
     the last 0.55s before it is needed, rather than drifting across the middle
     of the diagram for the whole gap. A resting hand drifts +/-1px on two slow
     out-of-phase sines, because a frozen bitmap is not a hand. --- */
  const K2=PTRACK, APPROACH=0.70;
  let cx=K2[0].x, cy=K2[0].y, still=true;
  for(let i=0;i<K2.length;i++){
    if(M<K2[i].t){ cx=K2[Math.max(0,i-1)].x; cy=K2[Math.max(0,i-1)].y; break; }
    if(i===K2.length-1){ cx=K2[i].x; cy=K2[i].y; break; }
    if(M>=K2[i+1].t) continue;
    const seg=K2[i+1].t-K2[i].t;
    if(K2[i+1].d){ still=false;
      const e=H.ease.inOut(H.clamp((M-K2[i].t)/Math.max(0.001,seg)));
      cx=Math.round(H.lerp(K2[i].x,K2[i+1].x,e)); cy=Math.round(H.lerp(K2[i].y,K2[i+1].y,e));
    } else {
      const go=K2[i+1].t-Math.min(APPROACH,seg);
      if(M<=go){ cx=K2[i].x; cy=K2[i].y; }
      else { still=false;
        const e=H.ease.inOut(H.clamp((M-go)/Math.max(0.001,K2[i+1].t-go)));
        cx=Math.round(H.lerp(K2[i].x,K2[i+1].x,e)); cy=Math.round(H.lerp(K2[i].y,K2[i+1].y,e)); }
    }
    break;
  }
  if(still){ cx+=Math.round(Math.sin(M*1.07)); cy+=Math.round(Math.sin(M*0.73+1.3)); }
  window.pointerPos=()=>({x:cx,y:cy,caret:!!CARET});
  if(!CARET){ const S=SESSION_SPANS.find(q=>M>=q.a&&M<=q.z);
    if(S) CARET={x:S.x,y:S.y,h:S.s,col:'#ffffff'}; }
  if(CARET){ const d=M-Math.floor(M);
    if(d<0.55){ B.fillStyle=CARET.col; B.fillRect(CARET.x,CARET.y,2,CARET.h); } }

  ctx.imageSmoothingEnabled=false;
  ctx.clearRect(0,0,W2,Hh);
  ctx.drawImage(BUF,0,0,LW,LH,0,0,W2,Hh);
  glass(ctx,W2,Hh,t,boost);
}

/* ===== THE SCORE_EVENTS =====
   Every key is from the closed bank -- click snap open blip knock tag draw zap
   mos crack crumble splash sub buzz moo note bass. An invented name is simply
   a beat with no sound on it: both players wrap each event in try/catch, so
   the ONLY signal is the render printing "(1 failed)", and a render that
   prints anything but "(0 failed)" does not ship (v4.20).

   The piece supplies SCORE_EVENTS(add,w) for its own events, and MUSIC = [bpm, [the
   figure, in Hz]]. */
function buildScore(){
  const E=[],add=(t,k,n)=>E.push({t:+t.toFixed(3),k,n});
  const w=(n,i)=>VO[n].t[i];
  const LAST=VO.length-1;
  const FIRST=Object.keys(BEAT)[PIECE.part?2:1];
  add(0.05,'open');
  PTRACK.forEach(q=>{ if(q.c) add(q.t,'click'); });
  RINGS.forEach(q=>add(q.t,'click'));
  add(BEAT[FIRST].sc-0.35,'open'); add(BEAT.END.sc-0.30,'open');
  add(VO[LAST].z+0.30,'snap'); add(VO[LAST].z+0.52,'click'); add(VO[LAST].z+0.67,'open');
  // a print blip on every word of every sentence that carries a caption
  [...new Set(CAPS.map(c=>c[1]))].forEach(n=>VO[n].t.forEach((tt,i)=>add(tt,'blip',i)));
  add(VO[0].z+0.52,'snap');
  SCORE_EVENTS(add,w);
  for(const k in BEAT) if(BEAT[k].sc>0) add(BEAT[k].sc,'mos');
  const E8=30/MUSIC[0], FIG=MUSIC[1];
  for(let i=0,tt=BEAT[FIRST].sc;tt<VO[VO.length-2].t[0];i++,tt+=E8){
    add(tt,'note',FIG[i%FIG.length]*((i%16)<8?1:1.5));
    if(i%8===0) add(tt,'bass',FIG[0]/2);
  }
  E.sort((a,b)=>a.t-b.t); return E;
}
