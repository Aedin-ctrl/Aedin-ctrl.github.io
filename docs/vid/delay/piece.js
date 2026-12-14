/* =====================================================================
   #084  delay -- CAN A MOON MEASURE THE SPEED OF LIGHT?
                                                   (HOW WOULD YOU KNOW)

   THE ARGUMENT
     Io drops into Jupiter's shadow and comes out again every ~42.5 h.
     That is a repeating event nobody had to build, so the comings-out
     can be put on a schedule and the schedule checked. Across a year
     they stop matching: late while the Earth draws away from Jupiter,
     early while it comes back. Either the moon's period depends on
     where the observer stands, which is absurd, or the light is
     spending time crossing the extra distance. One revolution cannot
     settle it -- in 42.5 h the Earth-Jupiter distance changes by at
     least 210 Earth diameters, and at one second per Earth diameter a
     revolution would slip 3.5 minutes, which nobody saw. So the effect
     has to be ACCUMULATED: forty revolutions on one side of the orbit
     against forty on the other. Accumulated, the drift builds across
     the year and then unwinds -- the signature of a distance, not of a
     wrong period, because a moon genuinely running slow never comes
     back. It can therefore be predicted, and it was: told to the
     Academy from the beginning of September, the emergence of 9
     November 1676 arrived ten minutes behind what the August
     observations gave. The lateness IS the extra length of the
     sightline, written as a time. He never published a speed. He
     published a light-time for a distance -- twenty-two, for the
     interval that is double the distance from here to the Sun -- and
     one lower bound: light does not need a second to cross an Earth
     diameter. Turning that into a speed needs a length nobody then
     had, and the method is complete without it.

   THE ONLY SOURCE FOR EVERY ROMER NUMBER
     [Anonymous], "A Demonstration concerning the Motion of Light,
     communicated from Paris, in the Journal des Scavans, and here made
     English", Philosophical Transactions 12, No. 136, 25 June 1677,
     pp. 893-894 -- the contemporary English translation of the
     anonymous report in the Journal des Scavans of 7 December 1676.
     The full OCR of the original printed pages was read 2026-12-14;
     the Royal Society's DOI page returned HTTP 403 to automated
     access. The article is six paragraphs long and every figure in it
     is used here:
       "about 42 1/2 hours after, (vid. after one revolution of this
        Satellit,)"
       "the distance between the Earth and Jupiter in both the
        Quadratures varies at least 210 Diameters of the Earth ... if
        for the account of every Diameter of the Earth there were
        required a second of time, the Light would take 3 1/2 minutes
        for each of the intervals GF, KL ... whereas there is not
        observed any sensible difference"
       "forty revolutions observed on the side F, might be sensibly
        shorter, than forty others ... and that in proportion of
        twenty two for the whole interval of H E, which is the double
        of the interval that is from hence to the Sun"
       "the Emersion of the first Satellit observed at Paris the 9th of
        November last at 5 a Clock, 35'. 45''. at Night, 10 minutes
        later than it was to be expected ... Which M. Romer had
        predicted to the said Academy from the beginning of September"
       "for the distance of about 3000 leagues, such as is very near
        the bigness of the Diameter of the Earth, Light needs not one
        second of time"
       "all the observations that have been made in the R. Academy, and
        in the Observatory, for the space of eight years"
     Conditions: telescopic timings of the EMERSIONS of Io at the Paris
     Observatory and the Royal Academy over eight years to 1676,
     against quadrature positions of the Earth. The twenty-two is
     attached explicitly to 2 AU, the diameter of the Earth's orbit --
     not to the Earth-Sun distance.

   COMPUTED HERE
     au = 149 597 870 700 m exactly (IAU 2012 Resolution B2, XXVIII GA,
     adopted 30 August 2012). c = 299 792 458 m/s exactly (SI metre;
     BIPM, read 2026-12-14).
       2 au           = 299 195 741 400 m
       2 au / c       = 998.0096 s = 16 min 38.0 s
       1 au / c       = 499.0048 s =  8 min 19.0 s
       22 min         = 1320 s; 1320 / 998.01 = 1.3226
                      -> his figure is 32.3 % TOO LONG
     Note the direction: too long a light-time means too SLOW an
     implied speed. The piece never speaks a speed, so the trap never
     reaches the screen -- but a card saying "his speed was a third too
     high" would be wrong twice over.
     His floor, checked: an Earth diameter is ~12 742 km, so "not one
     second" implies faster than ~12 700 km/s. The true value is
     299 792 km/s, so the bound is right by a factor of 23.5 -- a true
     statement and a very weak one, which is how the piece uses it.
     His reductio, checked: 210 Earth diameters = 2.676e9 m, which at
     today's c is 8.9 s, not 3.5 minutes. The 3.5 minutes is what would
     follow FROM HIS STATED HYPOTHETICAL of one second per Earth
     diameter (210 s = 3.5 min, exact). The piece reproduces the
     hypothetical and says on screen that it is one.

   WHAT THIS PIECE REFUSES
     1. NO CLOCK FACE, anywhere, in any row. Not a dial, not a pair of
        hands, not an hourglass. #056 gps owns two clock faces whose
        hands separate and #059 longitude owns two on one deck. The
        only timekeeping object here is the moon going dark, and every
        duration is drawn as a LENGTH OF SIGHTLINE.
     2. NOT a speed from Romer. He published none. There is no figure
        in leagues per second anywhere in the article.
     3. NOT that he announced the SIZE of the lateness in advance. The
        text says the emergence came ten minutes late and that he had
        predicted it from the beginning of September. Whether the
        amount was named in advance is not in the text.
     4. NOT a unit on the twenty-two. The printed sentence reads "in
        proportion of twenty two for the whole interval of H E" with no
        unit; every surrounding quantity is in minutes and every later
        reading takes it as minutes, which is what the narrator says.
        The French original was not obtained.
     5. NO Huygens. He is the one who turned this into a speed, and he
        is outside this piece entirely rather than half-told.
     6. NOT a flash, a baseline or a timer in the picture. The folk
        answer is refuted by the drawing, which contains none of them.
   ===================================================================== */
