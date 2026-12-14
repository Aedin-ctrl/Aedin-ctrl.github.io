/* =====================================================================
   #080  smoke -- WHAT IS INSIDE A SMOKE ALARM?       (WHAT IS IN THIS)

   THE ARGUMENT
     Open the disc on the ceiling and there is a horn, a battery, a
     board, and a sealed can with a gap across it. In the can is a foil
     holding a speck of americium-241. It throws alpha particles, each
     of which tears the air apart on the way across the gap, and the
     pieces drift to the walls as a current. NIST's reference chamber
     runs at about 95 picoamps in clean air -- about six hundred million
     elementary charges a second. Smoke does not block that current the
     way it blocks light; the particles soak up the carriers and fewer
     arrive. In NIST's bench series the two ionisation alarms sounded
     once the chamber had fallen to 77.1 pA and 63.5 pA, a fifth and a
     third below clean air. And the number printed on the back of the
     unit is an OBSCURATION -- percent of LIGHT stopped per metre --
     which this device has no beam to measure. Put the two alarm types
     on the same fires and they rank differently, because a current
     stopped by particles and a beam stopped by particles are not the
     same measurement.

   THE SOURCES, all read 2026-12-13.

     WHAT IS IN IT, AND HOW MUCH. US NRC, 10 CFR 30.15(a)(7), read from
     the eCFR rendering of Title 10 Part 30 (current edition),
     ecfr.gov/current/title-10/part-30/section-30.15. Verbatim, in full:
       "Ionization chamber smoke detectors containing not more than 1
        microcurie (uCi) of americium-241 per detector in the form of a
        foil and designed to protect life and property from fires."
     CONDITION, AND IT MATTERS: this is the EXEMPTION LIMIT -- the most
     a detector may hold and still be exempt from licensing -- not a
     measurement of what is in any particular alarm. The script says the
     rule CAPS it at one microcurie and never says a given alarm
     contains one. The becquerel equivalence is the same section's own,
     at (a)(1)(viii): "0.037 megabecquerel (1 microcurie)", so
     1 uCi = 37 kBq = 37 000 decays a second, which also falls straight
     out of the SI definition 1 Ci = 3.7e10 Bq.

     WHAT THE AMERICIUM DOES. ENSDF 241Am decay dataset, evaluator
     M. S. Basunia, Nuclear Data Sheets 107, 3323 (2006), read through
     NNDC NuDat decay radiation search. Verbatim from the header and
     the alpha table:
       "241 95 Am  0.0   5/2-   432.6 y 6   a: 100 %   5637.82  12"
       "5485.56 12   84.8 % 5"   and   "5442.80 13   13.1 % 3"
     CONDITIONS: half-life 432.6 y with uncertainty 6 in the last digit;
     alpha, 100 %; those two alphas are ~98 % of the decays.
     COMPUTED, NOT QUOTED: over a fifteen-year service life the activity
     falls by 1 - 2^(-15/432.6) = 2.4 %. "It never runs down" is that
     number spoken as a consequence.

     THE CURRENT. Bukowski, Peacock, Averill, Cleary, Bryner, Walton,
     Reneke & Kuligowski, "Performance of Home Smoke Alarms: Analysis of
     the Response of Several Available Technologies in Residential Fire
     Settings", NIST Technical Note 1455-1, revised February 2008, PDF
     read in full (396 pp.) from nvlpubs.nist.gov. Section 2.2, verbatim:
       "A measuring ionization chamber (MIC) is located in the test
        section ... The chamber voltage potential was set at 18 V, the
        flow rate was set at 30 L/min ... The clean air chamber output
        was typically 95 pA +/- 5 pA with a standard relative
        measurement uncertainty of 2 pA."
     CONDITIONS, CARRIED ON SCREEN: 18 V, 30 L/min, clean air, in NIST's
     fire emulator / detector evaluator duct, calibrated against a
     99.7746 pA source at 20 C. THIS IS NIST'S REFERENCE CHAMBER, NOT A
     CONSUMER ALARM'S OWN CHAMBER, and the screen says so.
     COMPUTED, NOT QUOTED: 95e-12 C/s / 1.602176634e-19 C = 5.93e8 per
     second, "about six hundred million". The only assumption in that
     conversion is that the carriers are singly charged.

     WHAT SMOKE DOES TO IT. Same report, Table 3, cotton-wick smoulder
     smoke, two unmodified residential ionisation alarms:
       1 wick  both off   0.985 transmittance  85.2 pA  1.0 %/m
       2 wicks Ion-3 ON   0.981               77.1 pA  1.3 %/m
       3 wicks            0.965               68.3 pA  2.4 %/m
       4 wicks Ion-1 ON   0.958               63.5 pA  2.9 %/m
     and the report's own reading: "an obscuration ranging from 1.3 %/m
     to 2.9 %/m ... was necessary for the devices to trip an alarm
     state." COMPUTED against the clean-air 95 pA: 18.8 % and 33.2 %.
     THE RANGE IS SPOKEN RATHER THAN ONE FIGURE, because the two tested
     alarms disagreed by that much.

     THE UNIT ON THE BACK. Same report, sections 2.2 and 2.3, verbatim:
       "obscuration expressed in terms of (percent per foot) will be
        used often as it is the industry standard measurement unit. A
        linearly polarized helium-neon laser at 632.8 nm wavelength ...
        The total light transmission path length inside the duct is
        1.52 m +/- 0.01 m."
       "a sensitivity value is derived from an average of smoke levels
        reached at alarm ... This sensitivity is recorded on the back of
        the smoke detector"
       "The average sensitivity measured for all alarms tested was
        5.1 %/m +/- 1 %/m (1.5 %/ft +/- 0.4 %/ft)."
     CONDITION: 5.1 %/m is the mean over ALL alarms NIST tested, both
     types together; the 1.3-2.9 %/m band is the trip range of the two
     ionisation units against cotton smoulder smoke.

     THE SPLIT. Same report, Abstract, verbatim and in full on the point:
       "Smoke alarms of either the ionization type or the photoelectric
        type consistently provide time for occupants to escape from most
        residential fires ... ionization type alarms provide somewhat
        better response to flaming fires than photoelectric alarms, and
        photoelectric alarms provide (often) considerably faster
        response to smoldering fires than ionization type alarms."
     and the reason, in the report's own words about what obscuration
     cannot see: "the smaller particles scatter little light, and
     contribute almost nothing to obscuration, thus they are not
     missed." This is the REVISED edition; the original 2004 TN 1455
     carried errors in the smouldering detection times, which is why
     1455-1 is cited.

   SIX REFUSALS
     1. NOT that the alarm sees or smells smoke. No light path, no
        chemistry, no sampling. It holds one quantity it makes itself.
     2. NOT that one technology is better. NIST's own headline is that
        EITHER type gives time to escape in most residential fires. No
        row on screen ranks them or recommends one.
     3. NO HEALTH CLAIM, in either direction. No dose figure was
        sourced; 30.15 is a licensing exemption, not a dose assessment,
        and ENSDF gives decay energies, not exposure.
     4. NOT that a given alarm contains one microcurie. Regulatory
        ceiling only.
     5. NOT 37 000 alphas joined to 95 picoamps. The obvious arithmetic
        is refused: NIST does not state the source strength of its own
        measuring chamber, so the two numbers belong to DIFFERENT
        devices. They live in separate beats with no arrow between them.
     6. NOTHING QUOTED FROM UL 217 OR EN 14604. Both paywalled, neither
        opened. Every obscuration value on screen is NIST's own
        measurement; the standard is named only as what those listed
        alarms were tested to.
   ===================================================================== */
