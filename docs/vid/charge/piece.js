/* ===== #067 -- WHY DOES A PHONE CHARGE FAST TO EIGHTY PER CENT AND
   THEN CRAWL?
   MECHANISM. The gate, every source and the full refusal list live in
   ../next20/067-charge/GATE.md; what follows is the short form.

   THE ONE DIAGRAM: A PIPE OF CHARGE BLOCKS running into a cell. The
   blocks arriving per tick ARE the current; the running tally IS the
   charge that has gone in. A hard rail dropped across the voltage
   scale is the ceiling that chokes the stream and never once stops
   the tally. PUSH builds the pipe, RAIL drops the ceiling, HOLD and
   TAPER thin the stream, STOP cuts the opening tick into twenty five,
   CLOCK turns ticks into two time bars, VOLT dives into the same
   voltage scale until the whole rail is one mark, PLATE follows the
   same blocks to where they land.

   WHAT IS QUOTED, AND WHAT IS COMPUTED
   - QUOTED, Panasonic NCR18650B data sheet (VERSION 131101 R1):
     "CC-CV, Std. 1625mA, 4.20V, 4.0 hrs"; "65mA cut-off at 25 C";
     "0.5C (max)"; Capacity "Min. 3250mAh" / "Typ. 3350mAh" and Rated
     capacity "Min. 3200mAh" at 20 C. ONE 18650 CELL, NOT A PHONE
     CELL: what carries across is the CC-CV shape and the class of
     ceiling, never the milliamps or the hours.
   - COMPUTED HERE, and checked against a third row: 1625 mA is 0.5C
     only if C is 3250 mAh, which is the sheet's own capacity row --
     that agreement is the check that the rate and the capacity are
     being read the way the sheet means them. 1625/65 = 25.0 exactly.
     The whole capacity at full current would be over in Q/1625 h, so
     the time spent below full current is AT LEAST 4.0 h minus that:
     50.8%, 50.0% and 48.5% for the sheet's three capacity rows. It is
     a BOUND, not an estimate -- it survives being wrong about the
     shape of the taper entirely, because it uses only the fact that
     the current has a ceiling. The same fact from the other end: the
     cell averages 812.5 mA over the charge, half of what the charger
     is allowed to push.
   - QUOTED, Cai et al. 2021 (Angew. Chem. Int. Ed. 60, 13007): the
     graphite anode's operating potential is "ca. 0.1 V vs. Li/Li+",
     and "various polarizations ... drive anode potential across the
     threshold of Li plating". That tenth of a volt is 2.4% of the
     4.2 V rail, invisible drawn true, so VOLT draws it magnified and
     prints the magnification.
   - QUOTED, Harlow et al. 2019 (J. Electrochem. Soc. 166, A3031):
     4.3 V cells show "rollover failure ... after about one year of
     testing or 1700 C/3 cycles"; 4.2 V cells "show early indications
     of failure beginning after about 1.8 years or 2500 cycles".

   WHAT THIS PIECE DOES NOT SAY
   - NOT that the cell changes regime at eighty per cent. The
     crossover is set by terminal voltage, and this sheet does not
     state the state of charge at which it happens. Eighty per cent is
     what the viewer reads on a screen, and what Apple offers as a
     user-set limit "between 80 percent and 100 percent in 5 percent
     increments". No percentage is drawn anywhere between the rail
     arriving and the clock.
   - NOT that the two cycle counts are the same event. One is rollover
     failure, the other is early indications of failure beginning; a
     matched cycles-to-80% comparison was looked for and not found.
     The screen shows two counts, never a ratio with a decimal.
   - NOT that 4.2 V is where the electrolyte gives out. Cai's own
     linear scan puts their electrolytes' decomposition above 4.5 V.
     The rail is set below where lithium plates, which is a different
     limit.
   - NOT advice, and not a verdict on any phone. */
