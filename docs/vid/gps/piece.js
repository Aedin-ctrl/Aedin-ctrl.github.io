/* ===== #056 -- WHY DOES A SATNAV HAVE TO KNOW ABOUT RELATIVITY? =====
   MECHANISM. The gate, every source and the full refusal list live in
   ../next20/056-gps/GATE.md; what follows is the short form that has to
   stay in front of anyone editing this file.

   THE ONE DIAGRAM: TWO CLOCK FACES STANDING ON ONE ZERO LINE. Seven of
   the ten beats are that single object -- born in CLOCKS as two faces
   that finish a day four marks apart, driven apart in SLOW, driven the
   other way in FAST, subtracted across the line in NET, converged and
   locked in BENCH, measured against a waiting mark in CHECK, and turned
   through the line in END. HOOK and FIX are the stage it stands on.

   THE ERROR RING IS THE SAME QUANTITY IN THE OTHER UNIT. Ticks on the
   dials, metres on the ground. FIX opens it at one foot, WALK swells
   that SAME ring to eleven kilometres, and CLOCKS's four-nanosecond gap
   is laid beside it so the two are compared in one picture. The ring is
   opened in row 4 and not used again until row 13 -- about fifty
   seconds -- so it must STAY on the ground point at its one-foot radius
   through the whole middle, or WALK is a thing arriving instead of a
   thing growing. The zero line is ruled once, in SLOW, and is the same
   line in FAST, NET and END, or the subtraction means nothing.

   THE DIALS NEVER STOP. From CLOCKS to the end card both sets of hands
   sweep continuously. That is the piece's motion floor: without it the
   back half of SLOW, the aftermath of NET and the first sentence of
   BENCH are three places with a number on screen and no event.

   THE TURN HAS TO ARRIVE EARLY. "GPS needs relativity" is the single
   most repeated physics anecdote there is, and a viewer who has heard it
   decides in two seconds that they know this one. The version they have
   heard is THE SPEED -- and the speed is the smaller effect, pulling the
   wrong way. Rows 7 to 11 may not drift past about forty seconds in.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that GPS proves relativity or tests it. The satellite clocks are
     steered to the Naval Observatory ensemble, so in Ashby's own words
     it would now be difficult to use GPS clocks to measure relativistic
     frequency shifts. The one real in-orbit measurement here is NTS-2 in
     1977, good to about one percent -- far worse than the laboratory
     tests that already existed. This is a prediction being ENGINEERED
     IN, and CHECK is drawn as a confirmation of a factory setting.
   - NOT that the satellites' speed is the reason. That is the folk
     answer and the stamp kills it. Both effects are real; the velocity
     term is the SMALLER one and it pulls the OTHER way.
   - NOT that your phone, or the satellite, computes this in flight. The
     constant rate correction is a hardware detune applied on a bench
     before launch. The piece is also careful not to claim the stronger
     and false thing -- that nothing relativistic is computed in flight.
     IS-GPS-200N requires the RECEIVER to apply Dtr = F e sin Ek. The
     piece simply does not raise it, and must not bolt it on.
   - NOT that an uncorrected GPS would be eleven kilometres out as a
     state the system could be in. Eleven kilometres is ACCUMULATED drift
     over one day with no correction and no ground upload. The real
     system uploads clock corrections constantly. The ring grows over a
     counted day; if it is ever drawn as a static circle the beat is a
     lie.
   - NOT the Sagnac effect, the Earth's quadrupole, or the eccentricity
     effect. All three are real and all three are a different piece.
     Naming them here turns one argument into a list.
   - NOT that the two effects "cancel out" or "nearly cancel". The
     potential term is about six times the velocity term and the net is
     two thirds of the larger one. The only place they genuinely cancel
     is an orbit radius near 9550 km -- which is the END card, and the
     piece's point: the SIGN of the whole correction is a property of how
     high you are, not of relativity.
   - NOT a decimal on either half. The -7 / +46 split is COMPUTED, not
     quoted, and it is reference-dependent in a way the NET is not. Both
     halves are spoken at one significant figure. The net is the solid
     number: IS-GPS-200N specifies -4.4647E-10 and the arithmetic below
     reproduces it to five significant figures.  */
