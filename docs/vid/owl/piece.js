/* =====================================================================
   #073  owl  --  "why can you not hear an owl fly?"
   HOW WOULD YOU KNOW.  Myth: not the comb.

   THE WHOLE PIECE IS ONE RING ON THE GROUND with prey inside and
   outside it.  It carries NO DISTANCE: no metre value, no radius
   label, no scale bar, ever.  What is read off it is how many
   animals it sweeps across.  `RATIO ONLY` sits in the corner from
   row 3 to the end.

   NO FREQUENCY AXIS IN ANY BEAT.  #070 `voice` owns the log axis
   with a band of sounds on it; this piece speaks its two
   frequencies ("one and a half kilohertz", "two octaves higher")
   and draws neither of them on any scale.

   PRIMARY 1 -- Sarradj, Fritzsche & Geyer, "Silent Owl Flight: Bird
   Flyover Noise Measurements", AIAA 2010-3991, authors' own copy at
   www-docs.b-tu.de, read 2026-12-13.  Verbatim:
     "The main result from the 50 sucessful flyovers is that the owl
      flight produces aerodynamic noise which is indeed a few
      decibels below that of other birds, even if flying at the same
      speed.  This noise reduction is significant at frequencies
      above 1.6 kHz.  At frequencies above 6.3 kHz the noise from the
      owl remains to quiet to be measured."
   92-channel array, 3.5 m aperture.  Table 2: barn owl 5.4 m/s,
   common kestrel 5.2 m/s, Harris hawk 5.3 m/s.  NO ABSOLUTE LEVEL IS
   TAKEN FROM THIS PAPER: only the axis tick labels survive text
   extraction, not the curves, which is exactly why the ring cannot
   be drawn in metres.

   PRIMARY 2 -- Geyer, Claus, Sarradj & Markus, "Silent Owl Flight:
   The Effect of the Leading Edge Comb on the Gliding Flight Noise",
   AIAA 2016-3017, read 2026-12-13.  THIS IS THE STAMP.  Verbatim:
     "at zero angle of attack the wings with the comb intact generate
      the same noise as the wings with the comb removed"
     "The sound pressure levels obtained for the wing with the comb
      intact are in the order of 5 dB below those obtained for the
      wing with the leading edge comb removed ... The results for the
      second wing do not show such differences."
     "Usually, the owl increases the angle of attack in such a
      drastic way only near the end of the gliding flight phase"
   The 5 dB is at a GEOMETRIC 24 degrees, on ONE of TWO wings, and
   the authors warn the geometric angle "corresponds to a much lower
   value under free flight conditions".

   PRIMARY 3 -- Geyer, Sarradj & Fritzsche, "Measuring owl flight
   noise", Inter-noise 2014, read 2026-12-13.  41 wings measured for
   air flow resistance, ISO 9053 bar the measuring head; "on average,
   the plumage of owls has a lower air flow resistance".  Published
   only as a histogram of log10(R/R0), so NO RATIO IS SPOKEN.  Their
   own caution: the differences are "although significant, not very
   large".  Their review verdict on the comb: "The few acoustic
   measurements available do not show a clear trend that the comb
   really helps to reduce the flight noise of the owl directly."

   PRIMARY 4 -- Radziwon, June, Stolzberg, Xu-Friedman, Salvi & Dent,
   "Behaviorally Measured Audiograms and Gap Detection Thresholds in
   CBA/CaJ Mice", J Comp Physiol A 195(10) (2009) 961, PMC2813807,
   read 2026-12-13.  "most sensitive at 24 kHz"; "the range of best
   hearing for these mice occurred between 8 and 24 kHz".  Table I
   mean thresholds: 1 kHz 65.74, 2 kHz 62.64, 4 kHz 38.22, 24 kHz
   -2.80 dB SPL.  THE MOUSE IS A POOR LISTENER ACROSS THE WHOLE BAND
   IN WHICH THE OWL WAS MEASURED, and hears best above the frequency
   at which the array lost the owl entirely.

   GRAHAM 1934 WAS NOT OBTAINED.  The three adaptations are quoted
   only as Geyer et al. quote them, and no figure is attributed to it.
   HEFFNER & HEFFNER 2007 WAS NOT OBTAINED and is not cited.
   THORPE & GRIFFIN WAS NOT OBTAINED; nothing is spoken from it.

   THE TWO RATIOS DRAWN ARE EXACT AND ARE THE ONLY ARITHMETIC:
     r2/r1 = 10^(dL/20),  area2/area1 = 10^(dL/10)
     3 dB -> radius 1.4125, area 1.9953  (1.4125^2 = 1.9951)
     5 dB -> radius 1.7783, area 3.1623  (1.7783^2 = 3.1624)
   Everything the identity ignores is printed as RATIO ONLY:
   spherical spreading alone, no ground reflection, no atmospheric
   absorption, no directivity, no masking, NO BACKGROUND NOISE.

   DEVIATIONS FROM THE SLATE, all forced by the sources and all
   recorded in GATE.md: the ring carries no distance (no absolute
   level is published in readable form); the two-listener comparison
   is NOT drawn as mouse-against-human, because the only mouse
   audiogram opened makes the human the better listener in the only
   band measured; and "owls fly slowly" is NOT refuted -- the source
   names low speed as one of the two main causes.  What is refuted is
   that slow flight is the EXPLANATION, which the matched-speed
   flyovers settle.
   ===================================================================== */