const PIECE={ no:67, slug:'charge', tags:['TECH','PHYSICS'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not a tired battery",
  title:"why a phone charges fast then crawls",
  blurb:"A lithium cell is not filled one way, it is filled two ways. The charger pushes a fixed current into it and the charge piles up in equal steps -- until the cell reaches a voltage it is never allowed to cross. From that moment the charger stops setting the current and starts holding the voltage, so the current becomes whatever a nearly full cell will still accept, and it collapses to one twenty fifth of where it began before the charge is called finished. Charge is still arriving the whole time; it is the rate that dies, not the total. On the data sheet read here -- 1625 milliamps, 4.20 volts, a 65 milliamp cut-off, four hours for a cell of 3250 milliamp hours -- the whole capacity at full current would be in after two hours, and the sheet says four. So about half the charging time happens after the current has begun to fall, and that is a bound rather than an estimate. The ceiling exists because a graphite anode works about a tenth of a volt above lithium metal, and that tenth of a volt is the entire margin: push harder and polarisation eats into it, and past it lithium stops going into the graphite and starts plating on it. Cells charged a tenth of a volt lower than their neighbours lasted about fifty per cent longer. The crawl is not a tired battery. It is the trade the maker already made, and the charge limit on your phone is the same trade moved one step further." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=97.3, VOHASH="183be2e82c47";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:4.712,w:["Why", "does", "a", "phone", "race", "to", "eighty", "percent", "and", "then", "crawl", "the", "rest", "of", "the", "way?"],t:[0.8, 1.17, 1.45, 1.54, 2.01, 2.48, 2.773, 3.067, 3.36, 3.52, 3.78, 4.04, 4.17, 4.36, 4.39, 4.43]},
  {b:'FOLK',a:6.562,z:9.68,w:["The", "battery", "is", "not", "tired,", "and", "the", "charger", "has", "not", "weakened."],t:[6.562, 6.842, 7.482, 7.662, 7.952, 8.572, 8.642, 8.762, 9.042, 9.172, 9.292]},
  {b:'PUSH',a:11.53,z:13.884,w:["A", "charger", "fills", "a", "cell", "by", "pushing", "current", "into", "it."],t:[11.53, 11.61, 12.09, 12.28, 12.33, 12.56, 12.66, 13.08, 13.49, 13.71]},
  {b:'PUSH',a:14.634,z:18.575,w:["It", "pushes", "as", "hard", "as", "it", "is", "allowed,", "and", "the", "cell", "fills", "steadily."],t:[14.634, 14.834, 15.344, 15.404, 15.714, 15.854, 16.014, 16.164, 16.794, 16.984, 17.174, 17.584, 17.904]},
  {b:'RAIL',a:20.425,z:23.883,w:["But", "it", "may", "never", "take", "the", "cell", "above", "one", "fixed", "voltage."],t:[20.435, 20.595, 20.705, 20.875, 21.215, 21.375, 21.545, 21.775, 22.345, 22.675, 23.235]},
  {b:'RAIL',a:24.633,z:28.019,w:["On", "a", "common", "cell", "that", "ceiling", "is", "four", "point", "two", "volts."],t:[24.633, 24.833, 24.873, 25.363, 25.713, 26.063, 26.683, 26.92, 27.158, 27.396, 27.633]},
  {b:'HOLD',a:29.869,z:33.133,w:["Reach", "it,", "and", "the", "charger", "stops", "pushing", "and", "starts", "holding."],t:[29.869, 30.829, 30.919, 31.059, 31.199, 31.519, 31.829, 32.309, 32.469, 32.789]},
  {b:'HOLD',a:33.883,z:36.997,w:["From", "there", "the", "current", "is", "whatever", "the", "cell", "will", "still", "accept."],t:[33.913, 34.103, 34.493, 35.053, 35.063, 35.183, 35.663, 35.853, 36.123, 36.333, 36.483]},
  {b:'TAPER',a:38.847,z:42.279,w:["A", "nearly", "full", "cell", "accepts", "less", "and", "less."],t:[38.847, 38.947, 39.577, 39.997, 40.417, 41.157, 41.597, 41.887]},
  {b:'TAPER',a:43.029,z:46.37,w:["But", "charge", "is", "still", "arriving", "the", "whole", "time,", "just", "more", "slowly."],t:[43.039, 43.219, 43.589, 43.779, 44.039, 44.549, 44.739, 45.049, 45.399, 45.669, 45.949]},
  {b:'STOP',a:48.22,z:52.803,w:["The", "maker", "ends", "the", "charge", "when", "the", "current", "has", "fallen", "to", "one", "twenty", "fifth", "of", "its", "start."],t:[48.23, 48.44, 48.9, 49.14, 49.32, 49.77, 49.95, 50.04, 50.32, 50.6, 51.01, 51.332, 51.655, 51.978, 52.3, 52.43, 52.53]},
  {b:'CLOCK',a:54.653,z:59.217,w:["At", "full", "current", "that", "cell", "would", "be", "full", "in", "two", "hours,", "but", "the", "sheet", "says", "four."],t:[54.653, 54.903, 55.123, 55.723, 55.933, 56.173, 56.563, 56.713, 57.073, 57.173, 57.403, 57.993, 58.243, 58.373, 58.693, 59.063]},
  {b:'CLOCK',a:59.967,z:63.917,w:["So", "about", "half", "the", "charging", "time", "happens", "after", "the", "current", "begins", "to", "fall."],t:[60.047, 60.097, 60.427, 60.697, 60.877, 61.397, 61.737, 62.507, 62.767, 62.887, 63.167, 63.467, 63.567]},
  {b:'VOLT',a:65.767,z:68.396,w:["The", "ceiling", "is", "there", "because", "of", "a", "tenth", "of", "a", "volt."],t:[65.777, 65.987, 66.507, 66.657, 67.047, 67.467, 67.647, 67.657, 67.947, 68.067, 68.127]},
  {b:'VOLT',a:69.146,z:74.803,w:["Graphite", "sits", "about", "that", "far", "above", "lithium", "metal,", "and", "pushing", "harder", "closes", "the", "gap."],t:[69.186, 69.846, 70.196, 70.786, 70.986, 71.246, 71.686, 72.296, 72.946, 73.216, 73.586, 73.916, 74.296, 74.466]},
  {b:'PLATE',a:76.653,z:80.5,w:["Cross", "it,", "and", "lithium", "builds", "on", "the", "surface", "instead", "of", "going", "inside."],t:[76.733, 77.053, 77.453, 77.513, 78.013, 78.513, 78.643, 78.833, 79.293, 79.653, 79.753, 80.003]},
  {b:'PLATE',a:81.25,z:86.01,w:["The", "same", "cells", "charged", "a", "tenth", "of", "a", "volt", "lower", "lasted", "about", "fifty", "percent", "longer."],t:[81.25, 81.48, 81.79, 82.16, 82.73, 82.8, 83.23, 83.38, 83.45, 83.78, 84.22, 84.66, 84.983, 85.307, 85.63]},
  {b:'END',a:87.86,z:92.701,w:["So", "the", "crawl", "is", "the", "cell", "buying", "years,", "and", "your", "eighty", "percent", "setting", "buys", "more."],t:[87.89, 88.04, 88.31, 88.76, 88.94, 89.21, 89.57, 90.12, 90.62, 90.885, 91.15, 91.415, 91.68, 92.17, 92.42]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:4.712},
  FOLK:{sc:6.16,a:6.562,z:9.68},
  PUSH:{sc:11.13,a:11.53,z:18.575},
  RAIL:{sc:20.03,a:20.425,z:28.019},
  HOLD:{sc:29.47,a:29.869,z:36.997},
  TAPER:{sc:38.45,a:38.847,z:46.37},
  STOP:{sc:47.82,a:48.22,z:52.803},
  CLOCK:{sc:54.25,a:54.653,z:63.917},
  VOLT:{sc:65.37,a:65.767,z:74.803},
  PLATE:{sc:76.25,a:76.653,z:86.01},
  END:{sc:87.46,a:87.86,z:92.701},
};
const SENT={
  HOOK:[0],
  FOLK:[1],
  PUSH:[2,3],
  RAIL:[4,5],
  HOLD:[6,7],
  TAPER:[8,9],
  STOP:[10],
  CLOCK:[11,12],
  VOLT:[13,14],
  PLATE:[15,16],
  END:[17],
};
/* ===== #067 charge -- THE ONE DIAGRAM ===============================
   A PIPE OF CHARGE BLOCKS running into a cell. The blocks arriving per
   tick ARE the current; the cell's rising fill IS the tally of charge
   that has gone in. A rail dropped across the voltage scale chokes the
   stream and never once stops the tally -- and that is the turn, drawn
   as a motion rather than said as a sentence. */

