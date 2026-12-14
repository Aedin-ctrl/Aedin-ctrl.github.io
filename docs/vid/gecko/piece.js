/* =====================================================================
   #077  gecko -- HOW DOES A GECKO HOLD ON TO GLASS?   (MECHANISM)

   THE ARGUMENT
     The two folk answers both fail on measurement, not on assertion: a
     pad holds at more than one atmosphere, which is more than suction
     can supply, and a lizard has no skin glands on its feet at all. What
     is left is hair. One hair pulled straight off a wire gauge gives
     under a micronewton. Push the SAME hair into the SAME wire first and
     drag it a few micrometres along, and it gives more than ten times
     as much; on a better sensor the best hairs reached 194 micronewtons.
     So the number is a property of the CONTACT, not of the material.
     But half a million hairs at 194 micronewtons predicts a hundred
     newtons on one foot and a foot has been measured at ten -- so most
     of the hairs are not gripping, and the multiplication is not a
     measurement. Two explanations survive: a water film bridging every
     tip, or plain closeness. They disagree about whether the surface's
     relationship with water matters, so they can be separated -- and on
     a surface water beads off and one water sheets across, the grip is
     the same to about two percent.

   THE SOURCES, both read 2026-12-13.

     Autumn, Liang, Hsieh, Zesch, Chan, Kenny, Fearing & Full, "Adhesive
     force of a single gecko foot-hair", Nature 405, 681-685 (2000),
     doi:10.1038/35015073. Read as the authors' own accepted manuscript
     hosted by co-author Fearing (people.eecs.berkeley.edu/~ronf) and
     cross-checked against co-author Sitti's copy (cs.cmu.edu/~msitti).
     Verbatim: "a gecko's foot possesses nearly five hundred thousand
     keratinous hairs or setae"; "can produce 10 N of adhesive force
     with approximately 100 mm2 of pad area"; "Setae that were first
     pushed into the surface and then pulled parallel to it developed
     over ten times the force (13.6 microN +/- 2.6 SD; N = 17) ... than
     those having only a perpendicular preload (0.6 microN +/- 0.7 SD;
     N = 17)"; "The maximum adhesive force of single seta averaged 194
     microN +/- 25 SD (N = 28), nearly 10-fold greater than predicted
     from maximal whole animal estimates"; "if all setae were
     simultaneously and maximally attached, a single foot of a gecko
     could produce 100 N of adhesive force (~10 atm)"; "it is unlikely
     that all setae adhere simultaneously"; "Adhesion by glue is an
     unlikely mechanism, since skin glands are not present on the feet
     of lizards"; and on what was left open, "the role of adsorbed water
     requires further study".
     ALL OF IT ON ONE ANIMAL: the Tokay gecko, Gekko gecko, setae peeled
     from one row of lamellae off the toe of a "restrained, live,
     non-moulting gecko".
     THE TWO INSTRUMENTS ARE NOT THE SAME. 0.6 and 13.6 are the
     aluminium bonding-wire gauge, which is why the piece says "the same
     wire"; 194 is the piezoresistive silicon MEMS cantilever, which is
     why the piece says "a better sensor". Merging them into one ratio
     would be comparing two instruments, and this build never does.

     Autumn, Sitti, Liang, Peattie, Hansen, Sponberg, Kenny, Fearing,
     Israelachvili & Full, "Evidence for van der Waals adhesion in gecko
     setae", PNAS 99(19), 12252-12256 (2002), doi:10.1073/pnas.192252799.
     Read at PubMed Central PMC129431 (pnas.org returned 403). The design
     is the point: a water film needs a wettable surface, van der Waals
     attraction does not care. Verbatim: single-seta adhesion on the
     hydrophobic cantilever "(41.3 microN +/- 0.18 ... n = 61)" and on
     the hydrophilic one "(40.4 microN +/- 0.13 ... n = 70)"; and the
     verdict, "we reject the hypothesis that wet, capillary interactions
     are necessary for gecko adhesion".

   ARITHMETIC DONE HERE, each checked against a figure the paper prints
     194 microN x 500,000 = 97 N              vs the paper's "100 N"
     97 N / 10 N                = 9.7x        vs "nearly 10-fold"
     10 N / 100 mm2 = 0.1 N/mm2 = 0.99 atm    vs "(~1 atm)"
     (41.3 - 40.4) / 41.3       = 2.2%        vs "differed by only 2%"
     One atmosphere is 101,325 Pa exactly, 10th CGPM (1954) Res. 4.

   SIX REFUSALS
     1. NOT suction, and not as an assertion: the pad's own bar is drawn
        past the column of air that is all suction can ever supply.
     2. NOT glue, on the authors' ground: no skin glands on a lizard foot.
     3. NOT "holds N times its own weight". No body mass for Gekko gecko
        was sourced, so no multiple of weight is spoken, written or drawn.
        The beat that would have carried it carries the ten-fold gap.
     4. NOT demonstrated in a vacuum. The 2002 paper has no vacuum test;
        the 2000 paper only cites a 1934 German paper this package did
        not open. The surface-energy experiment replaces that leg.
     5. NOT that water plays no part. Capillary action was rejected as
        NECESSARY, which is not the same as absent, and the 2000 paper
        leaves adsorbed water open in its own words.
     6. NO setae-per-square-millimetre figure anywhere. The two papers
        disagree by about threefold and neither cited source was opened.
        The count on screen is half a million PER FOOT, which is the
        figure the hundred newtons is actually built from.
   ===================================================================== */
