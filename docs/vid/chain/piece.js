/* =====================================================================
   #085  chain -- CAN A FIRE GO OUT WHILE IT GETS HOTTER?    (MECHANISM)

   THE ARGUMENT
     The fire triangle says take one of three things away and the fire
     stops. It is true, and it has no room for a fourth move. Burning
     is not a substance being consumed: it is a POPULATION of broken
     fragments -- H, O, OH -- in which one fragment meets an oxygen
     molecule and two come out. That population branches, and it also
     pairs off and dies, and a flame is branching winning that race. So
     you do not have to remove anything: you only have to make the
     dying side faster. A bromine atom does exactly that, catalytically
     -- it takes a hydrogen atom, hands it off and comes back for the
     next one. Measured on one burner, in one paper: the brominated
     agent stops a methane-air cup-burner flame at 2.4 % of the air
     stream, and nitrogen needs 25.9 % on the same burner, same fuel,
     same table. A ten-to-one gap could still be heat, so the same
     table carries the heat capacity of each oxidizer stream -- 30.14
     against 29.16 J/mol-K -- and they are effectively the same. It is
     not heat, and the proof is the flame temperature: the flame the
     bromine kills is 274 K HOTTER than the one nitrogen has to chill
     down to. The fire goes out while it is getting hotter. And the
     atom that does it is the best fire suppressant anybody has found,
     and it is banned, because the same catalytic trick runs on ozone
     in the stratosphere.

   THE LOAD-BEARING TABLE -- ONE APPARATUS, ONE PAPER
     G. T. Linteris (NIST Fire Research Division), F. Takahashi (NASA
     Glenn / NCSER) and V. R. Katta (ISSI), "Cup Burner Flame
     Extinguishment by Brominated Compounds", read 2026-12-14 as the
     NIST-hosted PDF at nist.gov/document/r0601279pdf (18 pp.).
     Conditions carried with every number: METHANE-AIR CO-FLOW
     CUP-BURNER FLAMES, NORMAL GRAVITY, ONE ATMOSPHERE; the agent goes
     into the AIR (oxidizer) stream while the air is reduced by the
     same amount so the velocity is held constant.
       Table 1, the two rows used:
         CF3Br   Xa,exp 0.024 +/- 0.001   Cp,ox 30.14   Tf 2174 K
         N2      Xa,exp 0.259 +/- 0.01    Cp,ox 29.16   Tf 1900 K
       Computed here: 0.259 / 0.024 = 10.8   ("ten times")
                      2174 - 1900   = 274 K  ("hundreds of degrees")
     Tf is the CALCULATED ADIABATIC flame temperature at
     extinguishment, not a thermocouple reading, and the piece never
     says "measured" about it. The paper's own spine sentence:
       "With CF3Br added at near-extinguishing conditions, the flame
        temperature is higher everywhere as compared to the uninhibited
        flame, so that any increases in the average heat capacity of
        the oxidizer is more than offset by heat release from inhibitor
        reaction."
     And its own caveat, which the piece honours by never generalising
     beyond this burner: "The flame is extinguished by a blow-off
     process rather than global extinction."

   THE OXYGEN BEAT, COMPUTED HERE
     Dry air is 20.946 % oxygen by volume (U.S. Standard Atmosphere,
     1976, sea-level dry air). The narrator says "about twenty one" and
     never the four-figure value.
       with 2.4 % agent:  20.946 x (1 - 0.024) = 20.44 %  -> down 0.50 pt
       with 25.9 % N2:    20.946 x (1 - 0.259) = 15.52 %  -> down 5.43 pt

   THE MECHANISM
     B. A. Williams and J. W. Fleming, U.S. Naval Research Laboratory,
     "Influence of Bond Energies on Catalytic Flame Inhibition",
     NRL/MR/6180--03-8728, 19 December 2003, read 2026-12-14. Branching
     is given there as an EXAMPLE pair, H + O2 => OH + O and
     O + H2 => OH + H, against third-body terminations; the piece draws
     ONE branching collision and says two come out where one went in,
     which is arithmetic true of both, and never names a dominant
     reaction. On bromine the paper hedges -- "is believed to", "is
     thought to be" -- and so does the piece: no reaction is written on
     screen as a fact about which step dominates.

   THE BAN
     Montreal Protocol, Article 2B (Halons), paragraph 2, read
     2026-12-14: consumption of Annex A Group II "does not exceed zero"
     for the twelve-month period commencing 1 JANUARY 1994. That text
     is the 1992 Copenhagen Adjustments; the 1987 Protocol as signed
     put halons at a FREEZE, not a zero, so the date on screen is 1994
     and never 1987. Annex A Group II gives CF3Br (halon-1301) an
     ozone-depleting potential of 10.0, with the Annex's own footnote
     that these "are estimates ... and will be reviewed and revised
     periodically".
     WMO/UNEP, Twenty Questions and Answers About the Ozone Layer: 2022
     Update, Q8, read 2026-12-14: "a single chlorine or bromine atom
     can destroy many thousands of ozone molecules before it leaves the
     stratosphere."

   WHAT THIS PIECE REFUSES
     1. NOT that the fire triangle is wrong. Remove the fuel, the air
        or the heat and the fire does stop. The piece ADDS a fourth
        move; it does not delete the other three.
     2. NO design concentration. "Halon 1301 at ~5 %" is a DESIGN
        figure from NFPA 2001 -- a paywalled standard this package did
        not open -- not a measurement. Dropped. The measured values are
        3.2-3.4 vol.% on n-heptane and 2.4 % of the oxidizer stream on
        methane, and only the methane pair is spoken, because only that
        pair carries the heat capacity and the flame temperature on the
        same row.
     3. NO precise inert-gas figure beyond this one table. NFPA 2001
        and ISO 14520 disagree with each other (argon 42 against 37.5;
        IG-541 31 against 33.8), so the narrator says "about twenty
        six" and nothing else.
     4. NOT a standalone bromine/BrO stratospheric cycle drawn and
        attributed to Q8. Q8's explicit cycles are chlorine-centred.
        The last beat reuses the SAME loop shape as the flame beat,
        with the species unnamed on screen: a rhyme, not a diagram.
     5. NOT 1987 for the zero. Article 2B's zero commences 1 January
        1994, after Copenhagen.
     6. NOT "measured" about any flame temperature here.
   ===================================================================== */
