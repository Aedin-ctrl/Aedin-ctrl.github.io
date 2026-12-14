/* =====================================================================
   #083  sap -- HOW HIGH CAN A TREE PULL WATER?            (MECHANISM)

   THE ARGUMENT
     Nothing below the water pushes it up a tree. The only thing that
     can push from below is the atmosphere, and the atmosphere runs out
     at 10.33 m. A redwood stands ten times past that, so the water is
     PULLED, and a pulled thread of water sits below zero pressure, in
     tension. Lifting it costs rho*g = 0.0098 MPa per metre, and that
     is not a model: before dawn, with transpiration negligible, five
     redwoods over 110 m read -0.0096 +/- 0.0007 MPa per metre, which
     is the hydrostatic gradient and nothing else. So the thread is
     already stretched by its own weight before a drop moves. But a
     liquid in tension does not sag -- it breaks: a bubble nucleates
     in one conduit, that conduit is finished, and the break is an
     EVENT, one ultrasonic emission per bubble. In these trees loss of
     conductivity begins at -1.9 MPa, and the highest branches already
     sit at -1.84 +/- 0.04 MPa. That is an argument about plumbing;
     the thing that has to live up there is a LEAF. Turgor -- the
     pressure that inflates a cell -- falls from 0.93 MPa at 50 m to
     0.48 MPa at 110 m, so the leaves stop being able to expand, and
     they visibly do: large and spread in the lower crown, small and
     scale-like at the top. That is not the light: a 2 m epiphytic
     redwood rooted in soil near the top of a 95 m redwood grew much
     more expanded leaves than its host IN THE SAME LIGHT, and a
     fallen upper-crown branch potted in wet soil did the same. Four
     independent leaf measurements run out at 122, 122, 125 and 130 m.
     The tallest tree ever measured is 112.7 m and is still putting on
     up to 0.25 m a year. The ceiling is not the wood giving way under
     its own weight. It is a leaf that can no longer inflate.

   WHERE EVERY NUMBER COMES FROM
     G. W. Koch, S. C. Sillett, G. M. Jennings & S. D. Davis, "The
     limits to tree height", Nature 428, 851-854 (22 April 2004),
     doi:10.1038/nature02417. Read 2026-12-14 from an Internet Archive
     capture of the full PDF; the abstract was checked word for word
     against the publisher-deposited record at NCBI (PMID 15103376).
     Sequoia sempervirens, Humboldt Redwoods State Park, California,
     late Sept - early Oct 2000; xylem pressure of small foliated
     branches by pressure chamber; five trees over 110 m tall.
       -0.0096 +/- 0.0007 MPa/m   predawn gradient, five trees
       -0.0098 MPa/m              the hydrostatic gradient, theirs
       -1.84 +/- 0.04 MPa         minimum xylem pressure, 108 +/- 1.2 m
       -1.9 MPa                   loss of conductivity BEGINS
       turgor = -0.0074h + 1.30   0.93 MPa at 50 m, 0.48 at 110, n=4
       122 / 122 / 125 / 130 m    Table 1, four dependent variables
       112.7 m                    the tallest known tree
       up to 0.25 m per year      current growth
       4 %                        light's extra share of leaf-structure
                                  variation once predawn pressure is in
     Computed here: rho*g = 1000 x 9.80665 = 9806.65 Pa/m = 0.0098
     MPa/m, with g_n fixed by the 3rd CGPM (1901) -- NOT CODATA, which
     defines no g_n. The straw ceiling is 101325 / (1000 x 9.80665) =
     10.332 m, from the standard atmosphere adopted by Resolution 4 of
     the 10th CGPM (1954). 112.7 / 10.332 = 10.9, so "ten times past
     that" is a floor. Table 1's own equations were re-solved here and
     reproduce the paper's printed limits to within a metre.

   THAT A CAVITATION IS AN EVENT
     A. Ponomarenko et al., "Ultrasonic emissions reveal individual
     cavitation bubbles in water-stressed wood", J. R. Soc. Interface
     11(99), 20140480 (2014), doi:10.1098/rsif.2014.0480. The abstract
     was read verbatim from the publisher-deposited Crossref record on
     2026-12-14; the body was NOT opened and no number from it is used.
     It states that "each ultrasound emission was linked to the
     nucleation of one single bubble". The emissions are ULTRASONIC,
     in laboratory wood slices. The piece says instruments record one
     click per bubble. It does not say a person can hear it.

   WHAT THIS PIECE REFUSES
     1. NOT -2.0 MPa as the pressure at the top. -1.84 is the measured
        minimum, -1.9 is where conductivity loss begins, and -2.0 is an
        ALTERNATIVE limit value in the paper that yields 132 m, outside
        its own 122-130 window. The script speaks a band for exactly
        this reason and the screen carries all three separately.
     2. NOT that the tree is too heavy to grow taller. Nothing here is
        about wood strength, buckling or trunk mass.
     3. NOT that roots never push. The push is refuted by its CEILING
        -- 10.33 m against 112.7 -- not by denying root pressure.
     4. NOT "the maximum height of a tree". 122-130 m is redwood, at
        that site, in current conditions, barring mechanical damage.
        The site travels with the number on screen.
     5. NOT that cavitation is audible to a person.
     6. NOT that light is irrelevant. The paper measures it and finds
        it adds 4 % to the explained variation once predawn xylem
        pressure is in the model. The leaf is reading water, not
        nothing.
     7. NO leaf-length figure is spoken or drawn as data: the paper's
        Fig. 2 prints leaves against a centimetre scale and the piece
        draws the SHAPE, captioned as a drawing.
   ===================================================================== */