const PIECE={ no:77, slug:'gecko', tags:['WILDLIFE','PHYSICS'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not suction",
  title:"how does a gecko hold on to glass",
  blurb:"A pad holds harder than the atmosphere can press, and a lizard has no glands on its feet. What is left is half a million hairs -- and one hair's grip turns out to be a property of how it was put down, not of what it is made of." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=101.1, VOHASH="502d69a6a9dc";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.497,w:["How", "does", "a", "gecko", "hold", "on", "to", "glass?"],t:[0.82, 1.0, 1.29, 1.32, 1.65, 1.92, 2.01, 2.1]},
  {b:'SUCK',a:4.347,z:8.584,w:["Not", "suction.", "Peel", "a", "sucker", "off", "a", "window", "and", "you", "are", "fighting", "the", "air", "outside", "it."],t:[4.347, 4.647, 5.347, 5.677, 5.757, 6.427, 6.507, 6.587, 7.107, 7.217, 7.327, 7.437, 7.67, 7.904, 8.137, 8.507]},
  {b:'SUCK',a:9.334,z:13.847,w:["A", "gecko", "pad", "holds", "harder", "than", "the", "atmosphere", "can", "press.", "So", "it", "is", "not", "that."],t:[9.334, 9.464, 9.824, 10.054, 10.614, 10.944, 11.264, 11.494, 12.007, 12.521, 13.034, 13.164, 13.334, 13.394, 13.584]},
  {b:'GLAND',a:15.697,z:19.877,w:["Not", "glue", "either.", "A", "lizard", "has", "no", "glands", "anywhere", "on", "its", "feet."],t:[15.697, 15.947, 16.287, 17.057, 17.127, 17.537, 17.777, 17.887, 18.377, 18.887, 19.027, 19.237]},
  {b:'DIVIDE',a:21.727,z:25.196,w:["What", "it", "has", "is", "hair.", "One", "foot", "carries", "about", "half", "a", "million", "of", "them."],t:[21.727, 21.872, 22.017, 22.232, 22.447, 22.987, 23.137, 23.337, 23.687, 24.147, 24.197, 24.257, 24.547, 24.787]},
  {b:'ONE',a:27.046,z:30.426,w:["Take", "one", "hair,", "touch", "it", "to", "a", "surface,", "and", "pull", "it", "straight", "off."],t:[27.096, 27.346, 27.566, 28.136, 28.376, 28.526, 28.711, 28.896, 29.526, 29.656, 29.826, 29.916, 30.236]},
  {b:'ONE',a:31.176,z:34.565,w:["Under", "a", "micronewton.", "That", "is", "nothing.", "It", "would", "not", "hold", "a", "crumb."],t:[31.176, 31.626, 32.176, 32.726, 32.966, 33.076, 33.696, 33.806, 34.086, 34.236, 34.456, 34.516]},
  {b:'PLACE',a:36.415,z:40.95,w:["Now", "push", "it", "in", "first,", "and", "drag", "it", "five", "micrometres", "along", "before", "you", "pull."],t:[36.415, 36.965, 37.215, 37.505, 37.675, 38.275, 38.465, 38.705, 38.985, 39.46, 39.935, 40.255, 40.545, 40.695]},
  {b:'PLACE',a:41.7,z:45.435,w:["Ten", "times", "the", "force,", "on", "the", "same", "wire,", "from", "the", "same", "hair."],t:[41.7, 42.24, 42.69, 42.96, 43.41, 43.59, 43.86, 44.22, 44.66, 44.78, 44.92, 45.1]},
  {b:'PLACE',a:46.185,z:50.827,w:["On", "a", "better", "sensor", "the", "best", "hairs", "reached", "a", "hundred", "and", "ninety", "four", "micronewtons."],t:[46.185, 46.295, 46.345, 46.675, 47.145, 47.345, 47.72, 48.095, 48.52, 48.946, 49.371, 49.796, 50.222, 50.647]},
  {b:'STACK',a:52.677,z:56.522,w:["Half", "a", "million", "hairs", "at", "that", "force", "is", "a", "hundred", "newtons", "on", "one", "foot."],t:[52.707, 52.967, 53.037, 53.537, 53.897, 54.187, 54.317, 54.717, 54.92, 55.124, 55.327, 55.717, 55.877, 56.107]},
  {b:'STACK',a:57.272,z:61.953,w:["A", "foot", "has", "been", "measured", "at", "ten.", "The", "multiplication", "is", "out", "by", "ten", "times."],t:[57.272, 57.422, 57.542, 57.702, 57.932, 58.382, 58.707, 59.032, 59.272, 60.582, 60.782, 60.822, 61.147, 61.472]},
  {b:'TENTH',a:63.803,z:66.975,w:["So", "the", "hairs", "are", "not", "all", "gripping.", "The", "question", "is", "what", "grips", "at", "all."],t:[63.863, 63.933, 64.133, 64.463, 64.663, 64.863, 65.063, 65.623, 65.783, 66.203, 66.303, 66.513, 66.773, 66.873]},
  {b:'GAP',a:68.825,z:75.016,w:["Two", "answers", "left.", "A", "film", "of", "water", "bridging", "every", "tip,", "or", "nothing", "but", "closeness."],t:[68.835, 69.255, 69.955, 70.615, 70.705, 71.085, 71.275, 71.795, 72.335, 73.465, 73.505, 73.625, 74.015, 74.205]},
  {b:'GAP',a:75.766,z:78.91,w:["They", "disagree", "about", "one", "thing,", "so", "they", "can", "be", "separated."],t:[75.766, 76.096, 76.786, 77.236, 77.846, 77.926, 77.966, 78.116, 78.236, 78.336]},
  {b:'TEST',a:80.76,z:85.645,w:["Put", "a", "gecko", "on", "a", "surface", "water", "hates,", "then", "on", "one", "water", "spreads", "across."],t:[80.8, 81.02, 81.09, 81.51, 81.68, 81.76, 82.35, 82.77, 83.24, 83.58, 83.75, 84.01, 84.5, 85.05]},
  {b:'TEST',a:86.395,z:90.383,w:["Water", "would", "care.", "The", "grip", "did", "not", "move.", "Two", "percent,", "either", "way."],t:[86.395, 86.795, 87.025, 87.515, 87.735, 88.035, 88.475, 88.605, 88.872, 89.138, 89.405, 90.105]},
  {b:'END',a:92.233,z:96.485,w:["Nothing", "is", "stuck", "to", "anything.", "It", "is", "only", "very", "close,", "in", "very", "many", "places."],t:[92.233, 92.703, 92.843, 93.223, 93.293, 93.668, 94.043, 94.173, 94.493, 94.813, 95.233, 95.383, 95.693, 96.003]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.497},
  SUCK:{sc:3.95,a:4.347,z:13.847},
  GLAND:{sc:15.3,a:15.697,z:19.877},
  DIVIDE:{sc:21.33,a:21.727,z:25.196},
  ONE:{sc:26.65,a:27.046,z:34.565},
  PLACE:{sc:36.02,a:36.415,z:50.827},
  STACK:{sc:52.28,a:52.677,z:61.953},
  TENTH:{sc:63.4,a:63.803,z:66.975},
  GAP:{sc:68.42,a:68.825,z:78.91},
  TEST:{sc:80.36,a:80.76,z:90.383},
  END:{sc:91.83,a:92.233,z:96.485},
};
const SENT={
  HOOK:[0],
  SUCK:[1,2],
  GLAND:[3],
  DIVIDE:[4],
  ONE:[5,6],
  PLACE:[7,8,9],
  STACK:[10,11],
  TENTH:[12],
  GAP:[13,14],
  TEST:[15,16],
  END:[17],
};
/* ===== the numbers ================================================== */
const SETAE  = 500000;   /* "nearly five hundred thousand" hairs, ONE FOOT */
const F_PERP = 0.6;      /* microN, wire gauge, perpendicular preload only  */
const F_DRAG = 13.6;     /* microN, SAME wire gauge, pushed in then dragged */
const F_BEST = 194;      /* microN, MEMS cantilever -- a DIFFERENT gauge    */
const F_FOOT = 10;       /* N, whole foot (Irschick 1996, via the 2000 paper)*/
const A_PAD  = 100;      /* mm2 of pad area that produced it               */
const ATM    = 101325;   /* Pa, 10th CGPM (1954) Res. 4                    */
const S_PHOB = 41.3, S_PHIL = 40.4;   /* microN, 2002 paper, two surfaces   */