/* --- the data sheet, verbatim ---------------------------------------- */
const I_STD=1625;          // mA, "CC-CV, Std. 1625mA, 4.20V, 4.0 hrs"
const V_RAIL=4.20;         // V
const I_CUT=65;            // mA, "65mA cut-off at 25 C"
const T_SHEET=4.0;         // hours
const C_RATE=0.5;          // "0.5C (max)"
const Q_ROWS=[[3200,'MIN, 20C'],[3250,'MIN, 25C'],[3350,'TYP, 25C']];
const Q_STD=3250;          // the capacity the 0.5C figure implies
/* --- the anode, and the cycle counts --------------------------------- */
const V_GRAPH=0.1;         // V vs Li/Li+, Cai et al. 2021
const CYC_HI=1700, CYC_LO=2500;   // 4.3 V and 4.2 V, Harlow et al. 2019
const V_HI=4.3, V_LO=4.2;

/* --- what follows, counted here -------------------------------------- */
const RATIO=I_STD/I_CUT;                    // 25.0 exactly
const C_IMPLIED=I_STD/C_RATE;               // 3250 mAh, if the sheet agrees
const TAPER=Q_ROWS.map(([q,lab])=>{
  const tFull=q/I_STD;                      // hours at the full current
  const below=T_SHEET-tFull;                // AT LEAST this long below it
  return {q, lab, tFull, below, share:below/T_SHEET*100};
});
const T_FULL=Q_STD/I_STD;                   // 2.000 h
const SHARE=TAPER[1].share;                 // 50.0 per cent
const I_AVG=Q_STD/T_SHEET;                  // 812.5 mA over the whole charge
const AVG_FRAC=I_AVG/I_STD;                 // 0.500 -- the same fact, other end
const CYC_GAIN=CYC_LO/CYC_HI;               // 1.47 -> "about fifty per cent"
const V_STEP=+(V_HI-V_LO).toFixed(2);       // 0.1 V, the step that bought it

(()=>{ const bad=[];
  /* THE INDEPENDENT CHECK, and it is the sheet checking itself: the standard
     current is printed two ways, as 1625 mA and as 0.5C. Those agree only if
     C is 3250 mAh -- which is the sheet's own capacity row. If they ever stop
     agreeing, the rate and the capacity are not being read the way the sheet
     means them, and every number after this is built on sand. */
  if(Math.abs(C_IMPLIED-Q_STD)>1)
    bad.push('1625 mA at 0.5C implies '+C_IMPLIED.toFixed(0)+' mAh, which is '
             +'not the sheet\'s '+Q_STD+' mAh capacity row');
  if(Math.abs(RATIO-25)>1e-9)
    bad.push('the termination ratio is '+RATIO.toFixed(2)+', not 25');
  TAPER.forEach(r=>{
    if(!(r.share>45&&r.share<55))
      bad.push('the '+r.lab+' capacity row puts the taper at '
               +r.share.toFixed(1)+'% of the charge, outside "about half"');
    if(!(r.below>0))
      bad.push('the '+r.lab+' row leaves no time below full current at all');
  });
  /* THIS WAS A DEAD CHECK AND IT IS WORTH SAYING WHY. It compared the
     average current over the stated charge against the time bound and
     called them two routes to one fact. They are not two routes: both are
     Q/(I_STD*T_SHEET) written differently, so the comparison was an
     identity and could never fail. Perturbing T_SHEET moved both together
     and the check stayed green. What DOES license saying "about half"
     rather than a figure with a decimal point is that the sheet's three
     capacity rows agree with each other, and that can fail. */
  const shares=TAPER.map(r=>r.share);
  const spread=Math.max.apply(null,shares)-Math.min.apply(null,shares);
  if(!(spread<3))
    bad.push('the three capacity rows disagree by '+spread.toFixed(1)
             +' points, which is too much to call the answer "about half"');
  if(!(CYC_GAIN>1.4&&CYC_GAIN<1.55))
    bad.push('the cycle counts give '+CYC_GAIN.toFixed(2)
             +'x, which is not "about fifty per cent longer"');
  if(!(V_STEP>0.05&&V_STEP<0.15))
    bad.push('the cutoff step is '+V_STEP+' V, not a tenth');
  /* and the margin really is too small to draw true */
  if(!(V_GRAPH/V_RAIL<0.05))
    bad.push('the anode margin is '+(V_GRAPH/V_RAIL*100).toFixed(1)
             +'% of the rail, which would not need exaggerating');
  if(bad.length) console.error('CHARGE: '+bad.join('  '));
})();

