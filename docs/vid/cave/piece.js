/* =====================================================================
   #079  cave -- HOW DOES A CAVE DIG ITSELF?          (MECHANISM)

   THE ARGUMENT
     Nothing scrapes a limestone cave out. The rock leaves in the water,
     dissolved: rain takes up carbon dioxide in the air and far more of
     it percolating through soil, and that weak acid carries the rock
     away as a solute. So the opening grows at a chemical speed -- a
     wall retreats at most about 0.01-0.1 cm/yr -- and most caves need
     10^4 to 10^5 years to reach a size a person can walk down. The
     cutting concentrates where the water both keeps moving and keeps
     arriving aggressive, which is a LINE, the top of the groundwater;
     when the land rises the line drops and the old passage is left dry
     above the next one. But some caves are lined wall to wall in
     gypsum that IS the limestone, replaced where it stood, with the
     bedrock texture and sometimes the fossils still in it. Nothing
     arriving from the surface does that: hydrogen sulfide rose from
     below, met oxygen at or near the water table, and became sulfuric
     acid. The sulfur isotopes say which acid did it.

   THE SOURCES, all read 2026-12-13.

     THE RATE AND THE TIME. A. N. Palmer, "Origin and morphology of
     limestone caves", GSA Bulletin 103(1), 1-21 (1991).
     THE FULL TEXT IS PAYWALLED AND WAS NOT READ. What was read is the
     article's own GSA abstract as carried on the Karst Information
     Portal record (digitalcommons.usf.edu/kip_articles/4015), verbatim:
     "As discharge increases, a maximum rate of wall retreat is
     approached, typically about 0.01-0.1 cm/yr, determined by chemical
     kinetics but nearly unaffected by further increase in discharge."
     and "Most caves require 10^4 - 10^5 yr to reach traversable size."
     CONDITIONS CARRIED: 0.01-0.1 cm/yr is a MAXIMUM rate of WALL
     retreat, reached only once discharge is large, set by chemical
     kinetics and not by flow. It is not an average over a cave's life.
     The two numbers do NOT multiply: two walls at the maximum rate
     would open a metre in 500-5,000 years, which is 2x to 200x faster
     than Palmer's own 10^4-10^5. They agree only because the maximum
     rate is not in force for most of a cave's history. THE PIECE
     SPEAKS BOTH NUMBERS, DRAWS THE GAP BETWEEN THEM, AND NEVER SAYS
     "so a metre takes five hundred years."

     THE ACID. US EPA, "What is Acid Rain?" (epa.gov/acidrain), verbatim:
     "Normal rain has a pH of about 5.6; it is slightly acidic because
     carbon dioxide (CO2) dissolves into it forming weak carbonic acid."
     CONDITION: that is rain in equilibrium with ATMOSPHERIC CO2. Soil
     air is far richer and drives infiltrating water lower, but NO SOIL
     pH NUMBER GOES ON SCREEN, because no primary measurement of soil
     PCO2 was opened.

     EVERYTHING ELSE. De Waele, D'Angeli, Audra, Plan & Palmer,
     "Sulfuric acid caves of the world: A review", Earth-Science Reviews
     250, 104693 (2024). Read IN FULL as the peer-reviewed author's
     accepted manuscript in the University of Bologna repository
     (cris.unibo.it/handle/11585/955433, 77 pp.). Palmer is a co-author,
     so this is the same authority restating the epigenic case and
     adding the hypogenic one. Verbatim:
       "Ascending fluids rich in H2S that oxidizes at or near the water
        table are responsible for the vast majority of SAS caves."
       "the major enlargement phases of SAS caves are intimately related
        to more or less stable water tables. Changes in the altitude of
        the water table cause the formation of different levels of
        speleogenesis (cave levels)".
       "H2S + 2O2 <-> H2SO4"  [their equation 9]
       "CaCO3 + SO42- + 2H+ + 2H2O <-> CaSO4.2H2O + CO2 + H2O"  [15]
       "This replacement is often volumetric, and original bedrock
        textures and fossils are sometimes perfectly preserved"
        -- CONDITION: "sometimes". One wall is drawn, not a rule.
       "Although this oxidation can occur in a purely abiotic way, it is
        more efficiently mediated by sulfur-oxidizing bacteria."
       "Today 84 areas globally are known to contain sulfuric acid
        caves" -- 84 AREAS, not 84 caves, and not a share of all caves.

     THE SULFUR. Same review, section 3 and Table 2, delta-34S in per
     mil vs V-CDT. Verbatim: "delta-34S of marine evaporites ranges
     between ~+10 and ~+35" and, for the Guadalupe Mountains, "a
     delta34S shift from around +10 in these Permian gypsum deposits to
     around -20 for the H2S". Table 2 gives Lechuguilla at -25.6.
     THE HONEST SHAPE OF THIS NUMBER: cave gypsum is NOT uniformly
     light. Carlsbad's own range runs to +9.2 and Cupp-Coutunn,
     Turkmenistan is positive throughout, because its sulfur came from
     basinal brines rather than oil-fed bacterial reduction. So the
     claim drawn is the CONTRAST AT ONE LOCALITY -- Guadalupe cave
     gypsum against the Permian bed it came from -- and is never
     generalised to every sulfuric-acid cave.
     Hill 1987 and Hill 1990 are cited by that review for these figures.
     NEITHER HILL TEXT WAS READ (paywalled), nothing here is quoted from
     Hill, and no number on screen rests on Hill alone.

   FIVE REFUSALS
     1. NOT a river. Nothing is scoured, scraped or worn. The water in
        a show cave arrived after the hole did, and in many caves it
        never cut anything.
     2. NO SHARE OF ALL CAVES. The slate wanted "about one cave in
        twenty". No primary source gives any fraction -- the 2024 review
        of exactly this population gives none -- so the screen carries
        the review's own count of 84 AREAS instead.
     3. NO SOIL pH NUMBER, for the reason above.
     4. NOT that the two rates multiply into a cave's age. See above.
     5. NOT that bacteria are required. The review says the oxidation
        can be purely abiotic and is merely more efficient with them.
   ===================================================================== */
