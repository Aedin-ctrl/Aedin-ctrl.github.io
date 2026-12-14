/* =====================================================================
   #074  ariane -- ONE NUMBER TOO BIG TO STORE   (WHAT WENT WRONG)

   THE ARGUMENT
     A 64-bit floating point value was converted into a 16-bit signed
     integer slot. On Ariane 4 it never reached the slot's ceiling. On
     Ariane 5 horizontal velocity builds about five times faster, so
     thirty seconds up it did. The specification's answer to ANY
     exception was to report it, save the context and stop the
     processor -- so a healthy unit switched itself off, and its twin,
     running identical software, had already done the same. What
     reached the main computer was the dead unit's diagnostic bit
     pattern, read as attitude. The nozzles answered a deviation that
     had not happened. And the routine doing the computing had no work
     to do after lift-off at all.

   THE SOURCE, read 2026-12-13, quoted verbatim in the package
     ARIANE 5 -- Flight 501 Failure: Report by the Inquiry Board,
     Chairman Prof. J. L. Lions, Paris, 19 July 1996. Read at the
     Carnegie Mellon mirror csapp.cs.cmu.edu/2e/docs/ariane5rep.html,
     cross-checked against esamultimedia.esa.int/docs/esa-x-1819eng.pdf.
     Section numbers are the report's own.
       Foreword: "Only about 40 seconds after initiation of the flight
         sequence, at an altitude of about 3700 m, the launcher veered
         off its flight path, broke up and exploded."
       2.1: "The internal SRI software exception was caused during
         execution of a data conversion from 64-bit floating point to
         16-bit signed integer value."
       2.1 on the rate: a "build-up of horizontal velocity which is
         five times more rapid than for Ariane 4".
       2.1: "It was the decision to cease the processor operation
         which finally proved fatal."
       2.1: "the same software runs in both SRI units ... this resulted
         in the switch-off of two still healthy critical units."
       2.1: the data "showed a diagnostic bit pattern of the computer
         of the SRI 2, which was interpreted as flight data."
       2.1: disintegration at about H0 + 39 s "because of high
         aerodynamic loads due to an angle of attack of more than 20
         degrees".
       3.1(e): the back-up went "At 36.7 seconds after H0 (approx. 30
         seconds after lift-off)".
       4, R1: "no software function should run during flight unless it
         is needed."

   WHAT IS COMPUTED HERE RATHER THAN QUOTED
     The ceiling, 32767. A signed two's-complement integer of n bits
     spans -2^(n-1) .. 2^(n-1)-1; at n=16 that is -32768 .. +32767.
     THE REPORT NEVER STATES 32767. It says only "a value greater than
     what could be represented by a 16-bit signed integer". So the
     piece DRAWS the ceiling by counting sixteen cells and taking one
     away for the sign, and never claims the value that overflowed.

     The ten seconds. Flight Mode starts at H0-3 s; the alignment
     function is "operative for 50 seconds" from that start; the
     exception was at H0+36.7 s. So it would have stopped at H0+47 s,
     leaving 10.3 s. Cross-check: H0+36.7 is "approx. 30 seconds after
     lift-off", so lift-off is near H0+6.7, and the post-lift-off run
     is 47-6.7 = 40.3 s -- which reproduces the report's own
     independent "approx. 40 seconds of flight". Spoken as "ten".

   SIX REFUSALS
     1. NOT a units mix-up. There is no metric-versus-imperial anything
        in this report. Both numbers are in the same units; the
        destination was narrower than the source. The Mars Climate
        Orbiter story has colonised this one and it shares nothing
        with it but a rocket.
     2. NOT one line of bad code. The conversion computed the right
        answer from the right inputs. The Board calls the causes
        "specification and design errors", and records that leaving
        three of seven conversions unprotected was agreed "jointly by
        project partners at several contractual levels".
     3. NOT that they forgot to test. 2.3: testing was "conducted
        rigorously with regard to all environmental factors and in
        fact beyond what was expected for Ariane 5." The gap is that
        the SRI specification did not contain the Ariane 5 trajectory.
     4. NOBODY IS NAMED. No person, no company, no national team, on
        screen or in the narration. The report assigns no individual
        blame and says "The supplier of the SRI was only following the
        specification given to it."
     5. NO CASUALTY CLAIM IN EITHER DIRECTION. The report records no
        injuries and the piece draws no human figure and prints no
        number. Absence of a statement is not a source for a statement.
     6. NO INTERVAL BETWEEN THE TWO UNITS. 3.1(f) says "approx. 0.05
        seconds later"; 2.1 says the previous data cycle, "72
        milliseconds period". The report never reconciles them, so the
        narration says "a moment earlier" and no number is drawn.
   ===================================================================== */