const PIECE={ no:80, slug:'smoke', tags:['TECH','PHYSICS'],
  strand:'WHAT IS IN THIS',
  verbatim:[0],
  myth:"not a smoke sensor",
  title:"what is inside a smoke alarm",
  blurb:"A horn, a battery, a board, and a sealed can with a gap in it. The only thing the device knows is a current it makes itself -- and the number printed on the back is in a unit it has no way to measure." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=85.4, VOHASH="d72bcc31f612";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.123,w:["What", "is", "inside", "a", "smoke", "alarm?"],t:[0.8, 1.03, 1.14, 1.49, 1.53, 1.83]},
  {b:'OPEN',a:3.973,z:6.682,w:["Lift", "the", "lid", "and", "there", "is", "almost", "nothing", "inside", "it."],t:[3.973, 4.233, 4.423, 4.603, 4.823, 5.043, 5.263, 5.653, 6.113, 6.493]},
  {b:'OPEN',a:7.432,z:12.215,w:["A", "horn,", "a", "battery,", "a", "board,", "and", "a", "small", "sealed", "can", "with", "a", "gap", "in", "it."],t:[7.432, 7.542, 8.292, 8.412, 9.522, 9.642, 10.402, 10.572, 10.582, 10.832, 11.482, 11.592, 11.782, 11.832, 11.982, 12.072]},
  {b:'SOURCE',a:14.065,z:18.015,w:["In", "the", "can,", "a", "speck", "of", "americium,", "pressed", "into", "a", "foil."],t:[14.065, 14.315, 14.605, 15.165, 15.265, 15.765, 16.43, 17.095, 17.505, 17.745, 17.805]},
  {b:'SOURCE',a:18.765,z:22.492,w:["The", "rule", "that", "lets", "it", "into", "a", "house", "caps", "it", "at", "one", "microcurie."],t:[18.785, 18.965, 19.235, 19.525, 19.775, 19.905, 20.165, 20.215, 20.665, 21.035, 21.245, 21.385, 22.312]},
  {b:'SOURCE',a:23.242,z:29.281,w:["That", "is", "thirty", "seven", "thousand", "alpha", "particles", "a", "second,", "and", "a", "half", "life", "of", "four", "hundred", "and", "thirty", "two", "years."],t:[23.242, 23.612, 23.972, 24.332, 24.692, 25.052, 25.462, 26.162, 26.742, 26.762, 27.102, 27.132, 27.452, 27.802, 27.969, 28.135, 28.302, 28.469, 28.635, 28.802]},
  {b:'GAP',a:31.131,z:34.002,w:["Each", "one", "tears", "the", "air", "apart", "on", "its", "way", "across."],t:[31.131, 31.451, 31.701, 32.091, 32.331, 32.571, 32.991, 33.131, 33.291, 33.471]},
  {b:'GAP',a:34.752,z:37.711,w:["The", "pieces", "drift", "to", "the", "walls", "and", "carry", "a", "current."],t:[34.752, 35.012, 35.532, 35.972, 36.142, 36.402, 36.872, 37.062, 37.202, 37.242]},
  {b:'GAP',a:38.461,z:41.684,w:["In", "clean", "air,", "about", "six", "hundred", "million", "charges", "a", "second."],t:[38.461, 38.681, 39.031, 39.461, 39.751, 40.041, 40.331, 40.751, 41.181, 41.251]},
  {b:'SMOKE',a:43.534,z:47.444,w:["Smoke", "does", "not", "block", "that", "current", "the", "way", "it", "blocks", "light.", "It", "eats", "it."],t:[43.564, 44.014, 44.164, 44.374, 44.724, 45.094, 45.494, 45.694, 45.914, 46.054, 46.474, 47.054, 47.154, 47.344]},
  {b:'SMOKE',a:48.194,z:52.116,w:["Particles", "soak", "up", "the", "carriers,", "and", "fewer", "and", "fewer", "arrive."],t:[48.244, 48.914, 49.274, 49.424, 49.624, 50.294, 50.634, 50.924, 51.164, 51.554]},
  {b:'TRIP',a:53.966,z:56.906,w:["It", "sounds", "when", "the", "count", "has", "dropped", "by", "a", "fifth", "to", "a", "third."],t:[53.966, 54.076, 54.346, 54.616, 54.676, 54.946, 55.106, 55.526, 55.666, 55.966, 56.096, 56.286, 56.306]},
  {b:'UNIT',a:58.756,z:62.333,w:["The", "rating", "printed", "on", "the", "back", "is", "light", "blocked,", "per", "metre", "of", "air."],t:[58.766, 58.896, 59.186, 59.526, 59.616, 59.756, 59.996, 60.196, 60.706, 61.436, 61.661, 61.886, 62.036]},
  {b:'UNIT',a:63.083,z:66.621,w:["This", "device", "cannot", "see", "light", "at", "all.", "There", "is", "no", "beam", "in", "it."],t:[63.083, 63.403, 63.873, 64.343, 64.573, 64.953, 65.403, 65.573, 65.743, 65.913, 66.083, 66.313, 66.443]},
  {b:'SPLIT',a:68.471,z:71.549,w:["Put", "the", "two", "kinds", "on", "one", "fire", "and", "they", "trade", "places."],t:[68.491, 68.721, 68.991, 69.191, 69.591, 69.791, 69.991, 70.391, 70.551, 70.811, 71.141]},
  {b:'SPLIT',a:72.299,z:75.294,w:["One", "answers", "the", "flames", "sooner,", "the", "other", "the", "smoulder."],t:[72.309, 72.519, 73.039, 73.259, 73.709, 74.339, 74.499, 74.749, 75.114]},
  {b:'END',a:77.144,z:80.797,w:["It", "never", "knew", "what", "it", "was", "looking", "at.", "It", "only", "knew", "that", "the", "current", "moved."],t:[77.144, 77.344, 77.674, 77.934, 78.194, 78.334, 78.524, 79.144, 79.184, 79.294, 79.524, 79.754, 79.984, 80.144, 80.534]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.123},
  OPEN:{sc:3.57,a:3.973,z:12.215},
  SOURCE:{sc:13.66,a:14.065,z:29.281},
  GAP:{sc:30.73,a:31.131,z:41.684},
  SMOKE:{sc:43.13,a:43.534,z:52.116},
  TRIP:{sc:53.57,a:53.966,z:56.906},
  UNIT:{sc:58.36,a:58.756,z:66.621},
  SPLIT:{sc:68.07,a:68.471,z:75.294},
  END:{sc:76.74,a:77.144,z:80.797},
};
const SENT={
  HOOK:[0],
  OPEN:[1,2],
  SOURCE:[3,4,5],
  GAP:[6,7,8],
  SMOKE:[9,10],
  TRIP:[11],
  UNIT:[12,13],
  SPLIT:[14,15],
  END:[16],
};
/* ===== the numbers, each from one source, and the one join refused ===
   Every figure is quoted with its conditions in _head.js. The two
   groups below belong to DIFFERENT DEVICES: the activity ceiling is a
   regulation about what may be in a consumer alarm, the current is
   NIST's own reference chamber. Nothing here divides one by the other,
   and the screen keeps them in separate beats. */