const PIECE={ no:83, slug:'sap', tags:['BIOLOGY','PHYSICS'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not a pump",
  title:"how high can a tree pull water",
  blurb:"Nothing below the water pushes it. The air runs out at ten and a third metres and a redwood stands ten times past that -- so the water is pulled, in tension, and what stops the tree is a leaf that can no longer inflate." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=101.1, VOHASH="3d2725828572";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.518,w:["How", "high", "can", "a", "tree", "pull", "water?"],t:[0.82, 1.0, 1.26, 1.46, 1.52, 1.91, 2.04]},
  {b:'STRAW',a:4.368,z:7.707,w:["Start", "with", "a", "straw.", "Nothing", "in", "your", "mouth", "pulls", "the", "drink", "upward."],t:[4.458, 4.698, 4.958, 5.018, 5.568, 5.978, 6.098, 6.318, 6.778, 6.938, 7.108, 7.398]},
  {b:'STRAW',a:8.457,z:12.25,w:["The", "air", "outside", "pushes", "it,", "and", "the", "air", "gives", "out", "near", "ten", "metres."],t:[8.457, 8.747, 9.037, 9.737, 10.497, 10.607, 10.717, 10.827, 10.957, 11.227, 11.387, 11.729, 12.07]},
  {b:'PULL',a:14.1,z:18.318,w:["A", "redwood", "stands", "ten", "times", "past", "that,", "so", "nothing", "below", "is", "pushing."],t:[14.1, 14.17, 14.71, 15.145, 15.58, 15.99, 16.57, 16.68, 16.78, 17.14, 17.76, 17.95]},
  {b:'PULL',a:19.068,z:23.371,w:["It", "is", "pulled.", "And", "a", "pulled", "thread", "of", "water", "goes", "below", "zero", "pressure."],t:[19.068, 19.368, 19.388, 20.038, 20.088, 20.108, 20.558, 21.028, 21.248, 21.808, 22.148, 22.548, 22.828]},
  {b:'WEIGH',a:25.221,z:28.662,w:["Every", "metre", "of", "lift", "costs", "about", "a", "hundredth", "of", "a", "megapascal."],t:[25.221, 25.556, 25.891, 26.031, 26.301, 26.651, 26.881, 26.951, 27.621, 27.761, 27.831]},
  {b:'WEIGH',a:29.412,z:35.384,w:["Before", "dawn,", "when", "nothing", "is", "evaporating,", "the", "branches", "read", "almost", "exactly", "that."],t:[29.422, 30.162, 30.822, 31.132, 31.672, 31.822, 32.712, 32.922, 33.482, 33.962, 34.222, 34.732]},
  {b:'WEIGH',a:36.134,z:40.147,w:["So", "the", "thread", "is", "stretched", "by", "its", "own", "weight", "before", "a", "single", "drop", "moves."],t:[36.204, 36.244, 36.484, 36.754, 36.854, 37.414, 37.744, 37.814, 38.044, 38.574, 38.994, 39.064, 39.494, 39.834]},
  {b:'SNAP',a:41.997,z:45.601,w:["Stretch", "water", "far", "enough", "and", "it", "does", "not", "sag.", "It", "snaps."],t:[42.127, 42.457, 42.787, 42.977, 43.567, 43.827, 43.997, 44.317, 44.877, 44.897, 45.137]},
  {b:'SNAP',a:46.351,z:50.585,w:["One", "bubble,", "one", "pipe", "lost.", "Instruments", "record", "a", "click", "for", "each", "one."],t:[46.371, 46.621, 47.381, 47.611, 48.331, 48.371, 49.111, 49.501, 49.571, 49.891, 50.351, 50.371]},
  {b:'EDGE',a:52.435,z:56.744,w:["In", "these", "trees", "the", "breaking", "starts", "near", "two", "megapascals", "of", "tension."],t:[52.435, 52.555, 52.855, 53.335, 53.535, 53.955, 54.435, 54.975, 55.515, 56.275, 56.365]},
  {b:'EDGE',a:57.494,z:60.296,w:["The", "highest", "branches", "already", "sit", "just", "short", "of", "it."],t:[57.494, 57.684, 58.134, 58.794, 59.104, 59.294, 59.554, 59.874, 60.004]},
  {b:'LEAF',a:62.146,z:65.818,w:["Now", "look", "at", "what", "has", "to", "live", "there.", "A", "leaf", "opens", "by", "internal", "pressure."],t:[62.146, 62.336, 62.586, 62.706, 62.946, 63.146, 63.266, 63.856, 63.886, 63.956, 64.216, 64.566, 64.686, 65.596]},
  {b:'LEAF',a:66.568,z:70.276,w:["Between", "the", "lower", "crown", "and", "the", "top,", "that", "pressure", "roughly", "halves."],t:[66.568, 67.028, 67.328, 67.548, 67.878, 68.068, 68.468, 68.488, 68.768, 69.338, 69.838]},
  {b:'LEAF',a:71.026,z:75.517,w:["So", "the", "leaves", "stop", "opening.", "Spread", "near", "the", "ground,", "shut", "into", "scales", "at", "the", "top."],t:[71.086, 71.156, 71.346, 71.756, 71.976, 72.616, 73.016, 73.296, 73.516, 74.126, 74.396, 74.666, 75.066, 75.176, 75.497]},
  {b:'LIGHT',a:77.367,z:82.971,w:["It", "is", "not", "the", "light.", "A", "small", "redwood", "rooted", "up", "there", "grew", "broad", "leaves", "anyway."],t:[77.367, 77.527, 77.687, 77.917, 78.167, 78.737, 78.827, 79.347, 80.117, 80.367, 80.527, 80.687, 81.237, 81.947, 82.417]},
  {b:'CEILING',a:84.821,z:89.958,w:["Four", "separate", "leaf", "measurements", "run", "out", "between", "a", "hundred", "and", "twenty", "and", "a", "hundred", "and", "thirty", "metres."],t:[84.821, 84.981, 85.421, 85.721, 86.451, 86.761, 87.101, 87.608, 88.114, 88.621, 88.786, 88.952, 89.117, 89.282, 89.447, 89.613, 89.778]},
  {b:'END',a:91.808,z:96.52,w:["The", "tallest", "tree", "ever", "measured", "is", "still", "below", "that,", "and", "still", "climbing", "a", "little", "each", "year."],t:[91.818, 91.998, 92.448, 92.838, 92.948, 93.488, 93.658, 94.088, 94.868, 94.978, 95.168, 95.378, 95.738, 95.768, 96.068, 96.258]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.518},
  STRAW:{sc:3.97,a:4.368,z:12.25},
  PULL:{sc:13.7,a:14.1,z:23.371},
  WEIGH:{sc:24.82,a:25.221,z:40.147},
  SNAP:{sc:41.6,a:41.997,z:50.585},
  EDGE:{sc:52.04,a:52.435,z:60.296},
  LEAF:{sc:61.75,a:62.146,z:75.517},
  LIGHT:{sc:76.97,a:77.367,z:82.971},
  CEILING:{sc:84.42,a:84.821,z:89.958},
  END:{sc:91.41,a:91.808,z:96.52},
};
const SENT={
  HOOK:[0],
  STRAW:[1,2],
  PULL:[3,4],
  WEIGH:[5,6,7],
  SNAP:[8,9],
  EDGE:[10,11],
  LEAF:[12,13,14],
  LIGHT:[15],
  CEILING:[16],
  END:[17],
};
/* ===== every number, and where it is allowed to go ===================
   Koch et al. 2004 for the tree; CGPM for the two constants. The three
   pressures near two megapascals are kept as THREE SEPARATE NAMES and
   are never averaged, rounded together or spoken as one figure --
   see _head.js, refusal 1. */