const PIECE={ no:74, slug:'ariane', tags:['TECH','HISTORY'],
  strand:'WHAT WENT WRONG',
  verbatim:[0],
  myth:"not a units mix-up",
  title:"how does one number too big to store destroy a rocket",
  blurb:"A value sixty four bits wide, a slot sixteen bits wide, and a ceiling the slot itself puts there. On the old rocket the number never got near it. The new one builds sideways speed five times faster, and thirty seconds up the conversion had nowhere to put the answer." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=96.2, VOHASH="4c29ff1087c1";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:3.438,w:["How", "does", "a", "number", "too", "big", "to", "store", "destroy", "a", "rocket?"],t:[0.81, 0.97, 1.2, 1.25, 1.505, 1.76, 1.93, 2.03, 2.303, 2.577, 2.85]},
  {b:'CEILING',a:5.288,z:9.096,w:["The", "value", "came", "out", "sixty", "four", "bits", "wide.", "The", "slot", "held", "sixteen."],t:[5.288, 5.518, 5.908, 6.208, 6.445, 6.681, 6.918, 7.228, 7.728, 7.958, 8.198, 8.916]},
  {b:'CEILING',a:9.846,z:14.277,w:["One", "of", "those", "is", "the", "sign,", "so", "the", "ceiling", "sits", "just", "over", "thirty", "two", "thousand."],t:[9.846, 10.146, 10.346, 10.856, 11.056, 11.356, 11.906, 12.006, 12.176, 12.566, 12.846, 13.086, 13.423, 13.76, 14.097]},
  {b:'BORROWED',a:16.127,z:19.787,w:["That", "code", "had", "already", "flown", "for", "ten", "years", "on", "the", "rocket", "before", "this", "one."],t:[16.137, 16.397, 16.667, 16.867, 17.347, 17.747, 17.977, 18.207, 18.477, 18.577, 18.677, 19.087, 19.427, 19.637]},
  {b:'FASTER',a:21.637,z:26.439,w:["The", "new", "one", "leaves", "the", "pad", "harder,", "and", "builds", "sideways", "speed", "about", "five", "times", "faster."],t:[21.647, 21.857, 22.077, 22.297, 22.747, 22.967, 23.187, 23.677, 23.827, 24.117, 24.677, 25.057, 25.387, 25.567, 25.987]},
  {b:'FASTER',a:27.189,z:31.655,w:["Same", "slot.", "Same", "ceiling.", "The", "climb", "now", "reaches", "it", "in", "half", "a", "minute."],t:[27.229, 27.569, 28.379, 28.549, 29.549, 29.739, 30.049, 30.229, 30.739, 30.799, 30.919, 31.159, 31.229]},
  {b:'FAULT',a:33.505,z:37.916,w:["Thirty", "seconds", "up,", "the", "conversion", "had", "nowhere", "to", "put", "the", "answer,", "and", "raised", "a", "fault."],t:[33.505, 33.935, 34.575, 34.745, 34.875, 35.385, 35.545, 35.925, 36.035, 36.185, 36.515, 37.185, 37.265, 37.505, 37.555]},
  {b:'STOP',a:39.766,z:44.896,w:["The", "rule", "for", "a", "fault", "was", "blunt.", "Report", "it,", "save", "the", "state,", "stop", "the", "processor."],t:[39.766, 39.996, 40.296, 40.546, 40.596, 40.976, 41.206, 41.846, 42.356, 42.626, 42.926, 43.166, 43.906, 43.986, 44.126]},
  {b:'STOP',a:45.646,z:50.251,w:["The", "spare", "had", "done", "the", "same", "thing", "a", "moment", "earlier.", "Same", "software,", "both", "units."],t:[45.646, 45.826, 46.106, 46.276, 46.506, 46.676, 46.916, 47.196, 47.256, 47.606, 48.266, 48.606, 49.536, 49.806]},
  {b:'WORD',a:52.101,z:55.779,w:["What", "reached", "the", "main", "computer", "next", "was", "the", "dead", "unit's", "diagnostic", "word."],t:[52.101, 52.301, 52.621, 52.761, 52.951, 53.341, 53.861, 54.061, 54.281, 54.481, 54.901, 55.521]},
  {b:'SWING',a:57.629,z:61.028,w:["Taken", "for", "a", "steering", "error,", "it", "was", "answered", "with", "full", "deflection."],t:[57.669, 58.009, 58.289, 58.309, 58.929, 59.419, 59.509, 59.649, 60.069, 60.349, 60.489]},
  {b:'SWING',a:61.778,z:65.43,w:["The", "nose", "came", "round", "past", "twenty", "degrees", "and", "the", "airframe", "let", "go."],t:[61.778, 61.998, 62.288, 62.578, 63.098, 63.378, 63.658, 64.198, 64.388, 64.658, 65.128, 65.288]},
  {b:'GUARDS',a:67.28,z:71.93,w:["Seven", "conversions", "in", "that", "routine", "could", "have", "overflowed.", "Four", "had", "been", "given", "a", "guard."],t:[67.31, 67.64, 68.39, 68.54, 68.82, 69.35, 69.84, 70.02, 70.46, 70.9, 71.34, 71.53, 71.78, 71.83]},
  {b:'GUARDS',a:72.68,z:75.572,w:["Three", "were", "left", "bare.", "It", "was", "thought", "this", "one", "could", "not", "grow", "that", "big."],t:[72.73, 73.07, 73.39, 74.01, 74.04, 74.13, 74.27, 74.64, 74.76, 74.9, 75.28, 75.37, 75.46, 75.552]},
  {b:'DEAD',a:77.422,z:82.316,w:["And", "the", "routine", "itself", "had", "no", "work", "to", "do.", "It", "aligns", "the", "platform", "before", "launch."],t:[77.422, 77.672, 77.922, 78.732, 79.002, 79.252, 79.412, 79.732, 79.882, 80.342, 80.462, 80.842, 81.032, 81.652, 81.922]},
  {b:'DEAD',a:83.066,z:87.218,w:["It", "was", "kept", "for", "an", "old", "countdown", "trick,", "used", "once,", "in", "nineteen", "eighty", "nine."],t:[83.066, 83.196, 83.506, 83.726, 83.866, 84.076, 84.196, 85.166, 85.186, 85.746, 86.306, 86.55, 86.794, 87.038]},
  {b:'END',a:89.068,z:91.555,w:["It", "would", "have", "switched", "itself", "off", "ten", "seconds", "later."],t:[89.068, 89.168, 89.398, 89.678, 90.018, 90.318, 90.578, 90.838, 91.228]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:3.438},
  CEILING:{sc:4.89,a:5.288,z:14.277},
  BORROWED:{sc:15.73,a:16.127,z:19.787},
  FASTER:{sc:21.24,a:21.637,z:31.655},
  FAULT:{sc:33.11,a:33.505,z:37.916},
  STOP:{sc:39.37,a:39.766,z:50.251},
  WORD:{sc:51.7,a:52.101,z:55.779},
  SWING:{sc:57.23,a:57.629,z:65.43},
  GUARDS:{sc:66.88,a:67.28,z:75.572},
  DEAD:{sc:77.02,a:77.422,z:87.218},
  END:{sc:88.67,a:89.068,z:91.555},
};
const SENT={
  HOOK:[0],
  CEILING:[1,2],
  BORROWED:[3],
  FASTER:[4,5],
  FAULT:[6],
  STOP:[7,8],
  WORD:[9],
  SWING:[10,11],
  GUARDS:[12,13],
  DEAD:[14,15],
  END:[16],
};
/* ===== the numbers ================================================== */
/* The ceiling is a property of the slot, derived here, never quoted:
   a signed two's-complement integer of n bits spans
   -2^(n-1) .. 2^(n-1)-1. The report states no value for what
   overflowed, and neither does this piece. */