const F_PRED = F_BEST*1e-6*SETAE;            /* 97 N   vs the paper's 100 N */
const GAPX   = F_PRED/F_FOOT;                /* 9.7x   vs "nearly 10-fold"  */
const P_FOOT = (F_FOOT/(A_PAD*1e-6))/ATM;    /* 0.99 atm vs the paper's ~1  */
const DIFF   = (S_PHOB-S_PHIL)/S_PHOB*100;   /* 2.2%   vs "only 2%"         */
const DRAGX  = F_DRAG/F_PERP;                /* 22.7x; the paper says "over
                                                ten times" and so does this
                                                piece -- never the raw ratio,
                                                because the SDs are 0.7 and
                                                2.6 and the authors rounded
                                                down for that reason. */

/* --- self-check: the arithmetic the picture shows, or do not draw ---- */
(()=>{ const bad=[];
  if(!(F_PRED>90&&F_PRED<105)) bad.push('predicted foot force '+F_PRED);
  if(!(GAPX>9&&GAPX<10.5))     bad.push('the gap '+GAPX);
  if(!(P_FOOT>0.9&&P_FOOT<1.1))bad.push('foot pressure '+P_FOOT);
  if(!(DIFF>1.5&&DIFF<2.5))    bad.push('surface difference '+DIFF);
  if(!(DRAGX>10))              bad.push('drag ratio under ten '+DRAGX);
  if(bad.length) console.error('#077 self-check: '+bad.join(' | '));
})();

/* ===== THE ONE DIAGRAM ==============================================
   ONE patch of toe pad, in ONE frame, taken down through four
   magnifications and back out again. The frame never moves; only what
   is inside it changes scale, which is the only way the half million
   hairs and the flat pad can be seen to be the same square of toe. == */
const ST={x:48,y:108,w:336,h:214};       /* 48..384 x 108..322 */
const STR=ST.x+ST.w, STB=ST.y+ST.h;
const MET={base:552,top:402,w:54};       /* the meter under the frame   */
const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* the frame: corner ticks only. It is a window, not an instrument, so
   it registers nothing -- its CONTENTS each register themselves. */
function stage(k){
  k=H.clamp(k==null?1:k); if(k<=0.01) return;
  const c=dim(0.62), L=18;
  [[ST.x,ST.y,1,1],[STR,ST.y,-1,1],[ST.x,STB,1,-1],[STR,STB,-1,-1]]
    .forEach(q=>{ linePix([[q[0],q[1]],[q[0]+q[2]*L,q[1]]],c,2);
                  linePix([[q[0],q[1]],[q[0],q[1]+q[3]*L]],c,2); });
}

/* --- the toe pad on glass, lamella by lamella ----------------------- */
function pad(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const gy=o.gy==null?296:o.gy;
  const cx=o.cx==null?216:o.cx, w=o.w==null?196:o.w;
  const drop=Math.round((1-H.clamp(o.down==null?1:o.down))*42);
  if(!o.noground) linePix([[ST.x+10,gy],[STR-10,gy]],dim(0.40),2);
  for(let i=0;i<5;i++){
    const ww=Math.round(w*(1-i*0.07));
    const yy=gy-10-i*17-drop;
    rect(cx-(ww>>1),yy,ww,13,H.rgba(H.mix(P.grass,P.ink,0.46+i*0.05),k));
    linePix([[cx-(ww>>1),yy],[cx+(ww>>1),yy]],
            H.rgba(H.mix(P.bone,P.ink,0.54),k),1);
  }
  rect(cx-(w>>1)-10,gy-98-drop,w+20,14,H.rgba(H.mix(P.grass,P.ink,0.60),k));
  if(GBOX)GBOX.push({x:cx-(w>>1)-12,y:gy-100-drop,w:w+24,
                     h:(gy+4)-(gy-100-drop),k:o.key||'pad'});
}

/* --- the same square, resolved. 50 blocks of ten thousand hairs ----- */
function field(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const cols=10,rows=5,px0=ST.x+16,py0=ST.y+22,gw=31,gh=37;
  const ph=o.ph||0;
  const fill=H.clamp(o.fill==null?1:o.fill)*cols*rows;
  const lit=(o.lit==null)?1:H.clamp(o.lit);
  for(let i=0;i<cols*rows;i++){
    if(i>=fill) break;
    const a=Math.min(1,fill-i);
    const c=i%cols, r=(i/cols)|0;
    const x=px0+c*gw, y=py0+r*gh;
    /* a block is alive if its index falls inside the surviving share */
    const alive=(((i*7)%50)/50)<lit;
    const col=alive?H.mix(P.cyan,P.ink,0.30):H.mix(P.bone,P.ink,0.80);
    const fk=alive?(0.82+0.18*Math.sin(ph*2.1+i)):1;
    for(let h=0;h<6;h++)
      rect(x+h*4,y+4,2,20,H.rgba(col,k*a*fk));
    rect(x,y+25,24,2,H.rgba(H.mix(P.bone,P.ink,0.66),k*a));
  }
  if(GBOX)GBOX.push({x:ST.x+12,y:ST.y+18,w:cols*gw+4,h:rows*gh+2,k:'field'});
}