const RHO=1000;                      /* kg/m3, pure water              */
const GN=9.80665;                    /* m/s2, 3rd CGPM 1901, exact     */
const ATM=101325;                    /* Pa, 10th CGPM 1954, exact      */
const GRAD=RHO*GN/1e6;               /* 0.00981 MPa per metre          */
const STRAW_H=ATM/(RHO*GN);          /* 10.332 m                       */
const TALL=112.7, GROW=0.25;         /* the tallest known, and its gain*/
const RATIO=TALL/STRAW_H;            /* 10.9                           */
const PRE=0.0096, PRE_SD=0.0007;     /* predawn gradient, five trees   */
const HYD=0.0098;                    /* the paper's hydrostatic value  */
const PSI_TOP=1.84, PSI_SD=0.04, HTOP=108;   /* measured minimum       */
const CAV=1.9;                       /* conductivity loss BEGINS here  */
const TURG=(h)=>-0.0074*h+1.30;      /* MPa, n = 4 trees               */
const T50=0.93, T110=0.48;           /* the paper's two printed ends   */
/* Table 1: four dependent variables, four limit values, four heights.
   The names are shortened to fit one row each beside their own figure;
   the full four are xylem pressure, leaf mass per area, photosynthetic
   capacity and leaf carbon isotope ratio. */
const LIM=[['PRESSURE',122],['LEAF MASS',122],
           ['CARBON GAIN',125],['ISOTOPE',130]];
const LIMLO=122, LIMHI=130;
const DSF_PCT=4;                     /* light's extra explained share  */

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* --- self-check: every figure this piece draws or speaks ------------ */
(()=>{ const bad=[];
  if(Math.abs(STRAW_H-10.332)>0.01)       bad.push('the straw ceiling moved');
  if(Math.abs(GRAD-0.0098)>0.0001)        bad.push('rho g is not the published gradient');
  if(!(RATIO>10))                         bad.push('the tree is not ten times the straw');
  if(Math.abs(TURG(50)-T50)>0.01)         bad.push('turgor at 50 m does not reproduce');
  if(Math.abs(TURG(110)-T110)>0.01)       bad.push('turgor at 110 m does not reproduce');
  if(!(PSI_TOP<CAV))                      bad.push('the measured top is not short of the threshold');
  if(!(CAV-PSI_TOP<0.10))                 bad.push('the margin is not a few hundredths');
  if(!(TALL<LIMLO))                       bad.push('the tallest tree is not below the band');
  if(LIM.some(r=>r[1]<LIMLO||r[1]>LIMHI)) bad.push('a limit fell outside the band');
  if(!(PRE+PRE_SD>=HYD-0.0002))           bad.push('the measured gradient misses gravity');
  if(bad.length) console.error('#083 self-check: '+bad.join(' | '));
})();

/* ===== THE TRUNK, and the one leaf drawn against it ==================
   One vertical scale carries the whole piece: metres up the left, the
   trunk in the middle, the leaf and its readings to the right. Nothing
   here is a column with numbers written beside it -- the readings are
   taken OFF the leaf and off the thread, which is what rows 6 and 13
   are about. */
const GY=556, TOPY=108, HMAX=134;
const hy=(m)=>GY-m*(GY-TOPY)/HMAX;
const PPM=(GY-TOPY)/HMAX;                /* 3.343 px per metre         */
const TCX=150;
const thw=(y)=>Math.max(5,Math.round(18-12*((GY-y)/(GY-TOPY))));