const PIECE={ no:85, slug:'chain', tags:['CHEMISTRY','TECH'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not the triangle",
  title:"can a fire go out while it gets hotter",
  blurb:"Nothing is taken away. A flame is a population of broken fragments that branches faster than it dies -- and one atom that speeds up the dying stops a flame 274 K hotter than the one nitrogen has to chill." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=101.4, VOHASH="a9da816d0500";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.478,w:["Can", "a", "fire", "go", "out", "while", "it", "gets", "hotter?"],t:[0.83, 1.01, 1.09, 1.23, 1.34, 1.5, 1.77, 1.88, 2.11]},
  {b:'TRIANGLE',a:4.328,z:8.488,w:["You", "were", "taught", "a", "fire", "stands", "on", "three", "things.", "Take", "one", "away", "and", "it", "stops."],t:[4.328, 4.538, 4.898, 5.308, 5.348, 5.628, 6.128, 6.218, 7.048, 7.068, 7.338, 7.638, 7.808, 8.048, 8.138]},
  {b:'TRIANGLE',a:9.238,z:11.761,w:["Nobody", "said", "what", "happens", "if", "you", "take", "none", "of", "them", "away."],t:[9.238, 9.598, 9.998, 10.078, 10.498, 10.618, 10.878, 11.078, 11.268, 11.358, 11.548]},
  {b:'BRANCH',a:13.611,z:18.008,w:["A", "flame", "is", "not", "a", "substance.", "It", "is", "a", "population", "of", "broken", "fragments."],t:[13.611, 13.801, 14.151, 14.341, 14.621, 14.711, 15.851, 16.051, 16.111, 16.171, 16.841, 16.971, 17.361]},
  {b:'BRANCH',a:18.758,z:22.693,w:["One", "meets", "an", "oxygen", "molecule,", "and", "two", "come", "out", "where", "one", "went", "in."],t:[18.778, 19.068, 19.578, 19.778, 20.388, 21.238, 21.388, 21.628, 21.738, 21.878, 22.108, 22.248, 22.418]},
  {b:'RACE',a:24.543,z:28.304,w:["Each", "of", "those", "does", "it", "again.", "The", "count", "doubles,", "and", "doubles", "again."],t:[24.543, 24.853, 25.003, 25.463, 25.703, 25.853, 26.503, 26.683, 26.983, 27.423, 27.583, 27.913]},
  {b:'RACE',a:29.054,z:33.527,w:["Fragments", "also", "pair", "off", "and", "die.", "A", "flame", "is", "branching", "winning", "that", "race."],t:[29.124, 29.754, 30.064, 30.424, 30.604, 30.834, 31.334, 31.404, 31.744, 31.864, 32.474, 32.934, 33.484]},
  {b:'SCAVENGE',a:35.377,z:38.46,w:["So", "there", "is", "a", "fourth", "thing", "you", "can", "do.", "Make", "the", "dying", "faster."],t:[35.427, 35.61, 35.794, 35.977, 36.147, 36.317, 36.657, 36.847, 37.237, 37.257, 37.527, 37.777, 38.067]},
  {b:'SCAVENGE',a:39.21,z:44.286,w:["A", "bromine", "atom", "takes", "a", "fragment,", "hands", "it", "off,", "and", "comes", "back", "for", "the", "next."],t:[39.21, 39.34, 39.89, 40.49, 40.68, 40.87, 41.72, 42.18, 42.66, 43.07, 43.16, 43.41, 43.72, 43.83, 43.99]},
  {b:'MEASURE',a:46.136,z:51.246,w:["On", "a", "laboratory", "burner,", "it", "stops", "the", "flame", "at", "under", "three", "parts", "in", "a", "hundred", "of", "air."],t:[46.146, 46.296, 46.376, 47.146, 47.806, 47.956, 48.346, 48.566, 48.986, 49.156, 49.546, 49.876, 50.406, 50.506, 50.546, 50.876, 50.966]},
  {b:'MEASURE',a:51.996,z:57.551,w:["Nitrogen", "needs", "about", "twenty", "six.", "Same", "burner,", "same", "fuel,", "same", "table."],t:[51.996, 52.856, 53.426, 53.823, 54.219, 54.616, 54.986, 55.716, 56.086, 56.636, 57.256]},
  {b:'HEAT',a:59.401,z:63.739,w:["Both", "gases", "hold", "the", "same", "heat,", "so", "soaking", "heat", "up", "is", "not", "what", "did", "it."],t:[59.451, 59.741, 60.141, 60.471, 60.721, 61.381, 61.401, 61.551, 62.091, 62.421, 62.561, 62.711, 62.931, 63.401, 63.481]},
  {b:'HEAT',a:64.489,z:70.129,w:["And", "the", "flame", "the", "bromine", "killed", "was", "hundreds", "of", "degrees", "hotter", "than", "the", "one", "nitrogen", "had", "to", "chill."],t:[64.489, 64.739, 64.809, 65.089, 65.249, 65.659, 66.009, 66.309, 66.769, 66.849, 67.529, 68.329, 68.489, 68.649, 68.809, 69.539, 69.659, 69.779]},
  {b:'ROOM',a:71.979,z:76.449,w:["Nothing", "was", "taken", "away.", "The", "oxygen", "fell", "by", "half", "a", "part", "in", "a", "hundred."],t:[71.979, 72.459, 72.669, 72.919, 73.519, 73.749, 74.209, 74.459, 74.979, 75.106, 75.232, 75.359, 75.814, 76.269]},
  {b:'ROOM',a:77.199,z:80.815,w:["Nitrogen", "has", "to", "swallow", "a", "quarter", "of", "the", "air", "to", "do", "the", "same", "job."],t:[77.199, 77.709, 77.899, 78.019, 78.459, 78.519, 78.999, 79.179, 79.439, 79.759, 79.839, 79.959, 80.149, 80.399]},
  {b:'BAN',a:82.665,z:84.677,w:["The", "best", "one", "anybody", "ever", "found", "is", "banned."],t:[82.675, 82.835, 83.065, 83.235, 83.645, 83.915, 84.165, 84.295]},
  {b:'BAN',a:85.427,z:90.351,w:["That", "same", "atom", "catches", "a", "piece", "of", "ozone,", "hands", "it", "off,", "and", "comes", "back."],t:[85.427, 85.747, 86.067, 86.547, 86.957, 87.097, 87.447, 87.607, 88.287, 88.717, 88.897, 89.397, 89.717, 90.007]},
  {b:'END',a:92.201,z:96.766,w:["A", "treaty", "set", "it", "to", "zero.", "Every", "replacement", "needs", "more", "of", "itself."],t:[92.201, 92.311, 92.971, 93.301, 93.521, 93.741, 94.136, 94.531, 95.391, 95.721, 96.211, 96.241]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.478},
  TRIANGLE:{sc:3.93,a:4.328,z:11.761},
  BRANCH:{sc:13.21,a:13.611,z:22.693},
  RACE:{sc:24.14,a:24.543,z:33.527},
  SCAVENGE:{sc:34.98,a:35.377,z:44.286},
  MEASURE:{sc:45.74,a:46.136,z:57.551},
  HEAT:{sc:59.0,a:59.401,z:70.129},
  ROOM:{sc:71.58,a:71.979,z:80.815},
  BAN:{sc:82.27,a:82.665,z:90.351},
  END:{sc:91.8,a:92.201,z:96.766},
};
const SENT={
  HOOK:[0],
  TRIANGLE:[1,2],
  BRANCH:[3,4],
  RACE:[5,6],
  SCAVENGE:[7,8],
  MEASURE:[9,10],
  HEAT:[11,12],
  ROOM:[13,14],
  BAN:[15,16],
  END:[17],
};
/* ===== the two rows of one table, and nothing from a standard =======
   Linteris, Takahashi & Katta, "Cup Burner Flame Extinguishment by
   Brominated Compounds", NIST, Table 1. Methane-air cup burner, the
   agent into the AIR stream. No NFPA 2001 design concentration appears
   anywhere here -- see _head.js, refusal 2. */