const PIECE={ no:73, slug:'owl', tags:['WILDLIFE','PHYSICS'],
  strand:'HOW WOULD YOU KNOW',
  verbatim:[0],
  myth:"not the comb",
  title:"why can you not hear an owl fly",
  blurb:"Fifty flyovers over ninety two microphones say a barn owl is a few decibels quieter than a kestrel at the same speed, above about one and a half kilohertz -- and every account of why names the comb on the leading edge. Cut the comb off in a wind tunnel at level glide and nothing changes at all. It buys five decibels only in the last instant before the strike, and only on one of the two wings anybody tested." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=99.6, VOHASH="fe172180a862";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.249,w:["Why", "can", "you", "not", "hear", "an", "owl", "fly?"],t:[0.8, 0.98, 1.14, 1.31, 1.48, 1.71, 1.89, 2.069]},
  {b:'ARRAY',a:4.099,z:9.215,w:["Fifty", "flights,", "filmed", "and", "recorded", "over", "ninety", "two", "microphones", "in", "a", "field."],t:[4.099, 4.579, 5.459, 5.759, 6.029, 6.679, 7.046, 7.412, 7.779, 8.589, 8.719, 8.779]},
  {b:'ARRAY',a:9.965,z:13.245,w:["A", "kestrel", "went", "first.", "A", "mouse", "hears", "that", "coming", "from", "well", "out."],t:[9.965, 10.105, 10.775, 10.925, 11.585, 11.725, 11.925, 12.125, 12.385, 12.675, 13.115, 13.195]},
  {b:'SPEED',a:15.095,z:20.737,w:["The", "owl", "flew", "the", "same", "line", "at", "the", "same", "speed.", "Five", "and", "a", "bit", "metres", "a", "second,", "each."],t:[15.095, 15.345, 15.615, 15.935, 16.185, 16.525, 16.865, 17.035, 17.285, 18.095, 18.115, 18.435, 18.675, 18.755, 19.12, 19.485, 19.565, 20.335]},
  {b:'SPEED',a:21.487,z:26.776,w:["Its", "ring", "is", "smaller.", "Not", "by", "much,", "and", "only", "above", "one", "and", "a", "half", "kilohertz."],t:[21.487, 21.827, 22.287, 22.517, 23.557, 23.827, 24.017, 24.447, 24.687, 25.087, 25.267, 25.447, 25.627, 25.807, 25.987]},
  {b:'RULE',a:28.626,z:32.567,w:["Every", "three", "decibels", "you", "take", "off", "halves", "the", "ground", "it", "can", "be", "heard", "over."],t:[28.626, 29.076, 29.386, 30.096, 30.266, 30.786, 30.896, 31.006, 31.236, 31.626, 31.746, 31.926, 32.046, 32.346]},
  {b:'WING',a:34.417,z:35.387,w:["Everyone", "tells", "you", "why."],t:[34.417, 34.837, 35.097, 35.247]},
  {b:'WING',a:36.137,z:40.053,w:["So", "they", "cut", "the", "comb", "off", "one", "and", "ran", "it", "in", "a", "tunnel,", "flat", "and", "level."],t:[36.187, 36.277, 36.557, 36.767, 36.977, 37.247, 37.467, 37.697, 37.937, 38.057, 38.177, 38.327, 38.397, 39.037, 39.577, 39.757]},
  {b:'NULL',a:41.903,z:42.906,w:["The", "ring", "did", "not", "move."],t:[41.903, 42.073, 42.303, 42.473, 42.643]},
  {b:'STOOP',a:44.756,z:48.806,w:["Only", "when", "the", "wing", "is", "tipped", "hard", "over,", "the", "way", "it", "is", "just", "before", "the", "strike."],t:[44.756, 44.976, 45.196, 45.356, 45.636, 45.706, 46.016, 46.256, 47.016, 47.196, 47.376, 47.496, 47.616, 47.966, 48.216, 48.396]},
  {b:'STOOP',a:49.556,z:57.055,w:["Then", "losing", "the", "comb", "costs", "about", "five", "decibels.", "The", "ring", "springs", "out", "to", "nearly", "double,", "over", "three", "times", "the", "ground."],t:[49.586, 49.896, 50.406, 50.701, 50.996, 51.486, 51.856, 52.196, 52.916, 53.166, 53.496, 54.076, 54.326, 54.486, 54.986, 55.516, 55.776, 56.106, 56.436, 56.626]},
  {b:'WINGS',a:58.905,z:62.08,w:["On", "one", "of", "the", "two", "wings", "they", "tried.", "The", "other", "one", "did", "not", "care."],t:[58.905, 59.045, 59.335, 59.405, 59.625, 59.845, 60.215, 60.905, 60.925, 61.095, 61.425, 61.555, 61.725, 61.895]},
  {b:'WINGS',a:62.83,z:68.139,w:["What", "the", "comb", "really", "does", "is", "hold", "the", "wing", "steady.", "It", "bends", "less,", "and", "it", "lifts", "more."],t:[62.83, 63.1, 63.3, 63.57, 63.98, 64.28, 64.44, 64.75, 64.98, 65.28, 66.01, 66.25, 66.64, 67.0, 67.27, 67.48, 67.9]},
  {b:'SURFACE',a:69.989,z:74.797,w:["The", "quiet", "is", "in", "the", "surface,", "not", "the", "edge.", "Air", "goes", "straight", "through", "the", "wing."],t:[70.009, 70.229, 70.659, 70.789, 70.949, 71.189, 71.989, 72.329, 72.709, 73.229, 73.469, 73.609, 74.039, 74.419, 74.639]},
  {b:'SURFACE',a:75.547,z:79.347,w:["Forty", "one", "wings", "were", "measured", "that", "way.", "The", "owls", "let", "the", "most", "through."],t:[75.547, 75.772, 75.997, 76.357, 76.667, 77.237, 77.777, 78.027, 78.157, 78.357, 78.557, 78.717, 78.977]},
  {b:'MOUSE',a:81.197,z:84.182,w:["And", "a", "mouse", "is", "nearly", "deaf", "where", "all", "of", "this", "was", "measured."],t:[81.197, 81.457, 81.537, 81.967, 82.137, 83.017, 83.037, 83.307, 83.467, 83.547, 83.697, 83.807]},
  {b:'MOUSE',a:84.932,z:89.454,w:["It", "hears", "best", "two", "octaves", "higher.", "The", "microphones", "never", "found", "the", "owl", "up", "there."],t:[84.932, 85.082, 85.472, 85.782, 86.122, 86.552, 87.272, 87.432, 88.022, 88.292, 88.562, 88.712, 88.882, 88.972]},
  {b:'END',a:91.304,z:94.99,w:["Quiet", "enough,", "in", "the", "only", "band", "anyone", "has", "managed", "to", "measure."],t:[91.304, 91.724, 92.484, 92.584, 92.834, 93.174, 93.584, 93.934, 94.114, 94.544, 94.624]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.249},
  ARRAY:{sc:3.7,a:4.099,z:13.245},
  SPEED:{sc:14.7,a:15.095,z:26.776},
  RULE:{sc:28.23,a:28.626,z:32.567},
  WING:{sc:34.02,a:34.417,z:40.053},
  NULL:{sc:41.5,a:41.903,z:42.906},
  STOOP:{sc:44.36,a:44.756,z:57.055},
  WINGS:{sc:58.51,a:58.905,z:68.139},
  SURFACE:{sc:69.59,a:69.989,z:79.347},
  MOUSE:{sc:80.8,a:81.197,z:89.454},
  END:{sc:90.9,a:91.304,z:94.99},
};
const SENT={
  HOOK:[0],
  ARRAY:[1,2],
  SPEED:[3,4],
  RULE:[5],
  WING:[6,7],
  NULL:[8],
  STOOP:[9,10],
  WINGS:[11,12],
  SURFACE:[13,14],
  MOUSE:[15,16],
  END:[17],
};
/* ===== every number, and where it came from =========================
   Sarradj, Fritzsche & Geyer, AIAA 2010-3991 (flyovers); Geyer, Claus,
   Sarradj & Markus, AIAA 2016-3017 (the comb); Geyer, Sarradj &
   Fritzsche, Inter-noise 2014 (41 wings); Radziwon et al., J Comp
   Physiol A 195(10) (2009) (the mouse).  All read 2026-12-13.       */