const PIECE={ no:84, slug:'delay', tags:['SPACE','PHYSICS'],
  strand:'HOW WOULD YOU KNOW',
  verbatim:[0],
  myth:"no flash, no timer",
  title:"can a moon measure the speed of light",
  blurb:"Nobody timed a flash. A moon on a 42-hour schedule ran late while the Earth drew away and early while it came back -- and that lateness is the extra length of the sightline, written as a time." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=97.7, VOHASH="64a0c3d6268d";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.32,w:["Can", "a", "moon", "measure", "the", "speed", "of", "light?"],t:[0.83, 0.94, 0.98, 1.16, 1.48, 1.62, 1.86, 1.95]},
  {b:'MOON',a:4.17,z:8.074,w:["Jupiter", "has", "a", "moon", "that", "drops", "into", "its", "shadow", "and", "comes", "out", "again."],t:[4.19, 4.73, 4.97, 5.05, 5.37, 5.69, 6.09, 6.41, 6.65, 7.17, 7.33, 7.6, 7.76]},
  {b:'MOON',a:8.824,z:12.681,w:["It", "does", "that", "every", "forty", "two", "and", "a", "half", "hours,", "over", "and", "over."],t:[8.824, 9.004, 9.364, 9.794, 10.104, 10.414, 10.724, 11.014, 11.084, 11.444, 11.944, 12.164, 12.324]},
  {b:'DRIFT',a:14.531,z:17.251,w:["Count", "them", "for", "a", "year", "and", "they", "stop", "matching", "the", "schedule."],t:[14.571, 14.971, 15.181, 15.391, 15.461, 15.771, 15.921, 16.121, 16.331, 16.731, 16.901]},
  {b:'DRIFT',a:18.001,z:21.394,w:["They", "run", "late", "while", "we", "draw", "away,", "and", "early", "while", "we", "come", "back."],t:[18.011, 18.321, 18.561, 18.881, 19.281, 19.431, 20.061, 20.101, 20.281, 20.571, 20.861, 20.981, 21.221]},
  {b:'EITHER',a:23.244,z:28.457,w:["Either", "the", "moon", "changes", "its", "habits", "to", "suit", "where", "we", "stand,", "or", "the", "light", "is", "travelling."],t:[23.254, 23.604, 23.784, 24.024, 24.474, 24.624, 25.034, 25.214, 25.644, 25.804, 25.924, 26.569, 27.214, 27.414, 27.744, 28.277]},
  {b:'SMALL',a:30.307,z:33.943,w:["But", "one", "turn", "around", "Jupiter", "is", "nowhere", "near", "enough", "to", "see", "it."],t:[30.307, 30.567, 30.904, 31.24, 31.577, 32.147, 32.287, 32.787, 33.067, 33.517, 33.637, 33.837]},
  {b:'SMALL',a:34.693,z:39.429,w:["In", "one", "turn,", "the", "gap", "to", "Jupiter", "shifts", "by", "more", "than", "two", "hundred", "Earth", "widths."],t:[34.693, 34.923, 35.263, 35.983, 36.183, 36.413, 36.533, 37.033, 37.513, 37.653, 37.923, 38.193, 38.463, 38.733, 39.053]},
  {b:'SMALL',a:40.179,z:45.175,w:["If", "light", "took", "a", "second", "per", "Earth", "width,", "each", "turn", "would", "slip", "three", "and", "a", "half", "minutes."],t:[40.179, 40.339, 40.759, 41.039, 41.119, 41.589, 41.829, 42.249, 42.669, 42.859, 43.059, 43.299, 43.639, 44.209, 44.299, 44.369, 44.699]},
  {b:'STACK',a:47.025,z:50.671,w:["Nothing", "like", "that", "happens.", "So", "he", "stacked", "forty", "turns", "instead", "of", "one."],t:[47.025, 47.515, 47.765, 48.575, 48.585, 48.705, 48.825, 49.215, 49.605, 50.145, 50.325, 50.445]},
  {b:'STACK',a:51.421,z:56.827,w:["Stacked,", "the", "drift", "is", "unmistakable.", "It", "builds", "all", "year,", "then", "unwinds."],t:[51.561, 52.241, 52.941, 52.971, 53.231, 54.581, 54.751, 55.301, 55.511, 55.851, 56.191]},
  {b:'STACK',a:57.577,z:61.268,w:["That", "shape", "is", "a", "distance.", "A", "moon", "running", "slow", "would", "never", "come", "back."],t:[57.577, 57.927, 58.357, 58.557, 58.617, 59.337, 59.387, 59.617, 60.027, 60.247, 60.547, 61.067, 61.077]},
  {b:'PREDICT',a:63.118,z:67.037,w:["In", "September", "he", "told", "the", "Academy", "an", "eclipse", "that", "autumn", "would", "come", "late."],t:[63.118, 63.248, 63.998, 64.128, 64.418, 64.598, 65.118, 65.238, 65.648, 65.888, 66.238, 66.538, 66.778]},
  {b:'PREDICT',a:67.787,z:69.739,w:["It", "did.", "By", "about", "ten", "minutes."],t:[67.787, 67.917, 68.417, 68.577, 68.882, 69.187]},
  {b:'NOSPEED',a:71.589,z:75.057,w:["He", "never", "published", "a", "speed.", "He", "published", "a", "lateness", "for", "a", "length."],t:[71.589, 71.709, 72.029, 72.599, 72.669, 73.209, 73.329, 73.879, 73.939, 74.599, 74.659, 74.829]},
  {b:'NOSPEED',a:75.807,z:79.557,w:["About", "twenty", "two", "minutes,", "for", "the", "span", "right", "across", "our", "orbit."],t:[75.807, 76.124, 76.44, 76.757, 77.407, 77.717, 78.017, 78.487, 78.797, 79.107, 79.267]},
  {b:'FLOOR',a:81.407,z:84.924,w:["He", "did", "set", "a", "floor.", "Light", "does", "not", "need", "a", "second", "to", "cross", "the", "Earth."],t:[81.407, 81.597, 81.757, 81.967, 82.037, 82.627, 82.927, 83.167, 83.347, 83.647, 83.837, 84.067, 84.127, 84.447, 84.607]},
  {b:'END',a:86.774,z:93.081,w:["Today", "that", "same", "span", "takes", "sixteen", "minutes", "and", "thirty", "eight", "seconds.", "A", "third", "shorter,", "same", "method."],t:[86.804, 87.194, 87.444, 87.744, 88.044, 88.454, 88.864, 89.404, 89.771, 90.137, 90.504, 91.334, 91.404, 91.754, 92.384, 92.664]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.32},
  MOON:{sc:3.77,a:4.17,z:12.681},
  DRIFT:{sc:14.13,a:14.531,z:21.394},
  EITHER:{sc:22.84,a:23.244,z:28.457},
  SMALL:{sc:29.91,a:30.307,z:45.175},
  STACK:{sc:46.62,a:47.025,z:61.268},
  PREDICT:{sc:62.72,a:63.118,z:69.739},
  NOSPEED:{sc:71.19,a:71.589,z:79.557},
  FLOOR:{sc:81.01,a:81.407,z:84.924},
  END:{sc:86.37,a:86.774,z:93.081},
};
const SENT={
  HOOK:[0],
  MOON:[1,2],
  DRIFT:[3,4],
  EITHER:[5],
  SMALL:[6,7,8],
  STACK:[9,10,11],
  PREDICT:[12,13],
  NOSPEED:[14,15],
  FLOOR:[16],
  END:[17],
};
/* ===== every figure, and nothing that is not in the 1677 article =====
   The only numbers Romer published are PERIOD, EDIAM, HYPO_MIN, NREV,
   ROMER_MIN, LATE_MIN, YEARS and the floor. The modern comparison is
   computed here from two exact constants. He published NO SPEED, so
   none is computed, drawn or spoken -- see _head.js, refusal 2. */