/* --- one hair, taken out of that field ------------------------------ */
function seta(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const x=o.x, y=o.y, L=o.L==null?96:o.L;
  const lean=o.lean||0;                     /* radians from vertical    */
  const tx=x+Math.sin(lean)*L, ty=y+Math.cos(lean)*L;
  linePix([[x,y],[tx,ty]],H.rgba(H.mix(P.bone,P.ink,0.34),k),4);
  /* the spatulae: a fan at the far end, and they are what touches */
  const n=11, sp=o.spread==null?1:H.clamp(o.spread);
  for(let i=0;i<n;i++){
    const u=(i/(n-1))-0.5;
    const a=lean+u*0.9*sp;
    const ex=tx+Math.sin(a)*16, ey=ty+Math.cos(a)*16;
    linePix([[tx,ty],[ex,ey]],H.rgba(H.mix(P.cyan,P.ink,0.34),k),2);
    rect(Math.round(ex)-2,Math.round(ey)-2,4,4,
         H.rgba(H.mix(P.cyan,P.ink,0.24),k));
  }
  if(GBOX)GBOX.push({x:Math.min(x,tx)-22,y:Math.min(y,ty)-6,
                     w:Math.abs(tx-x)+44,h:Math.abs(ty-y)+30,k:o.key||'seta'});
}

/* --- the wire gauge. ONE instrument, used twice, which is the only
   reason the ten-times claim is a comparison and not a juxtaposition. */