const XA_BR=0.024, XA_BR_U=0.001;      /* CF3Br, volume fraction      */
const XA_N2=0.259, XA_N2_U=0.01;       /* nitrogen, same burner       */
const RATIO=XA_N2/XA_BR;               /* 10.79                       */
const CP_BR=30.14, CP_N2=29.16;        /* J/mol-K, oxidizer stream    */
const TF_BR=2174, TF_N2=1900;          /* K, CALCULATED adiabatic     */
const DTF=TF_BR-TF_N2;                 /* 274                         */
const O2_AIR=20.946;                   /* % by volume, dry air, 1976  */
const O2_BR=O2_AIR*(1-XA_BR), O2_N2=O2_AIR*(1-XA_N2);
const DROP_BR=O2_AIR-O2_BR;            /* 0.503 points                */
const DROP_N2=O2_AIR-O2_N2;            /* 5.425 points                */
const ODP=10.0;                        /* Annex A Group II, CF3Br     */
const ZERO_YEAR=1994;                  /* Article 2B, after Copenhagen*/

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* --- self-check -------------------------------------------------- */
(()=>{ const bad=[];
  if(Math.abs(RATIO-10.8)>0.1)         bad.push('the ten-to-one gap is not ten to one');
  if(DTF!==274)                        bad.push('the temperature gap is not 274 K');
  if(!(TF_BR>TF_N2))                   bad.push('the killed flame is not the hotter one');
  if(Math.abs(CP_BR-CP_N2)>1.2)        bad.push('the two heat capacities are not alike');
  if(Math.abs(DROP_BR-0.503)>0.01)     bad.push('the oxygen fall for the agent moved');
  if(Math.abs(DROP_N2-5.425)>0.01)     bad.push('the oxygen fall for nitrogen moved');
  if(!(XA_BR<XA_N2))                   bad.push('the two limits are the wrong way round');
  if(!(DROP_N2/DROP_BR>10))            bad.push('the two oxygen falls are not an order apart');
  if(bad.length) console.error('#085 self-check: '+bad.join(' | '));
})();