const PERIOD=42.5;             /* hours, "about 42 1/2"               */
const EDIAM=210;               /* Earth diameters per revolution      */
const HYPO_S=EDIAM*1;          /* his hypothetical: 1 s each = 210 s  */
const HYPO_MIN=HYPO_S/60;      /* = 3.5 min, his arithmetic exactly   */
const NREV=40;
const ROMER_MIN=22;            /* for the whole interval H E = 2 au   */
const LATE_MIN=10;
const YEARS=8;
const AU_M=149597870700;         /* m, IAU 2012 B2, exact               */
const C_MS=299792458;             /* m/s, SI metre, exact                */
const T2AU=2*AU_M/C_MS;             /* 998.0096 s                          */
const MOD_M=Math.floor(T2AU/60), MOD_S=T2AU-MOD_M*60;   /* 16, 38.0   */
const OVER=(ROMER_MIN*60)/T2AU;                          /* 1.3226    */
const EARTH_KM=12742;          /* mean diameter                       */
const FLOOR_KMS=EARTH_KM;      /* "not one second" -> faster than this*/
const FLOORX=(C_MS/1000)/FLOOR_KMS;                         /* 23.5      */

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* --- self-check -------------------------------------------------- */
(()=>{ const bad=[];
  if(Math.abs(T2AU-998.01)>0.05)      bad.push('the modern light-time moved');
  if(MOD_M!==16||Math.abs(MOD_S-38.0)>0.1) bad.push('sixteen thirty-eight does not reproduce');
  if(Math.abs(HYPO_MIN-3.5)>0.001)    bad.push('his hypothetical is not three and a half minutes');
  if(!(OVER>1.30&&OVER<1.35))         bad.push('a third too long is not a third');
  if(!(ROMER_MIN*60>T2AU))            bad.push('his figure is not the LONGER one');
  if(!(FLOORX>20))                    bad.push('his floor is not comfortably true');
  if(bad.length) console.error('#084 self-check: '+bad.join(' | '));
})();

/* ===== THE ONE PICTURE ===============================================
   The Earth's loop, Jupiter off it, and the single line between them.
   Drawn in row 1 and never replaced. Every duration in this piece is a
   LENGTH ALONG THAT LINE. There is no clock face anywhere -- see
   _head.js, refusal 1. */
const SUNX=112, SUNY=402, RX=70, RY=38;
const JX=336, JY=152, JR=15;
const ex=(th)=>SUNX+RX*Math.cos(th);
const ey=(th)=>SUNY+RY*Math.sin(th);
const DIST=(th)=>Math.hypot(JX-ex(th),JY-ey(th));
/* the far and near points of the loop, found once */
const TH_FAR=(()=>{ let b=0,v=-1; for(let i=0;i<720;i++){ const t=i*Math.PI/360;
  if(DIST(t)>v){v=DIST(t);b=t;} } return b; })();
const TH_NEAR=TH_FAR+Math.PI;
const DMAX=DIST(TH_FAR), DMIN=DIST(TH_NEAR);
const swell=(th)=>(DIST(th)-DMIN)/(DMAX-DMIN);     /* 0 near, 1 far   */