const NBITS=16, SIGNBIT=1;
const CEIL=Math.pow(2,NBITS-SIGNBIT)-1;          /* 32767 */
/* the ten seconds the routine did not get, from the report's own times */
const T_FLIGHTMODE=-3, T_ALIGN_RUN=50, T_FAULT=36.7;
const T_OFF=T_FLIGHTMODE+T_ALIGN_RUN;            /* H0 + 47 s */
const T_LEFT=T_OFF-T_FAULT;                      /* 10.3 s    */
const T_LIFTOFF=T_FAULT-30;                      /* approx H0 + 6.7 */

/* --- self-check: the arithmetic the piece shows, or do not draw ---- */
(()=>{ const bad=[];
  if(CEIL!==32767) bad.push('ceiling '+CEIL);
  if(!(T_LEFT>10&&T_LEFT<10.6)) bad.push('seconds left '+T_LEFT);
  /* the derivation must reproduce the report's own independent figure:
     "the function continues for approx. 40 seconds of flight" */
  const flight=T_OFF-T_LIFTOFF;
  if(!(flight>39.5&&flight<41)) bad.push('post-liftoff run '+flight);
  if(bad.length) console.error('#074 self-check: '+bad.join(' | '));
})();

/* ===== the register. ONE row of sixteen cells, and a ceiling line the
   viewer watches being counted into existence. Nothing on screen is
   invented after row 3. ============================================= */
const REG={x:48,y:296,cw:19,ch:56,n:NBITS};
const RW=REG.cw*REG.n;                           /* 304 */
const RX1=REG.x+RW;
/* the sixty-four-bit bar the value came out of, same cell pitch, so the
   width difference is read off the frame and never asserted */
const WIDE={x:REG.x,y:212,cw:RW/64,ch:26,n:64};

function cells(o){
  o=o||{};
  const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const g=o.g||REG, n=o.n==null?g.n:o.n;
  const lit=o.lit==null?0:o.lit;            /* how many cells are filled */
  const sign=!!o.sign, over=H.clamp(o.over||0);
  for(let i=0;i<n;i++){
    const x=Math.round(g.x+i*g.cw);
    const w=Math.max(2,Math.round(g.cw)-2);
    const on=(i<lit);
    const isSign=(sign&&i===n-1);
    rect(x,g.y,w,g.ch,H.rgba(H.mix(on?P.cyan:P.bone,P.ink,on?0.34:0.84),k));
    linePix([[x,g.y],[x+w,g.y],[x+w,g.y+g.ch],[x,g.y+g.ch],[x,g.y]],
            H.rgba(H.mix(isSign?P.red:P.bone,P.ink,isSign?0.26:0.62),k),1);
    if(isSign){
      for(let yy=g.y+3;yy<g.y+g.ch-2;yy+=5)
        linePix([[x+2,yy],[x+w-2,yy-4]],H.rgba(H.mix(P.red,P.ink,0.34),k),1);
    }
  }
  if(over>0.01){
    /* the part that had nowhere to go: cells drawn PAST the end */
    const m=Math.round(over*7);
    for(let i=0;i<m;i++){
      const x=Math.round(g.x+(n+i)*g.cw);
      const w=Math.max(2,Math.round(g.cw)-2);
      rect(x,g.y,w,g.ch,H.rgba(H.mix(P.red,P.ink,0.30),k*(1-i/9)));
    }
  }
  if(GBOX)GBOX.push({x:g.x-2,y:g.y-2,w:Math.round(n*g.cw)+2,h:g.ch+4,
                     k:o.key||'reg'});
}
/* the ceiling line, drawn only once it has been counted out */
function ceiling(k,lab){
  k=H.clamp(k||0); if(k<=0.01) return;
  const x=Math.round(REG.x+(REG.n-1)*REG.cw)-1;
  rect(x,REG.y-62,2,532-(REG.y-62),H.rgba(H.mix(P.red,P.ink,0.22),k));
  for(let y=REG.y-62;y<REG.y-10;y+=8)
    rect(x-4,y,3,2,H.rgba(H.mix(P.red,P.ink,0.34),k));
  if(lab) px(lab,x-6,REG.y-80,14,
     H.rgba(H.mix(P.red,P.ink,0.20),k),'right','"Silkscreen"');
  if(GBOX)GBOX.push({x:x-5,y:REG.y-66,w:9,h:602-REG.y,k:'ceil'});
}
/* the counting-out of the sixteen, cell by cell, with the sign taken
   away at the end. This is where the ceiling comes from. */