/* ===== geometry ====================================================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;
  /* the rig: a charger, a pipe and a cell, left to right */
  const chg={x:44, y:252, w:58, h:64};
  const pipe={x0:102, x1:206, cy:284, h:30};
  const cell={x:206, y:176, w:106, h:228};
  const tally={x:206, w:106, base:404};
  /* the voltage scale, bolted to the cell and never free-standing */
  const vs={x:332, w:20, y0:176, y1:404, vmax:4.6};
  /* the cold open's fill bar */
  const bar={x:132, y:384, w:168, h:52};
  /* the two time bars on one ruler */
  const ruler={x0:64, x1:372, y:300, gap:46, hmax:T_SHEET*1.05};
  /* the magnified anode scale */
  const zm={x0:92, x1:348, gy:236, my:396};
  /* the layers the lithium goes into, or on to */
  const lay={x0:96, x1:344, y0:214, y1:400, n:6};
  /* the two cycle columns */
  const cyc={base:452, w:52, ax:132, bx:252, top:196};
  return {cx, head, chg, pipe, cell, tally, vs, bar, ruler, zm, lay, cyc,
          open:{cx:cx, cy:bar.y+bar.h/2, ground:470}};
})();
const RND=H.rng(677);
const JIT=Array.from({length:400},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const vY=(v)=>Q.vs.y1-(v/Q.vs.vmax)*(Q.vs.y1-Q.vs.y0);

/* ===== THE FILL BAR (cold open) ======================================
   Four quick equal strides, then one notch of the fifth and a crawl
   that never visibly ends. */
function fillBar(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const b=Q.bar;
  if(SCENE)SCENE.push({x:b.x-10,y:b.y-12,w:b.w+28,h:b.h+24,k:'barbox'});
  rect(b.x+b.w,b.y+b.h/2-9,7,18,dimc(0.44));
  linePix([[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h],[b.x,b.y]],
          dimc(0.30),2);
  /* four strides, then a notch, then a crawl */
  const u=H.clamp(o.p===undefined?k:o.p);
  const strides=Math.min(4,Math.floor(u*5.4));
  let f=strides*0.2;
  if(u>4/5.4) f=0.8+0.04+0.03*H.clamp((u-4/5.4)/(1-4/5.4));
  const w=Math.round((b.w-8)*f);
  for(let i=0;i<Math.floor(w/9);i++)
    rect(b.x+4+i*9,b.y+5,7,b.h-10,H.rgba(H.mix(P.green,P.ink,0.18)));
}

/* ===== THE RIG =======================================================
   Charger, pipe, cell. One object: the blocks that leave the charger
   are the blocks that land in the cell, and the cell's level is the
   running total of every block that has ever landed. */
function rig(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const G=Q.chg, Pp=Q.pipe, C=Q.cell;
  if(SCENE)SCENE.push({x:G.x-8,y:C.y-14,w:(C.x+C.w)-G.x+16,h:C.h+40,k:'rigbox'});
  /* the charger, and its output plate, which never changes */
  rect(G.x,G.y,G.w,G.h,H.rgba(H.mix(P.navy,P.ink,0.42)));
  linePix([[G.x,G.y],[G.x+G.w,G.y],[G.x+G.w,G.y+G.h],[G.x,G.y+G.h],[G.x,G.y]],
          dimc(0.34),2);
  px('CHARGER',G.x,G.y+G.h+8,14,dimc(0.32),null,'"Silkscreen"');
  if(o.plate){
    px('OUTPUT',G.x,G.y-56,14,dimc(0.30),null,'"Silkscreen"');
    px(V_RAIL.toFixed(2)+' V',G.x,G.y-38,14,
       H.rgba(H.mix(P.gold,P.ink,0.20)),null,'"Silkscreen"');
    px(I_STD+' MA',G.x,G.y-20,14,
       H.rgba(H.mix(P.gold,P.ink,0.20)),null,'"Silkscreen"');
  }
  /* the pipe, which narrows as the cell stops accepting */
  const nn=H.clamp(o.narrow||0);
  const ph=Math.max(6,Math.round(Pp.h*(1-0.72*nn)));
  rect(Pp.x0,Math.round(Pp.cy-ph/2),Pp.x1-Pp.x0,ph,
       H.rgba(H.mix(P.navy,P.ink,0.60)));
  linePix([[Pp.x0,Pp.cy-ph/2],[Pp.x1,Pp.cy-ph/2]],dimc(0.42),1);
  linePix([[Pp.x0,Pp.cy+ph/2],[Pp.x1,Pp.cy+ph/2]],dimc(0.42),1);
  /* the blocks in flight: as many per tick as the current is */
  const flow=o.flow===undefined?3:o.flow;
  const n=Math.max(1,Math.round(flow*2));
  for(let i=0;i<n;i++){
    const a=((m*0.75)+i/n)%1;
    const x=Math.round(Pp.x0+4+a*(Pp.x1-Pp.x0-14));
    rect(x,Math.round(Pp.cy-4),9,8,H.rgba(H.mix(P.cyan,P.ink,0.10)));
  }
  /* the handle: PUSH while the charger sets the current, HOLD after */
  if(o.handle!==undefined){
    const hx=Pp.x0+26, hy=Pp.cy-ph/2-20;
    const sw=H.clamp(o.handle);
    rect(hx-2,hy,4,16,dimc(0.40));
    rect(Math.round(hx-14+28*H.ease.inOut(sw)),hy-7,10,8,
         H.rgba(H.mix(P.gold,P.ink,0.14)));
    px(sw>0.5?'HOLD':'PUSH',hx+22,hy-2,14,
       H.rgba(H.mix(sw>0.5?P.red:P.green,P.ink,0.18)),null,'"Silkscreen"');
  }
  /* the cell, and the tally that is its level */
  rect(C.x,C.y,C.w,C.h,H.rgba(H.mix(P.navy,P.ink,0.56)));
  linePix([[C.x,C.y],[C.x+C.w,C.y],[C.x+C.w,C.y+C.h],[C.x,C.y+C.h],[C.x,C.y]],
          dimc(0.32),2);
  const f=H.clamp(o.fill||0);
  const rows=Math.round(f*14);
  for(let i=0;i<rows;i++)
    rect(C.x+6,C.y+C.h-8-(i+1)*14,C.w-12,12,
         H.rgba(H.mix(P.green,P.ink,i%2?0.30:0.20)));
  if(o.folk){
    const fo=H.clamp(o.folk);
    rect(C.x+10,C.y+C.h/2-18,C.w-20,32,H.rgba(P.ink));
    px('TIRED',C.x+C.w/2,C.y+C.h/2-12,20,
       H.rgba(H.mix(P.red,P.ink,0.10)),'center','"Silkscreen"');
    if(fo>0.5){
      const ww=Math.round(78*H.clamp((fo-0.5)/0.4));
      rect(C.x+C.w/2-39,C.y+C.h/2,ww,3,H.rgba(H.mix(P.red,P.ink,0.06)));
    }
  }
  if(o.tallylab)
    px('CHARGE IN',C.x,C.y+C.h+10,14,
       H.rgba(H.mix(P.green,P.ink,0.24)),null,'"Silkscreen"');
}

/* ===== THE VOLTAGE SCALE =============================================
   Bolted to the cell: the needle rides on what the pipe is delivering,
   so when it touches the rail the pipe answers in the same frame. */
function volts(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const V=Q.vs;
  if(SCENE)SCENE.push({x:V.x-10,y:V.y0-22,w:V.w+76,h:(V.y1-V.y0)+44,k:'vsbox'});
  rect(V.x,V.y0,V.w,V.y1-V.y0,H.rgba(H.mix(P.navy,P.ink,0.58)));
  for(let v=1;v<=4;v++){
    const y=Math.round(vY(v)); rect(V.x-5,y,5,2,dimc(0.40));
    px(String(v),V.x-8,y-7,14,dimc(0.34),'right','"Silkscreen"');
  }
  px('VOLTS',V.x-8,V.y0-16,14,dimc(0.32),'right','"Silkscreen"');
  if(o.blank) return;
  /* the needle */
  const v=o.v===undefined?0:o.v;
  const ny=Math.round(vY(v));
  rect(V.x-2,ny-2,V.w+4,5,H.rgba(H.mix(P.cyan,P.ink,0.08)));
  /* the rail, which it may never cross */
  const r=H.clamp(o.rail||0);
  if(r>0.02){
    const ry=Math.round(vY(o.railv===undefined?V_RAIL:o.railv));
    const x1=Math.round(V.x-14+(V.w+30)*H.ease.out(r));
    if(x1>V.x-14) rect(V.x-14,ry-2,x1-(V.x-14),4,
                       H.rgba(H.mix(P.red,P.ink,0.10)));
    if(r>0.8) px((o.railv===undefined?V_RAIL:o.railv).toFixed(2)+' V',
                 IR-4,ry-20,14,H.rgba(H.mix(P.red,P.ink,0.18)),
                 'right','"Silkscreen"');
  }
}

/* ===== BLOCKS A TICK, THEN AND NOW ===================================
   The same tick, drawn twice: the opening stream against the one that
   is running now. */
function ticks(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const y=470, ax=96, bx=250, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:ax-10,y:y-26,w:(bx+110)-ax+10,h:58,k:'ticksbox'});
  const grp=(x,n,lab)=>{
    for(let i=0;i<n;i++) rect(x+i*14,y,11,14,
                              H.rgba(H.mix(P.cyan,P.ink,0.14)));
    px(lab,x,y+20,14,dimc(0.30),null,'"Silkscreen"');
  };
  grp(ax,3,'AT THE START');
  if(u>0.4) grp(bx,1,'NOW');
}

