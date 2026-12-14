/* =====================================================================
   #094  slide  --  "can two sticks multiply?"
   HOW IT WAS DONE.  Myth: it was an approximate calculator people
   put up with until electronics arrived.

   THE LOAD-BEARING SOURCE, read 2026-12-14
   -----------------------------------------------------------------
   Allan R. Cullimore, Director, Newark Technical School, "The Use
   of the Slide Rule", published by KEUFFEL & ESSER CO., New York /
   Hoboken.  "Copyright, 1915, 1920 by KEUFFEL & ESSER CO."  Full
   text read from the scan at distantreader.org (uc2 ark:/13960/
   t7dr2v746).  THE MANUFACTURER'S OWN MANUAL, written for
   engineering students while the instrument was in professional
   use.  EVERY NUMBER THIS PIECE SPEAKS COMES FROM IT.

   THE MECHANISM, verbatim (Section III, PRINCIPLE OF THE RULE):
     "The rule is based on the principle that the addition of the
      logarithms of two numbers gives the logarithm of the product
      ... if we add a length on the rule to another length, and
      these two lengths are proportional to the logarithms of
      certain numbers, then the length which represents the sum of
      these two lengths will be proportional to the product"

   THE WORKED DEMONSTRATION THE PIECE DRAWS, verbatim.  It is the
   manual's own, performed on the rule's scale of 500 equal spaces:
     "On the back of the slide we find in the center a scale of 500
      equal spaces ... Set the runner to 2 on scale D, and read
      under the runner on the middle scale of equal spaces.  We
      read 301.  Reading on 4D in the same way we have 602, and on
      8D -- 903.  The distance between 1 and 2 is therefore 301
      units, and between 1 and 4 is 602 units; adding these we
      would have 903"
   CHECKED HERE BY ARITHMETIC (python3, 2026-12-14):
     log10(2)=0.301030  log10(4)=0.602060  log10(8)=0.903090
     0.301 + 0.602 = 0.903.   IT CLOSES EXACTLY.

   THE PRECISION, verbatim (Section I):
     "the rule will give results accurate only to 1/10 of 1%"
     "If, therefore, the slide rule will consistently give results
      to within 1/10 of one per cent, or to one part in a thousand,
      we have a right to use it where three significant figures are
      warranted in the result."
   CONDITIONS THE BUILD KEEPS: "in the hands of a reasonably expert
   operator", and for the rule the manual describes (Section II):
     "The usual type of engineer's slide rule (K. & E. Mannheim or
      Polyphase) ... is about ten inches long."
   SO "THREE FIGURES" IS TIED TO TEN INCHES AND A TRAINED USER, and
   is never said about slide rules in general.

   THE DECIMAL POINT, verbatim (Section IV):
     "there is no way to distinguish by direct reading alone the
      position of the decimal point.  The reading on the rule would
      be the same for each of these numbers 1751, .1751, 17.51.
      The rule gives simply a succession of figures in their proper
      order, but without determining the decimal point."
   The numbers on screen are the manual's own.  The script speaks
   two of the three, because ".1751" does not survive being said.

   THE THESIS, written by the manufacturer in 1915 (Section I):
     "The operator should accustom himself first to examine the
      data of a problem and mentally calculate the desired accuracy
      of the result, as well as the approximate numerical value of
      that result."

   THE APOLLO RULE -- institutional object record
   -----------------------------------------------------------------
   National Air and Space Museum, Smithsonian Institution:
   "Slide Rule, 5-inch, Pickett N600-ES, Apollo 13", inventory
   number A19840160000.  Read 2026-12-14.  Verbatim:
     "During the Apollo missions, an on-board computer and large
      computers on Earth performed the critical guidance and
      navigation calculations necessary for a successful journey.
      In addition, crews carried a slide rule for more routine
      calculations.  NASA chose a 5-inch, metal rule, model
      'N600-ES,' manufactured by the Pickett Company for their use."
     "This rule was used by the crew of Apollo 13, in April 1970."
   Aluminum and plastic, 6 x 1 1/2 x 5/16 in.
   NOTE: an earlier draft cited A19790628000.  THAT RECORD DOES NOT
   EXIST.  The correct inventory number is the one above.

   CUT -- claims that did not survive
   -----------------------------------------------------------------
     * A founder.  The only source read here on the question is
       Cajori (1920), who says "William Oughtred and not Edmund
       Wingate is the inventor" and then, of Delamain, "We do not
       feel competent to judge Delamain's case" and "We incline to
       the opinion that the hypothesis of independent invention is
       the most plausible."  HE DECLINES TO SETTLE IT, SO THE PIECE
       NAMES NOBODY.  No founder card.
     * "A five-inch rule gives half the precision."  The obvious
       inference, stated by no source read here.  The script says
       "half the length, and coarser" and stops.  NO SECOND
       ACCURACY FIGURE IS SPOKEN.
     * "Slide rules got us to the Moon."  The Smithsonian record
       says the computers did the guidance and navigation and the
       rule was for "more routine calculations".  The script
       repeats the museum's framing and no more.
     * "0.1 percent is a property of slide rules."  It is K&E's
       figure for a ten-inch engineer's rule and an expert hand.

   WHAT THIS PIECE IS NOT
   -----------------------------------------------------------------
     1. NOT that it was slow.  The cold open is a multiplication
        finishing in about a second -- that is the refutation.
     2. NOT a piece about logarithms.  The identity is shown
        because it is the mechanism; nothing is derived and Napier
        is not visited.
     3. NOT that the estimate made people better at arithmetic.
        What the manual documents is that the estimate was REQUIRED
        BY THE PROCEDURE.  Whether it sharpened anyone elsewhere is
        a claim about people, and nothing read here measures it.
   ===================================================================== */