function counter(k){
  k=H.clamp(k||0); if(k<=0.01) return;
  const n=Math.min(REG.n,Math.floor(k*REG.n*1.15));
  for(let i=0;i<n;i++){
    const x=Math.round(REG.x+i*REG.cw)+Math.round(REG.cw/2)-1;
    rect(x-1,REG.y+REG.ch+8,3,7,H.rgba(H.mix(P.gold,P.ink,0.22)));
  }
  px(String(n),Math.round(REG.x+RW/2),REG.y+REG.ch+22,14,
     H.rgba(H.mix(P.gold,P.ink,0.20)),'center','"Silkscreen"');
}

/* ===== the two climbs. The SAME scale, the same ceiling: one vehicle
   stops short of it, the other arrives. Drawn as a filling bar inside
   the register, never as a plotted curve. ========================== */
const CLIMB={t0:0,t1:40};
/* Ariane 4 reaches about a fifth of the slot in the same time; Ariane 5
   builds horizontal velocity "five times more rapid" (2.1), and that
   RATIO is the only thing the two bars assert. */
const R4=0.20, R5=1.00;
function climb(o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const f4=H.clamp(o.f4||0), f5=H.clamp(o.f5||0);
  const bar=(f,y,c,lab)=>{
    if(f<=0.001) return;
    const w=Math.round(RW*Math.max(0,Math.min(f,1.09))*(REG.n-1)/REG.n);
    rect(REG.x,y,w,14,c);
    linePix([[REG.x,y+16],[RX1,y+16]],H.rgba(H.mix(P.bone,P.ink,0.72)),1);
    if(lab) px(lab,REG.x,y-16,14,H.rgba(H.mix(P.bone,P.ink,0.40)),
       null,'"Silkscreen"');
    if(GBOX)GBOX.push({x:REG.x,y:y-2,w:w+2,h:18,k:'bar'+(lab||'')});
  };
  bar(f4*R4,o.y4==null?456:o.y4,H.rgba(H.mix(P.bone,P.ink,0.46),k),o.l4);
  bar(f5*R5,o.y5==null?504:o.y5,H.rgba(H.mix(P.cyan,P.ink,0.30),k),o.l5);
}

/* ===== the clock, started when the climb starts, and run out at the
   end over an empty register ======================================= */
function clock(o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const cx=o.cx==null?344:o.cx, cy=o.cy==null?130:o.cy, r=26;
  const p=[]; for(let i=0;i<=28;i++){ const a=Math.PI*2*i/28;
    p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); }
  linePix(p,H.rgba(H.mix(P.bone,P.ink,0.46),k),1);
  for(let i=0;i<12;i++){ const a=Math.PI*2*i/12;
    linePix([[cx+Math.cos(a)*(r-5),cy+Math.sin(a)*(r-5)],
             [cx+Math.cos(a)*(r-1),cy+Math.sin(a)*(r-1)]],
            H.rgba(H.mix(P.bone,P.ink,0.56),k),1); }
  const a=-Math.PI/2+Math.PI*2*((o.turn||0)%1);
  linePix([[cx,cy],[cx+Math.cos(a)*(r-7),cy+Math.sin(a)*(r-7)]],
          H.rgba(P.red,0.92*k),2);
  if(GBOX)GBOX.push({x:cx-r-2,y:cy-r-2,w:2*r+4,h:2*r+4,k:'clock'});
}

/* ===== the unit going dark, and its twin. Same drawing, twice. ===== */
function unit(o){
  o=o||{};
  const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const x=o.x, y=o.y, w=o.w||156, h=o.h||72;
  const dark=H.clamp(o.dark||0);
  rect(x,y,w,h,H.rgba(H.mix(P.bone,P.ink,0.80+0.14*dark),k));
  linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],
          H.rgba(H.mix(P.bone,P.ink,0.44+0.34*dark),k),1);
  /* its own little register, the same sixteen cells at a smaller pitch */
  const cw=(w-20)/16;
  for(let i=0;i<16;i++)
    rect(Math.round(x+10+i*cw),y+16,Math.max(2,Math.round(cw)-2),14,
         H.rgba(H.mix(dark>0.5?P.red:P.cyan,P.ink,dark>0.5?0.40:0.34),
                k*(1-0.3*dark)));
  if(o.lab) px(o.lab,x+(w>>1),y+h+8,14,
     H.rgba(H.mix(P.bone,P.ink,0.30+0.3*dark),k),'center','"Silkscreen"');
  if(o.state) px(o.state,x+(w>>1),y+42,14,
     H.rgba(H.mix(dark>0.5?P.red:P.bone,P.ink,0.22),k),
     'center','"Silkscreen"');
  if(GBOX)GBOX.push({x:x-2,y:y+14,w:w+4,h:18,k:'unit'+(o.lab||'')});
}