const UCI=1;                       /* 10 CFR 30.15(a)(7): a CEILING    */
const BQ=UCI*1e-6*3.7e10;          /* = 37 000 decays a second         */
const HALFLIFE=432.6;              /* years, ENSDF 241Am               */
const SERVICE=15;                  /* a service life, for the decay    */
const DECAY=1-Math.pow(2,-SERVICE/HALFLIFE);     /* 2.4 % in 15 years  */
const QE=1.602176634e-19;          /* SI 2019 exact elementary charge  */
const PA_CLEAN=95, PA_T1=77.1, PA_T2=63.5;       /* NIST TN 1455-1     */
const NPS=PA_CLEAN*1e-12/QE;                     /* 5.93e8 per second  */
const D1=(PA_CLEAN-PA_T1)/PA_CLEAN*100;          /* 18.8 % -- a fifth  */
const D2=(PA_CLEAN-PA_T2)/PA_CLEAN*100;          /* 33.2 % -- a third  */
const OBS_LO=1.3, OBS_HI=2.9, OBS_MEAN=5.1;      /* %/m                */
const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const grp=(n)=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

/* --- self-check: the four computed figures, and the one that is not - */
(()=>{ const bad=[];
  if(Math.round(BQ)!==37000)            bad.push('becquerels '+BQ);
  if(Math.round(NPS/1e6)!==593)         bad.push('charges a second '+NPS);
  if(Math.round(D1)!==19)               bad.push('first trip '+D1.toFixed(1));
  if(Math.round(D2)!==33)               bad.push('second trip '+D2.toFixed(1));
  if(Math.round(DECAY*1000)/10!==2.4)   bad.push('fifteen-year decay '+DECAY);
  if(!(PA_T2<PA_T1&&PA_T1<PA_CLEAN))    bad.push('the trip points are out of order');
  if(bad.length) console.error('#080 self-check: '+bad.join(' | '));
})();