const PIECE={ no:56, slug:'gps', tags:['PHYSICS','TECH'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not the speed",
  title:"why does a satnav have to know about relativity",
  blurb:"A GPS fix is not a map lookup. It is four clock comparisons, and light covers thirty centimetres in a nanosecond -- so a clock wrong by one nanosecond puts you a foot out of place. The caesium clocks on board are good enough for that: left alone for a day, one drifts about four nanoseconds. But the clock in orbit is not drifting. It is ticking at a different RATE, for two separate reasons that pull in opposite directions. It moves at nearly four kilometres a second, and motion runs a clock slow -- about seven millionths of a second a day. It also sits twenty thousand kilometres up where gravity is weaker, and that runs a clock fast -- about forty six millionths. Six times bigger, and the other way. The famous one is the smaller one. The net is a GAIN of about thirty eight and a half millionths of a second every day, and thirty eight millionths of a second of light travel is more than eleven kilometres: ten thousand times anything the hardware does by itself. And none of it is computed in flight. The oscillator is cut low on a bench before launch, by about four and a half parts in ten billion, so that twenty thousand kilometres up it finally reads right. The satellite is built wrong on purpose. Lower down the speed term wins instead, and the same clock loses time." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=106.7, VOHASH="fb4ea7401c65";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:3.062,w:["Why", "does", "a", "satnav", "have", "to", "know", "about", "relativity?"],t:[0.8, 0.97, 1.19, 1.26, 1.65, 1.92, 1.99, 2.22, 2.51]},
  {b:'FIX',a:6.562,z:11.46,w:["Your", "phone", "is", "not", "being", "tracked.", "It", "is", "listening,", "and", "timing", "what", "arrives."],t:[6.562, 6.882, 7.352, 7.432, 7.672, 8.042, 8.882, 9.082, 9.182, 9.872, 10.102, 10.552, 11.192]},
  {b:'FIX',a:12.21,z:17.433,w:["Each", "delay", "is", "a", "distance,", "because", "light", "covers", "thirty", "centimetres", "in", "a", "nanosecond."],t:[12.21, 12.59, 13.11, 13.25, 13.34, 14.14, 14.61, 14.97, 15.537, 16.103, 16.67, 16.76, 16.8]},
  {b:'FIX',a:18.183,z:21.824,w:["So", "a", "clock", "wrong", "by", "one", "nanosecond", "puts", "you", "a", "foot", "out", "of", "place."],t:[18.223, 18.333, 18.453, 18.773, 19.143, 19.293, 19.513, 20.343, 20.543, 20.743, 20.843, 21.063, 21.173, 21.273]},
  {b:'CLOCKS',a:23.674,z:29.197,w:["These", "are", "caesium", "clocks.", "Left", "alone", "for", "a", "whole", "day,", "one", "drifts", "about", "four", "nanoseconds."],t:[23.674, 24.104, 24.479, 24.854, 25.574, 25.694, 25.994, 26.234, 26.324, 27.094, 27.114, 27.404, 27.694, 28.054, 28.354]},
  {b:'SLOW',a:31.047,z:34.802,w:["But", "the", "clock", "in", "orbit", "is", "not", "drifting.", "It", "is", "ticking", "at", "a", "different", "rate."],t:[31.057, 31.287, 31.527, 31.917, 32.097, 32.467, 32.637, 32.957, 33.567, 33.667, 33.787, 34.147, 34.247, 34.297, 34.782]},
  {b:'SLOW',a:35.552,z:40.074,w:["It", "is", "moving", "at", "nearly", "four", "kilometres", "a", "second,", "and", "motion", "slows", "a", "clock."],t:[35.552, 35.602, 35.702, 36.192, 36.352, 36.832, 37.387, 37.942, 38.032, 38.552, 38.772, 39.222, 39.672, 39.772]},
  {b:'SLOW',a:40.824,z:43.478,w:["That", "costs", "seven", "millionths", "of", "a", "second", "every", "day."],t:[40.824, 41.074, 41.384, 41.789, 42.194, 42.314, 42.374, 42.884, 43.054]},
  {b:'FAST',a:45.328,z:51.0,w:["It", "is", "also", "twenty", "thousand", "kilometres", "up,", "where", "gravity", "is", "weaker,", "and", "that", "speeds", "a", "clock", "up."],t:[45.338, 45.458, 45.588, 46.123, 46.658, 47.193, 47.728, 47.778, 48.138, 48.728, 49.018, 49.908, 50.068, 50.288, 50.618, 50.668, 50.938]},
  {b:'FAST',a:51.75,z:55.932,w:["That", "gains", "forty", "six", "millionths.", "Six", "times", "bigger,", "and", "the", "other", "way."],t:[51.75, 52.09, 53.02, 53.95, 54.047, 54.143, 54.24, 54.72, 55.37, 55.47, 55.57, 55.73]},
  {b:'NET',a:57.782,z:62.324,w:["The", "two", "do", "not", "cancel.", "The", "satellite", "gains", "thirty", "eight", "millionths", "a", "day."],t:[57.782, 58.022, 58.262, 58.422, 58.662, 59.402, 59.652, 60.362, 60.718, 61.075, 61.431, 61.788, 62.144]},
  {b:'WALK',a:64.174,z:69.343,w:["In", "thirty", "eight", "millionths", "of", "a", "second,", "light", "travels", "more", "than", "eleven", "kilometres."],t:[64.174, 64.431, 64.687, 64.944, 65.914, 66.144, 66.194, 66.944, 67.274, 67.754, 68.174, 68.669, 69.163]},
  {b:'WALK',a:70.093,z:73.314,w:["Uncorrected,", "that", "is", "where", "one", "day", "of", "drift", "would", "put", "you."],t:[70.093, 71.303, 71.373, 71.513, 71.863, 72.073, 72.293, 72.403, 72.733, 72.943, 73.093]},
  {b:'WALK',a:74.064,z:78.313,w:["Ten", "thousand", "times", "bigger", "than", "anything", "the", "clock", "does", "by", "itself."],t:[74.064, 74.544, 75.024, 75.344, 75.644, 75.974, 76.364, 76.634, 77.084, 77.514, 77.624]},
  {b:'BENCH',a:80.163,z:83.653,w:["So", "the", "fix", "is", "made", "on", "a", "bench,", "before", "the", "satellite", "ever", "flies."],t:[80.193, 80.303, 80.553, 80.723, 80.863, 81.183, 81.283, 81.343, 81.733, 82.063, 82.263, 82.863, 83.163]},
  {b:'BENCH',a:84.403,z:89.003,w:["The", "oscillator", "is", "cut", "low,", "so", "that", "seen", "from", "the", "ground", "it", "reads", "exactly", "right."],t:[84.413, 84.713, 85.773, 85.973, 86.623, 86.693, 86.763, 86.933, 87.103, 87.273, 87.413, 87.743, 87.833, 88.113, 88.523]},
  {b:'CHECK',a:90.853,z:96.086,w:["In", "nineteen", "seventy", "seven", "they", "measured", "it", "in", "orbit.", "It", "agreed", "to", "one", "percent."],t:[90.853, 91.275, 91.698, 92.121, 92.543, 92.703, 93.443, 93.693, 93.813, 94.613, 94.763, 95.213, 95.56, 95.906]},
  {b:'END',a:97.936,z:102.142,w:["And", "lower", "down", "the", "speed", "wins", "instead,", "and", "the", "same", "clock", "loses", "time."],t:[97.936, 98.176, 98.576, 98.936, 99.126, 99.531, 99.936, 100.536, 100.736, 100.936, 101.196, 101.546, 101.886]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:3.062},
  FIX:{sc:6.16,a:6.562,z:21.824},
  CLOCKS:{sc:23.27,a:23.674,z:29.197},
  SLOW:{sc:30.65,a:31.047,z:43.478},
  FAST:{sc:44.93,a:45.328,z:55.932},
  NET:{sc:57.38,a:57.782,z:62.324},
  WALK:{sc:63.77,a:64.174,z:78.313},
  BENCH:{sc:79.76,a:80.163,z:89.003},
  CHECK:{sc:90.45,a:90.853,z:96.086},
  END:{sc:97.54,a:97.936,z:102.142},
};
const SENT={
  HOOK:[0],
  FIX:[1,2,3],
  CLOCKS:[4],
  SLOW:[5,6,7],
  FAST:[8,9],
  NET:[10],
  WALK:[11,12,13],
  BENCH:[14,15],
  CHECK:[16],
  END:[17],
};
/* ===== #056 gps -- THE ONE DIAGRAM ===================================
   TWO CLOCK FACES STANDING ON ONE ZERO LINE, and ONE ERROR RING on the
   ground that is the same quantity in the other unit.

   Nothing in this file invents a second picture. The ground line and the
   ring are laid down in FIX and never move again; the zero line is ruled
   once in SLOW and is the SAME line in FAST, NET and END, or the
   subtraction across it means nothing. The dials start in CLOCKS and
   their hands never stop until the card.

   THE BARS ARE NOT COUNTED BLOCKS. The storyboard asked for seven blocks
   below and forty six above, but the real halves are -7.21 and +45.79
   and their difference is 38.58, which the narration speaks as "thirty
   eight". Seven unit blocks taken from forty six leave thirty nine, so
   countable blocks would put an arithmetic lie on screen. They are drawn
   instead as two bars against ONE ruled scale with a tick every ten
   millionths -- still read off the picture, and the remainder is the
   real remainder.

   WHAT IS MEASURED IS A RATE. The piece survives that (which killed
   #012) only because the rate is always shown as two hands separating
   and a ring growing. If any beat is ever reduced to a microsecond
   figure sitting beside a label, that beat is dead.                    */