const PIECE={ no:94, slug:'slide', tags:['TECH','HISTORY'],
  strand:'HOW IT WAS DONE',
  verbatim:[0],
  myth:"it was approximate",
  title:"can two sticks multiply",
  blurb:"Two sticks, no gears and no digits: the marks are spaced by logarithms, so laying one length against another multiplies. It hands you three figures and no decimal point -- the estimate was the half of the instrument that lived in your head." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=94.7, VOHASH="4bbdc69f7637";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.273,w:["Can", "two", "sticks", "multiply?"],t:[1.06, 1.14, 1.35, 1.65]},
  {b:'UNEVEN',a:4.123,z:9.75,w:["No", "gears,", "no", "digits.", "Two", "rulers,", "and", "the", "marks", "on", "them", "are", "not", "evenly", "spaced."],t:[4.123, 4.583, 5.043, 5.583, 6.123, 6.523, 7.323, 7.533, 7.643, 8.013, 8.143, 8.243, 8.513, 8.783, 9.333]},
  {b:'UNEVEN',a:10.5,z:13.398,w:["Each", "mark", "sits", "at", "a", "distance", "set", "by", "its", "logarithm."],t:[10.5, 10.78, 11.06, 11.34, 11.48, 11.55, 12.15, 12.36, 12.55, 12.81]},
  {b:'CUT',a:15.248,z:19.113,w:["Put", "the", "pointer", "on", "two", "and", "that", "distance", "reads", "three", "hundred", "and", "one."],t:[15.268, 15.518, 15.668, 16.168, 16.308, 16.578, 16.758, 17.048, 17.628, 17.954, 18.28, 18.607, 18.933]},
  {b:'CUT',a:19.863,z:23.804,w:["On", "four", "it", "reads", "six", "hundred", "and", "two.", "On", "eight,", "nine", "hundred", "and", "three."],t:[19.863, 20.193, 20.523, 20.853, 21.099, 21.345, 21.591, 21.837, 22.083, 22.391, 22.699, 23.008, 23.316, 23.624]},
  {b:'ADD',a:25.654,z:29.799,w:["Three", "hundred", "and", "one", "plus", "six", "hundred", "and", "two", "is", "nine", "hundred", "and", "three."],t:[25.654, 25.951, 26.249, 26.546, 26.844, 27.194, 27.544, 27.894, 28.244, 28.594, 28.85, 29.106, 29.363, 29.619]},
  {b:'ADD',a:30.549,z:34.91,w:["So", "two", "times", "four", "is", "eight,", "done", "by", "laying", "one", "length", "against", "another."],t:[30.599, 30.829, 31.079, 31.609, 32.029, 32.239, 32.839, 33.069, 33.189, 33.549, 33.829, 34.249, 34.589]},
  {b:'SLIDE',a:36.76,z:41.884,w:["That", "is", "the", "whole", "machine.", "Sliding", "one", "scale", "along", "the", "other", "adds", "the", "lengths", "for", "you."],t:[36.77, 37.01, 37.13, 37.32, 37.63, 38.31, 38.66, 39.03, 39.5, 39.86, 40.07, 40.4, 40.92, 41.05, 41.42, 41.63]},
  {b:'GRAIN',a:43.734,z:47.884,w:["But", "you", "are", "reading", "a", "length,", "and", "a", "length", "can", "only", "be", "read", "so", "finely."],t:[43.754, 43.954, 44.174, 44.394, 44.934, 45.484, 45.514, 45.734, 45.804, 46.254, 46.474, 46.634, 47.224, 47.264, 47.374]},
  {b:'GRAIN',a:48.634,z:52.326,w:["On", "a", "rule", "about", "ten", "inches", "long,", "that", "is", "one", "part", "in", "a", "thousand."],t:[48.634, 48.784, 48.854, 49.154, 49.574, 49.994, 50.784, 50.794, 51.044, 51.164, 51.354, 51.604, 51.724, 51.784]},
  {b:'GRAIN',a:53.076,z:56.639,w:["Three", "figures.", "The", "fourth", "one", "is", "not", "there", "to", "be", "found."],t:[53.116, 53.666, 54.686, 54.926, 55.196, 55.396, 55.526, 55.696, 56.006, 56.126, 56.306]},
  {b:'POINT',a:58.489,z:63.987,w:["The", "same", "reading", "answers", "for", "seventeen", "point", "five", "one", "and", "for", "one", "thousand", "seven", "hundred", "and", "fifty", "one."],t:[58.489, 58.739, 59.069, 59.699, 60.239, 60.545, 60.851, 61.157, 61.463, 61.769, 62.079, 62.326, 62.573, 62.82, 63.066, 63.313, 63.56, 63.807]},
  {b:'ESTIMATE',a:65.837,z:68.256,w:["You", "have", "to", "know", "the", "size", "of", "the", "answer", "before", "you", "ask", "for", "it."],t:[65.837, 65.967, 66.147, 66.237, 66.417, 66.547, 66.727, 66.817, 66.947, 67.277, 67.607, 67.767, 68.007, 68.087]},
  {b:'ESTIMATE',a:69.006,z:73.813,w:["So", "the", "estimate", "was", "not", "a", "shortcut.", "It", "was", "the", "half", "of", "the", "instrument", "that", "lived", "in", "your", "head."],t:[69.066, 69.156, 69.376, 69.966, 70.186, 70.406, 70.476, 71.326, 71.426, 71.576, 71.726, 71.926, 72.026, 72.176, 72.686, 72.926, 73.356, 73.626, 73.636]},
  {b:'APOLLO',a:75.663,z:78.943,w:["The", "rule", "the", "Apollo", "crews", "carried", "was", "five", "inches", "long."],t:[75.673, 75.843, 76.083, 76.313, 76.643, 76.913, 77.383, 77.653, 77.923, 78.473]},
  {b:'APOLLO',a:79.693,z:83.312,w:["Half", "the", "length,", "and", "coarser,", "for", "the", "work", "they", "called", "routine."],t:[79.713, 80.063, 80.343, 80.933, 81.183, 81.883, 81.973, 82.143, 82.373, 82.503, 82.853]},
  {b:'END',a:85.162,z:90.126,w:["Two", "sticks,", "one", "logarithm,", "and", "an", "operator", "who", "already", "knew", "the", "size", "of", "the", "answer."],t:[85.232, 85.512, 86.262, 86.562, 87.542, 87.672, 87.762, 88.242, 88.462, 88.862, 89.122, 89.202, 89.512, 89.632, 89.762]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.273},
  UNEVEN:{sc:3.72,a:4.123,z:13.398},
  CUT:{sc:14.85,a:15.248,z:23.804},
  ADD:{sc:25.25,a:25.654,z:34.91},
  SLIDE:{sc:36.36,a:36.76,z:41.884},
  GRAIN:{sc:43.33,a:43.734,z:56.639},
  POINT:{sc:58.09,a:58.489,z:63.987},
  ESTIMATE:{sc:65.44,a:65.837,z:73.813},
  APOLLO:{sc:75.26,a:75.663,z:83.312},
  END:{sc:84.76,a:85.162,z:90.126},
};
const SENT={
  HOOK:[0],
  UNEVEN:[1,2],
  CUT:[3,4],
  ADD:[5,6],
  SLIDE:[7],
  GRAIN:[8,9,10],
  POINT:[11],
  ESTIMATE:[12,13],
  APOLLO:[14,15],
  END:[16],
};
/* ===== every number, with where it came from ========================
   All five are from the K&E manual (1915/1920) except the Apollo
   rule's length, which is the Smithsonian object record.            */