/* ===== the message travelling out of a dead unit =================== */
function wire(o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const x0=o.x0,y0=o.y0,x1=o.x1,y1=o.y1;
  linePix([[x0,y0],[x1,y0],[x1,y1]],
          H.rgba(H.mix(P.bone,P.ink,0.62)),1);
  if(o.cut){
    const mx=Math.round((x0+x1)/2);
    rect(mx-8,y0-7,3,15,H.rgba(P.red,0.9));
    rect(mx+5,y0-7,3,15,H.rgba(P.red,0.9));
    return;
  }
  const n=6;
  for(let i=0;i<n;i++){
    const u=((k*1.4+i/n)%1);
    let px_,py_;
    const legA=Math.abs(x1-x0), legB=Math.abs(y1-y0), tot=legA+legB;
    if(u*tot<legA){ px_=H.lerp(x0,x1,(u*tot)/legA); py_=y0; }
    else { px_=x1; py_=H.lerp(y0,y1,(u*tot-legA)/legB); }
    rect(Math.round(px_)-1,Math.round(py_)-1,3,3,
         H.rgba(H.mix(P.red,P.ink,0.20)));
  }
}

/* ===== the far end: the nozzles and the airframe =================== */
function vehicle(o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const cx=o.cx==null?216:o.cx, cy=o.cy==null?420:o.cy;
  const ang=(o.angle||0)*Math.PI/180;
  const defl=H.clamp(o.defl||0);
  /* the reference the angle is measured FROM, drawn before the tilt */
  for(let y=cy-186;y<cy+96;y+=10)
    rect(cx-1,y,2,5,H.rgba(H.mix(P.bone,P.ink,0.66),k));
  B.save(); B.translate(cx,cy); B.rotate(ang); B.translate(-cx,-cy);
  rect(cx-22,cy-134,44,208,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  linePix([[cx-22,cy-134],[cx,cy-180],[cx+22,cy-134]],
          H.rgba(H.mix(P.bone,P.ink,0.40),k),1);
  /* the nozzles, driven to full deflection */
  [-1,1].forEach(s=>{
    const nx=cx+s*30, ny=cy+74;
    linePix([[nx,ny],[nx+s*defl*22,ny+34]],H.rgba(P.red,0.9*k),2);
    rect(nx-5,ny-14,10,16,H.rgba(H.mix(P.bone,P.ink,0.56),k));
  });
  B.restore();
  /* the arc between them, swept out as the nose comes round */
  if(Math.abs(o.angle||0)>0.6){
    const p=[]; const R=150;
    for(let i=0;i<=24;i++){ const t2=ang*i/24;
      p.push([cx+Math.sin(t2)*R, cy-Math.cos(t2)*R]); }
    linePix(p,H.rgba(H.mix(P.red,P.ink,0.24),k),1);
    if(Math.abs(o.angle)>=19.5){
      const a2=20*Math.PI/180;
      linePix([[cx+Math.sin(a2)*(R-9),cy-Math.cos(a2)*(R-9)],
               [cx+Math.sin(a2)*(R+9),cy-Math.cos(a2)*(R+9)]],
              H.rgba(H.mix(P.red,P.ink,0.14),k),2);
      px('20 DEG',Math.round(cx+Math.sin(a2)*(R+16)),
         Math.round(cy-Math.cos(a2)*(R+16))-6,14,
         H.rgba(H.mix(P.red,P.ink,0.14),k),null,'"Silkscreen"');
    }
  }
  /* register the hull, not the cone the tilt sweeps through: a box over
     the whole swept area claims the arc's own label as an obstruction */
  if(GBOX)GBOX.push({x:cx-46,y:cy-152,w:92,h:246,k:'veh'});
}

/* ===== the seven conversion sites, four fenced =================== */
const SITES=[{g:1},{g:1},{g:1},{g:1},{g:0},{g:0},{g:0}];
function sites(o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const x0=58, y=o.y==null?292:o.y, w=38, gap=12, hh=112;
  SITES.forEach((s,i)=>{
    const on=H.clamp(k*SITES.length*1.2-i*0.9); if(on<=0.01) return;
    const x=x0+i*(w+gap);
    const bare=(s.g===0);
    rect(x,y,w,hh,H.rgba(H.mix(bare?P.red:P.bone,P.ink,bare?0.60:0.72),on));
    linePix([[x,y],[x+w,y],[x+w,y+hh],[x,y+hh],[x,y]],
            H.rgba(H.mix(P.bone,P.ink,0.54),on),1);
    if(!bare&&o.fence){
      const f=H.clamp(o.fence*4-i*0.9);
      if(f>0.01) for(let j=0;j<5;j++)
        rect(x-5,y-7+j*30,w+10,3,H.rgba(H.mix(P.cyan,P.ink,0.22),f));
    }
    if(bare&&o.mark&&i===4)
      px('THIS ONE',x+(w>>1),y+hh+10,14,
         H.rgba(H.mix(P.red,P.ink,0.20),H.clamp(o.mark)),
         'center','"Silkscreen"');
    if(GBOX)GBOX.push({x:x-6,y:y-10,w:w+12,h:hh+16,k:'site'+i});
  });
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:372,ground:470}};