/* --- the arithmetic. Every spoken number is recomputed below. --- */
const MU      = 3.986005e14;      // m^3/s^2 -- IS-GPS-200N 20.3.3.3.3.1
const CC      = 299792458;        // m/s, exact (SI)
const W0      = 62636856.0;       // m^2/s^2 -- IAU 2015 Resolution B2 geoid
const SIDEREAL= 86164.0905;       // s, mean sidereal day (IERS)
const DAY     = 86400;            // s
const R_E     = 6371000;          // m, mean Earth radius
const T_ORB   = SIDEREAL/2;       // "half a sidereal day"
const A_ORB   = Math.cbrt(MU*T_ORB*T_ORB/(4*Math.PI*Math.PI));  // 26561764 m
const ALT_KM  = (A_ORB-R_E)/1000; // 20191 -- "twenty thousand kilometres up"
const V_ORB   = Math.sqrt(MU/A_ORB);                            // 3873.8 m/s
const F_VEL   = -(V_ORB*V_ORB)/(2*CC*CC);                       // -8.3485e-11
const F_POT   = W0/(CC*CC) - MU/(A_ORB*CC*CC);                  // +5.29959e-10
const F_NET   = F_VEL+F_POT;                                    // +4.46473e-10
const US_VEL  = F_VEL*DAY*1e6;    // -7.213  -- spoken as "about seven"
const US_POT  = F_POT*DAY*1e6;    // +45.788 -- spoken as "about forty six"
const US_NET  = F_NET*DAY*1e6;    // +38.575 -- spoken as "thirty eight"
const SPEC_OFF= 4.4647e-10;       // IS-GPS-200N 3.3.1.1, the specified detune
const F0      = 10.23e6;          // Hz, the nominal frequency source
const F_SPEC  = '10.2299999954326';                 // the spec's own digits
const WALK_M  = US_NET*1e-6*CC;   // 11565 m -- "more than eleven kilometres"
const CS_NS   = 4;                // caesium drift in a day (Ashby, ~5e-14)
const TIMES   = US_NET*1e-6/(CS_NS*1e-9);           // 9643 -- "ten thousand"
const R_CROSS = 3*MU/(2*W0);      // 9545510 m -- where the two cancel
const NS_CM   = CC*1e-9*100;      // 29.979 cm -- "thirty centimetres"
const NTS2    = 1977;
const SPOKEN_US = Math.floor(US_NET);     // "thirty eight"
const SPOKEN_KM = Math.floor(WALK_M/1000);// "more than eleven" 

(()=>{ const bad=[];
  if(Math.abs(ALT_KM-20200)>400) bad.push('half a sidereal day is '+Math.round(ALT_KM)+' km up, not ~20200');
  if(Math.abs(V_ORB-3874)>12)    bad.push('that orbit runs at '+V_ORB.toFixed(0)+' m/s, not nearly 4 km/s');
  if(Math.abs(NS_CM-30)>1)       bad.push('light goes '+NS_CM.toFixed(1)+' cm in a ns, not thirty');
  /* the two halves must pull OPPOSITE ways, and the famous one must be
     the smaller one -- the whole piece is wrong if either flips. */
  if(!(F_VEL<0&&F_POT>0))        bad.push('the two terms have the same sign');
  if(Math.round(US_POT/Math.abs(US_VEL))!==6)
    bad.push('the potential term is '+(US_POT/Math.abs(US_VEL)).toFixed(2)+'x the velocity term, not six');
  /* THE STRONGEST CHECK IN THE PIECE: the net computed here from the
     spec's own constants against the detune the spec requires. Five
     significant figures, or the reference surface is wrong somewhere. */
  if(Math.abs(F_NET-SPEC_OFF)/SPEC_OFF>1e-4)
    bad.push('computed '+F_NET.toExponential(5)+' vs specified '+SPEC_OFF.toExponential(5));
  if((F0*(1-F_NET)/1e6).toFixed(13)!==F_SPEC)
    bad.push('the detuned source is '+(F0*(1-F_NET)/1e6).toFixed(13)+' MHz, not '+F_SPEC);
  if(Math.abs(US_VEL+US_POT-US_NET)>1e-9) bad.push('the halves do not add to the net');
  if(!(WALK_M>11000&&WALK_M<12000))
    bad.push(US_NET.toFixed(2)+' us of light is '+Math.round(WALK_M)+' m, not "more than eleven km"');
  if(Math.round(TIMES/1000)*1000!==10000)
    bad.push('that is '+Math.round(TIMES)+'x the caesium drift, which is not "ten thousand"');
  if(Math.abs(R_CROSS/1000-9545.5)>5)
    bad.push('they cancel at '+(R_CROSS/1000).toFixed(0)+' km, not about 9550');
  if(SPOKEN_US!==38) bad.push('the narrator says thirty eight, the screen says '+SPOKEN_US);
  if(SPOKEN_KM!==11) bad.push('the narrator says eleven km, the screen says '+SPOKEN_KM);
  if(bad.length) console.error('GPS: '+bad.join('  '));
})();

/* ===== GEOMETRY ======================================================
   Three fixed heights, and nothing is allowed a fourth. The ground line
   and the zero line are declared here precisely so that a caption and
   the instrument it belongs to can never disagree about where they are. */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;             // 216 / 66
  const dial ={ cy:IT+70, r:48, lx:cx-94, rx:cx+94 };    // 132, 122 / 310
  const ZERO = IT+378;                                   // 440 -- ruled once
  const US   = 4.6;                                      // px per microsecond
  const ground= 540;                                     // never moves
  const shell={ cx:cx, cy:ground, r:350 };               // top of the arc: 150
  const alt  ={ x:IR-30, y0:ground-74, y1:IT+178 };      // 466 .. 240
  const bars ={ vel:cx-58, pot:cx+18, net:cx-20, w:40, axis:cx-96 };
  return {cx, head, dial, ZERO, US, ground, shell, alt, bars,
          open:{cx:LW/2, cy:BOX[1]+126, s:50}};
})();