function ground(k){
  rect(IL,GY,IR-IL,2,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  for(let x=IL+6;x<IR;x+=14) rect(x,GY+4,6,2,H.rgba(H.mix(P.bone,P.ink,0.70),k));
}
function trunk(o){
  const k=o.k===undefined?1:o.k, upto=hy(o.m===undefined?TALL:o.m);
  for(let y=GY-2;y>=upto;y-=2){
    const hw=thw(y);
    rect(TCX-hw,y,hw*2,2,H.rgba(H.mix(P.bone,P.ink,0.56+0.14*((GY-y)/(GY-TOPY))),k));
  }
  /* bark, so it is wood and not a bar chart */
  for(let y=GY-10;y>=upto+6;y-=18){
    const hw=thw(y);
    rect(TCX-hw+2,y,2,10,H.rgba(H.mix(P.bone,P.ink,0.34),k*0.8));
    rect(TCX+hw-4,y+8,2,8,H.rgba(H.mix(P.bone,P.ink,0.34),k*0.7));
  }
}
/* the metre rule, on the left, never with a reading hung off it */
function rule(o){
  const k=o.k===undefined?1:o.k;
  linePix([[96,GY],[96,hy(HMAX)]],H.rgba(H.mix(P.bone,P.ink,0.62),k),1);
  for(let m=0;m<=125;m+=25){
    const y=Math.round(hy(m));
    rect(90,y,6,2,H.rgba(H.mix(P.bone,P.ink,0.52),k));
    px(String(m),84,y-(m===0?18:6),14,H.rgba(H.mix(P.bone,P.ink,0.56),k),'right','"Silkscreen"');
  }
  px('M',84,hy(132)-6,14,H.rgba(H.mix(P.bone,P.ink,0.62),k),'right','"Silkscreen"');
}

/* ===== THE LEAF ======================================================
   A lens of strokes with a midrib. Its LENGTH and its ANGLE TO THE
   STEM are the two things the paper's own Fig. 2 varies with height,
   so those are the two things this draws. The shape is a drawing and
   the screen says so wherever it is used as evidence. */
function leaf(cx,cy,len,ang,col,rib){
  if(len<2) return;
  const ca=Math.cos(ang), sa=Math.sin(ang), nx=-sa, ny=ca;
  const steps=Math.max(5,Math.round(len));
  for(let i=1;i<steps;i++){
    const u=i/steps, hw=len*0.23*Math.sin(Math.PI*u);
    const x=cx+ca*len*u, y=cy+sa*len*u;
    linePix([[Math.round(x-nx*hw),Math.round(y-ny*hw)],
             [Math.round(x+nx*hw),Math.round(y+ny*hw)]],col,1);
  }
  linePix([[Math.round(cx),Math.round(cy)],
           [Math.round(cx+ca*len),Math.round(cy+sa*len)]],rib||col,1);
}
const LANG=(h)=>-(0.18+1.22*H.clamp((h-50)/60));
const LLEN=(h)=>10+46*H.clamp((TURG(h)-TURG(122))/(TURG(50)-TURG(122)));
const HS=[50,70,85,100,110];

/* ===== THE STRAW, and the height it stalls at ========================
   Three rows only, and it leaves the piece for good at row 4. It has
   its OWN scale -- 10.33 m is 35 px on the tree's scale, and a stall
   you cannot see is not an event. Row 4 restates it at tree scale, ten
   times over, which is the comparison the piece is making. */
const GLX=186, GLY=492, GLW=76, GLH=82;
const STALLY=236;                    /* the ceiling, in this view only */
function straw(o){
  const k=o.k===undefined?1:o.k, grow=H.clamp(o.grow||0);
  const top=Math.round(GLY-28-grow*(GLY-28-120));
  const colTop=Math.max(STALLY,top+12);
  /* the column, then the two walls on top of it, so the empty length of
     straw above a stalled column is the thing you are looking at */
  rect(GLX+28,colTop,20,GLY+26-colTop,H.rgba(H.mix(P.cyan,P.ink,0.40),k*0.92));
  linePix([[GLX+24,GLY+GLH-8],[GLX+24,top]],H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  linePix([[GLX+50,GLY+GLH-8],[GLX+50,top]],H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  linePix([[GLX+24,top],[GLX+50,top]],H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  /* the glass, in front */
  rect(GLX+3,GLY+26,GLW-6,GLH-29,H.rgba(H.mix(P.cyan,P.ink,0.40),k*0.92));
  linePix([[GLX,GLY],[GLX,GLY+GLH],[GLX+GLW,GLY+GLH],[GLX+GLW,GLY]],
          H.rgba(H.mix(P.bone,P.ink,0.42),k),2);
}

/* ===== THE THREAD inside the trunk ===================================
   Rows 4-7 draw it as one continuous filament with arrows along it.
   Rows 9-10 are THE SAME THREAD at a finer grain -- the filament
   resolves into separate conduits in place; nothing cuts away. */
function thread(o){
  const k=o.k===undefined?1:o.k, upto=hy(o.m===undefined?TALL:o.m);
  const t=H.clamp(o.tension||0);       /* 0 pushed, 1 pulled           */
  rect(TCX-2,upto,4,GY-upto,H.rgba(H.mix(P.cyan,P.ink,0.30+0.14*t),k));
  /* ONE mark, rotated. At t=0 its legs trail downward: a push arriving
     from below. At t=1 the same mark has turned through 180 degrees and
     its legs trail upward: the thread is being pulled from above. The
     arrowhead never moves and is never swapped for another. */
  for(let y=GY-24;y>upto+14;y-=36){
    const th=Math.PI*t, c=Math.cos(th), sn=Math.sin(th);
    linePix([[TCX-Math.round(7*Math.abs(c)+2*sn),Math.round(y+6*c)],
             [TCX,y],
             [TCX+Math.round(7*Math.abs(c)+2*sn),Math.round(y+6*c)]],
            H.rgba(H.mix(t<0.5?P.gold:P.red,P.ink,0.22),k),2);
  }
}
/* the conduits: the thread at a finer grain, in place */
const NCON=14;
function conduits(o){
  const k=o.k===undefined?1:o.k, spread=H.clamp(o.spread||0);
  const upto=hy(o.m===undefined?TALL:o.m);
  for(let i=0;i<NCON;i++){
    const x=Math.round(TCX+(i-(NCON-1)/2)*spread*4.6);
    const dead=o.dead&&o.dead[i];
    const prog=dead===undefined?0:H.clamp(dead);
    const col=H.rgba(H.mix(P.cyan,P.ink,0.30),k*(0.5+0.5*spread));
    rect(x-1,upto,2,GY-upto,col);
    /* a conduit that has cavitated is EMPTY: it is drawn broken, not
       recoloured, and the nucleation point carries a mark. */
    if(prog>0){
      const h=(GY-upto)*prog, y0=GY-h;
      rect(x-1,y0,2,h,H.rgba(H.mix(P.ink,P.bone,0.03),k));
      for(let yy=GY-2;yy>y0;yy-=10)
        rect(x-1,yy,2,3,H.rgba(H.mix(P.bone,P.ink,0.52),k));
      if(prog>0.08){
        rect(x-4,Math.round(y0),8,2,H.rgba(H.mix(P.red,P.ink,0.20),k));
      }
    }
  }
}

/* the thread as a chain of links: the stretch is taken OUT OF ITS OWN
   SLACK, link by link, going up. Nothing here is a number printed
   beside a height. `thin` is an exaggeration and is captioned on
   screen wherever it is used. */
function stretch(o){
  const k=o.k===undefined?1:o.k, amt=H.clamp(o.amt||0), thin=H.clamp(o.thin||0);
  const upto=hy(o.m===undefined?TALL:o.m);
  let y=GY-4;
  while(y>upto){
    const f=(GY-y)/Math.max(1,GY-upto);
    const w=Math.max(1,Math.round(4-2.4*thin*f));
    rect(TCX-w,Math.round(y),w*2,2,H.rgba(H.mix(P.cyan,P.ink,0.30+0.12*f),k));
    y-=4+amt*10*f;
  }
}

/* one beam, drawn once, reaching both leaves. If it is not visibly the
   SAME beam for the whole row, the control has not landed. */
function beam(o){
  const k=o.k===undefined?1:o.k;
  for(let i=0;i<9;i++){
    const x0=IL+6+i*18, y0=IT+16;
    linePix([[x0,y0],[x0+76,y0+200]],H.rgba(H.mix(P.gold,P.ink,0.30),k*0.40),1);
  }
}

/* ===== THE TENSION GAUGE =============================================
   One horizontal scale, 0 to 2.2 MPa of tension, laid across the
   picture ONCE, in EDGE. The threshold and the measured top are two
   marks on it; the gap between them is the beat. */
const GX=176, GW=204, GMAX=2.2, GAY=430;
const gx=(p)=>Math.round(GX+p/GMAX*GW);
function gauge(o){
  const k=o.k===undefined?1:o.k;
  rect(GX,GAY,GW,2,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  for(let p=0;p<=2;p+=0.5){ rect(gx(p),GAY+4,2,6,H.rgba(H.mix(P.bone,P.ink,0.56),k));
    px(p.toFixed(1),gx(p),GAY+14,14,H.rgba(H.mix(P.bone,P.ink,0.60),k),'center','"Silkscreen"'); }
  if(GBOX)GBOX.push({x:GX,y:GAY-2,w:GW,h:14,k:'gauge'});
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:400,ground:468}};

/* ===== the cold open: one trunk going up and the leaf at its top
   shutting on the way. The whole piece, in one move. ================= */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const gnd=468, cx=216;
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.STRAW.sc-0.35)));
  const top=Math.round(gnd-54-g*228);
  for(let y=gnd-2;y>=top;y-=2){
    const f=(gnd-y)/Math.max(1,gnd-top), hw=Math.round(11-6*f);
    rect(cx-hw,y,hw*2,2,H.rgba(H.mix(P.bone,P.ink,0.52+0.12*f),k));
  }
  leaf(cx+9,gnd-40,46,-0.16,H.rgba(H.mix(P.cyan,P.ink,0.34),k*0.95),
       H.rgba(H.mix(P.bone,P.ink,0.34),k*0.95));
  const L=46-33*g;
  leaf(cx+5,top+8,L,LANG(50+60*g),H.rgba(H.mix(P.cyan,P.ink,0.34),k*0.95),
       H.rgba(H.mix(P.bone,P.ink,0.34),k*0.95));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the height the straw stalls at, and at the
   gap between the measured top and the threshold. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[8]-0.25).toFixed(3), t1:+(VO[2].t[8]+1.30).toFixed(3),
          a:[300,430], b:[GLX+38,STALLY], r:PARK});
  A.push({t0:+(VO[11].t[4]-0.25).toFixed(3), t1:+(VO[11].t[4]+1.30).toFixed(3),
          a:[300,400], b:[gx(PSI_TOP),GAY-14], r:PARK});
  return A; })();