/* ===== the cold open ================================================ */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const cw=19, x0=216-(cw*16)/2, y=Q.open.cy-24;
  for(let i=0;i<16;i++){
    const x=Math.round(x0+i*cw);
    rect(x,y,cw-2,48,H.rgba(H.mix(P.bone,P.ink,0.84),k));
    linePix([[x,y],[x+cw-2,y],[x+cw-2,y+48],[x,y+48],[x,y]],
            H.rgba(H.mix(P.bone,P.ink,0.62),k),1);
  }
  if(gag>0.1){
    const g=H.clamp(gag), m=Math.round(g*7);
    for(let i=0;i<m;i++)
      rect(Math.round(x0+(16+i)*cw),y,cw-2,48,
           H.rgba(H.mix(P.red,P.ink,0.30),g*(1-i/9)));
  }
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice. Once at the sign cell, which is where the ceiling
   comes from, and once at the bare site that was believed to be
   physically limited. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[1]-0.25).toFixed(3), t1:+(VO[2].t[1]+1.25).toFixed(3),
          a:[300,190],
          b:[Math.round(REG.x+(REG.n-0.5)*REG.cw), REG.y-6], r:PARK});
  A.push({t0:+(VO[13].t[0]-0.25).toFixed(3), t1:+(VO[13].t[0]+1.25).toFixed(3),
          a:[300,230], b:[58+4*50+19, 292], r:PARK});
  return A; })();

const CAPS=[['ONE NUMBER TOO BIG TO STORE',1,4],
            ['SIXTY FOUR INTO SIXTEEN.',2,6],
            ['ONE CELL IS THE SIGN.',3,4],
            ['TEN YEARS ON THE OLD ONE.',4,6],
            ['FIVE TIMES FASTER SIDEWAYS.',5,8],
            ['SAME SLOT. SAME CEILING.',6,2],
            ['NOWHERE TO PUT THE ANSWER.',7,6],
            ['REPORT. SAVE. STOP.',8,4],
            ['BOTH UNITS. SAME SOFTWARE.',9,6],
            ['A DIAGNOSTIC WORD.',10,6],
            ['ANSWERED WITH FULL DEFLECTION.',11,5],
            ['THE AIRFRAME LET GO.',12,6],
            ['SEVEN SITES. FOUR FENCED.',13,2],
            ['THREE LEFT BARE.',14,1],
            ['IT HAD NO WORK TO DO.',15,4],
            ['KEPT FOR AN OLD TRICK.',16,3]];
const BOOSTS=[[1,4,1.56,0.42],[2,6,1.54,0.40],[3,4,1.52,0.38],
              [4,6,1.58,0.44],[5,8,1.60,0.46],[6,2,1.54,0.40],
              [7,6,1.56,0.42],[8,4,1.52,0.38],[9,6,1.58,0.44],
              [10,6,1.60,0.46],[11,5,1.56,0.42],[12,6,1.54,0.40],
              [13,2,1.52,0.38],[14,1,1.56,0.42],[15,4,1.58,0.44],
              [16,3,1.54,0.40]];
const BEATLABEL=(T)=>
    T<BEAT.CEILING.sc  ? 'A SLOT SIXTEEN WIDE'
  : T<BEAT.BORROWED.sc ? 'THE CEILING IS COUNTED'
  : T<BEAT.FASTER.sc   ? 'IT NEVER GOT NEAR IT'
  : T<BEAT.FAULT.sc    ? 'FIVE TIMES FASTER'
  : T<BEAT.STOP.sc     ? 'NOWHERE TO PUT IT'
  : T<BEAT.WORD.sc     ? 'REPORT, SAVE, STOP'
  : T<BEAT.SWING.sc    ? 'A DIAGNOSTIC WORD'
  : T<BEAT.GUARDS.sc   ? 'FULL DEFLECTION'
  : T<BEAT.DEAD.sc     ? 'FOUR OF SEVEN FENCED'
  : T<BEAT.END.sc      ? 'NO WORK TO DO'
  :                      'TEN SECONDS SHORT';