/* ===== THE STACK: the unit opened downward ========================== */
const LAY=[['HORN',44],['BATTERY',44],['BOARD',44],['SEALED CAN',96]];
const SX=140, SW=160;
const SOPEN=[116,186,256,326];
function stackv(o){
  const sep=H.clamp(o.sep), k=(o.k===undefined)?1:o.k;
  LAY.forEach((L,i)=>{
    const y=Math.round(H.lerp(236+i*5,SOPEN[i],sep));
    const h=(i===3)?Math.round(H.lerp(30,L[1],sep)):Math.round(H.lerp(12,L[1],sep));
    rect(SX,y,SW,h,H.rgba(H.mix(P.bone,P.ink,i===3?0.58:0.46),k));
    linePix([[SX,y],[SX+SW,y],[SX+SW,y+h],[SX,y+h],[SX,y]],
            H.rgba(H.mix(P.bone,P.ink,0.26),k),2);
    if(i===0){ /* the horn: a cone of slots */
      for(let j=0;j<5;j++) rect(SX+28+j*22,y+10,12,h-20,H.rgba(P.ink,k*0.7));
    }
    if(i===1) rect(SX+SW-26,y+10,10,h-20,H.rgba(H.mix(P.gold,P.ink,0.20),k));
    if(i===2){ for(let j=0;j<9;j++)
      rect(SX+14+j*16,y+8+((j*7)%(h-18)),8,4,H.rgba(H.mix(P.grass,P.ink,0.34),k)); }
    if(i===3&&sep>0.4){
      rect(SX+16,y+16,SW-32,h-44,H.rgba(P.ink,k));
      rect(SX+SW/2-20,y+h-24,40,6,H.rgba(H.mix(P.gold,P.ink,0.16),k*sep));
    }
    if(sep>0.55&&o.labels)
      px(L[0],SX-10,y+(h>>1)-6,14,H.rgba(H.mix(P.bone,P.ink,0.34),k*H.clamp(sep*2-1.1)),
         'right','"Silkscreen"');
    if(GBOX)GBOX.push({x:SX,y:y,w:SW,h:h,k:'L'+i});
  });
}

/* ===== THE CAN, ENLARGED: two plates and the gap between them ======= */
const CAN={x:96,y:104,w:240,h:296};
const CANR=CAN.x+CAN.w, CANB=CAN.y+CAN.h;
const PTOP=CAN.y+48, PBOT=CANB-54, PL=CAN.x+24, PR=CANR-24;
function can(o){
  const k=(o.k===undefined)?1:o.k;
  rect(CAN.x,CAN.y,CAN.w,CAN.h,H.rgba(H.mix(P.ink,P.bone,0.05),k));
  linePix([[CAN.x,CAN.y],[CANR,CAN.y],[CANR,CANB],[CAN.x,CANB],[CAN.x,CAN.y]],
          H.rgba(H.mix(P.bone,P.ink,0.30),k),2);
  /* the two plates */
  rect(PL,PTOP,PR-PL,6,H.rgba(H.mix(P.bone,P.ink,0.22),k));
  rect(PL,PBOT,PR-PL,6,H.rgba(H.mix(P.bone,P.ink,0.22),k));
  /* the foil on the lower plate */
  rect(196,PBOT-8,40,8,H.rgba(H.mix(P.gold,P.ink,0.14),k));
  /* the vents: it is sealed to fingers, open to air */
  for(let i=0;i<6;i++){
    rect(CAN.x-1,CAN.y+40+i*36,4,16,H.rgba(H.mix(P.bone,P.ink,0.46),k*0.7));
    rect(CANR-3,CAN.y+40+i*36,4,16,H.rgba(H.mix(P.bone,P.ink,0.46),k*0.7));
  }
}
/* the alphas, and the carriers they make. lost is the fraction that
   never reaches a plate, which is the whole of what smoke does here. */