function orbit(k){
  const pts=[]; for(let i=0;i<=72;i++){ const t=i*Math.PI/36; pts.push([Math.round(ex(t)),Math.round(ey(t))]); }
  linePix(pts,H.rgba(H.mix(P.bone,P.ink,0.62),k),1);
  rect(SUNX-4,SUNY-4,8,8,H.rgba(H.mix(P.gold,P.ink,0.20),k));
}
function earth(th,k,r){
  const x=Math.round(ex(th)), y=Math.round(ey(th)), rr=r||5;
  rect(x-rr,y-rr,rr*2,rr*2,H.rgba(H.mix(P.cyan,P.ink,0.26),k));
  return [x,y];
}
function jup(k){
  for(let dy=-JR;dy<=JR;dy+=2){
    const w=Math.round(Math.sqrt(Math.max(0,JR*JR-dy*dy)));
    rect(JX-w,JY+dy,w*2,2,H.rgba(H.mix(P.bone,P.ink,0.40+0.10*Math.abs(dy)/JR),k));
  }
  /* two bands, so it is a planet and not a dot */
  rect(JX-JR+3,JY-5,JR*2-6,2,H.rgba(H.mix(P.bone,P.ink,0.22),k));
  rect(JX-JR+4,JY+4,JR*2-8,2,H.rgba(H.mix(P.bone,P.ink,0.22),k));
}
/* the shadow cone, pointing straight away from the Sun */
function cone(k,len){
  const dx=JX-SUNX, dy=JY-SUNY, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L;
  const nx=-uy, ny=ux, D=len||58;
  const a=[JX+nx*JR,JY+ny*JR], b=[JX-nx*JR,JY-ny*JR];
  const c=[JX+ux*D+nx*JR*0.30,JY+uy*D+ny*JR*0.30];
  const d=[JX+ux*D-nx*JR*0.30,JY+uy*D-ny*JR*0.30];
  for(let i=0;i<10;i++){ const f=i/10;
    linePix([[Math.round(H.lerp(a[0],c[0],f)),Math.round(H.lerp(a[1],c[1],f))],
             [Math.round(H.lerp(b[0],d[0],f)),Math.round(H.lerp(b[1],d[1],f))]],
            H.rgba(H.mix(P.ink,P.bone,0.05),k*0.9),1);
  }
  linePix([a.map(Math.round),c.map(Math.round)],H.rgba(H.mix(P.bone,P.ink,0.72),k),1);
  linePix([b.map(Math.round),d.map(Math.round)],H.rgba(H.mix(P.bone,P.ink,0.72),k),1);
  return {ux,uy,nx,ny};
}
/* the moon on its own small circuit, and whether it is in the dark */
const MOONR=38;
function moon(ph,k){
  const a=ph*Math.PI*2;
  const x=Math.round(JX+MOONR*Math.cos(a)), y=Math.round(JY+MOONR*0.42*Math.sin(a));
  const dx=JX-SUNX, dy=JY-SUNY, L=Math.hypot(dx,dy);
  const along=((x-JX)*dx+(y-JY)*dy)/L;
  const off=Math.abs((x-JX)*(-dy/L)+(y-JY)*(dx/L));
  const dark=along>0&&off<JR;
  rect(x-3,y-3,6,6,H.rgba(H.mix(dark?P.ink:P.cyan,dark?P.bone:P.ink,dark?0.14:0.26),k));
  return {x,y,dark};
}

/* ===== THE SIGHTLINE, which is where every duration is drawn =========
   One call draws the line from the Earth at angle th to Jupiter. Marks
   are the emergences, laid along it at a fixed spacing, so a longer
   line simply carries more of them: the count IS the light-time. */
const MARKSP=13;
function sight(th,k,o){
  o=o||{};
  const [x0,y0]=[ex(th),ey(th)];
  const L=Math.hypot(JX-x0,JY-y0), ux=(JX-x0)/L, uy=(JY-y0)/L;
  linePix([[Math.round(x0),Math.round(y0)],[Math.round(JX),Math.round(JY)]],
          H.rgba(H.mix(P.bone,P.ink,0.52),k),1);
  if(o.marks){
    const n=Math.floor(L/MARKSP)*H.clamp(o.marks);
    for(let i=1;i<=n;i++){
      const d=i*MARKSP, x=x0+ux*d, y=y0+uy*d;
      rect(Math.round(x-uy*3),Math.round(y+ux*3-1),1,1,'#0000');
      linePix([[Math.round(x-(-uy)*4),Math.round(y-ux*4)],
               [Math.round(x+(-uy)*4),Math.round(y+ux*4)]],
              H.rgba(H.mix(P.cyan,P.ink,0.30),k*0.95),1);
    }
  }
  return {x0,y0,L,ux,uy};
}
/* a piece of that same line, standing on its own: a duration as length */
function span(x0,y0,ux,uy,len,col,k){
  linePix([[Math.round(x0),Math.round(y0)],
           [Math.round(x0+ux*len),Math.round(y0+uy*len)]],col,3);
  const nx=-uy, ny=ux;
  linePix([[Math.round(x0-nx*4),Math.round(y0-ny*4)],
           [Math.round(x0+nx*4),Math.round(y0+ny*4)]],col,2);
  linePix([[Math.round(x0+ux*len-nx*4),Math.round(y0+uy*len-ny*4)],
           [Math.round(x0+ux*len+nx*4),Math.round(y0+uy*len+ny*4)]],col,2);
}

/* ===== THE TWO ACCOUNTS, drawn round the same loop ===================
   `swelling` offsets the orbit outward by the light-time: it grows and
   then CLOSES, because the distance comes back. `running` offsets it by
   an amount that only accumulates: a moon with a genuinely wrong period
   never comes back. Row 12 is the difference between these two curves
   and it cannot be drawn with one of them missing. */
const LOOP={cx:SUNX,cy:SUNY,sc:1};
const lx=(t)=>LOOP.cx+(ex(t)-SUNX)*LOOP.sc;
const ly=(t)=>LOOP.cy+(ey(t)-SUNY)*LOOP.sc;
function loopRing(k){
  const pts=[]; for(let i=0;i<=72;i++){ const t=i*Math.PI/36;
    pts.push([Math.round(lx(t)),Math.round(ly(t))]); }
  linePix(pts,H.rgba(H.mix(P.bone,P.ink,0.62),k),1);
  rect(Math.round(LOOP.cx)-4,Math.round(LOOP.cy)-4,8,8,H.rgba(H.mix(P.gold,P.ink,0.20),k));
}
function curves(o){
  const k=o.k===undefined?1:o.k, prog=H.clamp(o.prog||0), AMP=o.amp||22;
  const n=Math.max(2,Math.round(72*prog));
  const sw=[], ru=[];
  for(let i=0;i<=n;i++){
    const f=i/72, t=TH_NEAR+f*Math.PI*2;
    const nxv=Math.cos(t), nyv=Math.sin(t);
    const s=swell(t)*AMP;
    sw.push([Math.round(lx(t)+nxv*s),Math.round(ly(t)+nyv*s*0.7)]);
    if(o.rival) ru.push([Math.round(lx(t)+nxv*f*AMP*1.9),
                         Math.round(ly(t)+nyv*f*AMP*1.35)]);
  }
  if(o.rival&&ru.length>1) linePix(ru,H.rgba(H.mix(P.red,P.ink,0.20),k),2);
  if(sw.length>1) linePix(sw,H.rgba(H.mix(P.cyan,P.ink,0.26),k),2);
  if(o.mark!==undefined){ const t=TH_NEAR+H.clamp(o.mark)*Math.PI*2;
    rect(Math.round(lx(t))-5,Math.round(ly(t))-5,10,10,H.rgba(H.mix(P.cyan,P.ink,0.26),k)); }
}