/* ===== ONE TWENTY FIFTH ==============================================
   The opening tick cut into twenty five equal blocks, with twenty four
   carried off and the last one left standing as the stop line. */
function cut25(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const u=H.ease.out(k), y=452, x0=84, w=8, gap=2;
  if(SCENE)SCENE.push({x:x0-10,y:y-30,w:25*(w+gap)+20,h:62,k:'cutbox'});
  for(let i=0;i<25;i++){
    const x=x0+i*(w+gap);
    if(i===0){ rect(x,y,w,14,H.rgba(H.mix(P.red,P.ink,0.10))); continue; }
    const a=H.clamp((u*24-(25-i))/2);        // carried off from the far end
    rect(x,Math.round(y-a*48),w,14,
         H.rgba(H.mix(P.cyan,P.ink,0.14+0.5*a)));
  }
  px('ONE IN '+RATIO.toFixed(0),x0,y+22,14,
     H.rgba(H.mix(P.red,P.ink,0.20)),null,'"Silkscreen"');
  if(u>0.8) px(I_CUT+' MA, THE STOP LINE',x0,y+40,14,dimc(0.30),
               null,'"Silkscreen"');
}

/* ===== TWO TIME BARS ON ONE RULER ====================================
   What the full stream would have needed, against what the sheet
   states -- and then the stated bar cut where the stream thinned. */
function clock(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const R=Q.ruler, u=H.ease.out(k), w=R.x1-R.x0;
  if(SCENE)SCENE.push({x:R.x0-10,y:R.y-44,w:w+20,h:R.gap+96,k:'clockbox'});
  const bx=(h)=>Math.round(R.x0+(h/R.hmax)*w);
  rect(R.x0,R.y-26,w,2,dimc(0.40));
  for(let h=0;h<=4;h++){
    const x=bx(h); rect(x,R.y-30,2,6,dimc(0.40));
    px(h+'H',x,R.y-44,14,dimc(0.34),'center','"Silkscreen"');
  }
  const bar=(y,h,c,lab)=>{
    const ww=Math.round((bx(h)-R.x0)*u);
    rect(R.x0,y,ww,22,H.rgba(H.mix(c,P.ink,0.22)));
    if(u>0.85){
      /* dark-on-bright only while the words actually fit inside the bar.
         'AT FULL CURRENT' is 141px against a 147px bar, so its last letters
         fell off the end and became dark text on the dark panel. */
      const fits=lab.length*9.4+12<=ww;
      px(lab, fits?R.x0+6:R.x0+ww+8, y+4, 14,
         H.rgba(fits?H.mix(P.ink,c,0.18):H.mix(c,P.ink,0.18)),
         null,'"Silkscreen"');
    }
  };
  bar(R.y,T_FULL,P.cyan,'AT FULL CURRENT');
  if(u>0.35) bar(R.y+R.gap,T_SHEET,P.gold,'WHAT THE SHEET SAYS');
  /* and the cut: the stated bar divided where the stream thinned */
  const c=H.clamp(o.cut||0);
  if(c>0.05){
    const xc=bx(T_FULL);
    rect(xc,R.y+R.gap-6,2,34,H.rgba(H.mix(P.red,P.ink,0.10)));
    if(c>0.6){
      px('BEFORE',R.x0+6,R.y+R.gap+28,14,dimc(0.30),null,'"Silkscreen"');
      px('AFTER',xc+6,R.y+R.gap+28,14,
         H.rgba(H.mix(P.red,P.ink,0.22)),null,'"Silkscreen"');
      px('THE SAME LENGTH',R.x0,R.y+R.gap+50,14,dimc(0.28),
         null,'"Silkscreen"');
    }
  }
}

/* ===== THE SAME SCALE, MAGNIFIED =====================================
   The whole 4.2 V rail shrinks to one mark and a tenth of a volt opens
   up. It is 2.4 per cent of the rail and cannot be drawn true, so it is
   drawn wide and the factor is printed. */