function tracks(o){
  const k=H.clamp(o.k), ph=o.ph||0, lost=H.clamp(o.lost||0);
  const n=o.n===undefined?6:o.n;
  for(let i=0;i<n;i++){
    const seed=i*2.3994;
    const ang=-Math.PI/2+Math.sin(seed)*0.85;
    const t=((ph*0.55+i*0.17)%1);
    const len=t*150;
    const x0=216, y0=PBOT-8;
    const x1=Math.round(x0+Math.cos(ang)*len), y1=Math.round(y0+Math.sin(ang)*len);
    linePix([[x0,y0],[x1,y1]],H.rgba(H.mix(P.gold,P.ink,0.16),k*(1-t)*0.9),2);
    /* ion pairs along the track that has already been laid down */
    for(let j=1;j<=5;j++){
      const f=j/6; if(f>t) break;
      const px0=Math.round(x0+Math.cos(ang)*len*f);
      const py0=Math.round(y0+Math.sin(ang)*len*f);
      const gone=((i*5+j)%10)/10 < lost;
      const drift=((ph*34+i*11+j*7)%26);
      if(gone){
        rect(px0,py0-drift*0.3,2,2,H.rgba(H.mix(P.bone,P.ink,0.72),k*0.5));
      }else{
        rect(px0+3,py0-drift,2,2,H.rgba(H.mix(P.cyan,P.ink,0.26),k));
        rect(px0-3,py0+drift*0.5,2,2,H.rgba(H.mix(P.red,P.ink,0.20),k));
      }
    }
  }
}
/* smoke drifting in through the vents */
function smokein(o){
  const k=H.clamp(o.k), ph=o.ph||0;
  for(let i=0;i<30;i++){
    const span=PR-PL+40;
    const x=PL-20+((ph*22+i*37)%span);
    const y=PTOP+12+((i*53)%(PBOT-PTOP-26));
    const r=3+((i*3)%4);
    rect(x,y,r+3,r+2,H.rgba(H.mix(P.bone,P.ink,0.40),k*0.5));
    rect(x+1,y+1,r+1,r,H.rgba(H.mix(P.bone,P.ink,0.26),k*0.42));
  }
}

/* ===== THE METER: NIST's chamber, in picoamps ======================= */
const MX=76, MW=280, MMAX=110, MY=476, MH=30;
const mx_=(v)=>Math.round(MX+(v/MMAX)*MW);
function panel(o){
  const k=H.clamp(o.k), pa=o.pa;
  rect(MX,MY,MW,MH,H.rgba(H.mix(P.ink,P.bone,0.06),k));
  linePix([[MX,MY],[MX+MW,MY],[MX+MW,MY+MH],[MX,MY+MH],[MX,MY]],dim(0.56),k);
  rect(MX+2,MY+2,Math.max(0,mx_(pa)-MX-2),MH-4,
       H.rgba(H.mix(pa<PA_T1?P.red:P.cyan,P.ink,0.26),k*0.8));
  [0,55,110].forEach(v=>rect(mx_(v),MY+MH,2,6,dim(0.56)));
  if(o.marks) [PA_T2,PA_T1,PA_CLEAN].forEach(v=>
    rect(mx_(v),MY-8,2,MH+16,H.rgba(H.mix(P.gold,P.ink,0.16),k)));
  if(GBOX)GBOX.push({x:MX,y:MY,w:MW,h:MH,k:'mtr'});
}

/* ===== THE RATING PLATE, and the beam it has not got ================ */
function plateBack(o){
  const k=H.clamp(o.k), X=56,Y=440,W=150,Hh=150;
  rect(X,Y,W,Hh,H.rgba(H.mix(P.bone,P.ink,0.50),k));
  linePix([[X,Y],[X+W,Y],[X+W,Y+Hh],[X,Y+Hh],[X,Y]],dim(0.26),k);
  for(let i=0;i<5;i++) rect(X+12,Y+106+i*8,W-24,2,H.rgba(H.mix(P.ink,P.bone,0.12),k*0.6));
  /* no GBOX: the rating IS printed on this plate, so registering the
     plate would make the instrument collide with its own label. */
}
function beamx(o){
  const k=H.clamp(o.k), X=226,Y=440,W=150,Hh=150;
  rect(X,Y,W,Hh,H.rgba(H.mix(P.ink,P.bone,0.05),k));
  linePix([[X,Y],[X+W,Y],[X+W,Y+Hh],[X,Y+Hh],[X,Y]],dim(0.56),k);
  const my=Y+72;
  rect(X+14,my-10,16,20,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  rect(X+W-30,my-10,16,20,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  for(let x=X+34;x<X+W-32;x+=8)
    rect(x,my-1,5,2,H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.35));
  const s=H.clamp(o.cross);
  if(s>0.01){
    linePix([[X+14,Y+30],[X+W-14,Y+Hh-30]],H.rgba(H.mix(P.red,P.ink,0.18),s),3);
    linePix([[X+W-14,Y+30],[X+14,Y+Hh-30]],H.rgba(H.mix(P.red,P.ink,0.18),s),3);
  }
  if(GBOX)GBOX.push({x:X,y:Y,w:W,h:Hh,k:'beam'});
}

/* ===== THE SPLIT: two instruments, two fires, no ranking ============ */
function splitbars(o){
  const k=H.clamp(o.k), g=H.clamp(o.g);
  const X=76,Y=(o.y===undefined)?448:o.y,BW=54,GAPW=24,BH=(o.h===undefined)?96:o.h;
  /* left pair: flaming. right pair: smouldering. The bars are SOONER,
     drawn as length, and carry no numbers: NIST gives none that would
     survive being put on one axis. */
  const sets=[[X,[0.86,0.52]],[X+BW*2+GAPW+40,[0.48,0.88]]];
  sets.forEach((S)=>{
    S[1].forEach((v,j)=>{
      const h=Math.round(v*g*BH);
      rect(S[0]+j*(BW+10),Y+BH+4-h,BW,h,
           H.rgba(H.mix(j===0?P.gold:P.cyan,P.ink,j===0?0.20:0.26),k));
    });
    rect(S[0],Y+BH+4,BW*2+10,2,dim(0.46));
  });
  if(GBOX)GBOX.push({x:X,y:Y,w:BW*2+10,h:BH+6,k:'sA'});
  if(GBOX)GBOX.push({x:X+BW*2+GAPW+40,y:Y,w:BW*2+10,h:BH+6,k:'sB'});
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:378,ground:468}};