const PIECE={ no:79, slug:'cave', tags:['EARTH','CHEMISTRY'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not a river",
  title:"how does a cave dig itself",
  blurb:"Nothing scrapes it out -- the rock leaves in the water, dissolved, at a chemical speed. And some caves were opened from underneath instead, by an acid that rose out of the bed they stand on." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=97.4, VOHASH="b3e147146085";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.777,w:["How", "does", "a", "cave", "dig", "itself?"],t:[0.82, 1.16, 1.38, 1.46, 1.96, 2.04]},
  {b:'SOLUTE',a:4.627,z:8.181,w:["Nothing", "scrapes", "this", "out.", "The", "rock", "leaves", "in", "the", "water,", "dissolved."],t:[4.627, 5.087, 5.537, 5.987, 6.207, 6.367, 6.597, 6.917, 7.027, 7.177, 7.777]},
  {b:'SOLUTE',a:8.931,z:13.352,w:["Rain", "takes", "up", "carbon", "dioxide", "on", "the", "way", "down,", "and", "far", "more", "of", "it", "in", "the", "soil."],t:[8.931, 9.221, 9.561, 9.701, 10.121, 10.651, 10.731, 10.841, 10.971, 11.851, 12.051, 12.271, 12.571, 12.641, 12.771, 12.901, 13.101]},
  {b:'SOLUTE',a:14.102,z:15.618,w:["That", "is", "all", "the", "acid", "it", "needs."],t:[14.102, 14.372, 14.502, 14.702, 14.902, 15.172, 15.302]},
  {b:'RATE',a:17.468,z:21.163,w:["A", "wall", "gives", "up", "at", "most", "a", "hundredth", "to", "a", "tenth", "of", "a", "centimetre", "a", "year."],t:[17.468, 17.528, 17.788, 18.108, 18.238, 18.368, 18.668, 18.688, 19.308, 19.588, 19.658, 20.088, 20.148, 20.423, 20.698, 20.788]},
  {b:'RATE',a:21.913,z:26.105,w:["So", "a", "passage", "you", "can", "walk", "down", "is", "ten", "thousand", "to", "a", "hundred", "thousand", "years", "old."],t:[21.983, 22.053, 22.173, 22.653, 22.853, 23.073, 23.363, 23.693, 24.076, 24.46, 24.843, 25.048, 25.253, 25.458, 25.663, 25.853]},
  {b:'TABLE',a:27.955,z:34.076,w:["The", "cutting", "runs", "fastest", "along", "one", "line,", "where", "the", "water", "moves", "and", "the", "acid", "is", "still", "fresh."],t:[27.965, 28.215, 28.945, 29.175, 29.785, 30.225, 30.875, 31.005, 31.335, 31.525, 31.855, 32.235, 32.485, 32.615, 32.905, 33.045, 33.535]},
  {b:'TABLE',a:34.826,z:39.418,w:["That", "line", "is", "the", "top", "of", "the", "groundwater,", "and", "it", "holds", "still", "for", "a", "very", "long", "time."],t:[34.836, 35.106, 35.406, 35.546, 35.796, 35.946, 36.086, 36.296, 37.066, 37.236, 37.346, 37.646, 38.426, 38.546, 38.606, 38.826, 39.076]},
  {b:'STOREYS',a:41.268,z:44.556,w:["Then", "the", "land", "rises", "and", "the", "water", "drains", "to", "a", "lower", "line."],t:[41.268, 41.578, 41.798, 42.118, 42.508, 42.698, 42.888, 43.198, 43.598, 43.788, 43.838, 44.108]},
  {b:'STOREYS',a:45.306,z:49.184,w:["The", "first", "passage", "is", "left", "dry", "above", "the", "next", "one.", "They", "stack."],t:[45.306, 45.536, 45.926, 46.476, 46.706, 46.936, 47.166, 47.546, 47.786, 48.096, 48.626, 48.866]},
  {b:'GYPSUM',a:51.034,z:53.876,w:["But", "some", "caves", "are", "lined", "wall", "to", "wall", "in", "gypsum."],t:[51.044, 51.254, 51.544, 51.904, 52.124, 52.484, 52.774, 52.914, 53.204, 53.344]},
  {b:'GYPSUM',a:54.626,z:59.355,w:["And", "the", "gypsum", "is", "the", "limestone,", "swapped", "out", "where", "it", "stood,", "fossils", "and", "all."],t:[54.626, 54.866, 55.106, 55.566, 55.726, 55.966, 56.746, 57.196, 57.506, 57.756, 57.886, 58.386, 58.906, 59.126]},
  {b:'BELOW',a:61.205,z:63.168,w:["Nothing", "arriving", "from", "above", "does", "that."],t:[61.205, 61.615, 62.085, 62.315, 62.665, 62.835]},
  {b:'BELOW',a:63.918,z:70.176,w:["Hydrogen", "sulfide", "rose", "from", "below,", "met", "oxygen,", "and", "turned", "into", "sulfuric", "acid."],t:[63.938, 64.798, 65.398, 65.848, 66.198, 66.918, 67.318, 68.158, 68.308, 68.848, 69.148, 69.828]},
  {b:'SULFUR',a:72.026,z:75.31,w:["The", "sulfur", "gives", "it", "away.", "Sea", "water", "sulfate", "is", "heavy."],t:[72.026, 72.226, 72.556, 72.886, 73.006, 73.506, 73.746, 74.136, 74.866, 75.046]},
  {b:'SULFUR',a:76.06,z:81.232,w:["This", "is", "far", "lighter", "than", "any", "sea", "makes.", "Bacteria", "did", "it,", "on", "electrons", "from", "oil."],t:[76.06, 76.42, 76.57, 76.83, 77.49, 77.77, 78.02, 78.35, 79.02, 79.59, 79.8, 79.94, 80.08, 80.73, 81.01]},
  {b:'COUNT',a:83.082,z:86.629,w:["Eighty", "four", "areas", "on", "Earth", "are", "known", "to", "hold", "caves", "cut", "this", "way."],t:[83.082, 83.337, 83.592, 84.022, 84.182, 84.642, 84.822, 85.132, 85.342, 85.492, 85.832, 86.142, 86.342]},
  {b:'END',a:88.479,z:92.827,w:["Two", "acids,", "arriving", "from", "opposite", "sides,", "leaving", "the", "same", "hole."],t:[88.509, 88.799, 89.349, 90.079, 90.479, 91.299, 91.859, 92.219, 92.369, 92.569]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.777},
  SOLUTE:{sc:4.23,a:4.627,z:15.618},
  RATE:{sc:17.07,a:17.468,z:26.105},
  TABLE:{sc:27.55,a:27.955,z:39.418},
  STOREYS:{sc:40.87,a:41.268,z:49.184},
  GYPSUM:{sc:50.63,a:51.034,z:59.355},
  BELOW:{sc:60.8,a:61.205,z:70.176},
  SULFUR:{sc:71.63,a:72.026,z:81.232},
  COUNT:{sc:82.68,a:83.082,z:86.629},
  END:{sc:88.08,a:88.479,z:92.827},
};
const SENT={
  HOOK:[0],
  SOLUTE:[1,2,3],
  RATE:[4,5],
  TABLE:[6,7],
  STOREYS:[8,9],
  GYPSUM:[10,11],
  BELOW:[12,13],
  SULFUR:[14,15],
  COUNT:[16],
  END:[17],
};
/* ===== the numbers, and the one arithmetic the piece refuses to do ===
   Every figure here is quoted in _head.js with its source and its
   conditions. Nothing is derived from anything else. */