const RD2=301, RD4=602, RD8=903;   /* "We read 301 ... 602 ... 903"  */
const LEN_IN=10;                   /* "about ten inches long"        */
const APOLLO_IN=5;                 /* Smithsonian: "5-inch"          */
const PART=1000;                   /* "one part in a thousand"       */
const FIGS=3;                      /* "three significant figures"    */
/* "the same for each of these numbers 1751, .1751, 17.51"           */
const SAME=['1751','17.51'];

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const seq=(n)=>Array.from({length:Math.max(0,Math.round(n))},(_,i)=>i);

/* --- self-check -------------------------------------------------- */
(()=>{ const bad=[];
  const r=(v)=>Math.round(Math.log10(v)*1000);
  if(r(2)!==RD2)            bad.push('log10(2) is not '+RD2+' thousandths');
  if(r(4)!==RD4)            bad.push('log10(4) is not '+RD4+' thousandths');
  if(r(8)!==RD8)            bad.push('log10(8) is not '+RD8+' thousandths');
  if(RD2+RD4!==RD8)         bad.push('the manual addition does not close');
  if(2*4!==8)               bad.push('the product on screen is not eight');
  if(!(APOLLO_IN*2===LEN_IN)) bad.push('the Apollo rule is not half the length');
  if(FIGS!==3)              bad.push('the manual warrants three figures');
  if(PART!==1000)           bad.push('one part in a thousand');
  if(SAME[0].replace('.','')!==SAME[1].replace('.',''))
                            bad.push('the two numbers are not the same figures');
  if(bad.length) console.error('#094 self-check: '+bad.join(' | '));
})();

/* ===== the one instrument: two scales, one sliding on the other ====
   Drawn once in the cold open and never replaced.  One decade runs
   from x RX to RX+RW; a value sits at its logarithm along it.      */
const RX=52, RW=328, RY=152, SH=28;
const posOf=(v)=>RX+Math.log10(v)*RW;
/* the scale of equal spaces underneath: 0..1000 units, linear      */
const EQY=276, EQH=16;
const eqOf=(u)=>RX+(u/1000)*RW;
const ctr=(s,x)=>Math.round(x-s.length*4.67);

function tickset(ya,yb,off,k,laby,down){
  const h=yb-ya;
  for(let i=10;i<=100;i++){
    const v=i/10, maj=(i%10===0), med=(i%5===0);
    if(!maj&&!med&&i>20&&i%2) continue;
    const x=Math.round(posOf(v)+off);
    if(x<RX-14||x>RX+RW+14) continue;
    const L=Math.round(maj?h-5:med?h*0.55:h*0.32);
    linePix(down?[[x,ya],[x,ya+L]]:[[x,yb],[x,yb-L]],
            H.rgba(H.mix(P.bone,P.ink,maj?0.74:0.50),k),1);
    if(laby&&maj&&i!==90){
      const s=''+Math.round(v);
      px(s,ctr(s,x),laby,14,H.rgba(H.mix(P.bone,P.ink,0.80),k),
         null,'"Silkscreen"');
    }
  }
}