/* ===== THE BURNER, the only physical object in the piece ============ */
const BUX=216, BUY=512;
function burner(o){
  const k=o.k===undefined?1:o.k, f=H.clamp(o.flame===undefined?1:o.flame);
  const BY=BUY+(o.dy||0);
  rect(BUX-28,BY,56,26,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  rect(BUX-24,BY+4,48,18,H.rgba(H.mix(P.ink,P.bone,0.08),k));
  rect(BUX-6,BY+26,12,22,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  if(f<=0.01) return;
  const Hh=Math.round(96*f);
  for(let i=0;i<Hh;i+=2){
    const u=i/Hh, w=Math.round(18*(1-u*u));
    rect(BUX-w,BY-i-2,w*2,2,H.rgba(H.mix(P.gold,P.ink,0.14+0.30*u),k*(0.9-0.3*u)));
  }
}

/* ===== THE POPULATION ================================================
   One token, drawn in row 4 and never replaced. On the left it
   branches; on the right it pairs off and dies. Both sides are
   counted, in the same unit, for the whole piece. */
const TK=7;
const LCX=126, RCX=306, ROWY=[148,194,240,286,332];
function token(x,y,col,k){ rect(Math.round(x),Math.round(y),TK,TK,H.rgba(col,k)); }
function tree(o){
  const k=o.k===undefined?1:o.k, g=H.clamp(o.gens||0);
  const col=H.mix(P.cyan,P.ink,0.26);
  let total=0;
  for(let r=0;r<ROWY.length;r++){
    const live=H.clamp((g*ROWY.length)-r); if(live<=0) break;
    const n=Math.min(16,1<<r), pitch=160/Math.max(1,n);
    const shown=Math.max(1,Math.round(n*live));
    for(let i=0;i<shown;i++){
      const x=LCX-80+pitch*(i+0.5)-TK/2;
      token(x,ROWY[r],col,k*live);
      if(r>0){ const px2=LCX-80+(160/Math.min(16,1<<(r-1)))*(Math.floor(i/2)+0.5);
        linePix([[Math.round(x+TK/2),ROWY[r]],[Math.round(px2),ROWY[r-1]+TK]],
                H.rgba(H.mix(P.bone,P.ink,0.68),k*live*0.8),1); }
    }
    total+=shown;
  }
  return total;
}
function dying(o){
  const k=o.k===undefined?1:o.k, g=H.clamp(o.prog||0), boost=o.boost||0;
  const col=H.mix(P.bone,P.ink,0.40);
  let gone=0;
  for(let r=0;r<ROWY.length;r++){
    const n=8, pitch=160/n;
    for(let i=0;i<n;i++){
      const phase=((r*n+i)/(ROWY.length*n));
      const dead=g*(1+boost*1.6)>phase;
      if(dead){ gone++; if(g*(1+boost*1.6)-phase<0.06)
        linePix([[RCX-80+pitch*(i+0.5)-5,ROWY[r]+3],
                 [RCX-80+pitch*(i+0.5)+5,ROWY[r]+3]],
                H.rgba(H.mix(P.red,P.ink,0.20),k),2);
        continue; }
      token(RCX-80+pitch*(i+0.5)-TK/2,ROWY[r],col,k);
    }
  }
  return gone;
}
/* the one marked atom, going round: take, hand off, come back */
function cycle(cx,cy,r,ph,k,col){
  const pts=[]; for(let i=0;i<=48;i++){ const t=i*Math.PI/24;
    pts.push([Math.round(cx+r*Math.cos(t)),Math.round(cy+r*0.62*Math.sin(t))]); }
  linePix(pts,H.rgba(H.mix(P.bone,P.ink,0.62),k),1);
  const a=ph*Math.PI*2;
  rect(Math.round(cx+r*Math.cos(a))-4,Math.round(cy+r*0.62*Math.sin(a))-4,8,8,
       H.rgba(col||H.mix(P.gold,P.ink,0.18),k));
}

/* ===== THE TWO CYLINDERS, drawn to one scale ========================= */
const CYLH=186;                        /* 25.9 % is this tall          */
function cylinder(x,y,frac,k,col,w){
  const ww=w||44, h=Math.max(3,Math.round(CYLH*frac/XA_N2));
  linePix([[x,y-CYLH],[x,y],[x+ww,y],[x+ww,y-CYLH]],H.rgba(H.mix(P.bone,P.ink,0.66),k),1);
  rect(x+1,y-h,ww-2,h,H.rgba(col,k));
  return h;
}

/* the cold open's own place */
const Q={open:{cx:216,cy:400,ground:468}};

/* ===== the cold open: one flame on the burner, and a trace climbing
   beside it while the flame goes out. ============================== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.TRIANGLE.sc-0.35)));
  const by=452;
  rect(176,by,80,24,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  rect(180,by+4,72,16,H.rgba(H.mix(P.ink,P.bone,0.08),k));
  rect(210,by+24,12,20,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  const f=1-g;
  const Hh=Math.max(1,Math.round(100*f));
  for(let i=0;i<Hh;i+=2){
    const u=i/Hh, w=Math.round(20*(1-u*u));
    rect(216-w,by-i-2,w*2,2,H.rgba(H.mix(P.gold,P.ink,0.14+0.30*u),k*(0.9-0.3*u)));
  }
  /* the trace: it keeps climbing while the flame shrinks */
  const TX=286, TY0=by-6, TH2=104;
  linePix([[TX,TY0],[TX,TY0-TH2]],H.rgba(H.mix(P.bone,P.ink,0.66),k),1);
  const pts=[]; for(let i=0;i<=24;i++){ const u=i/24;
    pts.push([Math.round(TX+u*64),Math.round(TY0-TH2*0.18-TH2*0.62*u*g-TH2*0.08)]); }
  if(g>0.02) linePix(pts,H.rgba(H.mix(P.red,P.ink,0.20),k),2);
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[8].t[4]-0.25).toFixed(3), t1:+(VO[8].t[4]+1.30).toFixed(3),
          a:[320,400], b:[RCX,250], r:PARK});
  A.push({t0:+(VO[12].t[6]-0.25).toFixed(3), t1:+(VO[12].t[6]+1.30).toFixed(3),
          a:[300,420], b:[150,250], r:PARK});
  return A; })();