const RND=H.rng(560);
const JIT=Array.from({length:160},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* ===== small glyphs ================================================== */
function satGlyph(x,y,s,col){
  x=Math.round(x); y=Math.round(y);
  const b=Math.max(3,Math.round(4*s)), w=Math.max(2,Math.round(3*s));
  rect(x-b/2,y-b/2,b,b,col);                       // the bus
  rect(x-b/2-w-2,y-1,w,3,col);                     // two panels
  rect(x+b/2+2,y-1,w,3,col);
}
/* an ellipse the house way: integer rows, no canvas arc, no antialiasing */
function ringPix(cx,cy,rx,ry,col,wdt){
  const N=40, pts=[];
  for(let i=0;i<=N;i++){ const a=i/N*2*Math.PI;
    pts.push([cx+rx*Math.cos(a), cy+ry*Math.sin(a)]); }
  linePix(pts,col,wdt||2);
}

/* ===== THE STAGE: the orbit shell, the ground, and one path ==========
   HOOK and FIX only. The shell fades when the dials arrive, but the
   ground line and the ring it carries do not: the ring has to sit on
   that point for fifty seconds so that WALK is a thing GROWING. */
const ORB_P=16;                                   // seconds for a lap on screen
function shellPos(m,i){
  const f=((m/ORB_P)+i/4)%1, a=Math.PI+f*2*Math.PI;   // along the visible arc
  const dx=Q.shell.r*Math.cos(a);
  const x=H.clamp((Q.shell.cx+dx*0.52-IL)/(IR-IL))*(IR-IL)+IL;
  const ddx=x-Q.shell.cx;
  return [x, Q.shell.cy-Math.sqrt(Math.max(1,Q.shell.r*Q.shell.r-ddx*ddx))];
}
function orbitShell(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  if(SCENE)SCENE.push({x:IL,y:IT+78,w:IR-IL,h:Q.ground-(IT+78),k:'shellbox'});
  const pts=[];
  for(let x=IL;x<=IR;x+=8){ const d=x-Q.shell.cx;
    pts.push([x,Q.shell.cy-Math.sqrt(Math.max(1,Q.shell.r*Q.shell.r-d*d))]); }
  linePix(pts,dimc(0.44),1);
  for(let i=0;i<4;i++){ const p=shellPos(m,i);
    satGlyph(p[0],p[1],1,H.rgba(H.mix(P.ice,P.ink,i===(o.lit||0)?0.08:0.40))); }
  B.restore();
}
function groundLine(m,o){
  o=o||{};
  if(SCENE)SCENE.push({x:IL-4,y:Q.ground-12,w:(IR-IL)+8,h:24,k:'groundbox'});
  rect(IL,Q.ground,IR-IL,2,dimc(0.22));
  rect(Q.cx-3,Q.ground-5,7,7,H.rgba(P.gold));     // the point being fixed
}
/* THE ERROR RING. One object, one radius, from FIX to WALK. Its radius
   is METRES, converted once, so the beat cannot inflate it by hand. */
const RING_M0=CC*1e-9;                            // one nanosecond: 0.3 m
function ringPx(metres){
  /* a log map, because one foot and eleven kilometres cannot share a
     linear scale -- and the floor keeps the foot visible all through */
  const r=10+28*Math.log10(Math.max(1,metres/RING_M0));
  return H.clamp(r,10,150);
}
function errorRing(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const rx=ringPx(o.metres||RING_M0), ry=Math.max(2,rx*0.30);
  if(SCENE)SCENE.push({x:Q.cx-rx-8,y:Q.ground-ry-8,w:2*rx+16,h:2*ry+16,k:'ringbox'});
  B.save(); B.globalAlpha=k;
  ringPix(Q.cx,Q.ground,rx,ry,H.rgba(H.mix(P.red,P.ink,o.hot?0.06:0.34)),2);
  if(o.span) linePix([[Q.cx-rx,Q.ground],[Q.cx+rx,Q.ground]],
                     H.rgba(H.mix(P.red,P.ink,0.40)),1);
  B.restore();
}
/* the signal: pulses that leave a satellite and arrive late. Always four
   in flight, never one volley -- the fix IS four comparisons. */
function signalPaths(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  for(let i=0;i<4;i++){
    const p=shellPos(m,i), lit=(i===(o.lit||0));
    linePix([[p[0],p[1]+6],[Q.cx,Q.ground-4]],
            H.rgba(H.mix(P.cyan,P.ink,lit?0.26:0.62)),lit?2:1);
    /* a pulse on every path, offset so they never arrive together */
    const f=((m*0.55)+i*0.27)%1;
    const px_=H.lerp(p[0],Q.cx,f), py=H.lerp(p[1]+6,Q.ground-4,f);
    rect(Math.round(px_)-2,Math.round(py)-2,5,5,
         H.rgba(H.mix(P.ice,P.ink,lit?0.04:0.34)));
  }
  B.restore();
}
/* row 3: the path stepped off in thirty-centimetre marks. The marks are
   drawn ALONG the lit path while a pulse is still running down it. */
function pathMarks(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const p=shellPos(m,o.lit||0);
  const n=Math.round(22*H.ease.inOut(k));
  B.save();
  for(let i=1;i<=n;i++){ const f=i/23;
    const x=H.lerp(p[0],Q.cx,f), y=H.lerp(p[1]+6,Q.ground-4,f);
    rect(Math.round(x)-1,Math.round(y)-1,3,3,dimc(0.20));
  }
  B.restore();
}

/* ===== THE DIAL PAIR =================================================
   From CLOCKS to the card, both hands sweep continuously. The gap
   between them is the piece's subject, so it is drawn as a filled arc
   on the orbit face and never as a number on the dial. */
const TURN=2.1;                                   // seconds per sweep of a "day"
function dialFace(x,y,r,o){
  o=o||{};
  B.save(); B.globalAlpha=o.k===undefined?1:H.clamp(o.k);
  ringPix(x,y,r,r,dimc(o.quiet?0.40:0.22),2);
  for(let i=0;i<24;i++){ const a=i/24*2*Math.PI-Math.PI/2;
    const L=(i%6===0)?8:4;
    linePix([[x+(r-L)*Math.cos(a),y+(r-L)*Math.sin(a)],
             [x+(r-1)*Math.cos(a),y+(r-1)*Math.sin(a)]],dimc(0.34),1);
  }
  /* the gap, as a wedge from the reference hand to this one */
  if(o.gap!==undefined&&Math.abs(o.gap)>0.004){
    const a0=o.ang-Math.PI/2, a1=o.ang+o.gap*2*Math.PI-Math.PI/2;
    const N=Math.max(2,Math.round(Math.abs(o.gap)*64)), pts=[[x,y]];
    for(let i=0;i<=N;i++){ const a=H.lerp(a0,a1,i/N);
      pts.push([x+(r-12)*Math.cos(a), y+(r-12)*Math.sin(a)]); }
    pts.push([x,y]);
    linePix(pts,H.rgba(H.mix(o.gap>0?P.gold:P.cyan,P.ink,0.22)),1);
  }
  const a=(o.ang||0)-Math.PI/2;
  linePix([[x,y],[x+(r-10)*Math.cos(a),y+(r-10)*Math.sin(a)]],
          H.rgba(H.mix(o.col||P.ice,P.ink,0.08)),2);
  rect(x-2,y-2,5,5,H.rgba(P.paper));
  if(o.label) px(o.label,x,y+r+8,14,dimc(0.28),'center','"Silkscreen"');
  B.restore();
}
/* ONE source for both hands. gapTurns is the only thing a beat may move. */
const groundAng=(m)=>(m/TURN)*2*Math.PI;
function dialPair(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const D=Q.dial, g=o.gap||0;
  if(SCENE)SCENE.push({x:D.lx-D.r-8,y:D.cy-D.r-8,
                       w:(D.rx+D.r)-(D.lx-D.r)+16,h:2*D.r+30,k:'dialbox'});
  const a=groundAng(m);
  dialFace(D.lx,D.cy,D.r,{k:k,ang:a,col:P.ice,label:'GROUND'});
  dialFace(D.rx,D.cy,D.r,{k:k,ang:a+g*2*Math.PI,col:g>0?P.gold:P.cyan,
                          gap:g,label:o.rlabel||'ORBIT'});
}

/* ===== THE ZERO LINE AND THE TWO BARS ================================
   Ruled once, in SLOW. Everything after it is read across it. */
function zeroLine(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  rect(IL+10,Q.ZERO,(IR-10)-(IL+10),2,dimc(0.20));
  px('0',IL+2,Q.ZERO-8,14,dimc(0.34),null,'"Silkscreen"');
  B.restore();
}
function usScale(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const x=Q.bars.axis;
  B.save(); B.globalAlpha=k;
  rect(x,Q.ZERO-Math.round(50*Q.US),2,Math.round(60*Q.US),dimc(0.30));
  for(let v=-10;v<=40;v+=10){ const y=Q.ZERO-Math.round(v*Q.US);
    rect(x,y,8,1,dimc(0.26));
    if(v!==0) px(String(Math.abs(v)),x-4,y-7,14,dimc(0.34),'right','"Silkscreen"');
  }
  px('MILLIONTHS',x-4,Q.ZERO+Math.round(10*Q.US)+8,14,dimc(0.30),'right','"Silkscreen"');
  B.restore();
}
/* one bar routine; sign decides which way it leaves the line */
function usBar(x,us,col,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const h=Math.round(Math.abs(us)*Q.US*k);
  if(h<1) return;
  const y=us>0?Q.ZERO-h:Q.ZERO;
  B.save();
  rect(x,y,Q.bars.w,h,H.rgba(H.mix(col,P.ink,0.46)));
  rect(x,us>0?y:y+h-2,Q.bars.w,2,H.rgba(col));
  for(let v=10;v<Math.abs(us);v+=10){ const yy=Q.ZERO-Math.sign(us)*Math.round(v*Q.US*k);
    rect(x,yy,Q.bars.w,1,H.rgba(H.mix(P.ink,col,0.40))); }
  if(o.label) px(o.label,x+Q.bars.w/2,(us>0?y-18:y+h+6),14,
                 H.rgba(H.mix(col,P.ink,0.18)),'center','"Silkscreen"');
  B.restore();
}

/* ===== THE ALTITUDE SCALE ============================================
   FAST climbs it; END drags back down it past the crossover. One scale,
   used twice, so the sign reversal is read on the same ruler. */
function altScale(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const A=Q.alt, span=A.y0-A.y1;
  const yOf=(km)=>A.y0-span*H.clamp(km/ALT_KM);
  if(SCENE)SCENE.push({x:A.x-56,y:A.y1-18,w:72,h:span+32,k:'altbox'});
  B.save(); B.globalAlpha=k;
  rect(A.x,A.y1,2,span,dimc(0.28));
  for(const [km,lab] of [[0,'0'],[R_CROSS/1000-R_E/1000,'9550 KM'],[ALT_KM,'20000 KM']]){
    const y=Math.round(yOf(km));
    rect(A.x-7,y,9,1,dimc(0.26));
    px(lab,A.x-10,y-7,14,dimc(0.32),'right','"Silkscreen"');
  }
  if(o.at!==undefined) satGlyph(A.x+1,yOf(o.at),1.1,H.rgba(P.gold));
  B.restore();
}

/* ===== CHECK: a measured bar climbing to a predicted mark ============ */
function checkRig(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const w=66, x=Q.bars.net-w-16;
  const y0=Q.ZERO-Math.round(US_NET*Q.US), y1=Q.ZERO;
  if(SCENE)SCENE.push({x:x-10,y:y0-26,w:w+20,h:(y1-y0)+46,k:'checkbox'});
  B.save(); B.globalAlpha=k;
  linePix([[x,y0],[Q.bars.net,y0]],H.rgba(H.mix(P.gold,P.ink,0.18)),1);
  px('PREDICTED',Q.bars.net+Q.bars.w+6,y0+8,14,
     H.rgba(H.mix(P.gold,P.ink,0.26)),null,'"Silkscreen"');
  const h=Math.round((y1-y0)*H.clamp(o.run||0));
  rect(x,y1-h,w,h,H.rgba(H.mix(P.green,P.ink,0.44)));
  rect(x,y1-h,w,2,H.rgba(P.green));
  px('MEASURED',x,y1+6,14,H.rgba(H.mix(P.green,P.ink,0.26)),null,'"Silkscreen"');
  if(o.run>0.97) px('WITHIN 1%',x+w/2,y0-38,14,H.rgba(H.mix(P.green,P.ink,0.16)),
                    'center','"Silkscreen"');
  B.restore();
}

/* ===== BENCH: the tuning turned down ================================= */
function benchDial(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const x=o.x===undefined?Q.cx:o.x, y=Q.ZERO-78, r=34;
  if(SCENE)SCENE.push({x:x-r-10,y:y-r-10,w:2*r+20,h:2*r+44,k:'benchbox'});
  B.save(); B.globalAlpha=k;
  ringPix(x,y,r,r,dimc(0.24),2);
  for(let i=0;i<16;i++){ const a=i/16*2*Math.PI;
    linePix([[x+(r-5)*Math.cos(a),y+(r-5)*Math.sin(a)],
             [x+(r-1)*Math.cos(a),y+(r-1)*Math.sin(a)]],dimc(0.34),1); }
  const a=-Math.PI/2+H.clamp(o.turn||0)*1.5;
  linePix([[x,y],[x+(r-8)*Math.cos(a),y+(r-8)*Math.sin(a)]],H.rgba(P.gold),2);
  rect(x-2,y-2,5,5,H.rgba(P.paper));
  px('CUT LOW',x,y+r+8,14,dimc(0.28),'center','"Silkscreen"');
  B.restore();
}

/* ===== THE COLD OPEN ================================================= */
function COLDOPEN(UU,gag){
  /* U IS THE HELPER BUNDLE, NOT A NUMBER (see _xhead.js). Arithmetic on
     it is NaN, rect() floors NaN to zero, and the object is drawn flat
     against the top edge or not at all. The progress comes from mp. */
  const U=UU.mp(0.30, VO[0].z+0.10);
  const o=Q.open;
  const drop=H.lerp(o.cy-70,o.cy,H.ease.out(H.clamp(U*1.6)));
  if(SCENE)SCENE.push({x:o.cx-150,y:drop-20,w:300,h:(o.cy-drop)+86,k:'hookbox'});
  const pts=[];
  for(let x=o.cx-150;x<=o.cx+150;x+=10){ const d=(x-o.cx)/150;
    pts.push([x, drop+26+18*d*d]); }
  linePix(pts,dimc(0.44),1);
  for(let i=0;i<3;i++){
    const f=(UU.M*0.09+i/3)%1, x=o.cx-150+f*300, d=(x-o.cx)/150;
    satGlyph(x, drop+26+18*d*d, 1, H.rgba(H.mix(P.ice,P.ink,0.14)));
  }
  rect(o.cx-3,o.cy+58,7,7,H.rgba(P.gold));
  ringPix(o.cx,o.cy+61,14,5,H.rgba(H.mix(P.red,P.ink,0.34)),2);
}

/* ===== THE END CARD'S ARITHMETIC =====================================
   The sign reversal is COMPUTED from the orbit radius, not drawn. Drag
   the altitude down and the same two terms cross over on their own at
   3 mu / 2 W0 -- which is the piece's whole point: the sign belongs to
   how high you are, not to relativity. */
function netAt(km){
  const a=R_E+km*1000;
  const fv=-(MU/a)/(2*CC*CC);              // circular orbit: v^2 = mu/a
  const fp=W0/(CC*CC)-MU/(a*CC*CC);
  return (fv+fp)*DAY*1e6;                  // microseconds per day
}
(()=>{ const bad=[];
  if(Math.abs(netAt(ALT_KM)-US_NET)>1e-6) bad.push('netAt disagrees with the headline net');
  if(Math.abs(netAt((R_CROSS-R_E)/1000))>1e-9) bad.push('netAt is not zero at the crossover');
  if(!(netAt(1500)<0)) bad.push('below the crossover the net must be negative');
  if(bad.length) console.error('GPS: '+bad.join('  '));
})();

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=16;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  S.push({n:17, x:BOX[0]+56, y:BOX[1]+16, s:14});
  return S; })();