/* o.off: how far the sliding scale has travelled, in pixels         */
function rule(o){
  const k=o.k===undefined?1:o.k, off=o.off||0, d=o.dy||0;
  const y0=RY+d, y1=RY+SH+d, y2=RY+2*SH+d;
  linePix([[RX-12,y0],[RX+RW+12,y0]],H.rgba(H.mix(P.bone,P.ink,0.44),k),2);
  linePix([[RX-12,y2],[RX+RW+12,y2]],H.rgba(H.mix(P.bone,P.ink,0.44),k),2);
  linePix([[RX-12,y1],[RX+RW+12,y1]],H.rgba(H.mix(P.bone,P.ink,0.26),k),1);
  tickset(y0,y1,0,  k,o.lab!==false?y0-22:null,false);
  tickset(y1,y2,off,k,o.lab!==false?y2+10:null,true);
  if(o.cur!==undefined){               /* the runner, INSIDE the rails */
    const x=Math.round(o.cur);
    linePix([[x,y0-5],[x,y2+5]],H.rgba(H.mix(P.gold,P.ink,0.16),k*0.95),1);
    linePix([[x-8,y0-5],[x+8,y0-5],[x+8,y2+5],[x-8,y2+5],[x-8,y0-5]],
            H.rgba(H.mix(P.gold,P.ink,0.16),k*0.55),1);
  }
}


/* the gap from each mark to the next, laid out as bars */
const GPX=104, GPY=358, GPS=16;
function gaps(o){
  const k=o.k===undefined?1:o.k, on=H.clamp(o.on||0);
  for(let i=1;i<=9;i++){
    const kk=H.clamp(on*9-(i-1));
    if(kk<0.04) continue;
    const w=Math.round((posOf(i+1)-posOf(i))*kk);
    const y=GPY+(i-1)*GPS;
    rect(GPX,y,Math.max(2,w),8,H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.9));
    const s=i+'-'+(i+1);
    px(s,56,y-3,14,H.rgba(H.mix(P.bone,P.ink,0.62),k*kk),null,'"Silkscreen"');
  }
}

/* the even ruler, for the comparison in row 2 */
function evenrule(o){
  const k=o.k===undefined?1:o.k, y=o.y;
  linePix([[RX,y],[RX+RW,y]],H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.8),1);
  for(let i=0;i<=9;i++){
    const x=Math.round(RX+i*RW/9);
    linePix([[x,y],[x,y-9]],H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.8),1);
  }
}

/* the scale of equal spaces: linear, 0..1000 */
function eqscale(o){
  const k=o.k===undefined?1:o.k;
  linePix([[RX,EQY+EQH],[RX+RW,EQY+EQH]],H.rgba(H.mix(P.bone,P.ink,0.44),k),1);
  for(let u=0;u<=1000;u+=25){
    const x=Math.round(eqOf(u)), big=(u%250===0);
    linePix([[x,EQY+EQH],[x,EQY+EQH-(big?EQH:6)]],
            H.rgba(H.mix(P.bone,P.ink,big?0.66:0.42),k),1);
  }
  if(o.at!==undefined&&o.at>0){
    const x=Math.round(eqOf(o.at));
    linePix([[x,EQY+EQH+2],[x,EQY-6]],H.rgba(H.mix(P.cyan,P.ink,0.26),k),2);
  }
}

/* a cut length, lying wherever it has been carried to */
function bar(o){
  const k=o.k===undefined?1:o.k, x0=Math.round(o.x0), x1=Math.round(o.x1);
  const y=Math.round(o.y), col=o.col||H.rgba(H.mix(P.cyan,P.ink,0.26),k);
  rect(x0,y,Math.max(1,x1-x0),o.h||7,col);
  if(o.caps!==false){
    linePix([[x0,y-5],[x0,y+(o.h||7)+5]],col,1);
    linePix([[x1,y-5],[x1,y+(o.h||7)+5]],col,1);
  }
}

/* one gap of the scale, blown up until it fills the frame */
const MGX=56, MGW=320, MGY=262;
function magnify(o){
  const k=o.k===undefined?1:o.k, n=Math.max(1,Math.round(o.n||1));
  linePix([[MGX,MGY+40],[MGX+MGW,MGY+40]],H.rgba(H.mix(P.bone,P.ink,0.52),k),2);
  for(let i=0;i<=n;i++){
    const x=Math.round(MGX+i*MGW/n), big=(i===0||i===n);
    linePix([[x,MGY+40],[x,MGY+40-(big?28:12)]],
            H.rgba(H.mix(P.bone,P.ink,big?0.70:0.40),k),1);
  }
  if(o.eye!==undefined&&o.eye>0.02){     /* how fine the eye can go    */
    const x=Math.round(MGX+MGW*H.clamp(o.eye));
    linePix([[x,MGY+48],[x,MGY+70]],H.rgba(H.mix(P.red,P.ink,0.20),k),2);
  }
}

/* the answer's figures: three that arrive, and a place that stays empty */
const FGX=92, FGY=380, FGW=46, FGH=56;
function figures(o){
  const k=o.k===undefined?1:o.k, got=H.clamp(o.got||0);
  const DIG=['1','7','5'];
  for(let i=0;i<4;i++){
    const x=FGX+i*(FGW+10);
    const on=(i<3)&&(got*3>i);
    linePix([[x,FGY],[x+FGW,FGY],[x+FGW,FGY+FGH],[x,FGY+FGH],[x,FGY]],
            H.rgba(H.mix(P.bone,P.ink,i<3?0.44:0.22),k),1);
    if(on) px(DIG[i],ctr(DIG[i],x+FGW/2),FGY+14,32,
              H.rgba(H.mix(P.bone,P.ink,0.86),k),null,'"Silkscreen"');
    if(i===3&&o.cross) px('?',ctr('?',x+FGW/2),FGY+18,20,
              H.rgba(H.mix(P.red,P.ink,0.20),k*0.9),null,'"Silkscreen"');
  }
}