const CAPS=[['THREE THINGS, THEY SAID.',1,6],
            ['AND A FOURTH MOVE.',2,6],
            ['NOT A THING. A CROWD.',3,6],
            ['IT MULTIPLIES.',4,6],
            ['DOUBLE, THEN DOUBLE.',5,6],
            ['BRANCHING BEATS DYING.',6,6],
            ['SPEED UP THE DYING.',7,6],
            ['ONE ATOM, OVER AND OVER.',8,6],
            ['BARELY ANY OF IT.',9,8],
            ['TEN TIMES LESS.',10,5],
            ['NOT A HEAT SPONGE.',11,6],
            ['HOTTER, AND STILL OUT.',12,8],
            ['THE AIR IS STILL THERE.',13,5],
            ['OR SWALLOW THE ROOM.',14,5],
            ['AND IT IS BANNED.',15,5],
            ['SAME TRICK, UP THERE.',16,6],
            ['SET TO ZERO.',17,5]];
const BOOSTS=[[1,6,1.56,0.42],[2,6,1.52,0.38],[3,6,1.58,0.44],
              [4,6,1.60,0.46],[5,6,1.54,0.40],[6,6,1.56,0.42],
              [7,6,1.52,0.38],[8,6,1.60,0.46],[9,8,1.58,0.44],
              [10,5,1.54,0.40],[11,6,1.56,0.42],[12,8,1.52,0.38],
              [13,5,1.60,0.46],[14,5,1.58,0.44],[15,5,1.54,0.40],
              [16,6,1.56,0.42],[17,5,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.TRIANGLE.sc ? 'THE POSTER ON THE WALL'
  : T<BEAT.BRANCH.sc   ? 'NO ROOM FOR A FOURTH'
  : T<BEAT.RACE.sc     ? 'BROKEN FRAGMENTS'
  : T<BEAT.SCAVENGE.sc ? 'BRANCHING AGAINST DYING'
  : T<BEAT.MEASURE.sc  ? 'THE FOURTH MOVE'
  : T<BEAT.HEAT.sc     ? 'ONE BURNER, ONE TABLE'
  : T<BEAT.ROOM.sc     ? 'NOT A SPONGE'
  : T<BEAT.BAN.sc      ? 'THE AIR STAYS'
  : T<BEAT.END.sc      ? 'THE SAME TRICK, BANNED'
  :                      'ZERO, BY TREATY';
const WINNAME='chain';
const MUSIC=[96,[110.00,138.59,164.81,185.00,164.81,138.59,123.47,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<3;i++) add(VO[1].t[5]+i*0.42,'knock');          // three blocks
  add(w(2,4),'draw');
  add(w(3,5),'crumble');                                         // comes apart
  add(w(4,0),'crack'); add(w(4,8),'open');                       // one in two out
  for(let i=0;i<8;i++) add(VO[5].t[3]+i*0.26,'tag',i%4);        // doubling
  for(let i=0;i<8;i++) add(VO[6].t[2]+i*0.28,'sub',i%3);        // pairing off
  add(w(7,5),'draw');
  for(let i=0;i<6;i++) add(VO[8].t[3]+i*0.42,'blip',i%4);       // the cycle
  add(w(9,2),'mos'); add(w(10,0),'mos');                         // two cylinders
  for(let i=0;i<4;i++) add(VO[11].t[2]+i*0.34,'click');         // the buckets
  add(w(12,6),'buzz',0);                                         // hotter
  for(let i=0;i<6;i++) add(VO[13].t[5]+i*0.24,'blip',i%3);      // the hundred
  add(w(14,3),'crumble');                                        // a quarter gone
  add(w(15,6),'zap');                                            // banned
  for(let i=0;i<5;i++) add(VO[16].t[2]+i*0.36,'tag',i%3);       // the second loop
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
    const CARD=(x,y,w,h)=>{ rect(x,y,w,h,H.rgba(H.mix(P.ink,P.bone,0.04),0.97));
      linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.66),1); };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ TRIANGLE -- three blocks, and a fourth move ======== */
    if(T>=BEAT.TRIANGLE.sc&&T<BEAT.BRANCH.sc){
      HEAD('WHAT THE POSTER SAYS');
      const LBL=['FUEL','AIR','HEAT'];
      const pull=H.clamp(mp(VO[1].t[8],VO[1].z));
      const back=H.clamp(mp(VO[2].t[0],VO[2].t[8]));
      const out=pull*(1-back);
      burner({k:1,flame:1-0.9*out,dy:-110});
      for(let i=0;i<3;i++){
        const bx=84+i*94, k2=H.clamp(mp(VO[1].t[3]+i*0.40,VO[1].t[3]+i*0.40+0.6));
        const dy=(i===1?Math.round(out*96):0);
        CARD(bx,452+dy,80,30);
        px(LBL[i],bx+40,458+dy,14,H.rgba(H.mix(P.bone,P.ink,0.36),k2*(1-0.75*out)),'center','"Silkscreen"');
      }
      if(back>0.3){ CARD(222,286,184,52);
        px('TAKE NONE OF IT',232,292,14,MID,null,'"Silkscreen"');
        px('AND IT STILL STOPS',232,314,14,CYAN,null,'"Silkscreen"'); }
      NOTE('THE THREE ARE NOT WRONG',582);
    }

    /* ============ BRANCH -- a crowd, and one collision drawn large === */
    if(T>=BEAT.BRANCH.sc&&T<BEAT.RACE.sc){
      HEAD('A CROWD, NOT A SUBSTANCE');
      const a=H.clamp(mp(VO[3].t[5],VO[3].z));
      burner({k:1-0.75*a,flame:1-0.75*a,dy:-110});
      /* the flame comes apart into the tokens it was made of */
      for(let i=0;i<24;i++){
        const u=i/24, ang=u*Math.PI*2*3.1;
        const x=H.lerp(216+Math.cos(ang)*12,76+(i%8)*20,a);
        const y=H.lerp(360-(i%12)*7,330+Math.floor(i/8)*22,a);
        token(x,y,H.mix(P.cyan,P.ink,0.26),1);
      }
      const b=H.clamp(mp(VO[4].t[0],VO[4].z));
      if(b>0.02){
        /* ONE collision, drawn large: one goes in, two come out */
        const CY2=200;
        token(H.lerp(120,196,H.clamp(b*2.2)),CY2,H.mix(P.cyan,P.ink,0.26),1);
        rect(222,CY2-2,12,12,H.rgba(H.mix(P.bone,P.ink,0.46),1));
        if(b>0.45){ const e=H.clamp((b-0.45)/0.5);
          token(H.lerp(240,300,e),CY2-18*e,H.mix(P.cyan,P.ink,0.26),1);
          token(H.lerp(240,300,e),CY2+18*e,H.mix(P.cyan,P.ink,0.26),1); }
        CARD(48,250,150,52);
        px('ONE GOES IN',58,256,14,MID,null,'"Silkscreen"');
        if(b>0.45) px('TWO COME OUT',58,278,14,CYAN,null,'"Silkscreen"');
        px('OXYGEN',228,CY2+22,14,FAINT,'center','"Silkscreen"');
      }
      NOTE('ONE BRANCHING STEP, DRAWN ONCE',582);
    }

    /* ============ RACE -- branching against pairing off ============== */
    if(T>=BEAT.RACE.sc&&T<BEAT.SCAVENGE.sc){
      HEAD('TWO COUNTS, ONE RACE');
      const g=H.clamp(mp(VO[5].t[0],VO[5].z));
      const d=H.clamp(mp(VO[6].t[0],VO[6].z))*0.6;
      const made=tree({k:1,gens:g});
      const gone=d>0.02?dying({k:1,prog:d}):0;
      px('BRANCHING',LCX,112,14,CYAN,'center','"Silkscreen"');
      px(String(made),LCX,372,14,GOLD,'center','"Silkscreen"');
      if(d>0.02){ px('PAIRING OFF',RCX,112,14,RED,'center','"Silkscreen"');
                  px(String(gone),RCX,372,14,GOLD,'center','"Silkscreen"'); }
      if(d>0.4){ CARD(112,430,208,52);
        px('BRANCHING IS AHEAD',122,436,14,MID,null,'"Silkscreen"');
        px('THAT IS THE FLAME',122,458,14,CYAN,null,'"Silkscreen"'); }
      NOTE('TOKENS, NOT TO SCALE',582);
    }

    /* ============ SCAVENGE -- one atom, working the dying side ======= */
    if(T>=BEAT.SCAVENGE.sc&&T<BEAT.MEASURE.sc){
      HEAD('SPEED UP THE OTHER SIDE');
      const b=H.clamp(mp(VO[8].t[0],VO[8].z));
      const made=tree({k:0.55,gens:1});
      const gone=dying({k:1,prog:0.6,boost:b});
      px('BRANCHING',LCX,112,14,H.rgba(H.mix(P.cyan,P.ink,0.28),0.6),'center','"Silkscreen"');
      px('PAIRING OFF',RCX,112,14,RED,'center','"Silkscreen"');
      px(String(made),LCX,372,14,H.rgba(H.mix(P.gold,P.ink,0.16),0.55),'center','"Silkscreen"');
      px(String(gone),RCX,372,14,GOLD,'center','"Silkscreen"');
      cycle(RCX,432,52,(M-BEAT.SCAVENGE.sc)*0.55,1);
      CARD(48,406,172,74);
      px('A FOURTH MOVE',58,412,14,MID,null,'"Silkscreen"');
      px('TAKE NOTHING OUT',58,434,14,CYAN,null,'"Silkscreen"');
      px('MAKE DYING FASTER',58,456,14,CYAN,null,'"Silkscreen"');
      if(b>0.3) NOTE('ONE ATOM, MANY TIMES OVER',560);
      NOTE('THE STEPS ARE HEDGED IN THE PAPER',582);
    }

    /* ============ MEASURE -- two cylinders, one burner =============== */
    if(T>=BEAT.MEASURE.sc&&T<BEAT.HEAT.sc){
      HEAD('HOW MUCH IT TAKES');
      const a=H.clamp(mp(VO[9].t[4],VO[9].z));
      const b=H.clamp(mp(VO[10].t[0],VO[10].z));
      const BY2=372;
      cylinder(86,BY2,XA_BR*a,1,H.mix(P.cyan,P.ink,0.26));
      if(b>0.02) cylinder(246,BY2,XA_N2*b,1,H.mix(P.red,P.ink,0.20));
      px('AGENT',108,BY2+10,14,CYAN,'center','"Silkscreen"');
      px((XA_BR*100).toFixed(1)+' %',108,BY2+32,14,GOLD,'center','"Silkscreen"');
      if(b>0.2){ px('NITROGEN',268,BY2+10,14,RED,'center','"Silkscreen"');
                 px((XA_N2*100).toFixed(1)+' %',268,BY2+32,14,GOLD,'center','"Silkscreen"'); }
      if(b>0.6){ CARD(60,430,296,52);
        px('SAME BURNER, SAME FUEL',70,436,14,MID,null,'"Silkscreen"');
        px(RATIO.toFixed(0)+' TIMES AS MUCH NITROGEN',70,458,14,CYAN,null,'"Silkscreen"'); }
      NOTE('METHANE CUP BURNER, INTO THE AIR',582);
    }

    /* ============ HEAT -- same sponge, hotter flame ================== */
    if(T>=BEAT.HEAT.sc&&T<BEAT.ROOM.sc){
      HEAD('IT IS NOT A SPONGE');
      const a=H.clamp(mp(VO[11].t[2],VO[11].z));
      const c=H.clamp(mp(VO[12].t[2],VO[12].z));
      const HB=300;
      /* two separate charts, each from zero, split by a rule */
      linePix([[216,96],[216,344]],dim(0.72),1);
      px('HEAT HELD',127,104,14,FAINT,'center','"Silkscreen"');
      const HX=58, HW=52;
      for(let i=0;i<2;i++){
        const v=i?CP_N2:CP_BR, x=HX+i*86;
        const h=Math.round(v*5.2*a);
        rect(x,HB-h,HW,h,H.rgba(H.mix(i?P.red:P.cyan,P.ink,i?0.20:0.26),1));
        px(v.toFixed(2),x+HW/2,HB+8,14,GOLD,'center','"Silkscreen"');
      }
      px('J/MOL K',127,330,14,FAINT,'center','"Silkscreen"');
      if(c>0.02){
        px('FLAME',300,104,14,FAINT,'center','"Silkscreen"');
        const TX=240, TW=52, TS=0.072;
        let tops=[];
        for(let i=0;i<2;i++){
          const v=i?TF_N2:TF_BR, x=TX+i*68;
          const h=Math.round(v*TS*c);
          tops.push(HB-h);
          rect(x,HB-h,TW,h,H.rgba(H.mix(i?P.red:P.gold,P.ink,i?0.20:0.16),1));
          px(String(v),x+TW/2,HB+8,14,GOLD,'center','"Silkscreen"');
        }
        px('KELVIN',300,330,14,FAINT,'center','"Silkscreen"');
        if(c>0.5){
          linePix([[TX+TW+4,tops[0]],[TX+TW+10,tops[0]],
                   [TX+TW+10,tops[1]],[TX+TW+4,tops[1]]],GOLD,1);
          px('+'+DTF,TX+TW+14,tops[1]-20,14,GOLD,null,'"Silkscreen"');
        }
      }
      if(c>0.55){ CARD(60,430,296,52);
        px('SAME HEAT HELD',70,436,14,MID,null,'"Silkscreen"');
        px('AND THE KILLED FLAME IS HOTTER',70,458,14,CYAN,null,'"Silkscreen"'); }
      NOTE('FLAME FIGURES ARE CALCULATED',560);
      NOTE('BOTH CHARTS START AT ZERO',582);
    }

    /* ============ ROOM -- the air is still in the room =============== */
    if(T>=BEAT.ROOM.sc&&T<BEAT.BAN.sc){
      HEAD('WHAT IS LEFT IN THE ROOM');
      const GX2=112, GY2=140, GP=18;
      const a=H.clamp(mp(VO[13].t[4],VO[13].z));
      const b=H.clamp(mp(VO[14].t[2],VO[14].z));
      const eaten=a>0.02?(b>0.02?DROP_N2*b:DROP_BR*a):0;
      for(let r=0;r<10;r++) for(let c2=0;c2<10;c2++){
        const i=r*10+c2, idx=99-i;
        const gone=idx<eaten;
        const half=!gone&&idx<eaten+1&&eaten%1>0.05&&idx===Math.floor(eaten);
        if(gone) continue;
        rect(GX2+c2*GP,GY2+r*GP,half?5:11,11,
             H.rgba(idx<21?H.mix(P.gold,P.ink,0.16):H.mix(P.cyan,P.ink,0.26),1));
      }
      px('ONE HUNDRED PARTS OF AIR',112,GY2+190,14,FAINT,null,'"Silkscreen"');
      px('ABOUT 21 ARE OXYGEN',112,GY2+212,14,FAINT,null,'"Silkscreen"');
      CARD(60,440,142,52);
      px('WITH THE AGENT',70,446,14,MID,null,'"Silkscreen"');
      px('DOWN '+DROP_BR.toFixed(1),70,468,14,CYAN,null,'"Silkscreen"');
      if(b>0.1){ CARD(214,440,142,52);
        px('WITH NITROGEN',224,446,14,MID,null,'"Silkscreen"');
        px('DOWN '+DROP_N2.toFixed(1),224,468,14,RED,null,'"Silkscreen"'); }
      NOTE('PERCENTAGE POINTS OF OXYGEN',582);
    }

    /* ============ BAN -- the shelf, and the same loop upstairs ======= */
    if(T>=BEAT.BAN.sc&&T<BEAT.END.sc){
      HEAD('THE BEST ONE IS GONE');
      const SY2=330;
      rect(70,SY2,276,4,H.rgba(H.mix(P.bone,P.ink,0.62),1));
      const a=H.clamp(mp(VO[15].t[2],VO[15].z));
      const lift=H.ease.inOut(a);
      cylinder(96,SY2-Math.round(lift*150),XA_BR,H.clamp(1-lift*1.5),H.mix(P.cyan,P.ink,0.26));
      cylinder(246,SY2,XA_N2,1,H.mix(P.red,P.ink,0.20));
      px('NITROGEN',268,SY2+12,14,RED,'center','"Silkscreen"');
      if(a>0.5) px('GONE',118,SY2+12,14,FAINT,'center','"Silkscreen"');
      const b=H.clamp(mp(VO[16].t[0],VO[16].z));
      if(b>0.02){
        cycle(118,222,46,(M-VO[16].a)*0.5,b);
        px('THE SAME ATOM',118,286,14,CYAN,'center','"Silkscreen"');
        CARD(214,420,142,52);
        px('ONE ATOM TAKES',224,426,14,MID,null,'"Silkscreen"');
        px('MANY THOUSANDS',224,448,14,CYAN,null,'"Silkscreen"');
      }
      NOTE('SPECIES UNNAMED: A RHYME',582);
    }

    /* ============ END ================================================ */
    if(T>=BEAT.END.sc){
      const SY2=330;
      rect(70,SY2,276,4,H.rgba(H.mix(P.bone,P.ink,0.62),1));
      cylinder(246,SY2,XA_N2,1,H.mix(P.red,P.ink,0.20));
      cycle(118,240,52,(M-BEAT.END.sc)*0.45,1);
      px('THE GAP ON THE SHELF',118,312,14,FAINT,'center','"Silkscreen"');
      CARD(56,400,272,146);
      const BL=['A CROWD, NOT A SUBSTANCE','BRANCHING BEATS DYING',
                'HOTTER, AND STILL OUT','ZERO FROM '+ZERO_YEAR];
      BL.forEach((s,i)=>{ const kk=H.clamp(mp(BEAT.END.sc+0.5+i*0.9,BEAT.END.sc+1.1+i*0.9));
        if(kk>0.02) px('· '+s,66,410+i*32,14,H.rgba(H.mix(P.bone,P.ink,0.36),kk),null,'"Silkscreen"'); });
      NOTE('ODP '+ODP.toFixed(0)+', BY THE ANNEX ESTIMATE',582);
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