/* the cold open's own place */
const Q={open:{cx:216,cy:400,ground:468}};

/* ===== the cold open: the loop, Jupiter, and the line between them.
   The gag is the line stretching while the marks slide along it. ==== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.MOON.sc-0.35)));
  const sx=116, sy=440, jx=330, jy=250, r=46;
  const pts=[]; for(let i=0;i<=48;i++){ const t=i*Math.PI/24;
    pts.push([Math.round(sx+r*Math.cos(t)),Math.round(sy+r*0.52*Math.sin(t))]); }
  linePix(pts,H.rgba(H.mix(P.bone,P.ink,0.60),k),1);
  rect(sx-4,sy-4,8,8,H.rgba(H.mix(P.gold,P.ink,0.20),k));
  for(let dy=-11;dy<=11;dy+=2){
    const w=Math.round(Math.sqrt(Math.max(0,121-dy*dy)));
    rect(jx-w,jy+dy,w*2,2,H.rgba(H.mix(P.bone,P.ink,0.44),k));
  }
  const t=Math.PI*(1.0-g);           /* the Earth creeping round      */
  const px0=sx+r*Math.cos(t), py0=sy+r*0.52*Math.sin(t);
  const L=Math.hypot(jx-px0,jy-py0), ux=(jx-px0)/L, uy=(jy-py0)/L;
  linePix([[Math.round(px0),Math.round(py0)],[jx,jy]],
          H.rgba(H.mix(P.bone,P.ink,0.50),k),1);
  for(let d=14;d<L-12;d+=13)
    linePix([[Math.round(px0+ux*d+uy*4),Math.round(py0+uy*d-ux*4)],
             [Math.round(px0+ux*d-uy*4),Math.round(py0+uy*d+ux*4)]],
            H.rgba(H.mix(P.cyan,P.ink,0.30),k*0.9),1);
  rect(Math.round(px0)-4,Math.round(py0)-4,8,8,H.rgba(H.mix(P.cyan,P.ink,0.26),k));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the mark that arrives late, and at the two
   spans laid on the same line. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[13].t[2]-0.25).toFixed(3), t1:+(VO[13].t[2]+1.30).toFixed(3),
          a:[300,430], b:[250,300], r:PARK});
  A.push({t0:+(VO[15].t[3]-0.25).toFixed(3), t1:+(VO[15].t[3]+1.30).toFixed(3),
          a:[300,400], b:[240,330], r:PARK});
  return A; })();

const CAPS=[['A SHADOW, ON SCHEDULE.',1,6],
            ['IT REPEATS, AND REPEATS.',2,6],
            ['THE SCHEDULE SLIPS.',3,6],
            ['LATE GOING OUT, EARLY BACK.',4,6],
            ['OR IT IS A DISTANCE.',5,8],
            ['ONE TURN SHOWS NOTHING.',6,6],
            ['THE GAP MOVES A LOT.',7,6],
            ['HIS TEST, AND IT FAILED.',8,8],
            ['SO STACK FORTY OF THEM.',9,6],
            ['IT BUILDS, THEN UNWINDS.',10,6],
            ['IT WOULD NOT COME BACK.',11,6],
            ['TOLD IN ADVANCE.',12,8],
            ['AND IT ARRIVED LATE.',13,2],
            ['A TIME FOR A DISTANCE.',14,6],
            ['A LENGTH, WRITTEN AS TIME.',15,5],
            ['A TRUE FLOOR, A WEAK ONE.',16,5],
            ['TOO LONG, AND STILL RIGHT.',17,8]];