/* ===== the cold open: the disc on the ceiling, and the one thing in
   it that is doing anything. ========================================= */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const cx=216, cy=404, r=56;
  for(let dy=-18;dy<=18;dy++){
    const f=1-(dy*dy)/(18*18); if(f<=0) continue;
    const hw=Math.round(r*Math.sqrt(f));
    rect(cx-hw,cy+dy,hw*2,1,H.rgba(H.mix(P.bone,P.ink,0.44),k));
  }
  rect(cx-r,cy+18,r*2,10,H.rgba(H.mix(P.bone,P.ink,0.56),k));
  /* the shell's gag window collapses on a short hook, so this runs on
     its own clock: one red blink, which is all the unit ever does. */
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.OPEN.sc-0.35)));
  const blink=(g>0.15)&&((UU.M*3)%1<0.4);
  rect(cx-5,cy-4,10,8,H.rgba(blink?H.mix(P.red,P.paper,0.10)
                                  :H.mix(P.red,P.ink,0.62),k));
  if(blink) for(let i=0;i<3;i++)
    rect(cx-22-i*10,cy-1,6,2,H.rgba(H.mix(P.red,P.ink,0.30),k*0.5)),
    rect(cx+16+i*10,cy-1,6,2,H.rgba(H.mix(P.red,P.ink,0.30),k*0.5));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the foil the whole device is built around, and
   at the beam that is not in the box. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[3].t[4]-0.25).toFixed(3), t1:+(VO[3].t[4]+1.25).toFixed(3),
          a:[310,300], b:[216,PBOT-6], r:PARK});
  A.push({t0:+(VO[13].t[8]-0.25).toFixed(3), t1:+(VO[13].t[8]+1.25).toFixed(3),
          a:[300,360], b:[300,512], r:PARK});
  return A; })();

const CAPS=[['FOUR THINGS, NO MORE.',1,4],
            ['ONE OF THEM MATTERS.',2,9],
            ['ONE SPECK, SEALED IN.',3,4],
            ['THE LIMIT IS A CEILING.',4,8],
            ['IT WILL NOT RUN DOWN.',5,12],
            ['EACH ALPHA SPLITS THE AIR.',6,2],
            ['THE PIECES MOVE.',7,2],
            ['A TRICKLE OF CHARGE.',8,4],
            ['IT DOES NOT SEE SMOKE.',9,4],
            ['THE COUNT FALLS.',10,6],
            ['THE HORN GOES OFF.',11,4],
            ['IT IS A LIGHT MEASUREMENT.',12,6],
            ['THERE IS NOTHING TO BLOCK.',13,6],
            ['NEITHER WINS.',14,6],
            ['EACH IS FIRST AT ONE.',15,4],
            ['ONE NUMBER, NO PICTURE.',16,8]];
const BOOSTS=[[1,4,1.56,0.42],[2,9,1.52,0.38],[3,4,1.58,0.44],
              [4,8,1.60,0.46],[5,12,1.54,0.40],[6,2,1.56,0.42],
              [7,2,1.52,0.38],[8,4,1.60,0.46],[9,4,1.58,0.44],
              [10,6,1.54,0.40],[11,4,1.60,0.46],[12,6,1.56,0.42],
              [13,6,1.58,0.44],[14,6,1.52,0.38],[15,4,1.54,0.40],
              [16,8,1.56,0.42]];
const BEATLABEL=(T)=>
    T<BEAT.OPEN.sc   ? 'ONE DISC, ONE JOB'
  : T<BEAT.SOURCE.sc ? 'LIFT THE LID'
  : T<BEAT.GAP.sc    ? 'ONE FOIL, ONE LIMIT'
  : T<BEAT.SMOKE.sc  ? 'TORN AIR, DRIFTING'
  : T<BEAT.TRIP.sc   ? 'FEWER ARRIVE'
  : T<BEAT.UNIT.sc   ? 'TWO UNITS, TWO POINTS'
  : T<BEAT.SPLIT.sc  ? 'A UNIT IT CANNOT READ'
  : T<BEAT.END.sc    ? 'THEY TRADE PLACES'
  :                    'ONE NUMBER, NO PICTURE';