/* the ten-inch rule and the five-inch one, side by side */
function tworule(o){
  const k=o.k===undefined?1:o.k, sh=H.clamp(o.shrink||0);
  const y=o.y||300, w=Math.round(RW*(1-sh*0.5));
  linePix([[RX,y],[RX+w,y]],H.rgba(H.mix(P.bone,P.ink,0.56),k),2);
  const n=Math.round(20-sh*10);
  for(let i=0;i<=n;i++){
    const x=Math.round(RX+i*w/n);
    linePix([[x,y],[x,y-10]],H.rgba(H.mix(P.bone,P.ink,0.48),k),1);
  }
  return w;
}

/* ===== the cold open: two sticks finishing a multiplication ======== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.10,BEAT.UNEVEN.sc-0.30)));
  /* drawn LOW, clear of the dialog band (y 150..306) */
  const yb=430, off=g*(posOf(2)-RX);
  linePix([[RX-12,yb],[RX+RW+12,yb]],H.rgba(H.mix(P.bone,P.ink,0.44),k),2);
  linePix([[RX-12,yb+SH],[RX+RW+12,yb+SH]],H.rgba(H.mix(P.bone,P.ink,0.44),k),2);
  tickset(yb,yb+SH*0.5,0,  k,null,false);
  tickset(yb+SH*0.5,yb+SH,off,k,null,true);
  if(g>0.92){
    const x=Math.round(posOf(8));
    linePix([[x,yb-12],[x,yb+SH+12]],H.rgba(H.mix(P.gold,P.ink,0.16),k),2);
    px('8',ctr('8',x),yb+SH+18,20,H.rgba(H.mix(P.gold,P.ink,0.16),k),null,'"Silkscreen"');
  }
}

/* ===== the piece's declarations ==================================== */
const Q={open:{cx:216,cy:444,ground:510}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[3].t[2]-0.25).toFixed(3), t1:+(VO[3].t[2]+1.30).toFixed(3),
          a:[320,470], b:[Math.round(posOf(2)),RY+SH], r:PARK});
  A.push({t0:+(VO[11].t[2]-0.25).toFixed(3), t1:+(VO[11].t[2]+1.30).toFixed(3),
          a:[320,470], b:[Math.round(posOf(1.751)),RY+SH], r:PARK});
  return A; })();

const CAPS=[['NO GEARS. THE MARKS ARE UNEVEN.',1,6],
            ['EACH MARK SITS AT ITS LOGARITHM.',2,6],
            ['TWO READS THREE OH ONE.',3,7],
            ['FOUR, 602. EIGHT, 903.',4,6],
            ['301 AND 602 MAKE 903.',5,6],
            ['SO TWO TIMES FOUR IS EIGHT.',6,6],
            ['SLIDING ADDS THE LENGTHS.',7,6],
            ['BUT YOU ARE READING A LENGTH.',8,6],
            ['ONE PART IN A THOUSAND.',9,7],
            ['THREE FIGURES. NO FOURTH.',10,5],
            ['17.51 AND 1751 READ THE SAME.',11,8],
            ['KNOW THE SIZE BEFORE YOU ASK.',12,7],
            ['THE ESTIMATE WAS HALF THE TOOL.',13,8],
            ['APOLLO CARRIED A FIVE INCH RULE.',14,6],
            ['HALF THE LENGTH, AND COARSER.',15,6],
            ['AN OPERATOR WHO KNEW THE SIZE.',16,8]];
const BOOSTS=[[1,6,1.56,0.42],[2,6,1.52,0.38],[3,7,1.58,0.44],
              [4,6,1.60,0.46],[5,6,1.54,0.40],[6,6,1.56,0.42],
              [7,6,1.52,0.38],[8,6,1.60,0.46],[9,7,1.58,0.44],
              [10,5,1.54,0.40],[11,8,1.56,0.42],[12,7,1.52,0.38],
              [13,8,1.60,0.46],[14,6,1.58,0.44],[15,6,1.54,0.40],
              [16,8,1.56,0.42]];
const BEATLABEL=(T)=>
    T<BEAT.UNEVEN.sc   ? 'TWO STICKS'
  : T<BEAT.CUT.sc      ? 'THE MARKS ARE UNEVEN'
  : T<BEAT.ADD.sc      ? 'CUT THE LENGTHS OFF'
  : T<BEAT.SLIDE.sc    ? 'LAY THEM END TO END'
  : T<BEAT.GRAIN.sc    ? 'THE SLIDE DOES IT'
  : T<BEAT.POINT.sc    ? 'HOW FINE CAN YOU READ'
  : T<BEAT.ESTIMATE.sc ? 'NO DECIMAL POINT'
  : T<BEAT.APOLLO.sc   ? 'KNOW THE SIZE FIRST'
  : T<BEAT.END.sc      ? 'FIVE INCHES, APOLLO'
  :                      'TWO STICKS, ONE LOG';