function wire(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const x0=o.x0==null?ST.x+30:o.x0, y=o.y==null?ST.y+60:o.y;
  const len=o.len==null?250:o.len, bend=Math.round((o.bend||0)*34);
  const pts=[];
  for(let i=0;i<=12;i++){ const u=i/12;
    pts.push([x0+len*u, y+bend*u*u]); }
  linePix(pts,H.rgba(H.mix(P.gold,P.ink,0.22),k),3);
  rect(x0-8,y-16,8,32,H.rgba(H.mix(P.bone,P.ink,0.52),k));
  if(GBOX)GBOX.push({x:x0-10,y:y-18,w:len+14,h:36+Math.abs(bend),k:'wire'});
  return [x0+len, y+bend];
}
/* the better sensor: a cantilever with a readout that climbs */
function sensor(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const x0=o.x0==null?ST.x+30:o.x0, y=o.y==null?ST.y+56:o.y;
  const len=o.len==null?250:o.len, bend=Math.round((o.bend||0)*30);
  linePix([[x0,y],[x0+len,y+bend]],H.rgba(H.mix(P.ice,P.ink,0.26),k),5);
  rect(x0-10,y-20,10,40,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  for(let i=1;i<6;i++) rect(x0+i*40,y+Math.round(bend*i/6)-9,2,7,
                            H.rgba(H.mix(P.bone,P.ink,0.60),k));
  if(GBOX)GBOX.push({x:x0-12,y:y-22,w:len+16,h:44+Math.abs(bend),k:'sens'});
  return [x0+len, y+bend];
}

/* --- the sucker, which is a yardstick and then leaves --------------- */
function sucker(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const cx=o.cx==null?130:o.cx, gy=o.gy==null?296:o.gy;
  const taut=H.clamp(o.taut||0);
  const h=Math.round(46-taut*16);
  linePix([[cx-52,gy],[cx+52,gy]],dim(0.40),2);
  const pts=[];
  for(let i=0;i<=16;i++){ const u=i/16;
    pts.push([cx-46+92*u, gy-Math.sin(u*Math.PI)*h]); }
  linePix(pts,H.rgba(H.mix(P.bone,P.ink,0.42),k),3);
  rect(cx-4,gy-h-26,8,26,H.rgba(H.mix(P.bone,P.ink,0.52),k));
  /* the air doing the work, pressing in from outside */
  for(let i=0;i<5;i++){
    const ax=cx-60+i*30, ay=gy-96;
    linePix([[ax,ay],[ax,ay+22]],H.rgba(H.mix(P.ice,P.ink,0.44),k),1);
    linePix([[ax-4,ay+16],[ax,ay+22],[ax+4,ay+16]],
            H.rgba(H.mix(P.ice,P.ink,0.44),k),1);
  }
  if(GBOX)GBOX.push({x:cx-62,y:gy-100,w:124,h:104,k:'suck'});
}

/* --- the meter under the frame. Everything measured in this piece is
   drawn here, at the scale it was measured at. ---------------------- */
function bars(list,k,ceil){
  k=H.clamp(k==null?1:k); if(k<=0.01) return;
  const H0=MET.base-MET.top;
  if(ceil!=null){
    const cy=Math.round(MET.base-H0*H.clamp(ceil));
    for(let x=ST.x+6;x<STR-6;x+=9) rect(x,cy,5,2,
      H.rgba(H.mix(P.red,P.ink,0.26),k));
    if(GBOX)GBOX.push({x:ST.x+6,y:cy-3,w:(STR-12)-(ST.x+6),h:8,k:'ceil'});
  }
  list.forEach((b)=>{
    const v=H.clamp(b.v), h=Math.round(H0*v);
    if(h<2) return;
    const x=b.x-(MET.w>>1);
    if(b.ghost) linePix([[x,MET.base],[x,MET.base-h],
                         [x+MET.w,MET.base-h],[x+MET.w,MET.base]],
                        H.rgba(b.c||H.mix(P.bone,P.ink,0.40),k),2);
    else rect(x,MET.base-h,MET.w,h,
              H.rgba(b.c||H.mix(P.cyan,P.ink,0.30),k));
    if(GBOX)GBOX.push({x:x-2,y:MET.base-h-2,w:MET.w+4,h:h+4,k:b.key||'bar'});
  });
  linePix([[ST.x+6,MET.base+2],[STR-6,MET.base+2]],dim(0.62),2);
  /* the axis, so an almost-empty meter reads as a measurement and not
     as a blank half of the frame */
  linePix([[ST.x+6,MET.top],[ST.x+6,MET.base]],dim(0.66),2);
  for(let i=0;i<=5;i++){
    const yy=Math.round(H.lerp(MET.base,MET.top,i/5));
    rect(ST.x+6,yy,(i%5===0)?12:7,2,dim(i%5===0?0.56:0.70));
  }
}

/* --- GLAND: the cross-section, scrolling ---------------------------- */
function skin(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const y=o.y==null?ST.y+56:o.y, h=54, sc=Math.round(o.scroll||0)%34;
  const lane=(yy,glands,col)=>{
    rect(ST.x+14,yy,ST.w-28,h,H.rgba(H.mix(col,P.ink,0.74),k));
    linePix([[ST.x+14,yy],[STR-14,yy],[STR-14,yy+h],[ST.x+14,yy+h],
             [ST.x+14,yy]],dim(0.56),1);
    for(let x=ST.x+14-sc;x<STR-14;x+=34){
      const xx=Math.max(ST.x+16,Math.min(STR-18,x));
      linePix([[xx,yy+4],[xx,yy+h-4]],H.rgba(H.mix(col,P.ink,0.54),k),1);
      if(glands&&xx+16<STR-24){ B.save();B.beginPath();B.arc(xx+16,yy+h-16,7,0,6.2832);
        B.fillStyle=H.rgba(H.mix(P.gold,P.ink,0.22),k);B.fill();B.restore(); }
    }
  };
  lane(y,false,P.grass);
  lane(y+h+30,true,P.earth);
  if(GBOX){GBOX.push({x:ST.x+12,y:y-2,w:ST.w-24,h:h+4,k:'sk0'});
           GBOX.push({x:ST.x+12,y:y+h+28,w:ST.w-24,h:h+4,k:'sk1'});}
}

/* --- GAP: under one tip, at the only scale where the question lives - */
function gapview(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const y=o.y==null?ST.y+120:o.y, gx=ST.x+40, gw=ST.w-80;
  rect(gx,y+26,gw,16,H.rgba(H.mix(P.ice,P.ink,0.66),k));          /* glass */
  rect(gx+50,y-34,gw-100,26,H.rgba(H.mix(P.cyan,P.ink,0.34),k));  /* tip   */
  linePix([[gx+50,y-8],[gx+gw-50,y-8]],H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  const wet=H.clamp(o.wet||0);
  if(wet>0.01){
    const ww=Math.round((gw-120)*wet);
    rect(gx+60,y-6,ww,30,H.rgba(H.mix(P.ice,P.ink,0.30),k*wet));
  }
  const near=H.clamp(o.near||0), ph=o.ph||0;
  if(near>0.01) for(let i=0;i<14;i++){
    const x=gx+62+i*((gw-124)/13);
    rect(Math.round(x),y+4+Math.round(Math.sin(ph*2+i)*2),3,3,
         H.rgba(H.mix(P.gold,P.ink,0.16),k*near));
  }
  if(GBOX)GBOX.push({x:gx+46,y:y-38,w:gw-92,h:84,k:'gap'});
}

/* --- TEST: the two surfaces, named by what water does on them ------- */
function wafer(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const cx=o.cx, y=o.y==null?ST.y+120:o.y, w=132;
  rect(cx-(w>>1),y,w,12,H.rgba(H.mix(P.ice,P.ink,0.60),k));
  const d=H.clamp(o.drop||0);
  if(d>0.01){
    if(o.beads){ const r=Math.round(16*d);
      B.save();B.beginPath();B.arc(cx,y-r+3,r,0,6.2832);
      B.fillStyle=H.rgba(H.mix(P.ice,P.ink,0.22),k);B.fill();B.restore(); }
    else { const ww=Math.round((w-16)*d);
      rect(cx-(ww>>1),y-6,ww,7,H.rgba(H.mix(P.ice,P.ink,0.22),k)); }
  }
  if(GBOX)GBOX.push({x:cx-(w>>1)-4,y:y-26,w:w+8,h:44,k:o.key||'waf'});
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:372,ground:470}};

/* ===== the cold open: one toe coming down on glass ================== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const gy=Q.open.ground, cx=Q.open.cx;
  linePix([[60,gy],[372,gy]],H.rgba(H.mix(P.bone,P.ink,0.46),k),2);
  const down=H.clamp(gag);
  const drop=Math.round((1-down)*54);
  for(let i=0;i<5;i++){
    const ww=Math.round(206*(1-i*0.07));
    const yy=gy-10-i*17-drop;
    rect(cx-(ww>>1),yy,ww,13,H.rgba(H.mix(P.grass,P.ink,0.46+i*0.05),k));
    linePix([[cx-(ww>>1),yy],[cx+(ww>>1),yy]],
            H.rgba(H.mix(P.bone,P.ink,0.54),k),1);
  }
  rect(cx-113,gy-98-drop,226,14,H.rgba(H.mix(P.grass,P.ink,0.60),k));
  if(down>0.6){ const a=H.clamp(down*2.5-1.5);
    for(let i=0;i<14;i++)
      rect(cx-98+i*15,gy-8,3,8,H.rgba(H.mix(P.cyan,P.ink,0.30),k*a)); }
}

/* ===== the piece's declarations ====================================== */
const PARK=[372,590];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the sliver the first pull produced, and at the
   second wafer, which is the surface the water story needed. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[6].t[0]-0.25).toFixed(3), t1:+(VO[6].t[0]+1.25).toFixed(3),
          a:[300,380], b:[150,MET.base-14], r:PARK});
  A.push({t0:+(VO[15].t[9]-0.25).toFixed(3), t1:+(VO[15].t[9]+1.25).toFixed(3),
          a:[300,300], b:[296,ST.y+120], r:PARK});
  return A; })();