const R_LO=0.01, R_HI=0.10;   /* cm/yr: a MAXIMUM wall-retreat rate */
const T_LO=1e4,  T_HI=1e5;    /* yr to traversable size              */
const PH_RAIN=5.6;            /* rain in equilibrium with AIR CO2    */
const N_AREAS=84;             /* areas known to hold sulfuric caves  */
const S_MAR_LO=10, S_MAR_HI=35;  /* marine evaporite d34S, per mil   */
const S_LECH=-25.6;              /* Lechuguilla cave gypsum          */
const S_CARL_HI=9.2;             /* Carlsbad's own range runs POSITIVE */

/* --- self-check: the gap the piece must never close ------------------
   Two walls retreating at the CEILING rate would open a metre in five
   hundred years, which is far quicker than the age Palmer gives for the
   same cave. Both numbers are his. They agree only because the ceiling
   is not in force for most of a cave's life -- so the piece speaks each
   one and never multiplies them. This check asserts the gap EXISTS; if
   it ever vanished, the refusal in _head.js would be pointless. */
(()=>{ const bad=[];
  const ceilingYears=100/(2*R_HI);               /* 500 yr for a metre */
  if(!(ceilingYears<T_LO)) bad.push('no gap between the ceiling rate and the age');
  if(!(S_LECH<S_MAR_LO))   bad.push('the cave crust is not lighter than the bed');
  if(!(S_CARL_HI>0))       bad.push('the counter-example is not positive');
  if(R_LO>=R_HI||T_LO>=T_HI) bad.push('a range is inverted');
  if(bad.length) console.error('#079 self-check: '+bad.join(' | '));
})();

/* ===== THE ONE STAGE: a block of limestone in section ================
   Fixed for the whole piece. Nothing in it moves except the water
   table, the voids and what is arriving. It registers NO GBOX -- it is
   the ground every label stands on, and a label inside a void stands on
   cleared rock, which is background colour. */
const BK={x:48,y:148,w:336,h:282};
const BKR=BK.x+BK.w, BKB=BK.y+BK.h;
const SOIL={y:124,h:24};
const WT1=BK.y+94, WT2=BK.y+196;
const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const ROCK=()=>H.mix(P.bone,P.ink,0.70);
const BED =()=>H.mix(P.bone,P.ink,0.62);

/* a lens of cleared rock: scanline rects, so no arc/ellipse is involved
   and nothing can quietly land in the wrong coordinate space. */
function lens(cx,cy,rx,ry,fill,rim){
  if(rx<1||ry<1) return;
  for(let dy=-ry;dy<=ry;dy++){
    const f=1-(dy*dy)/(ry*ry); if(f<=0) continue;
    const hw=Math.max(1,Math.round(rx*Math.sqrt(f)));
    rect(cx-hw,cy+dy,hw*2,1,fill);
    if(rim){ rect(cx-hw-1,cy+dy,1,1,rim); rect(cx+hw,cy+dy,1,1,rim); }
  }
}