/* THE POINTER, twice. Row 5 is the turn -- the orbit clock is not
   drifting, it is running at a different RATE -- and the pointer is what
   crosses from one face to the other. Row 13 is the comparison, and it
   has to travel from the small ring to the edge of the big one. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[5].t[0]-0.30).toFixed(3), t1:+(VO[5].t[0]+1.10).toFixed(3),
          a:[Q.dial.lx, Q.dial.cy+Q.dial.r+22],
          b:[Q.dial.rx, Q.dial.cy+Q.dial.r+22], r:PARK});
  A.push({t0:+(VO[13].t[0]-0.30).toFixed(3), t1:+(VO[13].t[0]+1.05).toFixed(3),
          a:[Math.round(Q.cx+ringPx(CS_NS*RING_M0)), Q.ground-18],
          b:[Math.round(Q.cx+ringPx(WALK_M)), Q.ground-18], r:PARK});
  return A;
})();

const CAPS=[['A FIX IS FOUR TIMINGS.',1,12],
            ['30 CM PER NANOSECOND.',2,12],
            ['1 NS OUT = 1 FOOT OUT.',3,13],
            ['CAESIUM DRIFT: '+CS_NS+' NS A DAY.',4,14],
            ['NOT DRIFTING -- A DIFFERENT RATE.',5,14],
            ['MOTION RUNS A CLOCK SLOW.',6,13],
            ['-7 MILLIONTHS A DAY.',7,8],
            ['20,000 KM UP: GRAVITY IS WEAKER.',8,16],
            ['+46, AND THE OTHER WAY.',9,11],
            ['NET: +'+SPOKEN_US+' MILLIONTHS A DAY.',10,12],
            [SPOKEN_US+' MILLIONTHS = '+SPOKEN_KM+' KM OF LIGHT.',11,12],
            ['ACCUMULATED, NOT INSTANT.',12,10],
            ['10,000x THE CLOCKS OWN NOISE.',13,10],
            ['FIXED ON A BENCH, BEFORE LAUNCH.',14,12],
            [F_SPEC+' MHZ',15,14],
            ['NTS-2, '+NTS2+': WITHIN 1%.',16,13],
            ['BELOW 9550 KM THE SPEED WINS.',17,12]];
const BOOSTS=[[2,12,1.50,0.36],[3,13,1.54,0.40],[5,14,1.56,0.42],
              [7,8,1.48,0.34],[9,11,1.50,0.36],[10,12,1.58,0.44],
              [11,12,1.52,0.38],[13,10,1.54,0.40],[15,14,1.48,0.34],
              [17,12,1.50,0.36]];
const BEATLABEL=(T)=>
    T<BEAT.FIX.sc    ? 'FOUR OVERHEAD'
  : T<BEAT.CLOCKS.sc ? '1 NS = 1 FOOT'
  : T<BEAT.SLOW.sc   ? 'TWO CLOCKS'
  : T<BEAT.FAST.sc   ? 'MOTION: SLOW'
  : T<BEAT.NET.sc    ? 'ALTITUDE: FAST'
  : T<BEAT.WALK.sc   ? '+'+SPOKEN_US+' A DAY'
  : T<BEAT.BENCH.sc  ? SPOKEN_KM+' KM IN A DAY'
  : T<BEAT.CHECK.sc  ? 'CUT LOW ON A BENCH'
  : T<BEAT.END.sc    ? NTS2+': WITHIN 1%' : 'LOWER DOWN IT LOSES';
const WINNAME='gps';
const MUSIC=[68,[146.83,174.61,196.00,220.00,196.00,174.61,164.81,146.83]];
function SCORE_EVENTS(add,w){
  for(let t=BEAT.FIX.sc;t<BEAT.CLOCKS.sc;t+=0.9) add(t,'blip',2);   // pulses
  add(w(2,12),'draw');                       // the path stepped off
  add(w(3,13),'open');                       // the ring opens
  add(BEAT.CLOCKS.sc+0.2,'click');           // the dials arrive
  for(let t=BEAT.CLOCKS.sc;t<BEAT.END.sc;t+=TURN) add(t,'blip',0);  // the hands
  add(w(4,14),'tag',1);                      // four nanoseconds
  add(w(5,14),'snap');                       // the turn
  add(w(7,8),'knock');                       // seven below
  add(w(8,16),'mos');                        // up the altitude scale
  add(w(9,11),'zap');                        // forty six above
  add(w(10,12),'sub');                       // the cancellation
  add(w(11,12),'crack');                     // eleven kilometres
  add(w(13,10),'buzz',1);                    // against the clock's own noise
  add(w(15,4),'click');                      // the tuning turned down
  add(w(15,14),'snap');                      // the hands lock
  add(w(16,13),'tag',2);                     // within one percent
  add(BEAT.END.sc,'mos');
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
    /* A CAPTION BELONGS TO ITS INSTRUMENT. Each of these places from the
       live geometry of the thing it talks about, never from a constant --
       #054 and #055 between them lost twelve sweeps to captions pinned to
       numbers while the instrument moved underneath them. */
    const DIALNOTE=(s,col)=>px(s,Q.cx,Q.dial.cy+Q.dial.r+26,14,
                               col||dim(0.26),'center','"Silkscreen"');
    const DIALSUB=(s,col)=>px(s,Q.cx,Q.dial.cy+Q.dial.r+44,14,
                              col||dim(0.30),'center','"Silkscreen"');
    /* THE BAR NOTE PLACES FROM THE BAR. END drives the bar through zero
       and down, so a note pinned to Q.ZERO+54 is overrun by the bar's own
       label the moment the net passes about -11. */
    const barFoot=()=>{ const b=barState(M);
      /* a bar below the line owns the whole band under it AND carries its
         own label there, so the note goes to the empty side instead -- a
         cap on the downward position just pushes it back into the label */
      if(b.net!==null&&b.net<0) return Q.ZERO-30;
      const d=(b.net!==null?0:Math.abs(b.vel))*Q.US;
      return Math.min(Q.ground-34, Math.max(Q.ZERO+44, Q.ZERO+d+30)); };
    const BARNOTE=(s,col)=>px(s,Q.cx,barFoot(),14,col||dim(0.26),'center','"Silkscreen"');
    const RINGNOTE=(s,col)=>px(s,Q.cx,Q.ground+22,14,col||dim(0.26),'center','"Silkscreen"');

    /* ===== THE DRIVING VARIABLES =======================================
       Three, and only three. Everything on screen is one of them read in
       a different unit: the gap on the dials, the two bars across the
       zero line, and the ring on the ground. */

    /* (1) the dial gap. NOT to scale and labelled so on its first beat --
       four nanoseconds in a day is 5e-14 of a turn and no honest drawing
       of it is visible. The quantities are read off the bars. */
    const gapAt=(m)=>{
      if(m<BEAT.CLOCKS.sc) return 0;
      if(m<BEAT.SLOW.sc)  return 0.055*H.ease.inOut(mp(BEAT.CLOCKS.sc,VO[4].t[9]));
      if(m<BEAT.FAST.sc)  return H.lerp(0.055,-0.12,H.ease.inOut(mp(VO[5].t[6],VO[7].t[2])));
      if(m<BEAT.BENCH.sc) return H.lerp(-0.12,0.30,H.ease.inOut(mp(VO[8].t[4],VO[9].t[4])));
      if(m<BEAT.END.sc)   return H.lerp(0.30,0,H.ease.inOut(mp(VO[15].t[2],VO[15].t[13])));
      return H.lerp(0,-0.14,H.ease.inOut(mp(VO[17].t[2],VO[17].t[8])));
    };

    /* (2) the two bars. NET runs the subtraction for a whole sentence:
       the seven below rises to nothing while exactly seven comes off the
       top of the forty six. END recomputes both from the altitude. */
    const netC=()=>H.ease.inOut(mp(VO[10].t[4],VO[10].t[11]));
    const endKm=(m)=>H.lerp(ALT_KM,1500,H.ease.inOut(mp(VO[17].t[2],VO[17].t[11])));
    const barState=(m)=>{
      if(m>=BEAT.END.sc){ const km=endKm(m); return {vel:0,pot:0,net:netAt(km),km:km}; }
      if(m>=BEAT.NET.sc){ const c=netC();
        if(c>=0.999) return {vel:0,pot:0,net:US_NET};
        return {vel:US_VEL*(1-c), pot:H.lerp(US_POT,US_NET,c), net:null}; }
      return {vel:US_VEL*H.ease.inOut(mp(VO[7].t[0],VO[7].t[6])),
              pot:US_POT*H.ease.inOut(mp(VO[9].t[0],VO[9].t[4])), net:null};
    };

    /* (3) the ring, in METRES. One foot from the moment it opens until
       WALK swells it -- it has to be a thing GROWING, not a thing
       arriving, which is why it is on screen for the fifty seconds
       between row 4 and row 12 at its opening radius. */
    const ringM=(m)=>{
      if(m<VO[3].t[7]) return 0;
      if(m<VO[11].t[2]) return RING_M0;
      const k=H.ease.inOut(mp(VO[11].t[2],VO[12].t[8]));
      const g=H.ease.inOut(mp(BEAT.BENCH.sc-0.6,BEAT.BENCH.sc+0.8));
      return Math.pow(10,H.lerp(H.lerp(Math.log10(RING_M0),Math.log10(WALK_M),k),
                                Math.log10(RING_M0),g));
    };

    /* the stage fades out once the dials own the frame; the GROUND and
       the RING never do. */
    const stageK=(m)=>m<BEAT.CLOCKS.sc?1:1-H.ease.inOut(H.clamp((m-BEAT.CLOCKS.sc)/1.2));
    const dialK =(m)=>H.ease.inOut(H.clamp((m-(BEAT.CLOCKS.sc-0.5))/1.2));
    const litSat=(m)=>Math.floor(m/3)%4;

    /* ===== THE ONE DIAGRAM =============================================
       Two faces on one zero line, with the ring underneath carrying the
       same quantity in metres. Every beat is this, read differently. */
    const FRAME=(o)=>{
      o=o||{};
      const sk=stageK(M), dk=dialK(M);
      if(sk>0.01){ orbitShell(M,{k:sk,lit:litSat(M)});
                   signalPaths(M,{k:sk,lit:litSat(M)}); }
      groundLine(M,{});
      if(dk>0.01) dialPair(M,{k:dk, gap:gapAt(M), rlabel:o.rlabel});
      if(T>=BEAT.SLOW.sc-0.3){
        const zk=H.ease.inOut(H.clamp((M-(BEAT.SLOW.sc-0.3))/1.0));
        zeroLine(M,{k:zk}); usScale(M,{k:zk});
        const b=barState(M);
        if(b.net===null){
          usBar(Q.bars.vel,b.vel,P.cyan,{label:o.noBarLab?null:'MOTION'});
          usBar(Q.bars.pot,b.pot,P.gold,{label:o.noBarLab?null:'ALTITUDE'});
          /* no bar label may stand where the altitude scale's own labels
             are, so the beats that raise the scale drop them */
        } else {
          usBar(Q.bars.net,b.net,b.net>=0?P.gold:P.cyan,
                {label:(b.net>=0?'+':'-')+Math.floor(Math.abs(b.net))+' NET'});
        }
      }
      const rm=ringM(M);
      if(rm>0) errorRing(M,{metres:rm, hot:o.hotRing, span:o.spanRing});
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ FIX -- a fix is four clock comparisons, and the
       conversion that makes a nanosecond matter. The ring is BORN here
       and may not leave until WALK. ================================== */
    if(T>=BEAT.FIX.sc&&T<BEAT.CLOCKS.sc){
      HEAD(after(3,0)?'ONE NANOSECOND IS ONE FOOT'
          :after(2,0)?'EACH DELAY IS A DISTANCE'
                     :'NOBODY IS TRACKING YOU');
      FRAME();
      if(after(2,0))
        pathMarks(M,{k:mp(VO[2].t[4],VO[2].t[12]), lit:litSat(M)});
      if(after(2,8))
        px(NS_CM.toFixed(0)+' CM PER NANOSECOND',Q.cx,Q.ground-34,14,
           H.rgba(H.mix(P.cyan,P.ink,0.18)),'center','"Silkscreen"');
      if(after(3,7)) RINGNOTE('A FOOT OUT OF PLACE',
                              H.rgba(H.mix(P.red,P.ink,0.22)));
    }

    /* ============ CLOCKS -- the carrying diagram arrives, and from here
       both sets of hands sweep for the rest of the piece. The hardware
       is GOOD ENOUGH: this beat exists so that the next one cannot be
       read as the clocks being bad. ================================== */
    if(T>=BEAT.CLOCKS.sc&&T<BEAT.SLOW.sc){
      HEAD('CAESIUM, EITHER END');
      FRAME();
      if(after(4,6)) DIALNOTE('A DAY APART: '+CS_NS+' NANOSECONDS',
                              H.rgba(H.mix(P.green,P.ink,0.20)));
      if(after(4,9)) DIALSUB('GAP NOT TO SCALE');
    }

    /* ============ SLOW -- the turn. Not drifting: a different RATE. The
       zero line is ruled here and is the same line in FAST, NET and END.
       The velocity term is the SMALLER one and it goes BELOW. ======== */
    if(T>=BEAT.SLOW.sc&&T<BEAT.FAST.sc){
      HEAD(after(6,0)?'NEARLY FOUR KM A SECOND':'NOT DRIFTING -- A DIFFERENT RATE');
      FRAME();
      if(after(6,4)) DIALSUB(Math.round(V_ORB)+' M/S',
                             H.rgba(H.mix(P.cyan,P.ink,0.20)));
      if(after(7,2)) BARNOTE('MOTION SLOWS IT',H.rgba(H.mix(P.cyan,P.ink,0.20)));
    }

    /* ============ FAST -- the same pair carried UP a scale, and the
       bigger term standing on the other side of the same line. ====== */
    if(T>=BEAT.FAST.sc&&T<BEAT.NET.sc){
      HEAD(after(9,0)?'SIX TIMES BIGGER, THE OTHER WAY':'TWENTY THOUSAND KM UP');
      FRAME({noBarLab:true});
      altScale(M,{k:mp(VO[8].t[0],VO[8].t[6]),
                  at:ALT_KM*H.ease.inOut(mp(VO[8].t[2],VO[8].t[9]))});
      if(after(9,4)) px('x'+(US_POT/Math.abs(US_VEL)).toFixed(0),
                        Q.bars.pot-8,Q.ZERO-Math.round(US_POT*Q.US)-4,
                        32,H.rgba(P.gold),'right','"Silkscreen"');
      if(after(8,10)) BARNOTE('ALTITUDE RUNS IT FAST',
                              H.rgba(H.mix(P.gold,P.ink,0.20)));
    }

    /* ============ NET -- the subtraction, run across the line for the
       whole sentence. They do NOT cancel: the leftover is two thirds of
       the larger one, and it is a GAIN. ============================= */
    if(T>=BEAT.NET.sc&&T<BEAT.WALK.sc){
      HEAD('THEY DO NOT CANCEL');
      FRAME({noBarLab:true});
      altScale(M,{k:0.5,at:ALT_KM});
      if(netC()>0.6) BARNOTE('A GAIN, EVERY DAY',H.rgba(H.mix(P.gold,P.ink,0.20)));
    }

    /* ============ WALK -- the same quantity in metres. The ring that
       has been a foot wide since row 4 swells for a counted day, and
       row 5's four nanoseconds is laid inside it. =================== */
    if(T>=BEAT.WALK.sc&&T<BEAT.BENCH.sc){
      HEAD(after(13,0)?'TEN THOUSAND TIMES THE NOISE'
          :after(12,0)?'ACCUMULATED OVER ONE DAY'
                      :'ELEVEN KILOMETRES OF LIGHT');
      FRAME({hotRing:after(12,0), spanRing:after(11,8)});
      if(after(13,0)){
        /* the clocks' own noise, drawn on the SAME ring scale */
        const r=ringPx(CS_NS*RING_M0);
        ringPix(Q.cx,Q.ground,r,Math.max(2,r*0.30),
                H.rgba(H.mix(P.green,P.ink,0.16)),2);
        px(CS_NS+' NS OF DRIFT',Q.cx,Q.ground-r*0.30-20,14,
           H.rgba(H.mix(P.green,P.ink,0.20)),'center','"Silkscreen"');
      }
      if(after(11,8)) RINGNOTE('MORE THAN '+SPOKEN_KM+' KM ACROSS',
                               H.rgba(H.mix(P.red,P.ink,0.18)));
    }

    /* ============ BENCH -- the answer. Not computed in flight: the
       oscillator leaves the factory wrong on purpose, and the two hands
       converge over the WHOLE of row 16 rather than snapping. ======= */
    if(T>=BEAT.BENCH.sc&&T<BEAT.CHECK.sc){
      HEAD(after(15,0)?'BUILT WRONG ON PURPOSE':'FIXED BEFORE IT FLIES');
      FRAME({rlabel:gapAt(M)<0.04?'LOCKED':'ORBIT'});
      /* LEFT of the bar is where the axis and its tick numbers live, and a
         34px dial put its rim through '20' and buried '10' entirely. The
         right half of the chart is empty. */
      benchDial(M,{x:Q.bars.net+96, k:mp(VO[14].t[6],VO[14].t[11]),
                   turn:H.ease.inOut(mp(VO[15].t[2],VO[15].t[6]))});
      if(after(15,8)) DIALNOTE('SEEN FROM THE GROUND: RIGHT',
                               H.rgba(H.mix(P.green,P.ink,0.20)));
    }

    /* ============ CHECK -- a confirmation of a factory setting, drawn
       as a measured bar climbing to a mark that was already waiting.
       This is NOT a test of relativity and must never look like one. */
    if(T>=BEAT.CHECK.sc&&T<BEAT.END.sc){
      HEAD('MEASURED IN ORBIT, '+NTS2);
      FRAME();
      checkRig(M,{k:mp(VO[16].t[0],VO[16].t[4]),
                  run:H.ease.inOut(mp(VO[16].t[4],VO[16].t[12]))});
    }

    /* ============ END -- the sign is a property of ALTITUDE. Drag the
       radius down the same scale and the same two terms cross over on
       their own: the same clock, now losing. ======================== */
    if(T>=BEAT.END.sc){
      HEAD('LOWER DOWN, THE SPEED WINS');
      FRAME();
      altScale(M,{k:1,at:endKm(M)});
      const b=barState(M);
      if(b.net<0) BARNOTE('THE SAME CLOCK, LOSING',
                          H.rgba(H.mix(P.cyan,P.ink,0.18)));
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