const CAPS=[['THE AIR OUTSIDE DOES IT.',1,6],
            ['HARDER THAN ONE ATMOSPHERE.',2,5],
            ['NOWHERE TO PUT GLUE.',3,4],
            ['HALF A MILLION HAIRS.',4,8],
            ['STRAIGHT OFF THE SURFACE.',5,6],
            ['NOT ENOUGH FOR A CRUMB.',6,4],
            ['PUSH IN, THEN DRAG.',7,3],
            ['SAME WIRE. SAME HAIR.',8,6],
            ['A BETTER SENSOR, A BIGGER NUMBER.',9,3],
            ['MULTIPLY IT OUT.',10,4],
            ['THE FOOT WAS MEASURED.',11,4],
            ['MOST OF THEM ARE NOT.',12,4],
            ['WATER, OR NOTHING AT ALL.',13,5],
            ['ONE THING SEPARATES THEM.',14,2],
            ['ONE BEADS. ONE SPREADS.',15,6],
            ['IT DID NOT MOVE.',16,4],
            ['VERY CLOSE, VERY OFTEN.',17,6]];
const BOOSTS=[[1,6,1.56,0.42],[2,5,1.54,0.40],[3,4,1.52,0.38],
              [4,8,1.58,0.44],[5,6,1.60,0.46],[6,4,1.54,0.40],
              [7,3,1.56,0.42],[8,6,1.52,0.38],[9,3,1.58,0.44],
              [10,4,1.60,0.46],[11,4,1.56,0.42],[12,4,1.54,0.40],
              [13,5,1.52,0.38],[14,2,1.56,0.42],[15,6,1.58,0.44],
              [16,4,1.54,0.40],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.SUCK.sc   ? 'ONE TOE ON GLASS'
  : T<BEAT.GLAND.sc  ? 'MORE THAN AIR CAN DO'
  : T<BEAT.DIVIDE.sc ? 'NO GLANDS AT ALL'
  : T<BEAT.ONE.sc    ? 'HALF A MILLION HAIRS'
  : T<BEAT.PLACE.sc  ? 'ONE HAIR ON A WIRE'
  : T<BEAT.STACK.sc  ? 'HOW IT WAS PUT DOWN'
  : T<BEAT.TENTH.sc  ? 'A HUNDRED AGAINST TEN'
  : T<BEAT.GAP.sc    ? 'NINE IN TEN ARE NOT'
  : T<BEAT.TEST.sc   ? 'TWO ANSWERS LEFT'
  : T<BEAT.END.sc    ? 'SAME GRIP, BOTH WAYS'
  :                    'NOT STUCK, ONLY NEAR';
const WINNAME='gecko';
const MUSIC=[92,[130.81,155.56,174.61,196.00,174.61,155.56,146.83,130.81]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<5;i++) add(VO[1].t[4]+i*0.34,'sub',i%2);      // the sucker
  add(w(2,4),'mos');                                           // past the line
  for(let i=0;i<4;i++) add(VO[3].t[3]+i*0.40,'knock');         // no glands
  for(let i=0;i<10;i++) add(VO[4].t[6]+i*0.17,'click');        // the counting
  add(w(5,8),'draw');                                          // the pull
  add(w(6,0),'buzz',0);                                        // nothing
  for(let i=0;i<6;i++) add(VO[7].t[5]+i*0.22,'tag',i%3);       // the drag
  add(w(8,0),'snap');                                          // ten times
  for(let i=0;i<8;i++) add(VO[9].t[4]+i*0.24,'blip',i%4);      // the climb
  for(let i=0;i<9;i++) add(VO[10].t[2]+i*0.20,'click');        // the stacking
  add(w(11,5),'zap',1);                                        // the gap
  for(let i=0;i<6;i++) add(VO[12].t[2]+i*0.26,'sub',i%2);      // going dark
  add(w(13,3),'draw'); add(w(13,10),'draw');                   // two answers
  add(w(14,4),'mos');                                          // they disagree
  add(w(15,6),'buzz',0); add(w(15,11),'buzz',1);               // two surfaces
  add(w(16,4),'snap');                                         // it did not move
  add(BEAT.END.sc+0.3,'open');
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
    const HEAD=(s)=>px(s,216,IT+4,16,dim(0.16),'center','"Silkscreen"');
    const AXL=(s,y)=>px(s,ST.x+6,y,14,dim(0.44),null,'"Silkscreen"');
    const AXR=(s,y)=>px(s,STR-6,y,14,dim(0.44),'right','"Silkscreen"');
    const NAME=(s,x)=>px(s,x,560,14,dim(0.42),'center','"Silkscreen"');
    const VAL=(s,x,v,sc)=>px(s,x,MET.base-Math.round((MET.base-MET.top)*
        H.clamp(v/sc))-20,14,H.rgba(H.mix(P.gold,P.ink,0.14)),
        'center','"Silkscreen"');
    const plate=(s,cx,cy,w,cut)=>{
      linePix([[cx-w/2,cy],[cx+w/2,cy],[cx+w/2,cy+34],[cx-w/2,cy+34],
               [cx-w/2,cy]],dim(0.62),1);
      px(s,cx,cy+11,14,dim(cut>0.5?0.70:0.34),'center','"Silkscreen"');
      if(cut>0.02) linePix([[cx-w/2+4,cy+30],[cx-w/2+4+(w-8)*H.clamp(cut),cy+4]],
                           H.rgba(H.mix(P.red,P.ink,0.22)),2);
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ SUCK -- the sucker is a yardstick. Its own bar is
       drawn against the only thing it has to work with, which is the
       column of air outside it. ===================================== */
    if(T>=BEAT.SUCK.sc&&T<BEAT.GLAND.sc){
      HEAD(after(2,0)?'PAST WHAT AIR CAN DO':'A SUCKER IS JUST THE AIR');
      stage(1);
      const t1=H.ease.inOut(mp(VO[1].t[3],VO[1].t[13]));
      sucker({cx:126,taut:t1});
      pad({cx:300,w:130,down:1});
      const sv=0.55*H.clamp(t1*1.6)-0.24*H.clamp(mp(VO[1].t[12],VO[1].z));
      const pv=0.70*H.ease.inOut(mp(VO[2].t[0],VO[2].t[7]));
      bars([{x:126,v:Math.max(0,sv),c:H.mix(P.bone,P.ink,0.46),key:'bs'},
            {x:300,v:pv,c:H.mix(P.cyan,P.ink,0.28),key:'bp'}],1,0.62);
      AXL('ALL SUCTION CAN GIVE',434);
      NAME('A SUCKER',126); NAME('THE PAD',300);
    }

    /* ============ GLAND -- the second folk answer, refused on the
       authors' own ground: there is nothing there to make glue with. = */
    if(T>=BEAT.GLAND.sc&&T<BEAT.DIVIDE.sc){
      HEAD('NO GLANDS ON A LIZARD');
      stage(1);
      skin({y:ST.y+40,scroll:(T-BEAT.GLAND.sc)*26});
      px('A LIZARD FOOT',ST.x+20,126,14,dim(0.42),null,'"Silkscreen"');
      px('SKIN THAT HAS THEM',ST.x+20,210,14,dim(0.42),null,'"Silkscreen"');
      const cut=mp(VO[3].t[2],VO[3].z);
      plate('SUCTION',126,430,156,H.clamp(cut*2));
      plate('GLUE',300,430,156,H.clamp(cut*2-1));
    }

    /* ============ DIVIDE -- the same square, closer. Fifty blocks of
       ten thousand, counted in for the whole line. =================== */
    if(T>=BEAT.DIVIDE.sc&&T<BEAT.ONE.sc){
      HEAD('THE SAME SQUARE, CLOSER');
      stage(1);
      const f=H.clamp(mp(VO[4].t[4],VO[4].z));
      field({fill:f,ph:M});
      const bw=(STR-20)-(ST.x+20);
      rect(ST.x+20,470,Math.round(bw*f),22,
           H.rgba(H.mix(P.cyan,P.ink,0.30)));
      linePix([[ST.x+20,470],[STR-20,470],[STR-20,492],[ST.x+20,492],
               [ST.x+20,470]],dim(0.62),1);
      if(GBOX)GBOX.push({x:ST.x+18,y:468,w:bw+4,h:26,k:'cnt'});
      px('HAIRS ON ONE FOOT',ST.x+20,444,14,dim(0.44),null,'"Silkscreen"');
      px(String(Math.round(f*50)*10000).replace(/\B(?=(\d{3})+(?!\d))/g,','),
         STR-20,444,14,H.rgba(H.mix(P.gold,P.ink,0.14)),
         'right','"Silkscreen"');
    }

    /* ============ ONE -- one hair out of that field, on the wire
       gauge, pulled straight off. The sliver is the answer. ========== */
    if(T>=BEAT.ONE.sc&&T<BEAT.PLACE.sc){
      HEAD(after(6,0)?'THAT IS NOT A GRIP':'ONE HAIR, PULLED OFF');
      stage(1);
      const pull=H.clamp(mp(VO[5].t[8],VO[5].z));
      const e=wire({x0:ST.x+40,y:ST.y+70,len:250,bend:-0.12*pull});
      seta({x:e[0],y:e[1]+8,L:70,lean:0,spread:1-0.55*pull});
      linePix([[ST.x+30,ST.y+156],[STR-20,ST.y+156]],dim(0.44),2);
      bars([{x:150,v:F_PERP/20,c:H.mix(P.cyan,P.ink,0.28),key:'b0'}],
           H.clamp(mp(VO[5].t[10],VO[5].z)),null);
      AXL('FULL SCALE 20',386);
      if(after(5,10)) VAL(String(F_PERP),150,F_PERP,20);
      NAME('PULLED STRAIGHT OFF',150);
      /* the crumb it would not hold, actually falling */
      if(after(6,6)){
        const d=H.clamp(mp(VO[6].t[6],VO[6].z));
        const cy=Math.round(H.lerp(420,MET.base-6,H.ease.in?H.ease.in(d):d));
        rect(300,cy,7,6,H.rgba(H.mix(P.earth,P.ink,0.30)));
        rect(305,cy-4,5,5,H.rgba(H.mix(P.earth,P.ink,0.30)));
        px('A CRUMB',300,560,14,dim(0.42),'center','"Silkscreen"');
      }
    }

    /* ============ PLACE -- the same hair and the SAME wire, loaded a
       second way; then a different sensor, and the scale under the
       bars changes with it, on screen, because the source's number
       changes with it too. ========================================== */
    if(T>=BEAT.PLACE.sc&&T<BEAT.STACK.sc){
      HEAD(after(9,0)?'A DIFFERENT SENSOR':'PUSHED IN, THEN DRAGGED');
      stage(1);
      const drag=H.ease.inOut(mp(VO[7].t[4],VO[7].t[11]));
      const swap=H.ease.inOut(mp(VO[9].t[0],VO[9].t[4]));
      const climb=H.clamp(mp(VO[9].t[4],VO[9].z));
      const sc=H.lerp(20,200,swap);
      if(swap<0.5){
        const e=wire({x0:ST.x+40,y:ST.y+70,len:250,bend:0.30*drag});
        seta({x:e[0]-Math.round(drag*26),y:e[1]+8,L:70,lean:drag*0.55,
              spread:1});
      } else {
        const e=sensor({x0:ST.x+40,y:ST.y+70,len:250,bend:0.42*climb});
        seta({x:e[0]-Math.round(climb*30),y:e[1]+8,L:70,lean:0.5,spread:1});
      }
      linePix([[ST.x+30,ST.y+156],[STR-20,ST.y+156]],dim(0.44),2);
      const L=[{x:110,v:F_PERP/sc,c:H.mix(P.bone,P.ink,0.52),key:'b0'}];
      if(after(8,0)) L.push({x:216,v:F_DRAG/sc*H.clamp(mp(VO[8].t[0],VO[8].t[5])),
                             c:H.mix(P.cyan,P.ink,0.28),key:'b1'});
      if(swap>0.02) L.push({x:322,v:F_BEST/sc*climb,
                            c:H.mix(P.gold,P.ink,0.22),key:'b2'});
      bars(L,1,null);
      AXL('FULL SCALE '+Math.round(sc),386);
      VAL(String(F_PERP),110,F_PERP,sc);
      if(after(8,5)) VAL(String(F_DRAG),216,F_DRAG,sc);
      if(climb>0.6) VAL(String(F_BEST),322,F_BEST,sc);
      NAME('STRAIGHT OFF',110); NAME('DRAGGED',216);
      if(swap>0.3) NAME('BEST ONE',322);
    }

    /* ============ STACK -- row 11 performs the multiplication the
       viewer expects and row 12 takes it away. The gap is left
       standing; nothing closes it. ================================== */
    if(T>=BEAT.STACK.sc&&T<BEAT.TENTH.sc){
      HEAD(after(11,0)?'THE FOOT SAYS OTHERWISE':'MULTIPLY IT OUT');
      stage(1); field({fill:1,lit:1,ph:M});
      const fill=H.clamp(mp(VO[10].t[2],VO[10].t[12]));
      const meas=H.clamp(mp(VO[11].t[0],VO[11].t[5]));
      bars([{x:150,v:fill,c:H.mix(P.gold,P.ink,0.22),key:'bp'},
            {x:300,v:meas*0.10,c:H.mix(P.cyan,P.ink,0.28),key:'bm'}],1,null);
      AXR('FULL SCALE 100 N',386);
      if(fill>0.6) VAL('100 N',150,1,1);
      if(meas>0.6) VAL('10 N',300,0.10,1);
      NAME('IF ALL OF THEM HELD',150); NAME('MEASURED',300);
    }

    /* ============ TENTH -- the field going dark hair by hair, with the
       two bars still standing and still apart. ====================== */
    if(T>=BEAT.TENTH.sc&&T<BEAT.GAP.sc){
      HEAD('MOST OF THEM NEVER TOUCH');
      stage(1);
      const d=H.clamp(mp(VO[12].t[1],VO[12].z));
      field({fill:1,lit:H.lerp(1,0.1,d),ph:M});
      bars([{x:150,v:1,c:H.mix(P.gold,P.ink,0.22),ghost:true,key:'bp'},
            {x:300,v:0.10,c:H.mix(P.cyan,P.ink,0.28),key:'bm'}],1,null);
      AXR('FULL SCALE 100 N',386);
      VAL('100 N',150,1,1); VAL('10 N',300,0.10,1);
      NAME('NINE IN TEN GO DARK',216);
    }

    /* ============ GAP -- down to one tip, which is the only scale the
       remaining question lives at. The water bridge is drawn, and then
       drained, because that is what the test did to it. ============= */
    if(T>=BEAT.GAP.sc&&T<BEAT.TEST.sc){
      HEAD(after(14,0)?'THEY DISAGREE ON ONE THING':'DOWN TO ONE TIP');
      stage(1);
      const wet=H.clamp(mp(VO[13].t[3],VO[13].t[8]))
               -H.clamp(mp(VO[13].t[9],VO[13].z));
      const near=H.clamp(mp(VO[13].t[10],VO[13].z));
      gapview({y:ST.y+110,wet:Math.max(0,wet),near:near,ph:M});
      px('THE TIP',216,160,14,dim(0.42),'center','"Silkscreen"');
      px('THE GLASS',216,276,14,dim(0.42),'center','"Silkscreen"');
      plate('WATER BRIDGE',126,418,156,0);
      plate('CLOSENESS',300,418,156,0);
      if(after(14,0)){
        const a=H.clamp(mp(VO[14].t[0],VO[14].z));
        linePix([[126,452],[126,482],[300,482],[300,452]],
                H.rgba(H.mix(P.bone,P.ink,0.56),a),1);
        px('ONE NEEDS A WETTABLE SURFACE',216,492,14,
           H.rgba(H.mix(P.gold,P.ink,0.16),a),'center','"Silkscreen"');
      }
    }

    /* ============ TEST -- one toe, two surfaces chosen to disagree
       about exactly the thing the two answers disagree about, and the
       two bars going up together. =================================== */
    if(T>=BEAT.TEST.sc&&T<BEAT.END.sc){
      HEAD(after(16,0)?'IT MADE NO DIFFERENCE':'TWO SURFACES, ONE TOE');
      stage(1);
      const d1=H.clamp(mp(VO[15].t[2],VO[15].t[7]));
      const d2=H.clamp(mp(VO[15].t[8],VO[15].z));
      wafer({cx:136,y:ST.y+150,beads:true,drop:d1,key:'w0'});
      wafer({cx:296,y:ST.y+150,beads:false,drop:d2,key:'w1'});
      const u=H.ease.inOut(H.clamp(mp(VO[15].t[7],VO[16].t[1])));
      pad({cx:Math.round(H.lerp(136,296,u)),w:96,gy:230,down:1,noground:true});
      px('BEADS OFF',136,290,14,dim(0.42),'center','"Silkscreen"');
      px('SPREADS OUT',296,290,14,dim(0.42),'center','"Silkscreen"');
      const rise=H.ease.inOut(H.clamp(mp(VO[16].t[2],VO[16].t[8])));
      bars([{x:136,v:S_PHOB/50*rise,c:H.mix(P.cyan,P.ink,0.28),key:'t0'},
            {x:296,v:S_PHIL/50*rise,c:H.mix(P.cyan,P.ink,0.28),key:'t1'}],
           1,null);
      AXL('FULL SCALE 50',386);
      if(rise>0.7){ VAL(String(S_PHOB),136,S_PHOB,50);
                    VAL(String(S_PHIL),296,S_PHIL,50); }
      if(rise>0.9) NAME(DIFF.toFixed(1)+' PERCENT APART',216);
    }

    /* ============ END -- back out to one toe on glass, with the tips
       still moving under it. ======================================== */
    if(T>=BEAT.END.sc){
      HEAD('NO GLUE. NO VACUUM.');
      stage(1);
      pad({cx:216,w:196,gy:280,down:1});
      for(let i=0;i<22;i++)
        rect(118+i*8,282,3,7,H.rgba(H.mix(P.cyan,P.ink,0.30),
             0.55+0.45*Math.sin(M*2.4+i*0.6)));
      px('MANY SMALL CONTACTS',216,320,14,dim(0.42),'center','"Silkscreen"');
      bars([{x:136,v:S_PHOB/50,c:H.mix(P.cyan,P.ink,0.28),ghost:true,key:'t0'},
            {x:296,v:S_PHIL/50,c:H.mix(P.cyan,P.ink,0.28),ghost:true,key:'t1'}],
           1,null);
      AXL('FULL SCALE 50',386);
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