function anode(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const Z=Q.zm, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:Z.x0-12,y:Z.gy-56,w:(Z.x1-Z.x0)+24,
                       h:(Z.my-Z.gy)+96,k:'anodebox'});
  /* what the whole rail is, at this magnification */
  const trueGap=(Z.my-Z.gy)/40;
  rect(Z.x0-8,Z.gy-40,4,Math.round(trueGap*(V_RAIL/V_GRAPH)/40*4+6),
       H.rgba(H.mix(P.gold,P.ink,0.22)));
  px('THE WHOLE '+V_RAIL.toFixed(1)+' V RAIL',Z.x0+2,Z.gy-54,14,
     H.rgba(H.mix(P.gold,P.ink,0.24)),null,'"Silkscreen"');
  /* lithium metal, and graphite above it */
  const squeeze=H.clamp(o.squeeze||0);
  const gy=Math.round(H.lerp(Z.gy,Z.my-8,H.ease.inOut(squeeze)));
  dline(Z.my,Z.x0,Z.x1,H.mix(P.ice,P.ink,0.24),H.mix(P.ice,P.ink,0.24),1);
  px('LITHIUM METAL',Z.x0+2,Z.my+8,14,
     H.rgba(H.mix(P.ice,P.ink,0.26)),null,'"Silkscreen"');
  rect(Z.x0,gy,Z.x1-Z.x0,3,H.rgba(H.mix(P.cyan,P.ink,0.12)));
  px('GRAPHITE WORKS HERE',Z.x0+2,gy-36,14,
     H.rgba(H.mix(P.cyan,P.ink,0.20)),null,'"Silkscreen"');
  /* the margin itself */
  if(u>0.4){
    const mx=Z.x1-18;
    rect(mx,gy,2,Z.my-gy,H.rgba(H.mix(P.red,P.ink,0.24)));
    px(squeeze>0.25?'WHAT IS LEFT':V_GRAPH.toFixed(1)+' V',
       mx-4,(gy+Z.my)/2-7,14,
       H.rgba(H.mix(P.red,P.ink,0.16)),'right','"Silkscreen"');
  }
  if(squeeze>0.02){
    const n=6+Math.round(8*squeeze);
    for(let i=0;i<n;i++){
      const a=((m*(0.5+1.4*squeeze))+i/n)%1;
      rect(Math.round(Z.x0+6+a*(Z.x1-Z.x0-24)),gy-14,9,8,
           H.rgba(H.mix(P.cyan,P.ink,0.12)));
    }
  }
  if(u>0.6) px('GAP DRAWN 40x WIDE',Z.x0+2,Z.my+28,14,dimc(0.34),
               null,'"Silkscreen"');
}

/* ===== IN, OR ON =====================================================
   The same blocks: slotting between the layers while there is margin,
   stacking on the outside once there is not. */
function plating(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const L=Q.lay, u=H.ease.out(k), w=L.x1-L.x0;
  if(SCENE)SCENE.push({x:L.x0-10,y:L.y0-24,w:w+20,h:(L.y1-L.y0)+44,
                       k:'latticebox'});
  const per=(L.y1-L.y0)/L.n;
  for(let i=0;i<L.n;i++)
    rect(L.x0,Math.round(L.y0+i*per),w,4,H.rgba(H.mix(P.bone,P.ink,0.44)));
  px('GRAPHITE LAYERS',L.x0+2,L.y1+10,14,dimc(0.32),null,'"Silkscreen"');
  /* going IN */
  const inn=Math.round(25*Math.min(1,u*2));
  for(let i=0;i<inn;i++){
    const r=i%(L.n-1), c=Math.floor(i/(L.n-1));
    rect(L.x0+22+c*26,Math.round(L.y0+r*per+per/2-5),11,10,
         H.rgba(H.mix(P.cyan,P.ink,0.14)));
  }
  /* and going ON */
  const out=H.clamp(o.on||0);
  if(out>0.02){
    const n=Math.round(9*H.ease.out(out));
    for(let i=0;i<n;i++)
      rect(L.x0+150+Math.round((i%3)*14),Math.round(L.y0-8-Math.floor(i/3)*12),
           12,10,H.rgba(H.mix(P.red,P.ink,0.14)));
    if(out>0.5) px('ON THE OUTSIDE, AS METAL',L.x0+2,L.y0-56,14,
                   H.rgba(H.mix(P.red,P.ink,0.20)),null,'"Silkscreen"');
  }
}

/* ===== WHAT THE TENTH OF A VOLT BOUGHT ===============================
   Two cycle counts, counting themselves up. They are NOT the same
   event -- one is rollover failure, one is early indications of it --
   so the screen carries two counts and never a ratio. */
function cycles(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const C=Object.assign({},Q.cyc,o.box||{}); const u=H.ease.out(k);
  if(SCENE)SCENE.push({x:C.ax-14,y:C.top-26,w:(C.bx+C.w)-C.ax+28,
                       h:(C.base-C.top)+54,k:'cycbox'});
  const span=C.base-C.top, mx=Math.max(CYC_HI,CYC_LO);
  const one=(x,n,v,c,extra)=>{
    const h=Math.round(span*(n/mx)*u*(extra||1));
    for(let i=0;i<Math.floor(h/10);i++)
      rect(x,C.base-(i+1)*10,C.w,8,H.rgba(H.mix(c,P.ink,i%2?0.34:0.22)));
    px(v.toFixed(1)+' V',x+C.w/2,C.base+8,14,dimc(0.28),
       'center','"Silkscreen"');
    if(u>0.7) px(String(Math.round(n*u)),x+C.w/2,C.base-h-20,16,
                 H.rgba(H.mix(c,P.ink,0.10)),'center','"Silkscreen"');
  };
  one(C.ax,CYC_HI,V_HI,P.orange);
  one(C.bx,CYC_LO,V_LO,P.green,o.grow);
  if(u>0.85) px('CYCLES',C.ax-14,C.top-22,14,dimc(0.32),null,'"Silkscreen"');
}