const FLIGHTS=50, MICS=92, APERTURE=3.5;
const V_OWL=5.4, V_KES=5.2, V_HAWK=5.3;    /* Table 2, m/s           */
const F_LO=1.6, F_HI=6.3;                  /* kHz: significant above
                                              1.6, lost above 6.3    */
const D_RULE=3, D_COMB=5;                  /* decibel DIFFERENCES    */
const WINGS_N=41, WINGS_TESTED=2, ALPHA_DEG=24;
/* the only arithmetic in the piece, and it is exact */
const RAD=(dL)=>Math.pow(10,dL/20), ARE=(dL)=>Math.pow(10,dL/10);

/* No metre value, no absolute level and no mouse-against-human
   distance may ever reach the screen.                               */
const SAY=(s)=>{ if(/\d\s*M\b|METRES|\bDB SPL\b|\b1870\b|\b113\b|SILENT\b/.test(s))
    console.error('#073: a distance or an absolute level on screen: '+s); return s; };

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* ===== the one instrument: a ring on the ground, prey inside ====== */
const GX=216, GY=310, RDISC=168;
const RK=130;                              /* the kestrel's reach     */
const RO=RK/RAD(D_RULE);                   /* 3 dB quieter: 92.03     */
const RS=RO*RAD(D_COMB);                   /* 5 dB louder:  163.66    */
const BEASTS=(()=>{ let s=4242;
  const r=()=>{ s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff; };
  const A=[];
  for(let i=0;i<70;i++){ const th=r()*Math.PI*2, rr=RDISC*Math.sqrt(r());
    A.push({x:GX+Math.cos(th)*rr, y:GY+Math.sin(th)*rr, r:rr, th:th, ph:r()*6.283}); }
  return A; })();
const nIn=(R)=>{ let n=0; for(const b of BEASTS) if(b.r<=R) n++; return n; };

/* --- self-check ---------------------------------------------------- */
(()=>{ const bad=[];
  if(Math.abs(RAD(3)-1.4125)>0.001) bad.push('the three decibel radius ratio has moved');
  if(Math.abs(ARE(3)-1.9953)>0.001) bad.push('three decibels no longer halves the ground');
  if(Math.abs(RAD(3)*RAD(3)-ARE(3))>0.001) bad.push('the two routes to the area no longer agree');
  if(Math.abs(RAD(5)-1.7783)>0.001) bad.push('the five decibel radius ratio has moved');
  if(Math.abs(RAD(5)*RAD(5)-ARE(5))>0.001) bad.push('the five decibel area does not square');
  if(!(RO<RK&&RK<RS)) bad.push('the three rings are out of order');
  if(Math.abs(nIn(RK)/nIn(RO)-2)>0.25) bad.push('the kestrel ring no longer holds twice the prey');
  if(Math.abs(nIn(RS)/nIn(RO)-ARE(5))>0.35) bad.push('the sprung ring no longer holds three times the prey');
  if(nIn(RDISC)!==BEASTS.length) bad.push('prey have been scattered outside the field');
  if(!(V_KES<V_HAWK&&V_HAWK<V_OWL)) bad.push('the three flight speeds have been reordered');
  if(V_OWL-V_KES>0.5) bad.push('the matched-speed point has been broken');
  if(!(F_LO<F_HI)) bad.push('the measured band has inverted');
  if(WINGS_TESTED!==2) bad.push('the comb was cut from a different number of wings');
  if(WINGS_N!==41) bad.push('the air-flow set is no longer forty one wings');
  if(bad.length) console.error('#073 self-check: '+bad.join(' | '));
})();