const WINNAME='ariane';
const MUSIC=[96,[110.00,130.81,146.83,164.81,146.83,130.81,123.47,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<8;i++) add(VO[2].t[2]+i*0.22,'click');        // counting out
  add(w(2,8),'knock');                                         // the sign cell
  for(let i=0;i<6;i++) add(VO[3].t[2]+i*0.30,'sub',i%2);       // ten years
  for(let i=0;i<7;i++) add(VO[4].t[5]+i*0.24,'blip',i%4);      // the climb
  add(w(5,2),'mos');                                           // same ceiling
  add(w(6,6),'zap',1);                                         // the overflow
  for(let i=0;i<3;i++) add(VO[7].t[3]+i*0.42,'knock');         // report save stop
  add(w(8,4),'buzz',0); add(w(8,6),'buzz',1);                  // both units
  for(let i=0;i<6;i++) add(VO[9].t[4]+i*0.20,'tag',i%3);       // the word travels
  add(w(10,4),'snap');                                         // full deflection
  add(w(11,5),'zap',2);                                        // the break-up
  for(let i=0;i<7;i++) add(VO[12].t[1]+i*0.26,'blip',i%4);     // the seven sites
  add(w(13,1),'mos');                                          // three bare
  for(let i=0;i<4;i++) add(VO[14].t[4]+i*0.30,'sub',i%2);      // no work to do
  add(w(15,3),'draw');                                         // the old trick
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
    const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
    const HEAD=(s)=>px(s,216,IT+4,16,dim(0.16),'center','"Silkscreen"');

    /* the clock is started when the climb starts and is never restarted:
       one running quantity for the whole second half of the piece */
    const CLK=(()=>{ if(T<BEAT.FASTER.sc) return 0;
      return (T-BEAT.FASTER.sc)*0.11; })();

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ CEILING -- the slot measured against the value, then
       counted out cell by cell until the ceiling has a place to be. == */
    if(T>=BEAT.CEILING.sc&&T<BEAT.BORROWED.sc){
      HEAD(after(2,0)?'ONE CELL IS NOT A NUMBER':'THE SLOT IS NARROWER');
      const wv=mp(VO[1].t[0],VO[1].t[5]);
      const cnt=T>=VO[2].t[2]?mp(VO[2].t[2],VO[2].t[8]):0;
      cells({g:WIDE,n:Math.round(64*H.clamp(wv*1.2)),key:'wide'});
      px('SIXTY FOUR BITS WIDE',REG.x,WIDE.y-20,14,
         dim(0.40),null,'"Silkscreen"');
      cells({});
      px('SIXTEEN',REG.x,REG.y-20,14,dim(0.40),null,'"Silkscreen"');
      counter(cnt);
      if(after(2,8)){
        cells({sign:true});
        ceiling(mp(VO[2].t[8],VO[2].z+0.4),null);
        px('ONE FOR THE SIGN',320,REG.y-20,14,
           H.rgba(H.mix(P.red,P.ink,0.22),H.clamp(mp(VO[2].t[8],VO[2].z))),
           'right','"Silkscreen"');
      }
    }

    /* ============ BORROWED -- ten years of a value climbing into the
       same register and stopping short of the same line. ============= */
    if(T>=BEAT.BORROWED.sc&&T<BEAT.FASTER.sc){
      HEAD('TEN YEARS OF NOT REACHING IT');
      cells({sign:true,lit:Math.round(3+2.4*Math.abs(Math.sin(M*0.55)))});
      ceiling(1,'THE CEILING');
      climb({k:1,f4:(0.5+0.5*Math.sin(M*0.55-1.57)),f5:0,
             y4:456,l4:'THE ROCKET BEFORE THIS ONE'});
      px('IT NEVER GOT NEAR IT',REG.x,498,14,
         dim(0.40),null,'"Silkscreen"');
    }

    /* ============ FASTER -- the same two climbs on the same scale,
       separating, and the new one arriving at the line. ============== */
    if(T>=BEAT.FASTER.sc&&T<BEAT.FAULT.sc){
      HEAD(after(5,0)?'SAME SLOT, SAME CEILING':'IT LEAVES THE PAD HARDER');
      const go=mp(VO[4].t[5],VO[5].t[8]);
      cells({sign:true,lit:Math.round(H.clamp(go)*15)});
      ceiling(1,'THE CEILING');
      climb({k:1,f4:go*0.98,f5:go*0.98,y4:456,y5:504,
             l4:'BEFORE',l5:'NOW'});
      if(go>0.25)
        px('FIVE TIMES THE RATE',322,430,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),H.clamp(go*2)),
           'right','"Silkscreen"');
      clock({k:1,turn:CLK});
    }

    /* ============ FAULT -- the register overflowing its own line. === */
    if(T>=BEAT.FAULT.sc&&T<BEAT.STOP.sc){
      HEAD('NOWHERE TO PUT THE ANSWER');
      const ov=T>=VO[6].t[6]?mp(VO[6].t[6],VO[6].z):0;
      cells({sign:true,lit:16,over:ov});
      ceiling(1,'THE CEILING');
      climb({k:1,f4:1,f5:1+ov*0.08,y4:456,y5:504,l4:'BEFORE',l5:'NOW'});
      clock({k:1,turn:CLK});
      if(ov>0.2)
        px('OPERAND ERROR',322,REG.y+REG.ch+28,14,
           H.rgba(H.mix(P.red,P.ink,0.18),H.clamp(ov*2)),
           'right','"Silkscreen"');
    }

    /* ============ STOP -- what the specification said to do about ANY
       exception, and the twin that had already done it. ============== */
    if(T>=BEAT.STOP.sc&&T<BEAT.WORD.sc){
      HEAD(after(8,0)?'BOTH OF THEM':'REPORT. SAVE. STOP.');
      const steps=['REPORT IT','SAVE THE STATE','STOP THE PROCESSOR'];
      steps.forEach((s,i)=>{
        const on=T>=VO[7].t[3]?H.clamp(mp(VO[7].t[3],VO[7].z)*3-i):0;
        if(on<=0.02) return;
        px(s,216,180+i*22,14,
           H.rgba(H.mix(i===2?P.red:P.bone,P.ink,i===2?0.20:0.34),on),
           'center','"Silkscreen"');
      });
      const dark=T>=VO[7].t[8]?H.clamp(mp(VO[7].t[8],VO[7].z)):0;
      const two =T>=VO[8].t[0]?H.clamp(mp(VO[8].t[0],VO[8].t[6])):0;
      if(two<0.02){
        unit({x:138,y:300,dark:dark,lab:'THE ACTIVE UNIT',
              state:dark>0.5?'STOPPED':'HEALTHY'});
      } else {
        unit({x:34,y:300,w:150,dark:1,lab:'THE SPARE',state:'STOPPED'});
        unit({x:248,y:300,w:150,dark:dark,lab:'THE ACTIVE UNIT',
              state:dark>0.5?'STOPPED':'HEALTHY'});
        px('A MOMENT EARLIER',116,404,14,
           H.rgba(H.mix(P.red,P.ink,0.22),two),'center','"Silkscreen"');
        px('IDENTICAL SOFTWARE',216,448,14,dim(0.36),
           'center','"Silkscreen"');
      }
      clock({k:1,turn:CLK});
    }

    /* ============ WORD -- the dead unit's saved contents leaving it as
       a message, and being read as something else. =================== */
    if(T>=BEAT.WORD.sc&&T<BEAT.SWING.sc){
      HEAD('WHAT CAME OUT INSTEAD');
      unit({x:34,y:300,w:150,dark:1,lab:'THE SPARE',state:'STOPPED'});
      unit({x:248,y:300,w:150,dark:1,lab:'THE ACTIVE UNIT',
            state:'STOPPED'});
      const k=mp(VO[9].t[4],VO[9].z+0.4);
      wire({k:k,x0:248,y0:336,x1:216,y1:470});
      rect(150,470,132,52,H.rgba(H.mix(P.bone,P.ink,0.78)));
      linePix([[150,470],[282,470],[282,522],[150,522],[150,470]],
              H.rgba(H.mix(P.bone,P.ink,0.50)),1);
      px('MAIN COMPUTER',216,528,14,dim(0.34),'center','"Silkscreen"');
      if(GBOX)GBOX.push({x:148,y:468,w:136,h:56,k:'mc'});
      if(k>0.4)
        px('READ AS ATTITUDE',216,208,14,
           H.rgba(H.mix(P.red,P.ink,0.20),H.clamp(k*2-0.8)),
           'center','"Silkscreen"');
      clock({k:1,turn:CLK});
    }

    /* ============ SWING -- the far end of the same signal path. ===== */
    if(T>=BEAT.SWING.sc&&T<BEAT.GUARDS.sc){
      HEAD(after(11,0)?'PAST TWENTY DEGREES':'A CORRECTION FOR NOTHING');
      const d=mp(VO[10].t[4],VO[10].z);
      const a=T>=VO[11].t[0]?H.ease.inOut(mp(VO[11].t[0],VO[11].t[6])):0;
      vehicle({k:1,cx:216,cy:420,defl:d,angle:a*22});
      px('FULL DEFLECTION',216,210,14,
         H.rgba(H.mix(P.red,P.ink,0.20),H.clamp(d*2)),
         'center','"Silkscreen"');
      if(a>0.15)
        px('A DEVIATION THAT HAD NOT HAPPENED',216,232,14,
           dim(0.38),'center','"Silkscreen"');
      clock({k:1,turn:CLK});
    }

    /* ============ GUARDS -- seven sites, four fenced, and the one
       already drawn sitting bare among the three. ==================== */
    if(T>=BEAT.GUARDS.sc&&T<BEAT.DEAD.sc){
      HEAD(after(13,0)?'THREE LEFT BARE':'SEVEN COULD OVERFLOW');
      const k=mp(VO[12].t[1],VO[12].t[6]);
      const f=T>=VO[12].t[6]?mp(VO[12].t[6],VO[12].z):0;
      sites({k:k,fence:f,y:292,
             mark:T>=VO[13].t[0]?mp(VO[13].t[0],VO[13].t[3]):0});
      px('FOUR WERE GIVEN A GUARD',216,228,14,
         H.rgba(H.mix(P.cyan,P.ink,0.26),H.clamp(f*2)),
         'center','"Silkscreen"');
      if(after(13,3))
        px('BELIEVED PHYSICALLY LIMITED',216,448,14,
           H.rgba(H.mix(P.red,P.ink,0.22),H.clamp(mp(VO[13].t[3],VO[13].z))),
           'center','"Silkscreen"');
      clock({k:1,turn:CLK});
    }

    /* ============ DEAD -- the routine had nothing to compute. Its
       output line is cut, and the clock is still running. ============ */
    if(T>=BEAT.DEAD.sc&&T<BEAT.END.sc){
      HEAD(after(15,0)?'KEPT FOR AN OLD TRICK':'IT ALIGNS THE PLATFORM');
      cells({sign:true,lit:16});
      ceiling(1,'THE CEILING');
      wire({k:1,cut:true,x0:RX1-120,y0:REG.y+REG.ch+30,x1:RX1,y1:REG.y+REG.ch+30});
      px('BEFORE LAUNCH',REG.x,REG.y-20,14,dim(0.40),null,'"Silkscreen"');
      px('NOTHING DOWNSTREAM',322,REG.y+REG.ch+52,14,
         dim(0.38),'right','"Silkscreen"');
      px('WAS LISTENING',322,REG.y+REG.ch+70,14,
         dim(0.38),'right','"Silkscreen"');
      if(after(15,0)){
        const a=H.clamp(mp(VO[15].t[0],VO[15].z));
        px('1989',216,448,16,
           H.rgba(H.mix(P.gold,P.ink,0.22),a),'center','"Silkscreen"');
      }
      clock({k:1,turn:CLK});
    }

    /* ============ END -- the empty register, and the ten seconds the
       vehicle did not get, run out over it. ========================== */
    if(T>=BEAT.END.sc){
      HEAD('TEN SECONDS SHORT');
      cells({sign:true,lit:0});
      ceiling(1,'THE CEILING');
      const r=H.clamp((T-BEAT.END.sc)/6);
      const w=Math.round(RW*(1-r));
      rect(REG.x,460,w,14,H.rgba(H.mix(P.gold,P.ink,0.22)));
      linePix([[REG.x,476],[RX1,476]],dim(0.72),1);
      px('TEN SECONDS IT DID NOT GET',REG.x,440,14,
         dim(0.40),null,'"Silkscreen"');
      if(GBOX)GBOX.push({x:REG.x,y:458,w:Math.max(w,2)+2,h:18,k:'left'});
      clock({k:1,turn:CLK});
      px('IT WOULD HAVE SWITCHED',322,548,14,
         dim(0.38),'right','"Silkscreen"');
      px('ITSELF OFF',322,566,14,dim(0.38),'right','"Silkscreen"');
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