function COLDOPEN(UU,gag){
  const k=UU.mp(0.30, VO[0].z+0.10);
  fillBar(UU.M,{k:H.clamp(k*3), p:k});
  if(gag>0.2){
    const g=H.clamp(gag);
    for(let i=0;i<4;i++){
      const a=(g*1.2+i/4)%1;
      rect(Math.round(Q.bar.x-18+a*(Q.bar.w+40)),Q.bar.y+Q.bar.h+14,4,2,
           dimc(0.46));
    }
  }
}

/* ===== the piece's declarations ====================================== */
const PARK=[372,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=17;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: row 1, to strike out the answer everybody holds;
   row 12, across the cut that divides the stated charge in two. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[1].t[4]-0.25).toFixed(3), t1:+(VO[1].t[4]+1.20).toFixed(3),
          a:[Q.cell.x+Q.cell.w+30, Q.cell.y+40],
          b:[Q.cell.x+Q.cell.w/2, Q.cell.y+Q.cell.h/2], r:PARK});
  A.push({t0:+(VO[12].t[5]-0.25).toFixed(3), t1:+(VO[12].t[5]+1.15).toFixed(3),
          a:[Q.ruler.x0+40, Q.ruler.y+Q.ruler.gap+10],
          b:[Q.ruler.x0+Math.round((T_FULL/Q.ruler.hmax)*(Q.ruler.x1-Q.ruler.x0))+40,
             Q.ruler.y+Q.ruler.gap+10], r:PARK});
  return A;
})();

const CAPS=[['NOT TIRED.',1,5],
            ['IT PUSHES CURRENT IN.',2,6],
            ['EQUAL STEPS.',3,9],
            ['ONE FIXED VOLTAGE.',4,7],
            [V_RAIL.toFixed(2)+' VOLTS.',5,8],
            ['PUSH, THEN HOLD.',6,7],
            ['WHATEVER IT ACCEPTS.',7,7],
            ['LESS AND LESS.',8,5],
            ['BUT IT NEVER STOPS.',9,7],
            ['ONE IN '+RATIO.toFixed(0)+'.',10,12],
            ['TWO HOURS, OR FOUR?',11,13],
            ['HALF THE TIME.',12,6],
            ['A TENTH OF A VOLT.',13,8],
            ['PUSHING CLOSES IT.',14,10],
            ['ON, NOT IN.',15,8],
            ['FIFTY PER CENT LONGER.',16,11],
            ['THE CELL BUYING YEARS.',17,8]];