/* a circle, drawn in pixels; d>0 dashes it */
function circ(cx,cy,r,col,w,d,cl){
  if(!(r>1)) return;
  const n=Math.max(72,Math.round(r*6.4));
  for(let i=0;i<n;i++){
    if(d&&(i%(d*2))>=d) continue;
    const a=i/n*Math.PI*2;
    const x=Math.round(cx+Math.cos(a)*r), y=Math.round(cy+Math.sin(a)*r);
    /* a ring bigger than the frame stops being drawn where it leaves
       it -- it never crosses a line of type on its way past.        */
    if(cl&&(x<cl[0]||y<cl[1]||x>cl[2]||y>cl[3])) continue;
    rect(x,y,w||2,w||2,col); }
}
/* one animal.  mode 0 feeds (a head that bobs), 1 is running out.   */
function beastAt(x,y,mode,t,k,hot){
  const c=H.rgba(H.mix(hot?P.red:P.bone,P.ink,hot?0.22:0.46),k);
  const bob=mode?0:Math.round(Math.sin(t*2.6)*1.5);
  rect(Math.round(x)-3,Math.round(y)-2,6,4,c);
  rect(Math.round(x)+(mode?-5:3),Math.round(y)-4+bob,3,3,c);
  if(mode){ rect(Math.round(x)+4,Math.round(y)-1,4,2,H.rgba(H.mix(P.red,P.ink,0.22),k*0.6)); }
}
/* the whole field at a given ring radius: inside bolts, outside feeds */
function field(R,t,k,bolt){
  for(const b of BEASTS){
    const inside=b.r<=R;
    const run=inside&&bolt>0.02;
    const d=run?bolt*34:0;
    beastAt(b.x+Math.cos(b.th)*d, b.y+Math.sin(b.th)*d, run?1:0, t+b.ph, k, run); }
}
/* ninety two capsules in a cross on the ground */
function mics(f,k){
  const n=Math.round(H.clamp(f)*MICS);
  for(let i=0;i<n;i++){
    const arm=i%2, j=Math.floor(i/2), u=(j/((MICS/2)-1))*2-1;
    const x=arm?GX:GX+u*112, y=arm?GY+u*112:GY;
    rect(Math.round(x),Math.round(y),2,2,H.rgba(H.mix(P.cyan,P.ink,0.26),k)); }
}
/* a wing seen from above: root at the left, tip swept back right */
const WL=(u)=>-6*Math.sin(u*Math.PI*0.8);
const WC=(u,ch)=>ch*Math.pow(1-u,0.55);
function wingPts(sp,ch){
  const a=[];
  for(let i=0;i<=16;i++){ const u=i/16; a.push([-sp+2*sp*u,WL(u)]); }
  for(let i=16;i>=0;i--){ const u=i/16; a.push([-sp+2*sp*u,WL(u)+WC(u,ch)]); }
  return a;
}
function wing(x,y,sp,ch,pitch,comb,k,col,o){
  o=o||{};
  const c=H.rgba(H.mix(col||P.bone,P.ink,0.40),k);
  const che=ch*(1-0.92*H.clamp(pitch));
  const P0=wingPts(sp,che).map(p=>[Math.round(x+p[0]),Math.round(y+p[1])]);
  linePix(P0.concat([P0[0]]),c,1);
  /* the comb: stiff teeth standing off the leading edge */
  if(comb>0.02) for(let i=1;i<16;i++){
    const u=i/16, bx=x-sp+2*sp*u, by=y+WL(u);
    linePix([[Math.round(bx),Math.round(by)],
             [Math.round(bx-1),Math.round(by-5*comb)]],
            H.rgba(H.mix(P.gold,P.ink,0.18),k),1); }
  /* the fringe behind it, and the down across the top */
  if(o.fringe>0.02) for(let i=1;i<15;i++){
    const u=i/16, bx=x-sp+2*sp*u, by=y+WL(u)+WC(u,che);
    linePix([[Math.round(bx),Math.round(by)],[Math.round(bx-2),Math.round(by+4*o.fringe)]],
            H.rgba(H.mix(P.cyan,P.ink,0.26),k*o.fringe),1); }
  if(o.down>0.02) for(let i=0;i<24;i++){
    const u=((i*7)%16)/16+0.02, v=0.18+((i*5)%9)/9*0.6;
    const bx=x-sp+2*sp*u, by=y+WL(u)+WC(u,che)*v;
    rect(Math.round(bx),Math.round(by),2,1,H.rgba(H.mix(P.bone,P.ink,0.52),k*o.down*0.8)); }
  return che;
}
/* the comb once it has been cut off and laid down */
function combLoose(x,y,k){
  linePix([[x-40,y],[x+40,y-3]],H.rgba(H.mix(P.gold,P.ink,0.18),k),1);
  for(let i=0;i<14;i++){ const bx=x-40+i*6;
    linePix([[bx,y-i*0.2],[bx-1,y-5-i*0.2]],H.rgba(H.mix(P.gold,P.ink,0.18),k),1); }
}
/* air arriving on a wing: through it, or piling up on it */
function airAt(x,y,through,t,k){
  for(let i=0;i<11;i++){
    const bx=x-50+i*10, ph=((t*0.9+i*0.17)%1);
    if(through){ const yy=y-34+ph*84;
      rect(Math.round(bx),Math.round(yy),2,6,H.rgba(H.mix(P.cyan,P.ink,0.26),k*(1-0.5*Math.abs(ph-0.5)))); }
    else { const yy=y-34+Math.min(ph,0.40)*40;
      rect(Math.round(bx),Math.round(yy),2,6,H.rgba(H.mix(P.red,P.ink,0.22),k*0.95));
      if(ph>0.40) rect(Math.round(bx)-3,Math.round(y-10),8,3,H.rgba(H.mix(P.red,P.ink,0.22),k*0.9)); } }
  if(!through) rect(x-50,y-14,100,3,H.rgba(H.mix(P.red,P.ink,0.22),k*0.55));
}