function strata(o){
  o=o||{}; const k=(o.k===undefined)?1:o.k;
  /* soil above, rock below */
  rect(BK.x,SOIL.y,BK.w,SOIL.h,H.rgba(H.mix(P.earth,P.ink,0.30),k));
  for(let i=0;i<70;i++){
    const x=BK.x+((i*37)%BK.w), y=SOIL.y+2+((i*11)%(SOIL.h-4));
    rect(x,y,2,2,H.rgba(H.mix(P.earth,P.paper,0.30),k*0.5));
  }
  rect(BK.x,BK.y,BK.w,BK.h,H.rgba(ROCK(),k));
  /* bedding, every 16px, alternating weight: it is a stack of layers,
     and the piece later asks the viewer to believe a texture survived. */
  for(let y=BK.y+16,i=0;y<BKB;y+=16,i++)
    rect(BK.x,y,BK.w,(i%3===0)?2:1,H.rgba(BED(),k*(i%3===0?0.80:0.46)));
  /* joints: the near-vertical cracks the water actually follows down */
  for(let j=0;j<5;j++){
    const x0=BK.x+26+j*66;
    for(let y=BK.y+2;y<BKB-2;y+=2){
      const x=x0+Math.round(Math.sin((y+j*40)*0.055)*7);
      rect(x,y,1,2,H.rgba(BED(),k*0.34));
    }
  }
  /* shells in the bed, so the GYPSUM beat has something to preserve */
  for(let i=0;i<26;i++){
    const x=BK.x+12+((i*131)%(BK.w-24)), y=BK.y+10+((i*97)%(BK.h-20));
    rect(x,y,4,2,H.rgba(H.mix(P.bone,P.ink,0.46),k*0.7));
    rect(x+1,y-1,2,1,H.rgba(H.mix(P.bone,P.ink,0.46),k*0.5));
  }
  linePix([[BK.x,SOIL.y],[BKR,SOIL.y],[BKR,BKB],[BK.x,BKB],[BK.x,SOIL.y]],
          H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  rect(BK.x,BK.y,BK.w,1,H.rgba(H.mix(P.bone,P.ink,0.34),k));
}

/* the water table: one line, with a marker on the left wall */
function table(y,k,col){
  const c=col||H.mix(P.ice,P.ink,0.22);
  for(let x=BK.x+2;x<BKR-2;x+=6) rect(x,y,4,2,H.rgba(c,k));
  rect(BK.x-6,y-3,6,8,H.rgba(c,k));
}

/* a passage along a line. g is how far it has opened. */
function passage(o){
  const g=H.clamp(o.g), y=o.y, cx=(o.cx===undefined)?216:o.cx;
  if(g<=0.01) return;
  const rx=Math.round(10+g*(o.rx||140)), ry=Math.round(2+g*(o.ry||12));
  lens(cx,y,rx,ry,H.rgba(P.ink,o.k===undefined?1:o.k),
       H.rgba(H.mix(P.bone,P.ink,o.dry?0.44:0.30),o.k===undefined?1:o.k));
  if(o.crust){
    for(let dx=-rx;dx<=rx;dx+=3){
      const f=1-(dx*dx)/(rx*rx); if(f<=0) continue;
      const hh=Math.max(1,Math.round(ry*Math.sqrt(f)));
      rect(cx+dx,y-hh-1,3,2,H.rgba(H.mix(P.bone,P.paper,0.42),o.crust));
      rect(cx+dx,y+hh,3,2,H.rgba(H.mix(P.bone,P.paper,0.42),o.crust));
    }
  }
  return {rx:rx,ry:ry,cx:cx,y:y};
}

/* rain, and what it is carrying away. ph is the clock, passed in. */
function rain(o){
  const k=H.clamp(o.k), ph=o.ph||0;
  for(let i=0;i<16;i++){
    const x=BK.x+14+((i*83)%(BK.w-28));
    const span=SOIL.y-92;
    const y=92+((ph*54+i*21)%span);
    rect(x,y,2,6,H.rgba(H.mix(P.ice,P.ink,0.26),k*0.8));
  }
  if(o.through>0){
    for(let i=0;i<10;i++){
      const x=BK.x+26+((i*97)%(BK.w-52));
      const span=WT1-BK.y;
      const y=BK.y+((ph*30+i*37)%span);
      rect(x,y,2,4,H.rgba(H.mix(P.ice,P.ink,0.34),k*0.7*o.through));
    }
  }
  if(o.carry>0){
    /* the rock, leaving: specks riding the line out of the right wall */
    for(let i=0;i<9;i++){
      const span=BK.w+40;
      const x=BK.x+((ph*62+i*49)%span);
      rect(x,WT1-1+((i*7)%3),2,2,
           H.rgba(H.mix(P.bone,P.ink,0.22),k*o.carry*(x>BKR-30?0.4:1)));
    }
  }
}

/* ===== the rate ruler and the time ruler ============================ */
const RAX={x:76,w:288,y:492};         /* 0 .. 0.12 cm/yr, linear */
const TAX={x:76,w:288,y:560};         /* 1e3 .. 1e7 yr, log      */
const rx_=(v)=>Math.round(RAX.x+(v/0.12)*RAX.w);
const tx_=(v)=>Math.round(TAX.x+((Math.log(v)/Math.LN10)-3)/4*TAX.w);

function axis(A,k){
  rect(A.x,A.y,A.w,2,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  rect(A.x,A.y-5,2,7,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  rect(A.x+A.w-2,A.y-5,2,7,H.rgba(H.mix(P.bone,P.ink,0.46),k));
}
function band(A,x0,x1,k,col){
  rect(x0,A.y-16,x1-x0,16,H.rgba(col||H.mix(P.gold,P.ink,0.34),k*0.55));
  rect(x0,A.y-16,2,16,H.rgba(H.mix(P.gold,P.ink,0.14),k));
  rect(x1-2,A.y-16,2,16,H.rgba(H.mix(P.gold,P.ink,0.14),k));
  if(GBOX)GBOX.push({x:x0,y:A.y-16,w:x1-x0,h:18,k:'bd'+A.y});
}

/* ===== removal by depth: the profile that peaks at the line ========= */
function profile(o){
  const X=96,Y=466,W=240,Hh=118, k=H.clamp(o.k);
  const peak=H.clamp(o.peak);
  rect(X,Y,2,Hh,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  rect(X,Y+Hh,W,2,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  for(let i=0;i<=Hh;i+=2){
    const f=i/Hh;
    const d=(f-peak)/0.14;
    const v=Math.exp(-d*d)*0.92+0.04;
    rect(X+2,Y+i,Math.round(v*(W-8)*k),2,
         H.rgba(H.mix(P.ice,P.ink,0.30),k*(0.5+0.5*v)));
  }
  const py=Y+Math.round(peak*Hh);
  for(let x=X;x<X+W;x+=6) rect(x,py,4,2,H.rgba(H.mix(P.gold,P.ink,0.14),k));
  if(GBOX)GBOX.push({x:X,y:Y,w:W,h:Hh+2,k:'prof'});
}

/* ===== the magnified wall: one shell, crossing the boundary ========= */
function crust(o){
  const X=216,Y=452,W=160,Hh=108, k=H.clamp(o.k);
  rect(X,Y,W,Hh,H.rgba(ROCK(),k));
  const sw=Math.round(Hh*0.46);
  rect(X,Y,W,sw,H.rgba(H.mix(P.bone,P.paper,0.40),k*0.9));
  for(let i=0;i<40;i++)
    rect(X+((i*53)%W),Y+((i*17)%sw),2,2,H.rgba(H.mix(P.bone,P.ink,0.20),k*0.5));
  rect(X,Y+sw,W,1,H.rgba(H.mix(P.bone,P.ink,0.34),k*0.6));
  /* the shell: a spiral of pixels drawn straight through the boundary,
     because that is the whole claim -- the texture did not move. */
  const scx=X+W/2, scy=Y+sw;
  for(let a=0;a<Math.PI*3.4;a+=0.09){
    const r=5+a*5.4;
    const x=Math.round(scx+Math.cos(a)*r), y=Math.round(scy+Math.sin(a)*r*0.62);
    if(x<X+3||x>X+W-5||y<Y+3||y>Y+Hh-5) continue;
    /* the same shell either side, drawn to read against either ground */
    rect(x,y,3,3,H.rgba(y<Y+sw?H.mix(P.earth,P.ink,0.22)
                              :H.mix(P.gold,P.ink,0.14),k));
  }
  linePix([[X,Y],[X+W,Y],[X+W,Y+Hh],[X,Y+Hh],[X,Y]],
          H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  if(GBOX)GBOX.push({x:X,y:Y,w:W,h:Hh,k:'crust'});
}

/* ===== what rises: sulfide from below, oxygen at the line =========== */
function rising(o){
  const k=H.clamp(o.k), ph=o.ph||0, met=H.clamp(o.met);
  const span=BKB-WT2;
  /* a column, not a scatter: the direction IS the claim */
  rect(166,WT2,100,span,H.rgba(H.mix(P.grass,P.ink,0.46),k*0.12));
  for(let i=0;i<10;i++){
    const x=170+((i*37)%92);
    const up=((ph*30+i*17)%span);
    const y=BKB-6-up;
    const a=k*0.85*H.clamp((span-up)/span+0.25);
    rect(x,y,2,9,H.rgba(H.mix(P.grass,P.ink,0.22),a));
    linePix([[x-3,y+4],[x+1,y-1],[x+5,y+4]],H.rgba(H.mix(P.grass,P.ink,0.22),a),2);
  }
  if(met>0.1){
    for(let i=0;i<9;i++){
      const x=160+((i*43)%114);
      rect(x,WT2+4+((i*7)%14),3,3,H.rgba(H.mix(P.red,P.ink,0.18),k*met));
    }
  }
}

/* ===== the sulfur scale: -30 to +35 per mil ========================= */
const SAX={x:64,w:304,y:536};
const sx_=(v)=>Math.round(SAX.x+((v+30)/65)*SAX.w);
function sscale(o){
  const k=H.clamp(o.k);
  rect(SAX.x,SAX.y,SAX.w,2,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  [-30,-15,0,15,35].forEach(v=>rect(sx_(v),SAX.y-6,2,8,
      H.rgba(H.mix(P.bone,P.ink,0.46),k)));
  const a=H.clamp(o.bed);
  if(a>0.01){
    rect(sx_(S_MAR_LO),SAX.y-34,sx_(S_MAR_HI)-sx_(S_MAR_LO),30,
         H.rgba(H.mix(P.gold,P.ink,0.34),a*0.6));
    rect(sx_(S_MAR_LO),SAX.y-34,2,30,H.rgba(H.mix(P.gold,P.ink,0.14),a));
    rect(sx_(S_MAR_HI)-2,SAX.y-34,2,30,H.rgba(H.mix(P.gold,P.ink,0.14),a));
    if(GBOX)GBOX.push({x:sx_(S_MAR_LO),y:SAX.y-34,w:sx_(S_MAR_HI)-sx_(S_MAR_LO),h:34,k:'bed'});
  }
  const c=H.clamp(o.cave);
  if(c>0.01){
    const x=sx_(S_LECH);
    for(let i=0;i<9;i++) rect(x-i,SAX.y-10-i*2,2+i*2,2,H.rgba(H.mix(P.cyan,P.ink,0.26),c));
    rect(x-1,SAX.y-30,4,22,H.rgba(H.mix(P.cyan,P.ink,0.26),c));
    if(GBOX)GBOX.push({x:x-10,y:SAX.y-32,w:22,h:30,k:'cave'});
  }
}

/* ===== the count: one mark an area ================================== */
function marks(o){
  const k=H.clamp(o.k), n=Math.round(H.clamp(o.g)*N_AREAS);
  const X=120,Y=470,CW=18,CH=16;
  for(let i=0;i<N_AREAS;i++){
    const c=i%12, r=(i/12)|0;
    const on=(i<n);
    rect(X+c*CW,Y+r*CH,13,11,
         H.rgba(H.mix(on?P.gold:P.bone,P.ink,on?0.20:0.80),k));
  }
  if(GBOX)GBOX.push({x:X,y:Y,w:12*CW,h:7*CH,k:'marks'});
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:376,ground:474}};

/* ===== the cold open: a block of rock, and a hole appearing in it
   with nothing touching it. ========================================== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const x=146,y=372,w=140,h=102;
  /* lighter than the block in the window: out here it sits on the
     desktop's own brown ground, and 0.70 read as one flat shape. */
  rect(x,y,w,h,H.rgba(H.mix(P.bone,P.ink,0.52),k));
  for(let yy=y+14;yy<y+h;yy+=14) rect(x,yy,w,1,H.rgba(H.mix(P.bone,P.ink,0.36),k*0.7));
  for(let i=0;i<9;i++){
    const sx=x+10+((i*47)%(w-20)), sy=y+8+((i*31)%(h-16));
    rect(sx,sy,4,2,H.rgba(H.mix(P.bone,P.ink,0.26),k*0.7));
  }
  linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],
          H.rgba(H.mix(P.bone,P.ink,0.40),k),2);
  /* The shell's `gag` window is (okT+0.72) .. (dlgOut-0.14), and this
     piece's hook is short enough that those cross over -- the span is
     negative, so gag is pinned at 0 and the hole never opened. The
     trick runs on its own clock, from the end of the question to just
     before the window; gag is kept as a floor so nothing regresses. */
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.SOLUTE.sc-0.35)));
  for(let i=0;i<7;i++){
    const dx=x+18+((i*47)%(w-36));
    const dy=y-34+((UU.M*52+i*17)%34);
    rect(dx,dy,2,6,H.rgba(H.mix(P.ice,P.ink,0.26),k*0.8*H.clamp(g*4)));
  }
  lens(x+w/2,y+h/2,Math.round(g*52),Math.round(g*18),
       H.rgba(P.ink,k),H.rgba(H.mix(P.bone,P.ink,0.34),k));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the line the cutting follows, and at the mark
   in the scale that no sea could have made. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[7].t[5]-0.25).toFixed(3), t1:+(VO[7].t[5]+1.25).toFixed(3),
          a:[320,300], b:[BKR-30,WT1], r:PARK});
  A.push({t0:+(VO[15].t[2]-0.25).toFixed(3), t1:+(VO[15].t[2]+1.25).toFixed(3),
          a:[300,360], b:[sx_(S_LECH),SAX.y-24], r:PARK});
  return A; })();