const BOOSTS=[[1,6,1.56,0.42],[2,6,1.52,0.38],[3,6,1.58,0.44],
              [4,6,1.60,0.46],[5,8,1.54,0.40],[6,6,1.56,0.42],
              [7,6,1.52,0.38],[8,8,1.60,0.46],[9,6,1.58,0.44],
              [10,6,1.54,0.40],[11,6,1.56,0.42],[12,8,1.52,0.38],
              [13,2,1.60,0.46],[14,6,1.58,0.44],[15,5,1.54,0.40],
              [16,5,1.56,0.42],[17,8,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.MOON.sc    ? 'A SCHEDULE NOBODY BUILT'
  : T<BEAT.DRIFT.sc   ? 'IT GOES DARK, ON TIME'
  : T<BEAT.EITHER.sc  ? 'OFF THE SCHEDULE'
  : T<BEAT.SMALL.sc   ? 'TWO EXPLANATIONS'
  : T<BEAT.STACK.sc   ? 'TOO SMALL TO SEE'
  : T<BEAT.PREDICT.sc ? 'FORTY AT A TIME'
  : T<BEAT.NOSPEED.sc ? 'AND THEN IT HAPPENED'
  : T<BEAT.FLOOR.sc   ? 'WHAT HE PUBLISHED'
  : T<BEAT.END.sc     ? 'A FLOOR HE COULD DEFEND'
  :                     'RIGHT METHOD, OLD NUMBER';
const WINNAME='delay';
const MUSIC=[92,[123.47,164.81,185.00,196.00,185.00,164.81,146.83,123.47]];
function SCORE_EVENTS(add,w){
  add(w(1,5),'mos'); add(w(1,11),'open');                      // in and out
  for(let i=0;i<6;i++) add(VO[2].t[3]+i*0.36,'tag',i%3);       // the beat
  for(let i=0;i<8;i++) add(VO[3].t[1]+i*0.30,'blip',i%4);      // counting
  add(w(4,2),'sub'); add(w(4,9),'sub');                        // late, early
  for(let i=0;i<4;i++) add(VO[5].t[2]+i*0.40,'knock');         // two loops
  add(w(6,3),'draw');                                           // the zoom
  for(let i=0;i<10;i++) add(VO[7].t[6]+i*0.22,'click');        // Earth widths
  add(w(8,10),'buzz',0);                                        // the slip
  for(let i=0;i<10;i++) add(VO[9].t[6]+i*0.20,'tag',i%4);      // forty in
  add(w(10,4),'zap'); add(w(10,9),'crumble');                   // builds, unwinds
  add(w(11,6),'crack');                                          // never back
  add(w(12,10),'draw');                                          // the mark ahead
  add(w(13,0),'snap');                                           // it did
  add(w(14,8),'open');                                           // a lateness
  add(w(15,1),'splash');                                         // the span
  add(w(16,9),'zap');                                            // the floor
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
    /* the angle the later beats stand at: the far side, longest line */
    const THL=TH_FAR;

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ MOON -- one event, and it repeats ================== */
    if(T>=BEAT.MOON.sc&&T<BEAT.DRIFT.sc){
      HEAD('AN EVENT NOBODY BUILT');
      orbit(1); jup(1); cone(1);
      const th=TH_NEAR+1.05;
      earth(th,1);
      const b=H.clamp(mp(VO[2].t[1],VO[2].z));
      sight(th,0.8,{marks:b});
      moon((M-BEAT.MOON.sc)/3.0,1);
      if(after(1,5)){ CARD(206,470,176,52);
        px('INTO THE SHADOW',216,476,14,MID,null,'"Silkscreen"');
        px('AND OUT AGAIN',216,498,14,CYAN,null,'"Silkscreen"'); }
      if(b>0.1){ CARD(48,470,146,52);
        px('EACH CIRCUIT',58,476,14,MID,null,'"Silkscreen"');
        px('42.5 HOURS',58,498,14,GOLD,null,'"Silkscreen"'); }
      NOTE('ORBITS AND GAP NOT TO SCALE',582);
    }

    /* ============ DRIFT -- a year of it, and the line changes ======== */
    if(T>=BEAT.DRIFT.sc&&T<BEAT.EITHER.sc){
      HEAD('COUNT THEM FOR A YEAR');
      const f=H.clamp(mp(VO[3].a,VO[4].z));
      const th=TH_NEAR+f*Math.PI*2;
      orbit(1); jup(1); cone(0.5);
      const S=sight(th,1,{marks:1});
      earth(th,1);
      moon((M-BEAT.MOON.sc)/3.0,0.8);
      const n=Math.floor(S.L/MARKSP);
      CARD(206,470,176,74);
      px('MARKS ON THE LINE',216,476,14,MID,null,'"Silkscreen"');
      px(String(n),372,498,14,GOLD,'right','"Silkscreen"');
      const away=DIST(th+0.02)>DIST(th);
      px(away?'DRAWING AWAY':'COMING BACK',216,520,14,
         H.rgba(H.mix(away?P.red:P.cyan,P.ink,0.22),1),null,'"Silkscreen"');
      if(after(4,2)){ CARD(48,470,146,74);
        px('FURTHER OFF',58,476,14,MID,null,'"Silkscreen"');
        px('IT RUNS LATE',58,498,14,RED,null,'"Silkscreen"');
        if(after(4,9)) px('NEARER, EARLY',58,520,14,CYAN,null,'"Silkscreen"'); }
      NOTE('ORBITS AND GAP NOT TO SCALE',582);
    }

    /* ============ EITHER -- the two accounts, side by side =========== */
    if(T>=BEAT.EITHER.sc&&T<BEAT.SMALL.sc){
      HEAD('ONLY TWO ACCOUNTS');
      /* the same loop, drawn larger: this beat is about the loop and
         nothing else happens on the sightline while it runs */
      LOOP.cx=206; LOOP.cy=272; LOOP.sc=1.55;
      loopRing(0.7); jup(0.5);
      const p=H.clamp(mp(VO[5].t[0],VO[5].z));
      curves({k:1,prog:p,rival:true,amp:30,mark:p});
      LOOP.cx=SUNX; LOOP.cy=SUNY; LOOP.sc=1;
      CARD(48,440,160,52);
      px('THE MOON ALTERED',58,446,14,MID,null,'"Silkscreen"');
      px('TO SUIT US',58,468,14,RED,null,'"Silkscreen"');
      if(p>0.35){ CARD(220,440,162,52);
        px('OR THE LINE GREW',230,446,14,MID,null,'"Silkscreen"');
        px('LIGHT CROSSED IT',230,468,14,CYAN,null,'"Silkscreen"'); }
      NOTE('BOTH DRAWN, ONE SURVIVES',582);
    }

    /* ============ SMALL -- below the noise in one revolution ========= */
    if(T>=BEAT.SMALL.sc&&T<BEAT.STACK.sc){
      HEAD('FAR BELOW THE NOISE');
      orbit(0.5); jup(0.6);
      const S=sight(THL,0.55,{marks:1});
      earth(THL,0.8);
      /* row 7: the magnifier, opening over a piece of that same line.
         It sits ABOVE the diagonal, where the line never reaches. */
      const z=H.clamp(mp(VO[6].t[2],VO[6].z));
      if(z>0.02){
        const BX=48, BY=92, BW=224, BH=76;
        const ax=Math.round(S.x0+S.ux*150), ay=Math.round(S.y0+S.uy*150);
        linePix([[ax,ay],[BX+BW-30,BY+BH]],H.rgba(H.mix(P.bone,P.ink,0.72),z*0.8),1);
        linePix([[ax+9,ay-8],[BX+BW-6,BY+BH]],H.rgba(H.mix(P.bone,P.ink,0.72),z*0.8),1);
        CARD(BX,BY,BW,BH);
        const sep=8+170*H.ease.inOut(z), mx=BX+BW/2;
        rect(BX+10,BY+40,BW-20,1,H.rgba(H.mix(P.bone,P.ink,0.52),z));
        for(const sg of [-1,1]) linePix([[Math.round(mx+sg*sep/2),BY+32],
            [Math.round(mx+sg*sep/2),BY+48]],H.rgba(H.mix(P.cyan,P.ink,0.30),z),2);
        px('TWO COMINGS-OUT',BX+10,BY+8,14,MID,null,'"Silkscreen"');
        px('ONE TURN APART',BX+BW-10,BY+56,14,FAINT,'right','"Silkscreen"');
      }
      /* row 8: the change in the line, counted in Earth widths */
      const c=H.clamp(mp(VO[7].t[4],VO[7].z));
      if(c>0.02){
        const UX=192, UY=398, UP=9;
        const shown=Math.floor(c*21);
        for(let i=0;i<shown;i++)
          rect(UX+i*UP,UY,7,7,H.rgba(H.mix(P.cyan,P.ink,0.30),1));
        px('EACH BLOCK IS TEN',UX,UY+16,14,FAINT,null,'"Silkscreen"');
        px(String(Math.round(c*EDIAM))+' ACROSS',372,UY+38,14,GOLD,'right','"Silkscreen"');
      }
      /* row 9: his hypothetical, running away from marks that do not move */
      const d=H.clamp(mp(VO[8].t[3],VO[8].z));
      if(d>0.02){
        const RY2=466;
        rect(56,RY2,300,1,H.rgba(H.mix(P.bone,P.ink,0.52),1));
        for(let i=0;i<6;i++){
          const x=66+i*56;
          linePix([[x,RY2-7],[x,RY2+7]],H.rgba(H.mix(P.cyan,P.ink,0.30),1),2);
          const off=Math.round(d*(i+1)*7);
          linePix([[x+off,RY2+12],[x+off,RY2+24]],H.rgba(H.mix(P.red,P.ink,0.20),d),2);
        }
        CARD(48,500,194,52);
        px('IF A SECOND EACH',58,506,14,MID,null,'"Silkscreen"');
        px('3.5 MIN A TURN',58,528,14,RED,null,'"Silkscreen"');
        CARD(254,500,128,52);
        px('OBSERVED',264,506,14,MID,null,'"Silkscreen"');
        px('NO SUCH GAP',264,528,14,CYAN,null,'"Silkscreen"');
      }
      NOTE('HIS HYPOTHETICAL, NOT A READING',582);
    }

    /* ============ STACK -- forty at a time, and the shape it makes === */
    if(T>=BEAT.STACK.sc&&T<BEAT.PREDICT.sc){
      HEAD('GATHER THEM UP');
      if(T<VO[10].t[0]-0.10){ orbit(0.5); jup(0.6); }
      /* row 10: forty marks travel into a block, twice over */
      const g=H.clamp(mp(VO[9].t[5],VO[9].z));
      if(T<VO[10].t[0]-0.10){
        for(let s=0;s<2;s++){
          const BX=70+s*170, BY=200;
          CARD(BX-14,BY-30,146,96);
          px(s?'THE OTHER SIDE':'ONE SIDE',BX-6,BY-24,14,MID,null,'"Silkscreen"');
          const got=Math.floor(H.clamp((g-s*0.18)/0.70)*NREV);
          for(let i=0;i<got;i++)
            rect(BX+(i%10)*12,BY+Math.floor(i/10)*11,8,8,
                 H.rgba(H.mix(s?P.gold:P.cyan,P.ink,0.28),1));
          px(got+' TURNS',BX-6,BY+50,14,FAINT,null,'"Silkscreen"');
        }
      }
      /* rows 11-12: the swelling that closes, against one that cannot */
      const p=H.clamp(mp(VO[10].t[0],VO[10].z));
      const riv=T>=VO[11].t[0]-0.10;
      if(p>0.02){
        LOOP.cx=206; LOOP.cy=272; LOOP.sc=1.55;
        loopRing(0.7);
        curves({k:1,prog:p,rival:riv,amp:30,mark:p});
        LOOP.cx=SUNX; LOOP.cy=SUNY; LOOP.sc=1;
        CARD(214,440,168,52);
        px('BUILDS AND SHUTS',224,446,14,MID,null,'"Silkscreen"');
        px('ONLY A GAP DOES THIS',224,468,14,CYAN,null,'"Silkscreen"');
        if(riv){ CARD(48,440,158,52);
          px('A WRONG PERIOD',58,446,14,MID,null,'"Silkscreen"');
          px('WOULD NOT SHUT',58,468,14,RED,null,'"Silkscreen"'); }
      }
      NOTE('EIGHT YEARS OF OBSERVATIONS',582);
    }

    /* ============ PREDICT -- a mark placed ahead, and landed on ====== */
    if(T>=BEAT.PREDICT.sc&&T<BEAT.NOSPEED.sc){
      HEAD('PUT A MARK ON IT FIRST');
      orbit(0.7); jup(0.8);
      const f=H.clamp(mp(VO[12].t[1],VO[12].t[11]));
      const th=TH_NEAR+1.05+f*(THL-(TH_NEAR+1.05)+Math.PI*0.9);
      const S=sight(th,1,{marks:0.9});
      earth(th,1);
      /* the mark put down in advance, on the empty line */
      const px0=S.x0+S.ux*(S.L*0.56), py0=S.y0+S.uy*(S.L*0.56);
      for(const o2 of [-5,5])
        linePix([[Math.round(px0+S.ux*o2-S.uy*10),Math.round(py0+S.uy*o2+S.ux*10)],
                 [Math.round(px0+S.ux*o2+S.uy*10),Math.round(py0+S.uy*o2-S.ux*10)]],GOLD,2);
      CARD(48,470,170,52);
      px('SAID IN SEPTEMBER',58,476,14,MID,null,'"Silkscreen"');
      px('IT WILL BE LATE',58,498,14,GOLD,null,'"Silkscreen"');
      /* row 14: the arrival, and the extra length it leaves behind */
      const a=H.clamp(mp(VO[13].t[0],VO[13].z+1.0));
      if(a>0.02){
        span(px0,py0,S.ux,S.uy,52*H.ease.inOut(a),RED,1);
        CARD(230,470,152,52);
        px('IT CAME IN',240,476,14,MID,null,'"Silkscreen"');
        px('10 MIN BEHIND',240,498,14,RED,null,'"Silkscreen"');
      }
      NOTE('NO DAY IS NAMED: THE SOURCES DIFFER',582);
    }

    /* ============ NOSPEED -- a time for a length, and no rate ======== */
    if(T>=BEAT.NOSPEED.sc&&T<BEAT.FLOOR.sc){
      HEAD('WHAT HE ACTUALLY GAVE');
      orbit(0.6); jup(0.7);
      const S=sight(THL,0.8,{marks:0.5});
      earth(THL,0.9);
      /* the widest cut across the loop, travelling onto the line */
      const b=H.clamp(mp(VO[15].t[0],VO[15].t[9]));
      const ax=ex(TH_NEAR), ay=ey(TH_NEAR), bx=ex(TH_FAR), by=ey(TH_FAR);
      linePix([[Math.round(ax),Math.round(ay)],[Math.round(bx),Math.round(by)]],
              H.rgba(H.mix(P.gold,P.ink,0.22),0.8*(1-0.72*b)),2);
      const sx=H.lerp(ax,S.x0+S.ux*40,H.ease.inOut(b));
      const sy=H.lerp(ay,S.y0+S.uy*40,H.ease.inOut(b));
      const len=H.lerp(Math.hypot(bx-ax,by-ay),150,H.ease.inOut(b));
      const ux=H.lerp((bx-ax)/Math.hypot(bx-ax,by-ay),S.ux,H.ease.inOut(b));
      const uy=H.lerp((by-ay)/Math.hypot(bx-ax,by-ay),S.uy,H.ease.inOut(b));
      const nn=Math.hypot(ux,uy)||1;
      span(sx,sy,ux/nn,uy/nn,len,GOLD,1);
      CARD(48,470,196,74);
      px('NOT A SPEED',58,476,14,MID,null,'"Silkscreen"');
      px('A LENGTH, AS A TIME',58,498,14,CYAN,null,'"Silkscreen"');
      if(b>0.4) px('22 MIN',58,520,14,GOLD,null,'"Silkscreen"');
      if(b>0.4){ CARD(252,470,130,74);
        px('THE SPAN',262,476,14,MID,null,'"Silkscreen"');
        px('RIGHT ACROSS',262,498,14,FAINT,null,'"Silkscreen"');
        px('OUR OWN LOOP',262,520,14,FAINT,null,'"Silkscreen"'); }
      NOTE('HE PRINTED NO RATE, IN ANY UNIT',582);
    }

    /* ============ FLOOR -- one Earth, crossed inside a count ========= */
    if(T>=BEAT.FLOOR.sc&&T<BEAT.END.sc){
      HEAD('THE ONE BOUND HE COULD HOLD');
      orbit(0.5); jup(0.6);
      const S=sight(THL,0.8,{marks:0.3});
      earth(THL,0.9);
      const a=H.clamp(mp(VO[16].t[5],VO[16].z));
      /* one Earth, dropped on the line; light crosses it well inside
         a single second, which is all he claimed */
      const dx=S.x0+S.ux*150, dy=S.y0+S.uy*150;
      rect(Math.round(dx)-7,Math.round(dy)-7,14,14,H.rgba(H.mix(P.cyan,P.ink,0.26),1));
      const cx2=Math.round(dx-S.ux*10+S.ux*28*H.clamp(a*3));
      const cy2=Math.round(dy-S.uy*10+S.uy*28*H.clamp(a*3));
      rect(cx2-2,cy2-2,4,4,GOLD);
      CARD(48,470,180,74);
      px('ONE EARTH WIDE',58,476,14,MID,null,'"Silkscreen"');
      px('CROSSED IN UNDER',58,498,14,CYAN,null,'"Silkscreen"');
      px('A SINGLE SECOND',58,520,14,CYAN,null,'"Silkscreen"');
      if(a>0.4){ CARD(240,470,142,74);
        px('TRUE',250,476,14,MID,null,'"Silkscreen"');
        px('AND WEAK BY',250,498,14,FAINT,null,'"Silkscreen"');
        px(FLOORX.toFixed(0)+' TIMES OVER',250,520,14,GOLD,null,'"Silkscreen"'); }
      NOTE('A FLOOR, NOT A MEASUREMENT',582);
    }

    /* ============ END ================================================ */
    if(T>=BEAT.END.sc){
      orbit(0.7); jup(0.8); cone(0.5);
      const S=sight(THL,0.9,{marks:0.4});
      earth(THL,1);
      moon((M-BEAT.MOON.sc)/3.0,0.8);
      /* the two spans, on the one line, the modern inside his */
      const hx=S.x0+S.ux*52, hy2=S.y0+S.uy*52;
      span(hx,hy2,S.ux,S.uy,176,GOLD,1);
      span(hx+S.uy*10,hy2-S.ux*10,S.ux,S.uy,176/OVER,CYAN,1);
      px('22',Math.round(hx+S.ux*186),Math.round(hy2+S.uy*186)-6,14,GOLD,null,'"Silkscreen"');
      px('16 M 38 S',Math.round(hx+S.uy*34+S.ux*(176/OVER)),
         Math.round(hy2-S.ux*34+S.uy*(176/OVER))-6,14,CYAN,'right','"Silkscreen"');
      CARD(48,436,200,130);
      const BL=['A MOON ON A SCHEDULE','FORTY TURNS, NOT ONE',
                'A LENGTH, NOT A RATE','THE METHOD STILL HOLDS'];
      BL.forEach((s,i)=>{ const kk=H.clamp(mp(BEAT.END.sc+0.5+i*0.9,BEAT.END.sc+1.1+i*0.9));
        if(kk>0.02) px('· '+s,58,446+i*30,14,H.rgba(H.mix(P.bone,P.ink,0.36),kk),null,'"Silkscreen"'); });
      NOTE('SAME METHOD, BETTER LENGTH',582);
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