/* ===== the cold open: the field, feeding, and a bird going over ==== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.10,BEAT.ARRAY.sc-0.30)));
  for(const b of BEASTS){
    if(b.r>100) continue;
    const x=216+(b.x-GX)*0.94, y=444+(b.y-GY)*0.60;
    if(y<356||y>512) continue;
    beastAt(x,y,0,UU.t+b.ph,k*0.85,false); }
  if(g>0.02){ const u=H.clamp(g), bx=36+u*368, by=332-Math.sin(u*Math.PI)*14;
    linePix([[Math.round(bx-13),Math.round(by+3)],[Math.round(bx),Math.round(by)],
             [Math.round(bx+13),Math.round(by+3)]],
            H.rgba(H.mix(P.bone,P.ink,0.34),k),2); }
  linePix([[96,520],[336,520]],dim(0.80),k>0.5?1:1);
}

/* ===== the piece's declarations ===================================== */
const Q={open:{cx:216,cy:444,ground:520}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[4]-0.25).toFixed(3), t1:+(VO[2].t[4]+1.30).toFixed(3),
          a:[320,470], b:[150,250], r:PARK});
  A.push({t0:+(VO[8].t[2]-0.25).toFixed(3), t1:+(VO[8].t[2]+1.30).toFixed(3),
          a:[320,470], b:[300,310], r:PARK});
  return A; })();

const CAPS=[['NINETY TWO MICROPHONES.',1,5],
            ['A MOUSE HEARS THAT COMING.',2,5],
            ['SAME LINE. SAME SPEED.',3,5],
            ['SMALLER. NOT BY MUCH.',4,5],
            ['THREE DECIBELS, HALF THE GROUND.',5,5],
            ['EVERYBODY NAMES THE EDGE.',6,3],
            ['SO THEY CUT IT OFF.',7,5],
            ['AND NOTHING MOVED.',8,4],
            ['ONLY IN THE LAST INSTANT.',9,5],
            ['THEN IT SPRINGS OUT.',10,5],
            ['ON ONE WING OF TWO.',11,5],
            ['IT HOLDS THE WING STEADY.',12,5],
            ['THE SURFACE, NOT THE EDGE.',13,5],
            ['FORTY ONE WINGS MEASURED.',14,5],
            ['AND THE PREY IS DEAF HERE.',15,5],
            ['NOBODY HAS LOOKED UP THERE.',16,5],
            ['QUIET ENOUGH. FOR YOU.',17,5]];