const WINNAME='slide';
const MUSIC=[74,[98.00,123.47,146.83,174.61,146.83,130.81,123.47,98.00]];
function SCORE_EVENTS(add,w){
  add(w(1,3),'snap');
  for(let i=0;i<8;i++) add(VO[1].t[3]+i*0.26,'tag',i%3);
  add(w(2,4),'draw');
  for(let i=0;i<3;i++) add(VO[3].t[4]+i*0.55,'knock');
  for(let i=0;i<3;i++) add(VO[4].t[2]+i*0.60,'knock');
  add(w(5,4),'click');
  add(w(6,4),'open');
  for(let i=0;i<6;i++) add(VO[7].t[2]+i*0.30,'blip',i%4);
  add(w(8,3),'zap',0);
  for(let i=0;i<4;i++) add(VO[9].t[3]+i*0.34,'tag',i%3);
  for(let i=0;i<3;i++) add(VO[10].t[2]+i*0.45,'note',i%3);
  add(w(11,4),'crack');
  add(w(12,3),'mos');
  add(w(13,4),'bass');
  add(w(14,4),'snap');
  add(w(15,3),'crumble');
  add(BEAT.END.sc+0.3,'bass');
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
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.16));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.20));
    const NOTE=(s,y)=>px(s,376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    const CARD=(x,y,w,h)=>{ rect(x,y,w,h,H.rgba(H.mix(P.ink,P.bone,0.04),0.97));
      linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.66),1); };

    /* ============ UNEVEN -- the marks are not evenly spaced ======== */
    if(T>=BEAT.UNEVEN.sc&&T<BEAT.CUT.sc){
      HEAD('THE MARKS ARE UNEVEN');
      const a=H.clamp(mp(VO[1].t[3],VO[1].z));   /* the comparison     */
      const b=H.clamp(mp(VO[2].t[2],VO[2].z));   /* the distances drop */
      evenrule({k:0.9,y:120});
      px('EVENLY SPACED',56,96,14,CYAN,null,'"Silkscreen"');
      rule({k:1,off:0});
      /* one marker running along both, drifting apart as it goes */
      if(a>0.02){
        const u=H.clamp(a);
        const xe=Math.round(RX+u*RW), xl=Math.round(posOf(Math.pow(10,u)));
        linePix([[xe,112],[xe,128]],CYAN,2);
        linePix([[xl,RY-10],[xl,RY+4]],GOLD,2);
        linePix([[xe,128],[xl,RY-10]],H.rgba(H.mix(P.bone,P.ink,0.72),0.7),1);
      }
      if(b>0.05){
        eqscale({k:b});
        for(const v of [2,4,8]){
          const on=H.clamp(b*2-Math.log10(v));
          if(on<0.05) continue;
          const x=Math.round(posOf(v));
          const y2=EQY+EQH;
          linePix([[x,RY+2*SH+28],[x,RY+2*SH+28+(y2-RY-2*SH-28)*on]],
                  H.rgba(H.mix(P.cyan,P.ink,0.26),0.8),1);
        }
        px('EACH MARK SITS AT ITS LOGARITHM',56,320,14,CYAN,null,'"Silkscreen"');
      }
      gaps({k:1,on:a});
      if(a>0.12) px('EACH GAP, MARK TO MARK',56,338,14,FAINT,null,'"Silkscreen"');
      NOTE('NO GEARS, NO DIGITS, NO STATE',560);
    }

    /* ============ CUT -- three lengths cut off and counted ========= */
    if(T>=BEAT.CUT.sc&&T<BEAT.ADD.sc){
      HEAD('CUT THE LENGTHS OFF');
      const VS=[2,4,8], RDS=[RD2,RD4,RD8];
      const a=H.clamp(mp(VO[3].t[4],VO[3].z));   /* two -> 301         */
      const b=H.clamp(mp(VO[4].t[2],VO[4].z));   /* four, then eight   */
      const prog=a/3+b*2/3;                      /* 0..1 over three    */
      const cur=Math.min(2,Math.floor(prog*3));
      rule({k:1,off:0,cur:posOf(VS[cur])});
      eqscale({k:1,at:RDS[cur]});
      /* the reading travels from the runner down onto the equal spaces */
      linePix([[Math.round(posOf(VS[cur])),RY+2*SH+26],
               [Math.round(eqOf(RDS[cur])),EQY-8]],CYAN,1);
      for(let i=0;i<3;i++){
        const on=H.clamp(prog*3-i);
        if(on<0.04) continue;
        const y=348+i*40;
        bar({x0:RX,x1:RX+(posOf(VS[i])-RX)*on,y:y,h:9,
             col:H.rgba(H.mix(P.cyan,P.ink,0.26),0.92)});
        if(on>0.9){
          const s=''+RDS[i];
          px(s,Math.round(posOf(VS[i]))+10,y-2,14,CYAN,null,'"Silkscreen"');
        }
      }
      if(prog>0.1) px('THE DISTANCE IS THE QUANTITY',56,490,14,FAINT,null,'"Silkscreen"');
      NOTE('THE MANUAL READS THESE OFF ITSELF',560);
    }

    /* ============ ADD -- laid end to end ========================== */
    if(T>=BEAT.ADD.sc&&T<BEAT.SLIDE.sc){
      HEAD('LAY THEM END TO END');
      const a=H.clamp(mp(VO[5].t[2],VO[5].z));   /* the join arrives   */
      const b=H.clamp(mp(VO[6].t[2],VO[6].z));   /* carried back up    */
      const L1=posOf(2)-RX, L2=posOf(4)-RX;
      rule({k:1,off:0,cur:b>0.25?posOf(8):undefined});
      eqscale({k:0.8,at:b>0.25?RD8:undefined});
      bar({x0:RX,x1:RX+L1,y:356,h:9,col:CYAN});
      px(''+RD2,RX+6,336,14,CYAN,null,'"Silkscreen"');
      const from=RX, to=RX+L1;
      const x0=from+(to-from)*H.clamp(a*1.2);
      bar({x0:x0,x1:x0+L2,y:406,h:9,col:GOLD});
      px(''+RD4,Math.round(x0)+6,386,14,GOLD,null,'"Silkscreen"');
      if(a>0.95){
        bar({x0:RX,x1:RX+L1+L2,y:452,h:5,col:H.rgba(H.mix(P.bone,P.ink,0.72),0.9)});
        px(''+RD8,RX+6,460,14,FAINT,null,'"Silkscreen"');
      }
      if(b>0.25){
        const x=Math.round(posOf(8));
        linePix([[x,450],[x,RY+2*SH+26]],GOLD,2);
        px('TWO TIMES FOUR IS EIGHT',56,500,14,GOLD,null,'"Silkscreen"');
      }
      NOTE('ONE LENGTH AGAINST ANOTHER',560);
    }

    /* ============ SLIDE -- the machine does the carrying =========== */
    if(T>=BEAT.SLIDE.sc&&T<BEAT.GRAIN.sc){
      HEAD('THE SLIDE DOES IT');
      const a=H.clamp(mp(VO[7].t[3],VO[7].z));
      const off=posOf(2)-RX;
      const m=1+a*4;                              /* the runner travels */
      const cx2=posOf(m)+off;
      rule({k:1,off:off,cur:cx2});
      const p=2*Math.max(1,Math.round(m));
      px('TWO TIMES',56,262,14,FAINT,null,'"Silkscreen"');
      px(''+Math.max(1,Math.round(m)),56,284,32,CYAN,null,'"Silkscreen"');
      px('IS',112,296,14,FAINT,null,'"Silkscreen"');
      px(''+p,150,284,32,GOLD,null,'"Silkscreen"');
      px('UNDER THE POINTER',56,336,14,FAINT,null,'"Silkscreen"');
      px('THE SLIDE HOLDS THE FIRST LENGTH',56,358,14,CYAN,null,'"Silkscreen"');
      /* every product of two, arriving where the rule puts it */
      for(let mm=1;mm<=5;mm++){
        if(m<mm-0.02) continue;
        const x=Math.round(posOf(mm)+off), s2=''+(2*mm);
        linePix([[x,404],[x,418]],H.rgba(H.mix(P.gold,P.ink,0.16),0.8),1);
        px(s2,ctr(s2,x),424,14,GOLD,null,'"Silkscreen"');
      }
      if(a>0.2) px('EVERY PRODUCT OF TWO, AT ONCE',56,460,14,FAINT,null,'"Silkscreen"');
      NOTE('NOTHING IS CARRIED BY HAND NOW',560);
    }

    /* ============ GRAIN -- how fine a length can be read =========== */
    if(T>=BEAT.GRAIN.sc&&T<BEAT.POINT.sc){
      HEAD('HOW FINE CAN YOU READ');
      const a=H.clamp(mp(VO[8].t[3],VO[8].z));    /* magnify           */
      const b=H.clamp(mp(VO[9].t[3],VO[9].z));    /* ten inches halved */
      const c=H.clamp(mp(VO[10].t[2],VO[10].z));  /* three figures     */
      const ka=(1-H.clamp(b*2))*a, kb=(1-H.clamp(c*2))*b;
      if(ka>0.03){
        rule({k:ka*0.42,off:0,lab:false});
        /* the gap that is being blown up, and the frustum down to it */
        const gx0=Math.round(posOf(2)), gx1=Math.round(posOf(2.1));
        linePix([[gx0,RY-4],[gx1,RY-4],[gx1,RY+2*SH+4],[gx0,RY+2*SH+4],[gx0,RY-4]],
                H.rgba(H.mix(P.gold,P.ink,0.16),ka),1);
        linePix([[gx0,RY+2*SH+6],[MGX,MGY+8]],H.rgba(H.mix(P.gold,P.ink,0.16),ka*0.6),1);
        linePix([[gx1,RY+2*SH+6],[MGX+MGW,MGY+8]],H.rgba(H.mix(P.gold,P.ink,0.16),ka*0.6),1);
        magnify({k:ka,n:Math.max(1,Math.round(1+a*9)),eye:0.5});
        px('ONE GAP, MAGNIFIED',56,352,14,FAINT,null,'"Silkscreen"');
        px('THE EYE STOPS HERE',56,374,14,RED,null,'"Silkscreen"');
      }
      if(kb>0.03){
        const n=Math.round(1+b*9);
        for(let i=0;i<n;i++){
          const w=Math.round(RW/Math.pow(2,i));
          rect(Math.round(RX+(RW-w)/2),226+i*12,Math.max(2,w),5,H.rgba(H.mix(P.cyan,P.ink,0.26),kb*0.9));
        }
        px(LEN_IN+' INCHES',56,206,14,H.rgba(H.mix(P.cyan,P.ink,0.26),kb),null,'"Silkscreen"');
        if(b>0.8){
          px('ONE PART IN A THOUSAND',56,352,14,H.rgba(H.mix(P.cyan,P.ink,0.26),kb),null,'"Silkscreen"');
        }
      }
      if(c>0.03){
        figures({k:1,got:c,cross:c>0.75});
        if(c>0.5) px('THREE FIGURES',56,452,14,FAINT,null,'"Silkscreen"');
        if(c>0.8) px('THE FOURTH IS NOT THERE',56,474,14,RED,null,'"Silkscreen"');
      }
      NOTE('K AND E, 1915: THREE FIGURES',560);
    }

    /* ============ POINT -- the rule does not move ================== */
    if(T>=BEAT.POINT.sc&&T<BEAT.ESTIMATE.sc){
      HEAD('NO DECIMAL POINT');
      const a=H.clamp(mp(VO[11].t[2],VO[11].z));
      rule({k:1,off:0,cur:posOf(1.751)});         /* FIXED.  It does not move */
      px('ONE POSITION',56,246,14,FAINT,null,'"Silkscreen"');
      px('IT DOES NOT MOVE',56,268,14,FAINT,null,'"Silkscreen"');
      const k1=H.clamp(a*2.4), k2=H.clamp(a*2.4-1.1);
      if(k1>0.03) px(SAME[1],56,340,32,H.rgba(H.mix(P.gold,P.ink,0.16),k1),null,'"Silkscreen"');
      if(k2>0.03) px(SAME[0],56,400,32,H.rgba(H.mix(P.gold,P.ink,0.16),k2),null,'"Silkscreen"');
      if(k2>0.6) px('THE SAME FIGURES, IN ORDER',56,456,14,RED,null,'"Silkscreen"');
      NOTE('THE RULE WILL NOT TELL YOU WHICH',560);
    }

    /* ============ ESTIMATE -- the bracket comes first ============== */
    if(T>=BEAT.ESTIMATE.sc&&T<BEAT.APOLLO.sc){
      HEAD('KNOW THE SIZE FIRST');
      const a=H.clamp(mp(VO[12].t[2],VO[12].z));  /* the bracket       */
      const b=H.clamp(mp(VO[13].t[3],VO[13].z));  /* the half lifted   */
      /* a scale of magnitudes, drawn BEFORE anything is read */
      const MY=300, DEC=['1','10','100','1000'];
      linePix([[RX,MY],[RX+RW,MY]],dim(0.52),1);
      for(let i=0;i<4;i++){
        const x=Math.round(RX+i*RW/3);
        linePix([[x,MY],[x,MY-10]],dim(0.60),1);
        px(DEC[i],ctr(DEC[i],x),MY+8,14,FAINT,null,'"Silkscreen"');
      }
      if(a>0.04){
        const bx0=Math.round(RX+RW/3), bx1=Math.round(RX+RW/3+(RW/3)*H.clamp(a*1.4));
        linePix([[bx0,MY-28],[bx0,MY-12],[bx1,MY-12],[bx1,MY-28]],GOLD,2);
        px('ABOUT THIS BIG',bx0,MY-48,14,GOLD,null,'"Silkscreen"');
      }
      if(a>0.85){
        figures({k:1,got:1,cross:false});
        px(SAME[1],56,452,32,GOLD,null,'"Silkscreen"');
      }
      if(b>0.3){
        rule({k:0.55*(1-H.clamp(b*1.6-0.3)),off:0,lab:false});
        px('HALF THE INSTRUMENT',56,500,14,RED,null,'"Silkscreen"');
        if(b>0.7) px('LIVED IN YOUR HEAD',56,522,14,RED,null,'"Silkscreen"');
      } else rule({k:0.55,off:0,lab:false});
      NOTE('THE MANUAL ASKS FOR IT FIRST',560);
    }

    /* ============ APOLLO -- five inches, for routine work ========== */
    if(T>=BEAT.APOLLO.sc&&T<BEAT.END.sc){
      HEAD('FIVE INCHES, APOLLO');
      const a=H.clamp(mp(VO[14].t[2],VO[14].z));  /* the shrink        */
      const b=H.clamp(mp(VO[15].t[2],VO[15].z));  /* the two gaps      */
      tworule({k:0.5,shrink:0,y:250});
      px(LEN_IN+' INCHES',56,210,14,FAINT,null,'"Silkscreen"');
      const w=tworule({k:1,shrink:a,y:330});
      px(APOLLO_IN+' INCHES',56,290,14,
         H.rgba(H.mix(P.gold,P.ink,0.16),H.clamp(a*1.6)),null,'"Silkscreen"');
      if(b>0.1){
        const g1=Math.round(RW/20), g2=Math.round(w/10);
        bar({x0:56,x1:56+g1,y:420,h:9,col:H.rgba(H.mix(P.cyan,P.ink,0.26),H.clamp(b*2))});
        bar({x0:56,x1:56+g2,y:450,h:9,col:H.rgba(H.mix(P.gold,P.ink,0.16),H.clamp(b*2-0.4))});
        if(b>0.5) px('ONE DIVISION, EACH RULE',56,484,14,FAINT,null,'"Silkscreen"');
      }
      if(a>0.6) px('CARRIED FOR ROUTINE WORK',56,520,14,FAINT,null,'"Silkscreen"');
      NOTE('THE COMPUTERS DID THE NAVIGATION',584);
    }

    /* ============ END ============================================= */
    if(T>=BEAT.END.sc){
      rule({k:0.75,off:0,cur:posOf(8),dy:90});
      bar({x0:RX,x1:posOf(8),y:340,h:5,col:H.rgba(H.mix(P.bone,P.ink,0.72),0.9)});
      figures({k:1,got:1,cross:true});
      CARD(56,86,316,110);
      const BL=['TWO STICKS, NO DIGITS',
                'THE MARKS ARE LOGARITHMS',
                'THREE FIGURES, NO FOURTH',
                'YOU BRING THE SIZE YOURSELF'];
      BL.forEach((s,i)=>{ const kk=H.clamp(mp(BEAT.END.sc+0.5+i*0.8,BEAT.END.sc+1.1+i*0.8));
        if(kk>0.02) px('· '+s,66,96+i*26,14,H.rgba(H.mix(P.bone,P.ink,0.36),kk),null,'"Silkscreen"'); });
      px('AND A PLACE THAT STAYS EMPTY',56,460,14,RED,null,'"Silkscreen"');
      NOTE('THE HALF THAT WAS NOT MANUFACTURED',560);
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