const BOOSTS=[[1,5,1.52,0.38],[2,6,1.50,0.36],[3,9,1.56,0.42],
              [4,7,1.58,0.44],[5,8,1.54,0.40],[6,7,1.52,0.38],
              [7,7,1.56,0.42],[8,5,1.58,0.44],[9,7,1.56,0.42],
              [10,12,1.58,0.44],[11,13,1.56,0.42],[12,6,1.54,0.40],
              [13,8,1.52,0.38],[14,10,1.56,0.42],[15,8,1.54,0.40],
              [16,11,1.58,0.44],[17,8,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.FOLK.sc  ? 'FAST, THEN A CRAWL'
  : T<BEAT.PUSH.sc  ? 'NOT A TIRED BATTERY'
  : T<BEAT.RAIL.sc  ? 'PUSHING CURRENT IN'
  : T<BEAT.HOLD.sc  ? 'ONE FIXED CEILING'
  : T<BEAT.TAPER.sc ? 'PUSH BECOMES HOLD'
  : T<BEAT.STOP.sc  ? 'THE RATE DIES'
  : T<BEAT.CLOCK.sc ? 'ONE IN TWENTY FIVE'
  : T<BEAT.VOLT.sc  ? 'TWO HOURS, OR FOUR'
  : T<BEAT.PLATE.sc ? 'A TENTH OF A VOLT'
  : T<BEAT.END.sc   ? 'ON, NOT IN'
  :                   'BUYING YEARS';
const WINNAME='charge';
const MUSIC=[67,[164.81,196.00,246.94,220.00,196.00,174.61,164.81,146.83]];
function SCORE_EVENTS(add,w){
  add(BEAT.FOLK.sc+0.2,'open');
  add(w(1,5),'buzz',1);                                      // the strike
  for(let i=0;i<8;i++) add(VO[2].t[4]+i*0.26,'click');       // blocks landing
  for(let i=0;i<9;i++) add(VO[3].t[6]+i*0.24,'blip',i%5);    // equal steps
  add(w(4,6),'draw');                                        // the rail drops
  add(w(5,8),'tag',1);
  add(w(6,5),'snap');                                        // push -> hold
  for(let i=0;i<5;i++) add(VO[7].t[5]+i*0.34,'knock');       // thinning
  for(let i=0;i<6;i++) add(VO[9].t[4]+i*0.40,'click');       // still arriving
  for(let i=0;i<10;i++) add(VO[10].t[8]+i*0.16,'blip',i%5);  // 24 carried off
  add(w(11,6),'draw'); add(w(11,13),'draw');                 // the two bars
  add(w(12,5),'buzz',0);                                     // the cut
  add(BEAT.VOLT.sc+0.3,'mos');                               // the dive
  for(let i=0;i<6;i++) add(VO[15].t[4]+i*0.30,'knock');      // stacking on top
  for(let i=0;i<8;i++) add(VO[16].t[6]+i*0.26,'tag',i%3);    // counting cycles
  add(BEAT.END.sc+0.2,'open');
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
    const NOTE=(s,x,y,c)=>px(s,x,y,14,c||dim(0.28),null,'"Silkscreen"');
    const CEN=(s,x,y,c)=>px(s,x,y,14,c||dim(0.28),'center','"Silkscreen"');

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ FOLK -- the two answers everybody holds, printed on
       the things they accuse, and struck. Used once, never again. == */
    if(T>=BEAT.FOLK.sc&&T<BEAT.PUSH.sc){
      HEAD('NEITHER OF THOSE');
      rig(M,{fill:0.80, flow:0, plate:true,
             folk:mp(BEAT.FOLK.sc+0.1,VO[1].t[6])});
      /* the instrument is already there, reading nothing yet -- and
         without it on the right the frame hangs 38px left */
      volts(M,{blank:true});
      if(after(1,7)) NOTE('NOR THE CHARGER',Q.chg.x,
                          Q.chg.y+Q.chg.h+62,dim(0.30));
    }

    /* ============ PUSH -- THE INSTRUMENT. Blocks down a pipe, three a
       tick, and a level that climbs in equal steps. ================ */
    if(T>=BEAT.PUSH.sc&&T<BEAT.RAIL.sc){
      HEAD(after(3,0)?'THE CELL FILLS STEADILY':'IT PUSHES CURRENT IN');
      const f=mp(BEAT.PUSH.sc+0.2,BEAT.RAIL.sc+6.0);
      rig(M,{flow:3, fill:0.08+0.52*f, handle:0, tallylab:after(3,6)});
      volts(M,{v:3.3+0.72*f});
    }

    /* ============ RAIL -- the ceiling. It drops in above a needle that
       has been climbing since the pipe opened. ===================== */
    if(T>=BEAT.RAIL.sc&&T<BEAT.HOLD.sc){
      HEAD(after(5,0)?'FOUR POINT TWO VOLTS':'ONE FIXED VOLTAGE');
      const f=mp(BEAT.PUSH.sc+0.2,BEAT.RAIL.sc+6.0);
      rig(M,{flow:3, fill:0.08+0.52*f, handle:0});
      volts(M,{v:3.3+0.72*f, rail:mp(VO[4].t[4],VO[4].t[10])});
    }

    /* ============ HOLD -- the needle touches the rail and the pipe
       answers in the same frame: the handle swings, the pipe narrows.
       The thinning is triggered by the needle, never by a level. == */
    if(T>=BEAT.HOLD.sc&&T<BEAT.TAPER.sc){
      HEAD(after(7,0)?'WHATEVER IT WILL ACCEPT':'IT STOPS PUSHING AND HOLDS');
      const sw=mp(VO[6].t[3],VO[6].t[9]);
      const th=T>=VO[7].t[2]?mp(VO[7].t[2],BEAT.TAPER.sc):0;
      rig(M,{flow:3-2*H.ease.inOut(th), fill:0.62+0.10*th,
             handle:sw, narrow:th});
      volts(M,{v:V_RAIL, rail:1});
    }

    /* ============ TAPER -- the turn, and it is a MOTION: the stream
       dies and the total never once stops moving. ================== */
    if(T>=BEAT.TAPER.sc&&T<BEAT.STOP.sc){
      HEAD(after(9,0)?'BUT IT NEVER STOPS ARRIVING':'IT ACCEPTS LESS AND LESS');
      const g=mp(BEAT.TAPER.sc,BEAT.STOP.sc);
      rig(M,{flow:1, fill:0.72+0.14*g, handle:1, narrow:1});
      volts(M,{v:V_RAIL, rail:1});
      ticks(M,{k:mp(BEAT.TAPER.sc+0.05,VO[8].t[6])});
    }

    /* ============ STOP -- the opening tick cut into twenty five, and
       one block left standing as the line the maker stops on. ===== */
    if(T>=BEAT.STOP.sc&&T<BEAT.CLOCK.sc){
      HEAD('THE MAKER STOPS AT ONE IN '+RATIO.toFixed(0));
      rig(M,{flow:1, fill:0.88, handle:1, narrow:1});
      volts(M,{v:V_RAIL, rail:1});
      cut25(M,{k:mp(BEAT.STOP.sc+0.05,VO[10].t[16])});
    }

    /* ============ CLOCK -- two bars on one ruler, and the cut where
       the stream thinned. A bound, not an estimate. =============== */
    if(T>=BEAT.CLOCK.sc&&T<BEAT.VOLT.sc){
      HEAD(after(12,0)?'ABOUT HALF, BY THE SHEET':'TWO HOURS, BUT IT SAYS FOUR');
      clock(M,{k:mp(BEAT.CLOCK.sc+0.05,VO[11].t[15]),
               cut:T>=VO[12].t[0]?mp(VO[12].t[0],VO[12].t[12]):0});
      if(after(12,9)) CEN('AT LEAST '+SHARE.toFixed(0)+' PER CENT OF IT',
                          Q.cx,Q.ruler.y+Q.ruler.gap+96,dim(0.30));
    }

    /* ============ VOLT -- the same scale, magnified until the whole
       rail is one mark, and the margin opens up. ================== */
    if(T>=BEAT.VOLT.sc&&T<BEAT.PLATE.sc){
      HEAD(after(14,0)?'PUSHING HARDER CLOSES IT':'IT IS A TENTH OF A VOLT');
      anode(M,{k:mp(BEAT.VOLT.sc+0.05,VO[13].t[9]),
               squeeze:T>=VO[14].t[7]?mp(VO[14].t[7],VO[14].t[13]):0});
    }

    /* ============ PLATE -- the same blocks: in between the layers
       while there is margin, on the outside once there is not; then
       what the lower ceiling bought. ============================== */
    if(T>=BEAT.PLATE.sc&&T<BEAT.END.sc){
      if(!after(16,0)){
        HEAD('ON THE SURFACE, NOT INSIDE');
        plating(M,{k:mp(BEAT.PLATE.sc+0.05,VO[15].t[5]),
                   on:T>=VO[15].t[4]?mp(VO[15].t[4],VO[15].t[11]):0});
      }else{
        HEAD('A TENTH OF A VOLT LOWER');
        cycles(M,{k:mp(VO[16].t[0],VO[16].t[13])});
        if(after(16,11)) CEN('NOT THE SAME EVENT: SEE NOTES',Q.cx,
                             Q.cyc.base+30,dim(0.32));
      }
    }

    /* ============ END -- the same pipe, the same pinned needle, and
       the rail sliding down one step. ============================= */
    if(T>=BEAT.END.sc){
      HEAD('THE CRAWL IS THE TRADE');
      const sl=mp(VO[17].t[6],VO[17].t[13]);
      rig(M,{flow:1, fill:0.92, handle:1, narrow:1});
      volts(M,{v:V_RAIL-V_STEP*H.ease.inOut(sl), rail:1,
               railv:V_RAIL-V_STEP*H.ease.inOut(sl)});
      cycles(M,{k:H.clamp(sl*1.6), grow:1+0.12*sl,
                box:{base:572, top:452, ax:132, bx:252}});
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