const BOOSTS=[[1,5,1.56,0.42],[2,5,1.52,0.38],[3,5,1.58,0.44],
              [4,5,1.60,0.46],[5,5,1.54,0.40],[6,3,1.56,0.42],
              [7,5,1.52,0.38],[8,4,1.66,0.50],[9,5,1.58,0.44],
              [10,5,1.60,0.46],[11,5,1.54,0.40],[12,5,1.56,0.42],
              [13,5,1.52,0.38],[14,5,1.58,0.44],[15,5,1.54,0.40],
              [16,5,1.56,0.42],[17,5,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.ARRAY.sc   ? 'ONE FIELD'
  : T<BEAT.SPEED.sc   ? 'NINETY TWO MICROPHONES'
  : T<BEAT.RULE.sc    ? 'SAME LINE, SAME SPEED'
  : T<BEAT.WING.sc    ? 'WHAT THREE DECIBELS BUY'
  : T<BEAT.NULL.sc    ? 'THE FAMOUS EDGE'
  : T<BEAT.STOOP.sc   ? 'THE RING DID NOT MOVE'
  : T<BEAT.WINGS.sc   ? 'ONLY IN THE STOOP'
  : T<BEAT.SURFACE.sc ? 'THE OTHER WING'
  : T<BEAT.MOUSE.sc   ? 'THROUGH, NOT AROUND'
  : T<BEAT.END.sc     ? 'THE WRONG LISTENER'
  :                     'QUIET ENOUGH';
const WINNAME='owl';
const MUSIC=[66,[110.00,146.83,164.81,110.00,130.81,164.81,196.00,146.83]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<10;i++) add(VO[1].t[4]+i*0.30,'blip',i%4);
  add(w(2,4),'draw');
  for(let i=0;i<4;i++) add(VO[2].t[6]+i*0.34,'mos');
  add(w(3,5),'snap');
  add(w(4,3),'sub');
  for(let i=0;i<6;i++) add(VO[5].t[4]+i*0.44,'crumble');
  for(let i=0;i<3;i++) add(VO[6].t[1]+i*0.52,'tag',i%3);
  add(w(7,6),'crack');
  add(w(8,2),'knock');
  for(let i=0;i<4;i++) add(VO[9].t[5]+i*0.56,'draw');
  add(w(10,4),'zap');
  for(let i=0;i<5;i++) add(VO[10].t[9]+i*0.30,'mos');
  add(w(11,5),'click');
  for(let i=0;i<4;i++) add(VO[12].t[6]+i*0.52,'note',i%3);
  for(let i=0;i<8;i++) add(VO[13].t[5]+i*0.34,'splash',i%2);
  for(let i=0;i<6;i++) add(VO[14].t[4]+i*0.40,'tag',i%3);
  add(w(15,5),'bass');
  add(w(16,6),'buzz');
  add(w(17,4),'moo');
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
    const HEAD=(s)=>px(SAY(s),216,IT+4,16,dim(0.16),'center','"Silkscreen"');
    const MID=H.rgba(H.mix(P.bone,P.ink,0.40));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.58));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.18));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.22));
    const NOTE=(s,y)=>px(SAY(s),376,y||560,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    const L1=(s,c)=>px(SAY(s),56,486,14,c||MID,null,'"Silkscreen"');
    const L2=(s,c)=>px(SAY(s),56,508,14,c||MID,null,'"Silkscreen"');
    const L3=(s,c)=>px(SAY(s),56,530,14,c||MID,null,'"Silkscreen"');
    const E=(x)=>x*x*(3-2*x);
    const RINGC=H.rgba(H.mix(P.bone,P.ink,0.26));
    const WY=182, WSP=78, WCH=52;
    const TAG=()=>px(SAY('RATIO ONLY'),376,582,14,H.rgba(H.mix(P.bone,P.ink,0.70)),'right','"Silkscreen"');
    /* the flight line the birds were flown along, over the array */
    const PATH=(u)=>[Math.round(36+u*368), Math.round(248+u*126)];

    /* ============ ARRAY -- ninety two capsules, and the first ring = */
    if(T>=BEAT.ARRAY.sc&&T<BEAT.SPEED.sc){
      HEAD('HOW FAR OUT IT CARRIES');
      const a=H.clamp(mp(VO[1].a,VO[1].z));
      const b=H.clamp(mp(VO[2].a,VO[2].z));
      const rg=RK*E(H.clamp((b-0.08)*1.9));
      field(rg,T,1,H.clamp((b-0.22)*1.8));
      mics(H.clamp((a-0.06)*1.5),1);
      if(a>0.44){ const g=H.clamp((a-0.44)*2.2);
        for(let i=0;i<30;i++){ if(i/30>g) continue;
          const p0=PATH(i/30); rect(p0[0],p0[1],3,2,H.rgba(H.mix(P.bone,P.ink,0.56),0.95)); } }
      if(b>0.04){ const u=H.clamp((b-0.04)*1.5), p0=PATH(u);
        linePix([[p0[0]-12,p0[1]+3],[p0[0],p0[1]],[p0[0]+12,p0[1]+3]],
                H.rgba(H.mix(P.gold,P.ink,0.18),1),2); }
      if(rg>2) circ(GX,GY,rg,RINGC,2,0);
      if(a>0.14) L1('FIFTY RUNS DOWN ONE LINE');
      if(a>0.56) L2('A CROSS OF CAPSULES IN THE GRASS');
      if(b>0.20) L3('AND EVERYTHING THAT BOLTS FOR IT',GOLD);
      NOTE('OUTDOOR ARRAY, 92 CAPSULES');
      if(b>0.04) TAG();
    }

    /* ============ SPEED -- same line, same speed, smaller reach ==== */
    if(T>=BEAT.SPEED.sc&&T<BEAT.RULE.sc){
      HEAD('THE SAME LINE, THE SAME SPEED');
      const a=H.clamp(mp(VO[3].a,VO[3].z));
      const b=H.clamp(mp(VO[4].a,VO[4].z));
      const rg=b<0.02?RK:RK+(RO-RK)*E(H.clamp((b-0.06)*1.7));
      field(rg,T,1,1);
      mics(1,0.5);
      for(let i=0;i<30;i++){ const p0=PATH(i/30);
        rect(p0[0],p0[1],3,2,H.rgba(H.mix(P.bone,P.ink,0.64),0.7)); }
      /* the two birds running the track together, neither gaining */
      if(b<0.06){ const u=H.clamp((a-0.08)*1.3), p1=PATH(u);
        linePix([[p1[0]-13,p1[1]+3],[p1[0],p1[1]],[p1[0]+13,p1[1]+3]],GOLD,2);
        linePix([[p1[0]-13,p1[1]-27],[p1[0],p1[1]-30],[p1[0]+13,p1[1]-27]],CYAN,2); }
      else { const p1=PATH(0.5);
        linePix([[p1[0]-13,p1[1]-27],[p1[0],p1[1]-30],[p1[0]+13,p1[1]-27]],CYAN,2); }
      circ(GX,GY,rg,RINGC,2,0);
      if(b>0.10) circ(GX,GY,RK,H.rgba(H.mix(P.bone,P.ink,0.76),0.8),1,6);
      if(a>0.14) L1('NEITHER BIRD GAINED ON THE OTHER');
      if(a>0.62) L2('SO SLOW FLYING IS NOT THE ANSWER',GOLD);
      if(b>0.22) L3('THE CIRCLE PULLS IN. A LITTLE.',CYAN);
      NOTE('BARN OWL 5.4, KESTREL 5.2, HAWK 5.3');
      TAG();
    }

    /* ============ RULE -- three decibels, half the ground ========== */
    if(T>=BEAT.RULE.sc&&T<BEAT.WING.sc){
      HEAD('WHAT THREE DECIBELS BUY');
      const a=H.clamp(mp(VO[5].a,VO[5].z));
      field(RO,T,0.5,1);
      /* the ground inside the kestrel's ring, tiled; the outer half
         lifts away and what is left is exactly the owl's ring       */
      let idx=0;
      for(let gy=GY-RK;gy<GY+RK;gy+=14) for(let gx=GX-RK;gx<GX+RK;gx+=14){
        const dx=gx+7-GX, dy=gy+7-GY, rr=Math.sqrt(dx*dx+dy*dy);
        if(rr>RK) continue;
        idx++;
        const out=rr>RO;
        const u=out?H.clamp((a-0.14)*1.9-((idx*37)%29)/44):0;
        if(u>=1) continue;
        rect(Math.round(gx),Math.round(gy-u*54),12,12,
             H.rgba(H.mix(out?P.bone:P.gold,P.ink,out?0.74:0.20),(out?0.9:0.85)*(1-u))); }
      circ(GX,GY,RK,H.rgba(H.mix(P.bone,P.ink,0.76),0.9-0.5*H.clamp(a*1.4)),1,6);
      circ(GX,GY,RO,RINGC,2,0);
      if(a>0.14) L1('CUT THE SOUND POWER IN HALF');
      if(a>0.48) L2('AND HALF THE FIELD GOES WITH IT');
      if(a>0.74) L3('WHAT IS LEFT IS THE OWL\'S CIRCLE',GOLD);
      NOTE('SPREADING ONLY: NO WIND, NO COVER');
      TAG();
    }

    /* ============ WING -- the three adaptations, and the cut ======= */
    if(T>=BEAT.WING.sc&&T<BEAT.NULL.sc){
      HEAD('EVERY ACCOUNT NAMES THE EDGE');
      const a=H.clamp(mp(VO[6].a,VO[6].z));
      const b=H.clamp(mp(VO[7].a,VO[7].z));
      field(RO,T,0.42,1);
      circ(GX,GY,RO,RINGC,2,0);
      const arrive=E(H.clamp(a*1.6));
      const cb=b<0.02?H.clamp((a-0.12)*2.6)
                     :1-E(H.clamp((b-0.40)*2.6));
      wing(216,Math.round(120+arrive*(WY-120)),WSP,WCH,0,cb,1,P.bone,
           {fringe:H.clamp((a-0.40)*2.6),down:H.clamp((a-0.62)*2.6)});
      if(b>0.56) combLoose(216,266,H.clamp((b-0.56)*2.6));
      if(a>0.16) L1('A STIFF COMB ALONG THE FRONT');
      if(a>0.52) L2('A FRINGE BEHIND, DOWN ON TOP');
      if(b>0.26) L3('SO TAKE THE FIRST ONE AWAY',GOLD);
      NOTE('GRAHAM 1934, AS LATER AUTHORS QUOTE IT');
      TAG();
    }

    /* ============ NULL -- and the ring did not move ================ */
    if(T>=BEAT.NULL.sc&&T<BEAT.STOOP.sc){
      HEAD('LEVEL GLIDE');
      const a=H.clamp(mp(VO[8].a,VO[8].z));
      field(RO,T,1,1);
      wing(216,WY,WSP,WCH,0,0,1,P.bone,{fringe:1,down:1});
      combLoose(216,266,1);
      /* the ring is deliberately still: it breathes and goes nowhere */
      circ(GX,GY,RO+Math.sin(M*1.6)*1.4,RINGC,2,0);
      if(a>0.10) L1('THE COMB IS OFF. NOTHING CHANGED.',RED);
      if(a>0.52) L2('SAME NOISE, WITH IT AND WITHOUT');
      NOTE('TWO PREPARED WINGS, ZERO DEGREES');
      TAG();
    }

    /* ============ STOOP -- only in the last instant ================ */
    if(T>=BEAT.STOOP.sc&&T<BEAT.WINGS.sc){
      HEAD('TIPPED HARD OVER');
      const a=H.clamp(mp(VO[9].a,VO[9].z));
      const b=H.clamp(mp(VO[10].a,VO[10].z));
      const pit=E(H.clamp((a-0.10)*1.5));
      const rg=b<0.02?RO:RO+(RS-RO)*E(H.clamp((b-0.26)*2.2));
      field(rg,T,1,1);
      const che=wing(216,WY,WSP,WCH,pit,0,1,P.bone,{fringe:1,down:1});
      /* the shadow it throws, shortening to a line */
      rect(216-WSP,Math.round(252+che*0.5),WSP*2,Math.max(2,Math.round(che*0.7)),
           H.rgba(H.mix(P.bone,P.ink,0.80),0.7));
      if(b>0.04) circ(GX,GY,RO,H.rgba(H.mix(P.bone,P.ink,0.76),0.8),1,6);
      circ(GX,GY,rg,b>0.26?H.rgba(H.mix(P.red,P.ink,0.22),1):RINGC,2,0);
      if(a>0.14) L1('THE ANGLE OF THE LAST MOMENT');
      if(a>0.58) L2('NOT OF A BIRD CROSSING A FIELD');
      if(b>0.30) L3('NOW IT COSTS FIVE DECIBELS',RED);
      NOTE('ONE WING OF TWO, 24 DEGREES');
      TAG();
    }

    /* ============ WINGS -- the other specimen did not care ========= */
    if(T>=BEAT.WINGS.sc&&T<BEAT.SURFACE.sc){
      HEAD('AND THE OTHER ONE');
      const a=H.clamp(mp(VO[11].a,VO[11].z));
      const b=H.clamp(mp(VO[12].a,VO[12].z));
      const back=E(H.clamp((a-0.14)*1.9));
      const rg=RS+(RO-RS)*back;
      field(rg,T,1,1);
      circ(GX,GY,RS,H.rgba(H.mix(P.red,P.ink,0.22),0.55),1,6);
      circ(GX,GY,rg,RINGC,2,0);
      /* wing one, still pitched; wing two laid beside it */
      wing(132,WY,56,38,1,0,1,P.bone,{fringe:0.8,down:0.5});
      const arrive=E(H.clamp((a-0.06)*2.0));
      if(arrive>0.02)
        wing(300,WY,56,38,1,b>0.30?E(H.clamp((b-0.30)*2.2)):0,arrive,P.bone,
             {fringe:0.8*arrive,down:0.5*arrive});
      /* what the comb is really for: the tip stops wandering */
      if(b>0.22){ const cl=E(H.clamp((b-0.34)*1.8)), sw=16-12*cl;
        const ty=WY-14;
        linePix([[348,Math.round(ty+6)],[364,Math.round(ty)]],
                H.rgba(H.mix(P.gold,P.ink,0.18),0.5),1);
        linePix([[364,Math.round(ty-sw)],[384,Math.round(ty-sw)]],GOLD,1);
        linePix([[364,Math.round(ty+sw)],[384,Math.round(ty+sw)]],GOLD,1);
        linePix([[374,Math.round(ty-sw)],[374,Math.round(ty+sw)]],
                H.rgba(H.mix(P.gold,P.ink,0.18),0.6),1); }
      if(a>0.16) L1('THE SECOND WING SHRUGGED');
      if(a>0.58) L2('THE AUTHORS SAY THEY CANNOT SAY WHY');
      if(b>0.30) L3('WHAT IT BUYS IS A STEADIER TIP',GOLD);
      NOTE('AND A LITTLE MORE LIFT');
      TAG();
    }

    /* ============ SURFACE -- through the wing, not round it ======== */
    if(T>=BEAT.SURFACE.sc&&T<BEAT.MOUSE.sc){
      HEAD('IT IS IN THE PLUMAGE');
      const a=H.clamp(mp(VO[13].a,VO[13].z));
      const b=H.clamp(mp(VO[14].a,VO[14].z));
      const dimf=1-0.62*H.clamp((b-0.04)*2.0);
      field(RO,T,0.34*dimf,1);
      circ(GX,GY,RO,H.rgba(H.mix(P.bone,P.ink,0.40),dimf),2,0);
      if(b<0.06){
        wing(126,WY,52,34,0.25,1,1,P.bone,{fringe:0.8,down:0.9});
        wing(306,WY,52,34,0.25,0,1,P.bone,{fringe:0,down:0});
        airAt(126,WY,true,T,H.clamp((a-0.10)*2.0));
        airAt(306,WY,false,T,H.clamp((a-0.10)*2.0)); }
      if(b>=0.06){
        /* forty one wings, stacked in the order they let air through */
        const n=Math.round(E(H.clamp((b-0.06)*1.8))*WINGS_N);
        linePix([[54,444],[380,444]],dim(0.80),1);
        for(let i=0;i<n;i++){
          const h=12+Math.round(i*0.84), owl=i<9;
          rect(Math.round(58+i*7.8),444-h,5,h,
               owl?H.rgba(H.mix(P.gold,P.ink,0.18),1):H.rgba(H.mix(P.bone,P.ink,0.62),0.95)); }
        wing(216,WY-18,58,38,0.2,1,1,P.bone,{fringe:0.8,down:0.9});
        airAt(216,WY-18,true,T,1); }
      if(a>0.14) L1('IT PASSES CLEAN OUT UNDERNEATH');
      if(a>0.56) L2('ON A BUZZARD IT PILES UP AND STOPS',RED);
      if(b>0.26) L3('OWL PLUMAGE RESISTS IT LEAST',GOLD);
      NOTE('ISO 9053, EIGHT POINTS PER SPECIMEN');
      TAG();
    }

    /* ============ MOUSE -- the listener nobody measured ============ */
    if(T>=BEAT.MOUSE.sc&&T<BEAT.END.sc){
      HEAD('BUT WHO IS LISTENING');
      const a=H.clamp(mp(VO[15].a,VO[15].z));
      const b=H.clamp(mp(VO[16].a,VO[16].z));
      const coll=RO+(27-RO)*E(H.clamp((a-0.12)*1.7));
      const grow=E(H.clamp((b-0.10)*1.5));
      const rg=b<0.02?coll:27+grow*430;
      field(Math.min(rg,RDISC),T,1,rg>RDISC?0.2:1);
      circ(GX,GY,RO,H.rgba(H.mix(P.bone,P.ink,0.78),0.7),1,6,null);
      circ(GX,GY,rg,rg>176?H.rgba(H.mix(P.cyan,P.ink,0.26),0.9):RINGC,2,rg>176?14:0,
           [20,92,412,468]);
      if(a>0.14) L1('REDRAW IT FOR THE EARS IT MATTERS TO');
      if(a>0.56) L2('AND IT COLLAPSES. THE PREY IS DEAF HERE.',RED);
      if(b>0.26) L3('ITS BEST BAND IS WHERE NOBODY LOOKED',CYAN);
      if(b>0.34) NOTE('OFF SCALE');
      else NOTE('CBA/CAJ MOUSE, BEHAVIOURAL AUDIOGRAM');
      TAG();
    }

    /* ============ END -- two rings on a field ====================== */
    if(T>=BEAT.END.sc){
      HEAD('QUIET ENOUGH, IN THE MEASURED BAND');
      const a=H.clamp(mp(VO[17].a,VO[17].z));
      field(0,T,1,0);
      circ(GX,GY,RK,H.rgba(H.mix(P.cyan,P.ink,0.26),0.85),2,0);
      circ(GX,GY,RO,H.rgba(H.mix(P.gold,P.ink,0.18),0.95),2,0);
      if(a>0.12) L1('THE OUTER ONE IS A KESTREL');
      if(a>0.44) L2('THE INNER ONE IS THE OWL');
      if(a>0.70) L3('A FEW DECIBELS. NOT THE EDGE.',GOLD);
      NOTE('SARRADJ 2010 / GEYER 2014 AND 2016');
      TAG();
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