const WINNAME='smoke';
const MUSIC=[92,[110.00,130.81,164.81,196.00,164.81,146.83,130.81,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<4;i++) add(VO[2].t[1]+i*0.70,'knock');          // layers apart
  add(w(3,4),'draw');                                            // the foil
  add(w(4,9),'tag',1);                                           // the ceiling
  for(let i=0;i<6;i++) add(VO[5].t[2]+i*0.26,'blip',i%4);        // the count
  for(let i=0;i<8;i++) add(VO[6].t[2]+i*0.28,'zap',i%2);         // alphas
  add(w(7,4),'sub',0);                                           // the drift
  add(w(8,3),'mos');                                             // the meter
  for(let i=0;i<7;i++) add(VO[9].t[2]+i*0.30,'buzz',i%2);        // smoke in
  for(let i=0;i<5;i++) add(VO[10].t[4]+i*0.26,'sub',i%3);        // carriers go
  add(w(11,4),'crack'); add(w(11,6),'snap');                     // it sounds
  add(w(12,4),'draw');                                           // the plate
  add(w(13,8),'crumble');                                        // no beam
  for(let i=0;i<4;i++) add(VO[14].t[4]+i*0.36,'tag',i%3);        // the swap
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
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.56));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.16));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.18));

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ OPEN -- four parts, and that is the whole device === */
    if(T>=BEAT.OPEN.sc&&T<BEAT.SOURCE.sc){
      HEAD('FOUR PARTS, THAT IS ALL');
      const sep=H.ease.inOut(H.clamp(mp(VO[1].t[0],VO[2].t[6])));
      stackv({sep:sep,labels:true});
      if(sep>0.7){
        px('A GAP ACROSS IT',216,446,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),H.clamp(sep*3-2.1)),'center','"Silkscreen"');
        linePix([[216,432],[216,418]],MID,1);
      }
    }

    /* ============ SOURCE -- a speck in a foil, and a legal ceiling === */
    if(T>=BEAT.SOURCE.sc&&T<BEAT.GAP.sc){
      HEAD('WHAT THE CAN HOLDS');
      can({});
      const f=H.clamp(mp(VO[3].t[4],VO[3].z));
      /* the speck itself, lit on the foil */
      for(let i=0;i<7;i++)
        rect(200+((i*11)%34),PBOT-7+((i*5)%6),2,2,
             H.rgba(H.mix(P.gold,P.paper,0.20),f));
      px('AM-241',216,PBOT-34,14,GOLD,'center','"Silkscreen"');
      linePix([[216,PBOT-16],[216,PBOT-10]],GOLD,1);
      const c=H.clamp(mp(VO[4].t[6],VO[4].z));
      if(c>0.02){
        px('1 MICROCURIE',76,440,22,H.rgba(H.mix(P.bone,P.ink,0.22),c),null,'"Silkscreen"');
        px('CEILING, NOT CONTENTS',76,476,14,
           H.rgba(H.mix(P.red,P.ink,0.22),c),null,'"Silkscreen"');
        px('10 CFR 30.15',76,498,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),c),null,'"Silkscreen"');
      }
      const n=H.clamp(mp(VO[5].t[1],VO[5].t[9]));
      /* the count is a rate, so it is drawn as one: a thin trickle of
         alphas starts under it rather than a still picture for 17s. */
      if(n>0.02) tracks({k:n,ph:M,lost:0,n:2});
      if(n>0.02){
        px(grp(BQ*n),376,440,22,H.rgba(H.mix(P.gold,P.ink,0.16),n),'right','"Silkscreen"');
        px('A SECOND',376,476,14,H.rgba(H.mix(P.bone,P.ink,0.40),n),'right','"Silkscreen"');
      }
      const hl=H.clamp(mp(VO[5].t[11],VO[5].z));
      if(hl>0.02){
        px(HALFLIFE+' YEARS',376,528,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),hl),'right','"Silkscreen"');
        px('DOWN '+(DECAY*100).toFixed(1)+' % IN '+SERVICE,376,552,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),hl),'right','"Silkscreen"');
      }
    }

    /* ============ GAP -- the only quantity the device holds ========== */
    if(T>=BEAT.GAP.sc&&T<BEAT.SMOKE.sc){
      HEAD('A CURRENT IT MAKES ITSELF');
      can({});
      tracks({k:1,ph:M,lost:0,n:Math.round(1+5*H.clamp(mp(VO[6].t[0],VO[7].t[6])))});
      if(after(7,2)){
        px('+',PL+4,PTOP-22,14,CYAN,null,'"Silkscreen"');
        px('-',PL+4,PBOT+12,14,RED,null,'"Silkscreen"');
      }
      const m=H.clamp(mp(VO[8].t[0],VO[8].t[4]));
      if(m>0.02){
        px('NIST REFERENCE CHAMBER',MX,436,14,
           H.rgba(H.mix(P.bone,P.ink,0.34),m),null,'"Silkscreen"');
        panel({k:m,pa:PA_CLEAN*H.clamp(mp(VO[8].t[1],VO[8].t[5]))});
        px(PA_CLEAN+' PA',MX+MW,452,22,
           H.rgba(H.mix(P.cyan,P.ink,0.26),m),'right','"Silkscreen"');
        px('0',MX-4,MY+MH+12,14,H.rgba(H.mix(P.bone,P.ink,0.52),m),null,'"Silkscreen"');
        px('110',MX+MW,MY+MH+12,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),m),'right','"Silkscreen"');
      }
      const q=H.clamp(mp(VO[8].t[3],VO[8].z));
      if(q>0.02){
        px(grp(Math.round(NPS/1e7)*1e7)+' PER SECOND',216,544,14,
           H.rgba(H.mix(P.gold,P.ink,0.16),q),'center','"Silkscreen"');
        px('18 V . 30 L/MIN . CLEAN AIR',216,572,14,
           H.rgba(H.mix(P.bone,P.ink,0.56),q),'center','"Silkscreen"');
      }
    }

    /* ============ SMOKE -- the carriers go missing =================== */
    if(T>=BEAT.SMOKE.sc&&T<BEAT.TRIP.sc){
      HEAD('THE CARRIERS GO MISSING');
      can({});
      const s=H.clamp(mp(VO[9].t[2],VO[10].z));
      smokein({k:s,ph:M});
      tracks({k:1,ph:M,lost:s*0.75,n:6});
      px('NIST REFERENCE CHAMBER',MX,436,14,MID,null,'"Silkscreen"');
      panel({k:1,pa:H.lerp(PA_CLEAN,PA_T2,s)});
      px(H.lerp(PA_CLEAN,PA_T2,s).toFixed(1)+' PA',MX+MW,452,22,
         H.rgba(H.mix(s>0.6?P.red:P.cyan,P.ink,0.26)),'right','"Silkscreen"');
      px('SOAKED UP, NOT STOPPED',216,544,14,
         H.rgba(H.mix(P.bone,P.ink,0.40),s),'center','"Silkscreen"');
    }

    /* ============ TRIP -- two units, two points ====================== */
    if(T>=BEAT.TRIP.sc&&T<BEAT.UNIT.sc){
      HEAD('WHERE IT SOUNDS');
      can({k:0.55});
      tracks({k:0.55,ph:M,lost:0.75,n:6});
      smokein({k:0.55,ph:M});
      px('NIST REFERENCE CHAMBER',MX,436,14,MID,null,'"Silkscreen"');
      const g=H.clamp(mp(VO[11].t[0],VO[11].t[8]));
      panel({k:1,pa:H.lerp(PA_CLEAN,PA_T2,g),marks:true});
      px(PA_T1+' PA  -'+Math.round(D1)+' %',MX,522,14,
         H.rgba(H.mix(P.gold,P.ink,0.16),H.clamp(g*2)),null,'"Silkscreen"');
      px(PA_T2+' PA  -'+Math.round(D2)+' %',MX,546,14,
         H.rgba(H.mix(P.red,P.ink,0.18),H.clamp(g*2-1)),null,'"Silkscreen"');
      px('COTTON SMOULDER, TWO UNITS',376,572,14,FAINT,'right','"Silkscreen"');
      if(g>0.92){
        const bl=(M*4)%1<0.45;
        rect(SX+SW/2-30,418,60,16,H.rgba(bl?H.mix(P.red,P.paper,0.10)
                                            :H.mix(P.red,P.ink,0.60)));
      }
    }

    /* ============ UNIT -- rated in a quantity it cannot measure ====== */
    if(T>=BEAT.UNIT.sc&&T<BEAT.SPLIT.sc){
      HEAD('THE WRONG QUANTITY');
      can({k:0.40});
      tracks({k:0.40,ph:M,lost:0.4,n:4});
      plateBack({k:H.clamp(mp(VO[12].t[0],VO[12].t[5]))});
      const p=H.clamp(mp(VO[12].t[4],VO[12].z));
      px(OBS_MEAN+' %/M',68,456,22,H.rgba(H.mix(P.bone,P.ink,0.88),p),null,'"Silkscreen"');
      px('OBSCURATION',68,494,14,H.rgba(H.mix(P.bone,P.ink,0.74),p),null,'"Silkscreen"');
      const b=H.clamp(mp(VO[13].t[0],VO[13].t[6]));
      if(b>0.02){
        beamx({k:b,cross:H.clamp(mp(VO[13].t[7],VO[13].t[12]))});
        px('NO LIGHT PATH',301,598,14,RED,'center','"Silkscreen"');
      }
      px('RATING PLATE',131,598,14,FAINT,'center','"Silkscreen"');
    }

    /* ============ SPLIT -- they trade places, and neither is ranked == */
    if(T>=BEAT.SPLIT.sc&&T<BEAT.END.sc){
      HEAD('TWO INSTRUMENTS, TWO ANSWERS');
      /* the bars get the stage: a dimmed can behind them read as a
         second diagram nobody was being asked to look at. */
      const g=H.clamp(mp(VO[14].t[4],VO[15].t[6]));
      px('FLAMING',130,130,14,MID,'center','"Silkscreen"');
      px('SMOULDERING',305,130,14,MID,'center','"Silkscreen"');
      splitbars({k:1,g:g,y:170,h:220});
      px('ION',103,404,14,GOLD,'center','"Silkscreen"');
      px('PHOTO',167,404,14,CYAN,'center','"Silkscreen"');
      px('ION',278,404,14,GOLD,'center','"Silkscreen"');
      px('PHOTO',342,404,14,CYAN,'center','"Silkscreen"');
      px('SOONER, UP THE PAGE',216,448,14,FAINT,'center','"Silkscreen"');
      if(g>0.6) px('BOTH GIVE TIME TO ESCAPE',216,492,14,
                   H.rgba(H.mix(P.grass,P.ink,0.30)),'center','"Silkscreen"');
      px('ONE TEST SERIES, BOTH TYPES',216,540,14,
         H.rgba(H.mix(P.bone,P.ink,0.62)),'center','"Silkscreen"');
    }

    /* ============ END -- it closes, and the count runs on ============ */
    if(T>=BEAT.END.sc){
      HEAD('ONE QUANTITY, NOTHING ELSE');
      const shut=H.ease.inOut(H.clamp(mp(VO[16].t[0],VO[16].t[8])));
      stackv({sep:1-shut,labels:false});
      const bl=(M*3)%1<0.4;
      rect(SX+SW/2-6,Math.round(H.lerp(SOPEN[0]+18,252,shut)),12,8,
           H.rgba(bl?H.mix(P.red,P.paper,0.10):H.mix(P.red,P.ink,0.62)));
      px('STILL COUNTING',216,444,14,MID,'center','"Silkscreen"');
      px(grp(Math.round(NPS/1e7)*1e7),216,476,22,GOLD,'center','"Silkscreen"');
      px('A FALL IS THE ONLY SIGNAL',216,524,14,FAINT,'center','"Silkscreen"');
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