const CAPS=[['NO PULL AT YOUR END.',1,6],
            ['AIR RUNS OUT AT TEN.',2,8],
            ['IT CANNOT BE A PUSH.',3,6],
            ['THE THREAD GOES NEGATIVE.',4,6],
            ['HEIGHT HAS A PRICE.',5,5],
            ['THE READING MATCHES GRAVITY.',6,8],
            ['STRETCHED BEFORE ANYTHING MOVES.',7,6],
            ['WATER IN TENSION SNAPS.',8,5],
            ['A BUBBLE ENDS A PIPE.',9,4],
            ['A LIMIT, NOT A SLOPE.',10,6],
            ['THE TOPS ARE ALREADY THERE.',11,5],
            ['A LEAF NEEDS PRESSURE.',12,8],
            ['IT ROUGHLY HALVES.',13,6],
            ['THEY STOP OPENING.',14,4],
            ['SAME LIGHT, BROADER LEAVES.',15,6],
            ['FOUR ROUTES, ONE BAND.',16,4],
            ['A LEAF, NOT THE WOOD.',17,6]];
const BOOSTS=[[1,6,1.56,0.42],[2,8,1.60,0.46],[3,6,1.52,0.38],
              [4,6,1.58,0.44],[5,5,1.54,0.40],[6,8,1.60,0.46],
              [7,6,1.52,0.38],[8,5,1.58,0.44],[9,4,1.56,0.42],
              [10,6,1.54,0.40],[11,5,1.60,0.46],[12,8,1.52,0.38],
              [13,6,1.58,0.44],[14,4,1.56,0.42],[15,6,1.54,0.40],
              [16,4,1.60,0.46],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.STRAW.sc   ? 'A TREE HAS NO PUMP'
  : T<BEAT.PULL.sc    ? 'A CEILING ON PUSHING'
  : T<BEAT.WEIGH.sc   ? 'PULLED, NOT PUSHED'
  : T<BEAT.SNAP.sc    ? 'THE COST OF HEIGHT'
  : T<BEAT.EDGE.sc    ? 'TENSION BREAKS'
  : T<BEAT.LEAF.sc    ? 'HOW CLOSE IT RUNS'
  : T<BEAT.LIGHT.sc   ? 'THE LEAF CANNOT OPEN'
  : T<BEAT.CEILING.sc ? 'A CONTROL, NOT A GUESS'
  : T<BEAT.END.sc     ? 'FOUR WAYS, ONE BAND'
  :                     'NOT THE WOOD AT ALL';
const WINNAME='sap';
const MUSIC=[88,[98.00,130.81,146.83,164.81,146.83,130.81,110.00,98.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<5;i++) add(VO[1].t[4]+i*0.30,'blip',i%3);        // the straw
  add(w(2,11),'mos');                                             // the stall
  for(let i=0;i<10;i++) add(VO[3].t[2]+i*0.22,'tag',i%4);        // ten sticks
  add(w(4,2),'draw');                                             // reversal
  for(let i=0;i<8;i++) add(VO[5].t[1]+i*0.28,'sub',i%3);         // the count
  for(let i=0;i<5;i++) add(VO[6].t[5]+i*0.34,'blip',i%4);        // five trees
  add(w(7,4),'buzz',0);                                           // stretched
  add(w(8,5),'crack'); add(w(8,9),'crumble');                     // it snaps
  for(let i=0;i<9;i++) add(VO[9].t[2]+i*0.25,'zap',i%2);         // the clicks
  add(w(10,6),'knock');                                           // threshold
  add(w(11,5),'snap');                                            // the gap
  for(let i=0;i<4;i++) add(VO[12].t[6]+i*0.32,'open');           // inflating
  for(let i=0;i<5;i++) add(VO[13].t[4]+i*0.26,'tag',i%3);        // five leaves
  add(w(14,3),'mos');                                             // they shut
  add(w(15,4),'splash');                                          // the beam
  for(let i=0;i<4;i++) add(VO[16].t[3]+i*0.42,'click');          // four marks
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
    const MID=H.rgba(H.mix(P.bone,P.ink,0.40));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.58));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.18));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.28));
    const RED=H.rgba(H.mix(P.red,P.ink,0.20));
    const NOTE=(s,y)=>px(s,376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    /* an opaque card, so a reading never sits on top of a stroke */
    const CARD=(x,y,w,h)=>{ rect(x,y,w,h,H.rgba(H.mix(P.ink,P.bone,0.04),0.97));
      linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.66),1); };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ STRAW -- the only thing that can push, and its ceiling */
    if(T>=BEAT.STRAW.sc&&T<BEAT.PULL.sc){
      HEAD('WHAT HOLDS IT UP');
      /* row 1: a straw in a glass, the drink climbing a little.
         row 2: the straw is drawn upward and the column stops. */
      const a=H.clamp(mp(VO[1].t[3],VO[1].z));
      const b=H.clamp(mp(VO[2].t[0],VO[2].t[12]));
      straw({k:1,grow:0.16*a+0.84*b});
      if(b>0.55){
        const k2=H.clamp((b-0.55)/0.35);
        linePix([[120,STALLY],[352,STALLY]],H.rgba(H.mix(P.red,P.ink,0.20),k2),2);
        CARD(266,STALLY-58,108,52);
        px('10.33 M',320,STALLY-52,14,H.rgba(H.mix(P.red,P.ink,0.20),k2),'center','"Silkscreen"');
        px('CEILING',320,STALLY-30,14,H.rgba(H.mix(P.bone,P.ink,0.52),k2),'center','"Silkscreen"');
      }
      if(a>0.3){ CARD(54,406,150,52);
        px('ATMOSPHERE',64,412,14,MID,null,'"Silkscreen"');
        px('101 325 PA',64,434,14,GOLD,null,'"Silkscreen"'); }
      NOTE('SEA LEVEL, PURE WATER',582);
    }

    /* ============ PULL -- ten of those, and the arrows turn over ===== */
    if(T>=BEAT.PULL.sc&&T<BEAT.WEIGH.sc){
      HEAD('ONE STRAW, TEN TIMES');
      const a=H.clamp(mp(VO[3].t[0],VO[3].t[7]));
      const b=H.clamp(mp(VO[3].t[7],VO[3].z));
      ground(1); rule({k:1}); trunk({k:1,m:TALL*H.clamp(a*1.2)});
      /* the stalled straw height, stacked. One stick at a time. */
      const stick=STRAW_H*PPM, n=Math.floor(H.clamp(b)*10.9);
      for(let i=0;i<Math.min(11,n);i++){
        const y0=GY-(i+1)*stick, hgt=Math.min(stick, GY-i*stick-hy(TALL))-2;
        if(hgt<2) continue;
        rect(108,Math.round(y0),16,Math.round(hgt),
             H.rgba(H.mix(i<10?P.gold:P.bone,P.ink,i<10?0.26:0.50),1));
      }
      if(b>0.35){ CARD(196,196,150,54);
        px('TEN STRAWS',206,202,14,MID,null,'"Silkscreen"');
        px('AND A BIT MORE',206,224,14,GOLD,null,'"Silkscreen"'); }
      /* row 4: the same thread, and the mark turning over */
      const c=H.clamp(mp(VO[4].t[0],VO[4].t[8]));
      if(c>0.02){
        thread({k:c,m:TALL,tension:H.clamp(mp(VO[4].t[2],VO[4].t[11]))});
        const d=H.clamp(mp(VO[4].t[8],VO[4].z));
        if(d>0.02){ CARD(196,290,164,54);
          px('BELOW ZERO',206,296,14,MID,null,'"Silkscreen"');
          px('UNDER TENSION',206,318,14,H.rgba(H.mix(P.red,P.ink,0.20),d),null,'"Silkscreen"'); }
      }
      NOTE('TALLEST KNOWN, 112.7 M',582);
    }

    /* ============ WEIGH -- the cost of height, and the measurement === */
    if(T>=BEAT.WEIGH.sc&&T<BEAT.SNAP.sc){
      HEAD('WHAT HEIGHT COSTS');
      const a=H.clamp(mp(VO[5].t[0],VO[5].z));
      const c=H.clamp(mp(VO[7].t[2],VO[7].z));
      ground(1); rule({k:1}); trunk({k:0.55,m:TALL});
      stretch({k:1,m:TALL,amt:a,thin:c});
      if(a>0.45){ CARD(196,480,166,54);
        px('PER METRE OF LIFT',206,486,14,MID,null,'"Silkscreen"');
        px('0.0098 MPA',206,508,14,GOLD,null,'"Silkscreen"'); }
      /* row 6: five trees, read before dawn, landing on gravity */
      const b=H.clamp(mp(VO[6].t[4],VO[6].z));
      if(b>0.02){
        const SX0=204, SW0=170, SY=180;
        CARD(196,150,186,124);
        px('PREDAWN GRADIENT',206,156,14,MID,null,'"Silkscreen"');
        rect(SX0,SY+34,SW0,2,H.rgba(H.mix(P.bone,P.ink,0.50),b));
        const gxp=(v)=>Math.round(SX0+(v-0.0088)/0.0016*SW0);
        rect(gxp(HYD)-1,SY+22,2,26,H.rgba(H.mix(P.bone,P.ink,0.28),b));
        px('GRAVITY',gxp(HYD),SY+6,14,H.rgba(H.mix(P.bone,P.ink,0.40),b),'center','"Silkscreen"');
        for(let i=0;i<5;i++){
          const kk=H.clamp((b-i*0.14)/0.30); if(kk<=0) continue;
          const v=PRE+(i-2)*0.00028;
          const yy=Math.round(H.lerp(SY+10,SY+30,H.ease.inOut(kk)));
          rect(gxp(v)-2,yy,5,5,H.rgba(H.mix(P.cyan,P.ink,0.26),kk));
        }
        px('0.0096 ± 0.0007',206,SY+52,14,GOLD,null,'"Silkscreen"');
        px('FIVE TREES',206,SY+74,14,FAINT,null,'"Silkscreen"');
      }
      if(c>0.3) NOTE('THINNING DRAWN, NOT TO SCALE',560);
      NOTE('HUMBOLDT REDWOODS, FIVE OVER 110 M',582);
    }

    /* ============ SNAP -- the same thread, closer, going one at a time */
    if(T>=BEAT.SNAP.sc&&T<BEAT.EDGE.sc){
      HEAD('THE SAME THREAD, CLOSER');
      ground(1); rule({k:0.5}); trunk({k:0.52,m:TALL});
      const sp=H.clamp(mp(VO[8].t[0],VO[8].t[7]));
      /* one conduit whitens end to end, then the rest follow, one at
         a time, and the count climbs with them */
      const dead=[]; let n=0;
      const first=H.clamp(mp(VO[8].t[8],VO[8].t[10]+0.9));
      for(let i=0;i<NCON;i++) dead.push(0);
      dead[6]=first; if(first>0.98) n=1;
      const ORD=[2,11,4,13,0,9,7,12,3];
      const run=H.clamp(mp(VO[9].t[1],VO[9].z));
      for(let j=0;j<ORD.length;j++){
        const kk=H.clamp((run-j*0.095)/0.085);
        dead[ORD[j]]=kk; if(kk>0.98) n++;
      }
      conduits({k:1,m:TALL,spread:sp,dead:dead});
      if(sp>0.6){ CARD(234,470,140,32);
        px('SEPARATE PIPES',244,476,14,MID,null,'"Silkscreen"'); }
      if(run>0.05){ CARD(234,290,140,54);
        px('PIPES LOST',244,296,14,MID,null,'"Silkscreen"');
        px(n+' OF '+NCON,244,318,14,H.rgba(H.mix(P.red,P.ink,0.20),1),null,'"Silkscreen"'); }
      if(sp>0.3) NOTE('CONDUITS DRAWN MAGNIFIED',538);
      if(run>0.35) NOTE('ULTRASONIC, IN WOOD SLICES',560);
      NOTE('ONE EMISSION, ONE BUBBLE',582);
    }

    /* ============ EDGE -- how close the measured top already runs ==== */
    if(T>=BEAT.EDGE.sc&&T<BEAT.LEAF.sc){
      HEAD('WHERE IT BREAKS');
      ground(1); rule({k:0.5}); trunk({k:1,m:TALL});
      /* the branches the reading came off, marked on the tree itself */
      const my=Math.round(hy(HTOP));
      rect(TCX-24,my,48,2,H.rgba(H.mix(P.cyan,P.ink,0.26),1));
      px('108 M',TCX-30,my-7,14,CYAN,'right','"Silkscreen"');
      const a=H.clamp(mp(VO[10].t[2],VO[10].t[9]));
      gauge({k:a});
      px('MPA',GX,GAY-20,14,FAINT,null,'"Silkscreen"');
      if(a>0.4){
        const k2=H.clamp((a-0.4)/0.4);
        rect(gx(CAV)-1,GAY-16,2,16,H.rgba(H.mix(P.red,P.ink,0.20),k2));
      }
      /* the zoom: the last fifth of that scale, opened out, so the gap
         can be seen instead of asserted */
      const b=H.clamp(mp(VO[11].t[0],VO[11].z));
      if(b>0.02){
        const ZX=192, ZW=176, ZY=300;
        CARD(176,250,206,116);
        const zx=(p)=>Math.round(ZX+(p-1.75)/0.20*ZW);
        px('LOSS BEGINS 1.9',372,262,14,H.rgba(H.mix(P.red,P.ink,0.20),b),'right','"Silkscreen"');
        rect(ZX,ZY,ZW,2,H.rgba(H.mix(P.bone,P.ink,0.46),b));
        rect(zx(CAV)-1,ZY-18,2,26,H.rgba(H.mix(P.red,P.ink,0.20),b));
        /* the measured minimum travels up to it over the whole line */
        const tv=H.lerp(1.60,PSI_TOP,H.ease.inOut(H.clamp(mp(VO[11].t[1],VO[11].t[8]))));
        rect(zx(tv)-2,ZY+6,5,5,H.rgba(H.mix(P.cyan,P.ink,0.26),b));
        rect(zx(tv-PSI_SD),ZY+8,Math.max(2,zx(tv+PSI_SD)-zx(tv-PSI_SD)),1,
             H.rgba(H.mix(P.cyan,P.ink,0.40),b));
        px('TOPS',186,ZY+22,14,CYAN,null,'"Silkscreen"');
        px('1.84 ± 0.04',372,ZY+22,14,GOLD,'right','"Silkscreen"');
        px('FIVE TREES, AT 108 M',186,ZY+44,14,FAINT,null,'"Silkscreen"');
        NOTE('LAST FIFTH, OPENED OUT',500);
      }
      NOTE('THREE SEPARATE FIGURES, KEPT APART',582);
    }

    /* ============ LEAF -- the thing that has to live up there ======== */
    if(T>=BEAT.LEAF.sc&&T<BEAT.LIGHT.sc){
      HEAD('THE PART THAT MUST INFLATE');
      const row14=T>=VO[14].t[0]-0.15;
      const a=H.clamp(mp(VO[12].t[7],VO[12].z));
      const b=H.clamp(mp(VO[13].t[0],VO[13].z));
      if(!row14){
        ground(1); rule({k:b>0.02?1:0.55}); trunk({k:1,m:TALL});
      }
      if(!row14&&b<0.02){
        /* row 13: one leaf, hanging off the trunk, inflating once.
           No figure yet -- a turgor number means nothing without the
           height it was read at, and the heights arrive in row 14. */
        const ly=470, lhw=thw(ly), e=H.ease.inOut(a);
        leaf(TCX+lhw,ly,14+46*e,-0.20,H.rgba(H.mix(P.cyan,P.ink,0.34),1),
             H.rgba(H.mix(P.bone,P.ink,0.34),1));
        for(let i=0;i<3;i++){
          const yy=ly-10+i*10, len=Math.round(6+10*e);
          linePix([[TCX+lhw+14,yy],[TCX+lhw+14+len,yy]],
                  H.rgba(H.mix(P.gold,P.ink,0.26),0.7*e),1);
        }
        CARD(206,398,176,54);
        px('TURGOR',216,404,14,MID,null,'"Silkscreen"');
        px('PRESSURE INSIDE',216,426,14,GOLD,null,'"Silkscreen"');
      }
      if(!row14&&b>=0.02){
        /* row 14: five of them, up the trunk, each stopping sooner */
        for(let i=0;i<HS.length;i++){
          const h=HS[i], kk=H.clamp((b-i*0.10)/0.40);
          const y=Math.round(hy(h)), hw=thw(y);
          const L=LLEN(h)*H.ease.inOut(kk);
          leaf(TCX+hw,y,L,LANG(h),H.rgba(H.mix(P.cyan,P.ink,0.34),1),
               H.rgba(H.mix(P.bone,P.ink,0.34),1));
          if(kk>0.5) px(TURG(h).toFixed(2),330,y-7,14,GOLD,'right','"Silkscreen"');
        }
        px('MPA',330,hy(120)-7,14,FAINT,'right','"Silkscreen"');
      }
      if(row14){
        /* row 15: the five come off the trunk and line up */
        const c=H.clamp(mp(VO[14].t[0],VO[14].t[7]));
        ground(0.3); trunk({k:0.36,m:TALL});
        for(let i=0;i<HS.length;i++){
          const h=HS[i], y0=hy(h), hw=thw(y0);
          const kk=H.ease.inOut(H.clamp((c-i*0.08)/0.55));
          const x=H.lerp(TCX+hw,66+i*68,kk), y=H.lerp(y0,430,kk);
          const ang=H.lerp(LANG(h),-0.30,kk);
          leaf(x,y,LLEN(h),ang,H.rgba(H.mix(P.cyan,P.ink,0.34),1),
               H.rgba(H.mix(P.bone,P.ink,0.34),1));
          if(kk>0.6) px(h+' M',66+i*68,466,14,FAINT,null,'"Silkscreen"');
        }
        if(c>0.7){ px('SPREAD LOW',56,506,14,MID,null,'"Silkscreen"');
                   px('SCALES ON TOP',376,506,14,MID,'right','"Silkscreen"'); }
        NOTE('LEAF SHAPE DRAWN, NOT MEASURED',560);
      }
      NOTE('TURGOR FROM N = 4 TREES',582);
    }

    /* ============ LIGHT -- the control, under one beam =============== */
    if(T>=BEAT.LIGHT.sc&&T<BEAT.CEILING.sc){
      HEAD('THE SAME BEAM, TWICE');
      ground(1); rule({k:0.4}); trunk({k:0.8,m:TALL});
      beam({k:1});
      const y=Math.round(hy(95)), hw=thw(y);
      /* the host's own leaf at that height: shut */
      leaf(TCX+hw,y,LLEN(100),LANG(100),H.rgba(H.mix(P.bone,P.ink,0.34),1),
           H.rgba(H.mix(P.bone,P.ink,0.34),1));
      const a=H.clamp(mp(VO[15].t[4],VO[15].z));
      /* the seedling rooted in soil at the same height: open */
      rect(TCX+hw+4,y+10,26,10,H.rgba(H.mix(P.bone,P.ink,0.40),1));
      linePix([[TCX+hw+16,y+10],[TCX+hw+16,y-16]],H.rgba(H.mix(P.bone,P.ink,0.44),1),2);
      leaf(TCX+hw+16,y-16,LLEN(50)*H.ease.inOut(a),-0.24,
           H.rgba(H.mix(P.cyan,P.ink,0.34),1),H.rgba(H.mix(P.bone,P.ink,0.34),1));
      CARD(196,300,186,82);
      px('HOST, AT 95 M',206,306,14,MID,null,'"Silkscreen"');
      px('SEEDLING THERE TOO',206,328,14,CYAN,null,'"Silkscreen"');
      if(a>0.4) px('4 % FROM LIGHT',206,356,14,GOLD,null,'"Silkscreen"');
      NOTE('ROOTED IN SOIL AT THAT HEIGHT',582);
    }

    /* ============ CEILING -- four ways up, one band ================== */
    if(T>=BEAT.CEILING.sc&&T<BEAT.END.sc){
      HEAD('FOUR WAYS UP ONE TRUNK');
      ground(1); rule({k:1}); trunk({k:1,m:TALL});
      const b=H.clamp(mp(VO[16].t[2],VO[16].z));
      for(let i=0;i<LIM.length;i++){
        const kk=H.clamp((b-i*0.13)/0.42); if(kk<=0) continue;
        const y=Math.round(H.lerp(hy(TALL),hy(LIM[i][1]),H.ease.inOut(kk)));
        rect(TCX-26-i*4,y,52+i*8,2,H.rgba(H.mix(P.gold,P.ink,0.26),kk));
      }
      if(b>0.75){
        const k2=H.clamp((b-0.75)/0.22);
        rect(IL+4,hy(LIMHI),IR-IL-8,hy(LIMLO)-hy(LIMHI),
             H.rgba(H.mix(P.gold,P.ink,0.60),k2*0.22));
        px('122 TO 130 M',376,hy(LIMHI)-20,14,GOLD,'right','"Silkscreen"');
      }
      CARD(196,300,186,112);
      for(let i=0;i<LIM.length;i++){
        const kk=H.clamp((b-i*0.13)/0.42); if(kk<=0) continue;
        px(LIM[i][0],206,306+i*26,14,H.rgba(H.mix(P.bone,P.ink,0.44),kk),null,'"Silkscreen"');
        px(String(LIM[i][1]),376,306+i*26,14,GOLD,'right','"Silkscreen"');
      }
      NOTE('REDWOOD, THAT SITE, THESE CONDITIONS',582);
    }

    /* ============ END ================================================ */
    if(T>=BEAT.END.sc){
      ground(1); rule({k:0.5});
      const cr=H.clamp(mp(VO[17].t[6],VO[17].z+2.4));
      const m=TALL+GROW*cr*3;
      trunk({k:1,m:m});
      rect(IL+4,hy(LIMHI),IR-IL-8,hy(LIMLO)-hy(LIMHI),
           H.rgba(H.mix(P.gold,P.ink,0.60),0.22));
      px('122 TO 130 M',376,hy(LIMHI)-20,14,GOLD,'right','"Silkscreen"');
      const yt=Math.round(hy(m)), hwt=thw(yt);
      leaf(TCX+hwt,yt+6,LLEN(110),LANG(110),H.rgba(H.mix(P.bone,P.ink,0.34),1),
           H.rgba(H.mix(P.bone,P.ink,0.34),1));
      /* the mark creeps, and carries no number: the only height spoken
         for the tree is the measured one, and it is in the bullets. */
      rect(TCX-20,yt,40,2,H.rgba(H.mix(P.cyan,P.ink,0.26),1));
      linePix([[TCX,yt-4],[TCX,yt-14]],H.rgba(H.mix(P.cyan,P.ink,0.26),1),2);
      linePix([[TCX-5,yt-9],[TCX,yt-14],[TCX+5,yt-9]],H.rgba(H.mix(P.cyan,P.ink,0.26),1),2);
      CARD(176,398,206,140);
      const BL=['PULLED, NOT PUSHED','AIR STOPS AT 10.33 M',
                'LEAF CANNOT INFLATE','TOP MEASURED 112.7 M'];
      BL.forEach((s,i)=>{ const kk=H.clamp(mp(BEAT.END.sc+0.5+i*0.9,BEAT.END.sc+1.1+i*0.9));
        if(kk>0.02) px('· '+s,186,408+i*30,14,H.rgba(H.mix(P.bone,P.ink,0.36),kk),null,'"Silkscreen"'); });
      NOTE('CLIMB DRAWN FASTER THAN LIFE',560);
      NOTE('UP TO 0.25 M A YEAR',582);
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