const CAPS=[['NO TOOL TOUCHES IT.',1,2],
            ['IT GOES INTO SOLUTION.',1,8],
            ['A WEAK ACID FROM AIR.',2,4],
            ['STRONGER UNDERGROUND.',2,14],
            ['A CEILING, NOT AN AVERAGE.',4,6],
            ['TENS OF THOUSANDS OF YEARS.',5,8],
            ['ONE DEPTH CUTS FASTEST.',6,6],
            ['WHERE THE WET ROCK BEGINS.',7,6],
            ['IT SINKS, AND SO DOES THE CUT.',8,6],
            ['STOREYS, OLDEST ON TOP.',9,9],
            ['SOME WALLS ARE NOT ROCK.',10,6],
            ['THE TEXTURE STAYED PUT.',11,8],
            ['NOT FROM UP THERE.',12,3],
            ['IT ROSE AND TURNED ACID.',13,4],
            ['TOO LIGHT FOR SEA WATER.',14,2],
            ['BACTERIA, ON OIL.',15,4],
            ['84 REGIONS, SO FAR.',16,6],
            ['BOTH SIDES, SAME VOID.',17,4]];
const BOOSTS=[[1,2,1.56,0.42],[1,8,1.52,0.38],[2,4,1.54,0.40],
              [2,14,1.52,0.38],[4,6,1.60,0.46],[5,8,1.58,0.44],
              [6,6,1.56,0.42],[7,6,1.54,0.40],[8,6,1.52,0.38],
              [9,9,1.56,0.42],[10,6,1.58,0.44],[11,8,1.60,0.46],
              [12,3,1.54,0.40],[13,4,1.56,0.42],[14,2,1.58,0.44],
              [15,4,1.60,0.46],[16,6,1.54,0.40],[17,4,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.SOLUTE.sc  ? 'A HOLE IN SOLID ROCK'
  : T<BEAT.RATE.sc    ? 'CARRIED OFF, NOT CUT'
  : T<BEAT.TABLE.sc   ? 'A CHEMICAL SPEED LIMIT'
  : T<BEAT.STOREYS.sc ? 'DEPTH DOES THE CUTTING'
  : T<BEAT.GYPSUM.sc  ? 'THE LINE STEPS DOWN'
  : T<BEAT.BELOW.sc   ? 'A WALL THAT WAS BEDROCK'
  : T<BEAT.SULFUR.sc  ? 'IT CAME FROM UNDER'
  : T<BEAT.COUNT.sc   ? 'TOO LIGHT FOR A SEA'
  : T<BEAT.END.sc     ? 'HOW MANY, SO FAR'
  :                     'TWO WAYS IN, ONE HOLE';
const WINNAME='cave';
const MUSIC=[86,[98.00,116.54,146.83,164.81,146.83,130.81,116.54,98.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<8;i++) add(VO[2].t[0]+i*0.30,'splash',i%3);     // rain
  add(w(3,4),'sub',0);                                           // the acid
  for(let i=0;i<5;i++) add(VO[4].t[4]+i*0.34,'crumble',i%2);    // wall retreat
  add(w(5,8),'tag',1);                                           // the age band
  for(let i=0;i<6;i++) add(VO[6].t[4]+i*0.28,'blip',i%4);       // along the line
  add(w(7,6),'mos');                                             // the table
  add(w(8,5),'knock');                                           // the drop
  add(w(9,9),'snap');                                            // they stack
  add(w(10,6),'draw');                                           // the crust
  for(let i=0;i<4;i++) add(VO[11].t[6]+i*0.40,'tag',i%3);       // swapped out
  for(let i=0;i<7;i++) add(VO[13].t[0]+i*0.32,'buzz',i%2);      // rising
  add(w(13,8),'zap',1);                                          // it turns
  for(let i=0;i<5;i++) add(VO[14].t[4]+i*0.30,'blip',i%3);      // the scale
  add(w(15,4),'crack');                                          // too light
  for(let i=0;i<9;i++) add(VO[16].t[2]+i*0.20,'tag',i%4);       // the count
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
    const LIT=H.rgba(H.mix(P.bone,P.ink,0.22));
    const MID=H.rgba(H.mix(P.bone,P.ink,0.40));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.60));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.16));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.18));

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ SOLUTE -- the rock leaves in the water ============= */
    if(T>=BEAT.SOLUTE.sc&&T<BEAT.RATE.sc){
      HEAD('RAIN, THEN SOIL, THEN STONE');
      strata({});
      const through=H.clamp(mp(VO[2].t[0],VO[2].t[8]));
      const carry=H.clamp(mp(VO[1].t[5],VO[1].z));
      rain({k:1,ph:M,through:through,carry:carry});
      table(WT1,H.clamp(mp(VO[2].t[10],VO[2].t[16]))*0.8);
      passage({y:WT1,g:H.clamp(mp(VO[3].t[0],VO[3].z))*0.22,rx:120,ry:9});
      /* the acid, and the one number that is NOT on this screen */
      rect(64,466,150,104,H.rgba(H.mix(P.ink,P.bone,0.06)));
      linePix([[64,466],[214,466],[214,570],[64,570],[64,466]],dim(0.56),1);
      px('PH '+PH_RAIN,76,482,22,GOLD,null,'"Silkscreen"');
      px('IN AIR ALONE',76,520,14,MID,null,'"Silkscreen"');
      const b=H.clamp(mp(VO[2].t[10],VO[2].t[16]));
      rect(230,466,152,104,H.rgba(H.mix(P.ink,P.bone,0.06),b));
      linePix([[230,466],[382,466],[382,570],[230,570],[230,466]],
              H.rgba(H.mix(P.bone,P.ink,0.56),b),1);
      px('LOWER',242,482,22,H.rgba(H.mix(P.cyan,P.ink,0.26),b),null,'"Silkscreen"');
      px('UNDER GRASS',242,520,14,H.rgba(H.mix(P.bone,P.ink,0.40),b),null,'"Silkscreen"');
      px('NO FIGURE HERE',242,542,14,H.rgba(H.mix(P.bone,P.ink,0.52),b),null,'"Silkscreen"');
    }

    /* ============ RATE -- a ceiling, and an age, and the gap between
       them that the piece will not close. ============================ */
    if(T>=BEAT.RATE.sc&&T<BEAT.TABLE.sc){
      HEAD('THE SPEED AND THE AGE');
      strata({});
      table(WT1,0.5);
      passage({y:WT1,g:H.clamp(mp(VO[4].t[0],VO[5].z))*0.44,rx:130,ry:10});
      /* row A: how far a wall gives up in a year */
      const a=H.clamp(mp(VO[4].t[4],VO[4].t[13]));
      axis(RAX,a);
      if(a>0.05) band(RAX,rx_(R_LO),rx_(R_HI),a);
      px('0',RAX.x-4,RAX.y+8,14,H.rgba(H.mix(P.bone,P.ink,0.46),a),null,'"Silkscreen"');
      px('0.05',rx_(0.05)-18,RAX.y+8,14,H.rgba(H.mix(P.bone,P.ink,0.46),a),null,'"Silkscreen"');
      px('0.10',rx_(0.10)-18,RAX.y+8,14,H.rgba(H.mix(P.bone,P.ink,0.46),a),null,'"Silkscreen"');
      px('CM PER YEAR',RAX.x,RAX.y-36,14,H.rgba(H.mix(P.bone,P.ink,0.34),a),null,'"Silkscreen"');
      px('CEILING, NOT MEAN',382,RAX.y-36,14,
         H.rgba(H.mix(P.red,P.ink,0.22),a),'right','"Silkscreen"');
      /* row B: how long one takes to get big enough to walk down */
      const b=H.clamp(mp(VO[5].t[4],VO[5].t[14]));
      if(b>0.01){
        axis(TAX,b);
        band(TAX,tx_(T_LO),tx_(T_HI),b,H.mix(P.cyan,P.ink,0.40));
        [[1e3,'1 K'],[1e4,'10 K'],[1e5,'100 K'],[1e6,'1 M'],[1e7,'10 M']]
          .forEach(q=>px(q[1],tx_(q[0])-Math.round(q[1].length*4.7),TAX.y+8,14,
                         H.rgba(H.mix(P.bone,P.ink,0.46),b),null,'"Silkscreen"'));
        px('YEARS',TAX.x,TAX.y-36,14,H.rgba(H.mix(P.bone,P.ink,0.34),b),null,'"Silkscreen"');
        px('WALKABLE SIZE',380,TAX.y-36,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),b),'right','"Silkscreen"');
      }
    }

    /* ============ TABLE -- one depth does the cutting ================ */
    if(T>=BEAT.TABLE.sc&&T<BEAT.STOREYS.sc){
      HEAD('WHY ALONG ONE DEPTH');
      strata({});
      table(WT1,1);
      const g=H.clamp(mp(VO[6].t[2],VO[7].t[8]));
      const p=passage({y:WT1,g:0.30+g*0.56,rx:140,ry:11});
      /* water moving along the line, still aggressive where it arrives */
      for(let i=0;i<10;i++){
        const x=BK.x+6+((M*64+i*41)%(BK.w-12));
        rect(x,WT1-1,5,2,H.rgba(H.mix(P.ice,P.ink,0.22),0.8));
      }
      px('FLOW',BK.x+8,WT1-40,14,CYAN,null,'"Silkscreen"');
      linePix([[BK.x+8,WT1-18],[BK.x+58,WT1-18]],CYAN,2);
      linePix([[BK.x+52,WT1-23],[BK.x+58,WT1-18],[BK.x+52,WT1-13]],CYAN,2);
      if(after(6,8)) px('HERE',BKR-10,WT1-40,14,GOLD,'right','"Silkscreen"');
      /* the profile: removal against depth, peaking on the line */
      const k=H.clamp(mp(VO[6].t[4],VO[6].t[12]));
      profile({k:k,peak:(WT1-BK.y)/BK.h});
      if(k>0.2){
        px('REMOVAL BY DEPTH',96,446,14,MID,null,'"Silkscreen"');
        px('DEEPER',96,586,14,FAINT,null,'"Silkscreen"');
      }
    }

    /* ============ STOREYS -- the line steps down, the old one dries == */
    if(T>=BEAT.STOREYS.sc&&T<BEAT.GYPSUM.sc){
      HEAD('A SECOND STOREY');
      strata({});
      const drop=H.ease.inOut(H.clamp(mp(VO[8].t[4],VO[8].t[11])));
      const wt=Math.round(H.lerp(WT1,WT2,drop));
      table(WT1,0.30,H.mix(P.gold,P.ink,0.40));
      table(wt,1);
      passage({y:WT1,g:0.86,rx:140,ry:11,dry:drop>0.5});
      const g2=H.clamp(mp(VO[9].t[0],VO[9].z));
      if(drop>0.4) passage({y:WT2,g:0.18+g2*0.62,rx:138,ry:11});
      if(drop>0.55) px('DRY',216,WT1-8,14,GOLD,'center','"Silkscreen"');
      if(g2>0.35)   px('ACTIVE',216,WT2-8,14,CYAN,'center','"Silkscreen"');
      /* the land going up, which is why the line went down */
      const u=H.clamp(mp(VO[8].t[2],VO[8].t[6]));
      if(u>0.05){
        const ax=BK.x-16;
        linePix([[ax,BKB-10],[ax,BK.y+20]],H.rgba(H.mix(P.grass,P.ink,0.30),u),2);
        linePix([[ax-5,BK.y+26],[ax,BK.y+20],[ax+5,BK.y+26]],
                H.rgba(H.mix(P.grass,P.ink,0.30),u),2);
        px('LAND RISES',BK.x+6,98,14,
           H.rgba(H.mix(P.grass,P.ink,0.30),u),null,'"Silkscreen"');
      }
      /* the same profile as the beat before, with its peak following the
         line down: the cutting did not stop, it moved. */
      profile({k:1,peak:(wt-BK.y)/BK.h});
      px('REMOVAL BY DEPTH',96,446,14,MID,null,'"Silkscreen"');
      px('DEEPER',96,586,14,FAINT,null,'"Silkscreen"');
      if(g2>0.8){
        const t3=H.clamp((g2-0.8)*5);
        for(let x=BK.x+60;x<BKR-60;x+=8)
          rect(x,BKB-28,5,2,H.rgba(H.mix(P.ice,P.ink,0.30),t3*0.5));
      }
    }

    /* ============ GYPSUM -- a wall that is the rock it replaced ====== */
    if(T>=BEAT.GYPSUM.sc&&T<BEAT.BELOW.sc){
      HEAD('SAME SHAPE, NEW MINERAL');
      strata({});
      table(WT2,0.26,H.mix(P.gold,P.ink,0.40));
      const c=H.clamp(mp(VO[10].t[5],VO[10].z));
      passage({y:WT1,g:0.86,rx:140,ry:11,dry:true});
      passage({y:WT2,g:0.80,rx:138,ry:11,crust:c});
      if(c>0.5) px('CRUST',216,WT2-26,14,
                   H.rgba(H.mix(P.bone,P.paper,0.30),c),'center','"Silkscreen"');
      const k=H.clamp(mp(VO[11].t[0],VO[11].t[8]));
      if(k>0.02){
        crust({k:k});
        px('SHELL UNBROKEN',56,470,14,GOLD,null,'"Silkscreen"');
        px('SOMETIMES,',56,500,14,H.rgba(H.mix(P.red,P.ink,0.22),k),null,'"Silkscreen"');
        px('NOT ALWAYS',56,520,14,H.rgba(H.mix(P.red,P.ink,0.22),k),null,'"Silkscreen"');
      }
    }

    /* ============ BELOW -- it came up, and met the air =============== */
    if(T>=BEAT.BELOW.sc&&T<BEAT.SULFUR.sc){
      HEAD('FROM UNDERNEATH');
      strata({});
      table(WT2,1);
      passage({y:WT1,g:0.86,rx:140,ry:11,dry:true});
      const met=H.clamp(mp(VO[13].t[4],VO[13].t[9]));
      rising({k:H.clamp(mp(VO[12].t[0],VO[12].z)),ph:M,met:met});
      passage({y:WT2,g:0.40+met*0.44,rx:138,ry:11,crust:met});
      rect(186,BKB-38,60,20,H.rgba(P.ink,0.92));
      px('H2S',216,BKB-34,14,H.rgba(H.mix(P.grass,P.ink,0.26)),'center','"Silkscreen"');
      if(met>0.3) px('O2',BK.x+14,WT2-30,14,CYAN,null,'"Silkscreen"');
      if(met>0.6) px('H2SO4',BKR-14,WT2-30,14,RED,'right','"Silkscreen"');
      const e=H.clamp(mp(VO[13].t[6],VO[13].z));
      if(e>0.02){
        px('H2S + 2 O2  ->  H2SO4',216,470,16,
           H.rgba(H.mix(P.bone,P.ink,0.30),e),'center','"Silkscreen"');
        px('CACO3  ->  CASO4 . 2 H2O',216,506,16,
           H.rgba(H.mix(P.bone,P.ink,0.40),e),'center','"Silkscreen"');
        px('BACTERIA HELP, NOT REQUIRED',216,546,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),e),'center','"Silkscreen"');
      }
    }

    /* ============ SULFUR -- which acid did it ======================== */
    if(T>=BEAT.SULFUR.sc&&T<BEAT.COUNT.sc){
      HEAD('THE ISOTOPE ANSWERS');
      strata({k:0.5});
      passage({y:WT2,g:0.80,rx:138,ry:11,crust:0.7,k:0.5});
      sscale({k:H.clamp(mp(VO[14].t[0],VO[14].t[5])),
              bed:H.clamp(mp(VO[14].t[5],VO[14].z)),
              cave:H.clamp(mp(VO[15].t[0],VO[15].t[6]))});
      px('-30',sx_(-30)-4,SAX.y+8,14,MID,null,'"Silkscreen"');
      px('0',sx_(0)-4,SAX.y+8,14,MID,null,'"Silkscreen"');
      px('+35',sx_(35)-24,SAX.y+8,14,MID,null,'"Silkscreen"');
      px('S-34, PER MIL',SAX.x,SAX.y+32,14,FAINT,null,'"Silkscreen"');
      if(after(14,5)){
        px('MARINE SULFATE',380,436,14,GOLD,'right','"Silkscreen"');
        linePix([[sx_(22),452],[sx_(22),498]],GOLD,1);
      }
      if(after(15,0)){
        px('LECHUGUILLA',52,436,14,CYAN,null,'"Silkscreen"');
        linePix([[sx_(S_LECH),452],[sx_(S_LECH),500]],CYAN,1);
      }
      if(after(15,8)) px('ONE SITE, NOT A RULE',382,SAX.y+32,14,
                         H.rgba(H.mix(P.red,P.ink,0.22)),'right','"Silkscreen"');
    }

    /* ============ COUNT -- how many, so far ========================== */
    if(T>=BEAT.COUNT.sc&&T<BEAT.END.sc){
      HEAD('THE KNOWN TOTAL');
      strata({k:0.45});
      passage({y:WT2,g:0.80,rx:138,ry:11,crust:0.6,k:0.45});
      const g=H.clamp(mp(VO[16].t[0],VO[16].t[8]));
      marks({k:1,g:g});
      px(String(Math.round(g*N_AREAS)),120,440,22,GOLD,null,'"Silkscreen"');
      px('MAPPED REGIONS',168,446,14,MID,null,'"Silkscreen"');
      if(g>0.9) px('NOT A SHARE OF ALL CAVES',216,588,14,
                   H.rgba(H.mix(P.red,P.ink,0.22)),'center','"Silkscreen"');
    }

    /* ============ END -- two acids, opposite sides, one hole ========= */
    if(T>=BEAT.END.sc){
      HEAD('ONE HOLE, TWO ARRIVALS');
      strata({});
      const y=Math.round((WT1+WT2)/2);
      passage({y:y,g:0.88,rx:140,ry:13});
      const a=H.clamp(mp(VO[17].t[0],VO[17].t[6]));
      /* arrows, not specks: the whole beat is which way each one came */
      for(let i=0;i<5;i++){
        const x=BK.x+34+i*64;
        const d=((M*42+i*23)%(y-BK.y-40));
        const ay=BK.y+12+d;
        rect(x,ay,2,12,H.rgba(H.mix(P.ice,P.ink,0.22),a*0.9));
        linePix([[x-4,ay+8],[x+1,ay+14],[x+6,ay+8]],
                H.rgba(H.mix(P.ice,P.ink,0.22),a*0.9),2);
        const u=((M*38+i*19)%(BKB-y-40));
        const by=BKB-22-u;
        rect(x+26,by,2,12,H.rgba(H.mix(P.red,P.ink,0.18),a*0.9));
        linePix([[x+22,by+6],[x+27,by],[x+32,by+6]],
                H.rgba(H.mix(P.red,P.ink,0.18),a*0.9),2);
      }
      px('ABOVE',BK.x+8,BK.y+12,14,CYAN,null,'"Silkscreen"');
      px('BELOW',BKR-8,BKB-26,14,RED,'right','"Silkscreen"');
      px('RAINWATER',216,468,14,CYAN,'center','"Silkscreen"');
      px('SULFIDE',216,496,14,RED,'center','"Silkscreen"');
      px('BOTH CUT LIMESTONE',216,534,14,MID,'center','"Silkscreen"');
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
