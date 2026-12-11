/* ===== #054 -- WHY DID THE TACOMA NARROWS BRIDGE FALL DOWN? =========
   WHAT WENT WRONG. The gate, the sources and the refusal list live in
   ../next20/054-flutter/GATE.md; what follows is the short form that has
   to stay in front of anyone editing this file.

   THE ONE DIAGRAM: ONE DECK SECTION SEEN END-ON rocking on a pivot, with
   ONE ENERGY BAR beside it, and THE SWING standing next to the pair for
   the whole piece as the thing the bridge is NOT. The swing arrives in
   SWING (row 2) and is still on frame at the end card; the hand comes off
   it in row 17 and it dies while the deck beside it does not. That
   contrast is the takeaway and it is the only reason the last shot works.

   THE METRONOME IS THE HINGE, DRAWN AS AN OBJECT. It is introduced over
   the hand in row 3 as the wind's rhythm, fails to lock to the vortex
   train in row 7, and in row 8 physically crosses the frame and clamps
   onto the deck. The turn of the episode is a thing travelling, not a
   sentence.

   TWO INSTRUMENTS ARE SET EARLY AND CASHED LATE: the wind-gauge mark made
   in row 4 is the same mark that lands past the shaded band in row 14,
   and the energy bar opened in row 11 is what rows 12, 16 and 18 are read
   against.

   THREE OSCILLATORS RUN FREE. The swing swings, the deck rocks, the
   vortices shed -- each from its first appearance to the end card,
   without a boolean. None of them stops when its sentence does.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that the wind matched the bridge's natural frequency. This is the
     folk answer and the whole point of the piece. It is refused with a
     number, not an assertion: the only periodic thing in the wind was
     vortex shedding, at about FOUR TIMES the bridge's rate. The piece
     shows what resonance IS -- a push arriving at the structure's own
     rate, from outside -- before it shows the bridge did not have one.
   - NOT that "soldiers break step" is the same phenomenon. That is forced
     resonance, and it is a fine example of it; this is the opposite. No
     marching column, no wine glass, no opera singer: each would
     re-install the picture the episode exists to remove. The swing is
     used once, and only to be taken away.
   - NOT that the 1941 report got it wrong, or that the engineers were
     negligent. The Carmody board found "excessive flexibility", which is
     true and was the right design lesson; flutter as a named, quantified
     mechanism came out of the wind-tunnel work that followed, and that
     table is from 1971. The piece blames a textbook tradition, which is
     what Billah and Scanlan blame.
   - NOT that this is aircraft wing flutter. Wing flutter couples TWO
     degrees of freedom, bending and torsion, into a new binary mode; this
     is separated-flow flutter driving mainly ONE. The piece draws a
     single twisting degree of freedom and never shows a wing.
   - NOT a single number for the critical wind speed. Three estimates sit
     in one paper -- 15.91 mph (full-bridge model), 17.0 to 30.6 (section
     model, as a function of a damping that "was not known"), 18 to 27
     (Karman and Dunn). The screen shades a BAND from sixteen to thirty,
     never a line. 42 is past the far end of all of them, which is the
     only comparison the argument needs.
   - NOT that vortex shedding played no part in the bridge's life. It did:
     the vertical undulations that earned it "Galloping Gertie" are
     vortex-induced, and were self-limiting and safe. Deleting that would
     make 7 November look like the only windy day.
   - NOT a minute count for how long it twisted. Billah and Scanlan say
     "some 45 min"; WSDOT's timeline gives 59. The narrator says "about an
     hour" and the piece prints no number.
   - NOT eyewitness colour, no dog, and no 45-degree figure spoken as if
     it were an instrument reading. The piece draws the deck's motion
     rather than quantifying its angle.
   - NOT "we now know exactly". The agency that owns the bridge still says
     the cause "remains a mystery"; the piece follows the physics
     literature, because that is where the measurements are.
   - NOT a feedback-loop primer. #022 `bike` spent the restoring loop and
     #014 `jam` spent the loop running between units in a queue. This loop
     closes inside ONE rigid body and a fluid, with nothing downstream to
     pass it to, and nothing here propagates along a line.            */
const PIECE={ no:54, slug:'flutter', tags:['PHYSICS','HISTORY'],
  strand:'WHAT WENT WRONG',
  verbatim:[0],
  myth:"not resonance",
  title:"why the tacoma narrows bridge actually fell down",
  blurb:"Everyone has seen the film and everyone has been given the same word for it: resonance, the wind pushing in time with the bridge. The measured numbers say otherwise. At forty two miles an hour the air shed vortices off that deck about four times faster than the bridge was twisting, so nothing in the wind was keeping time with the structure. What destroyed it needed no rhythm at all: a deck that twists changes the angle it meets the air at, so the air force follows the motion the deck is already making, and above a threshold wind speed it arrives in step with the deck's velocity and adds energy instead of removing it. That is damping with the sign turned round. Wind tunnels put the threshold for this deck between about sixteen and thirty miles an hour, and the wind that morning was forty two. The threshold sat that low because of the deck itself -- eight feet of solid plate girder where an open truss would have let the air through. Take the hand away from a swing and it stops. There was no hand." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=102.9, VOHASH="d1dd01868f67";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:3.305,w:["Why", "did", "the", "Tacoma", "Narrows", "bridge", "fall", "down?"],t:[0.8, 0.97, 1.14, 1.31, 1.66, 2.05, 2.63, 2.85]},
  {b:'SWING',a:6.805,z:11.984,w:["The", "answer", "taught", "for", "fifty", "years", "is", "resonance.", "Here", "is", "what", "resonance", "is."],t:[6.805, 7.095, 7.545, 7.965, 8.38, 8.795, 9.035, 9.185, 10.165, 10.495, 10.655, 11.145, 11.735]},
  {b:'SWING',a:12.734,z:15.746,w:["A", "push", "that", "arrives", "at", "the", "thing's", "own", "rhythm,", "from", "outside."],t:[12.734, 12.904, 13.034, 13.274, 13.694, 13.814, 14.054, 14.434, 14.634, 15.054, 15.284]},
  {b:'WIND',a:17.596,z:24.364,w:["On", "the", "seventh", "of", "November,", "nineteen", "forty,", "the", "wind", "was", "thirty", "eight", "miles", "an", "hour", "at", "dawn,", "and", "forty", "two", "by", "ten."],t:[17.596, 17.736, 18.016, 18.296, 18.436, 19.026, 19.616, 20.206, 20.366, 20.596, 20.863, 21.129, 21.396, 21.816, 21.896, 22.286, 22.316, 22.596, 22.906, 23.216, 23.526, 24.184]},
  {b:'WIND',a:25.114,z:30.739,w:["At", "forty", "two,", "the", "air", "peels", "off", "the", "deck", "in", "a", "steady", "beat,", "five", "times", "every", "six", "seconds."],t:[25.114, 25.527, 25.941, 26.354, 26.554, 26.824, 27.084, 27.354, 27.484, 27.794, 27.934, 28.024, 28.434, 28.894, 29.194, 29.574, 30.124, 30.174]},
  {b:'TWIST',a:32.589,z:35.571,w:["The", "bridge", "was", "twisting", "once", "every", "five", "seconds."],t:[32.599, 32.809, 33.419, 33.469, 34.059, 34.399, 34.729, 35.029]},
  {b:'TWIST',a:36.321,z:41.046,w:["Four", "times", "out", "of", "step.", "Whatever", "was", "pushing", "that", "bridge", "was", "not", "keeping", "time", "with", "the", "wind."],t:[36.321, 36.521, 36.861, 37.061, 37.461, 37.641, 38.061, 38.241, 38.601, 38.981, 39.561, 39.731, 39.901, 40.301, 40.556, 40.811, 40.861]},
  {b:'BRIDGE',a:42.896,z:44.321,w:["It", "was", "keeping", "time", "with", "the", "bridge."],t:[42.896, 42.986, 43.146, 43.446, 43.626, 43.816, 43.946]},
  {b:'BRIDGE',a:45.071,z:50.17,w:["Twist", "the", "deck", "and", "you", "change", "the", "angle", "it", "meets", "the", "air", "at.", "So", "the", "force", "depends", "on", "the", "twist."],t:[45.181, 45.411, 45.621, 46.111, 46.151, 46.321, 46.801, 46.941, 47.311, 47.401, 47.701, 47.811, 47.971, 48.671, 48.781, 48.901, 49.141, 49.391, 49.711, 49.751]},
  {b:'ALIGN',a:52.02,z:57.259,w:["Which", "means", "the", "air", "can", "push", "hardest", "exactly", "when", "the", "deck", "is", "already", "moving", "fastest."],t:[52.02, 52.33, 52.64, 52.91, 53.02, 53.21, 53.46, 53.94, 54.68, 54.98, 55.25, 55.57, 55.66, 56.2, 56.66]},
  {b:'ALIGN',a:58.009,z:64.185,w:["That", "is", "what", "damping", "does,", "with", "the", "sign", "turned", "round.", "Damping", "takes", "energy", "out", "of", "every", "cycle."],t:[58.009, 58.279, 58.409, 58.679, 59.149, 59.489, 59.759, 60.132, 60.504, 60.877, 61.249, 61.869, 62.279, 62.839, 63.059, 63.229, 63.649]},
  {b:'SIGN',a:66.035,z:69.442,w:["Above", "a", "certain", "wind", "speed", "it", "puts", "energy", "in", "instead."],t:[66.035, 66.425, 66.505, 67.135, 67.375, 67.815, 67.975, 68.295, 68.715, 68.865]},
  {b:'SIGN',a:70.192,z:75.261,w:["Tunnel", "tests", "put", "that", "speed,", "for", "this", "deck,", "between", "sixteen", "and", "thirty", "miles", "an", "hour."],t:[70.252, 70.652, 71.052, 71.272, 71.582, 72.052, 72.242, 72.912, 72.922, 73.492, 74.062, 74.307, 74.552, 74.872, 74.972]},
  {b:'BAND',a:77.111,z:79.006,w:["The", "wind", "that", "morning", "was", "forty", "two."],t:[77.111, 77.311, 77.581, 77.851, 78.431, 78.629, 78.826]},
  {b:'BAND',a:79.756,z:86.373,w:["The", "threshold", "sat", "that", "low", "because", "of", "the", "deck.", "Eight", "feet", "of", "solid", "plate,", "where", "a", "truss", "would", "have", "let", "the", "air", "through."],t:[79.756, 79.966, 80.606, 80.816, 81.096, 81.296, 81.806, 81.976, 82.466, 82.666, 82.866, 83.176, 83.346, 83.816, 84.516, 84.626, 84.736, 84.956, 85.146, 85.216, 85.416, 85.616, 85.806]},
  {b:'GROW',a:88.223,z:92.175,w:["It", "twisted", "for", "about", "an", "hour,", "every", "cycle", "bigger", "than", "the", "one", "before."],t:[88.223, 88.523, 89.053, 89.323, 89.753, 90.343, 90.383, 90.683, 90.963, 91.303, 91.533, 91.703, 91.863]},
  {b:'GROW',a:92.925,z:95.662,w:["Take", "the", "hand", "away", "from", "a", "swing", "and", "it", "stops."],t:[92.985, 93.215, 93.425, 93.715, 94.015, 94.295, 94.365, 94.905, 94.935, 95.075]},
  {b:'END',a:97.512,z:98.292,w:["There", "was", "no", "hand."],t:[97.522, 97.802, 97.982, 98.102]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:3.305},
  SWING:{sc:6.4,a:6.805,z:15.746},
  WIND:{sc:17.2,a:17.596,z:30.739},
  TWIST:{sc:32.19,a:32.589,z:41.046},
  BRIDGE:{sc:42.5,a:42.896,z:50.17},
  ALIGN:{sc:51.62,a:52.02,z:64.185},
  SIGN:{sc:65.63,a:66.035,z:75.261},
  BAND:{sc:76.71,a:77.111,z:86.373},
  GROW:{sc:87.82,a:88.223,z:95.662},
  END:{sc:97.11,a:97.512,z:98.292},
};
const SENT={
  HOOK:[0],
  SWING:[1,2],
  WIND:[3,4],
  TWIST:[5,6],
  BRIDGE:[7,8],
  ALIGN:[9,10],
  SIGN:[11,12],
  BAND:[13,14],
  GROW:[15,16],
  END:[17],
};
/* ===== #054 flutter -- THE ONE DIAGRAM ===============================
   ONE DECK SECTION SEEN END-ON, rocking on a pivot, with ONE ENERGY BAR
   beside it -- and THE SWING standing next to the pair from row 2 to the
   end card as the thing the bridge is NOT.

   The upper band is the bridge: the deck on its pivot, the air arriving
   from the left, the vortex train rolling off the back, and the bar at the
   right edge reading the net energy per half-swing against one zero line.
   The lower band is everything the bridge is measured against: the swing
   on the left, the wind gauge on the right, and under both of them the one
   mph ruler that the gauge's own mark lands on in BAND.

   TWO ACTS, as in #053. Until WIND the swing owns the lower band on its
   own, centred and large; when the gauge arrives the swing migrates left
   and shrinks to make room. The compression is animated across the beat
   boundary so the swing is CARRIED rather than replaced -- it has to be
   the same swing in row 17 that it was in row 2, or the last shot says
   nothing.

   THE METRONOME IS THE HINGE, AND IT IS AN OBJECT. It ticks over the hand
   in SWING at the swing's own rate and locks. In TWIST it is moved up to
   the vortex train and set to the AIR's rate, where its lock bracket
   flickers and fails -- not because a flag was set, but because 0.847 Hz
   against 0.2 Hz genuinely does not line up, and the bracket is computed
   from the two phases. In BRIDGE it travels across the frame and clamps
   onto the deck, and the lock holds from there to the end card.

   NOTHING IN THIS PIECE FLIPS. The deck rocks, the swing swings and the
   vortices shed from their first appearance to SHUT, each a continuous
   function of time. A rate that snaps is a rate nobody believes.      */

/* --- the arithmetic. Every spoken number is recomputed below, so a figure
       that stops supporting its sentence shouts at build time. --- */
const U_MPH   = 42;      // Farquharson, 7 Nov 1940, ~10 a.m. (B&S p.120)
const U_DAWN  = 38;      // WSDOT: measured at 7:30 a.m.
const STROUHAL= 0.11;    // B&S p.120, verbatim, for this deck
const D_FT    = 8;       // the frontal depth: eight feet of solid plate
const F_DECK  = 0.2;     // Hz -- Farquharson's 12 c/m, the fatal mode
const T_DECK  = 5;       // seconds per twist, spoken
const F_SHED  = 5/6;     // spoken: "five times every six seconds"
const RATIO   = 4;       // spoken: "four times out of step"
const BAND_LO = 16, BAND_HI = 30;   // mph -- the wind-tunnel band, NOT a line
const B_FT    = 39;      // deck width (B&S p.123)
const SPAN_FT = 2800;    // centre span, from WSDOT's 1/350 depth ratio
const SCALE_MAX = 48;    // the mph ruler's top -- it must hold 42 with air
const YEARS   = 50;      // "the answer taught for fifty years"
const F_SWING = 0.5;     // the swing's own rate. Arbitrary, and deliberately
                         // unlike either real rate in the piece: it is an
                         // analogy, and a swing that ticked at 0.2 Hz would
                         // invite the viewer to read it as the bridge.

(()=>{ const bad=[];
  const fts = U_MPH*5280/3600;              // 61.6 ft/s
  const fs  = STROUHAL*fts/D_FT;            // 0.847 Hz
  /* The spoken rate is "five times every six seconds" -- 0.833 Hz -- and the
     Strouhal relation on the paper's own S and D gives 0.847. They are the
     same number at the precision anybody can hear. Testing equality here
     would force the narrator to say "zero point eight four seven hertz",
     which is the kind of precision this subject does not have: the paper
     itself rounds it to "close to 1 Hz". */
  if(Math.abs(fs-F_SHED)>0.03)
    bad.push('spoken '+F_SHED.toFixed(3)+' Hz vs Strouhal '+fs.toFixed(3));
  if(Math.round(fs/F_DECK)!==RATIO)
    bad.push('the ratio is '+(fs/F_DECK).toFixed(2)+', not '+RATIO);
  if(Math.abs(1/F_DECK-T_DECK)>1e-9)
    bad.push(F_DECK+' Hz is not one twist every '+T_DECK+' s');
  /* the band's low end is the full-bridge model's 15.91 mph, rounded; its
     high end is the section model's 30.6. Three estimates, one band, and
     the only comparison the argument needs is that 42 is past all of it. */
  if(Math.round(15.91)!==BAND_LO) bad.push('15.91 rounds to '+Math.round(15.91)+', not '+BAND_LO);
  if(Math.abs(BAND_HI-30.6)>1)    bad.push('the band must reach the section model 30.6');
  if(BAND_LO>=BAND_HI)            bad.push('the band must be a band, not a line');
  if(U_MPH<=BAND_HI)              bad.push(U_MPH+' must sit PAST the far end of the band');
  if(U_DAWN>=U_MPH)               bad.push('dawn must be below ten o clock');
  if(SCALE_MAX<=U_MPH)            bad.push('the ruler must hold '+U_MPH+' with room');
  /* WSDOT gives two ratios for the same deck -- 1/350 of the span deep, and
     1-to-72 wide. They have to describe one bridge, and agreeing with Billah
     and Scanlan's independently quoted B = 39 ft is the check that they do. */
  if(D_FT*350!==SPAN_FT)          bad.push('8 ft at 1/350 is not a '+SPAN_FT+' ft span');
  if(Math.round(SPAN_FT/72)!==B_FT)
    bad.push('1-to-72 gives '+(SPAN_FT/72).toFixed(1)+' ft, not B='+B_FT);
  if(bad.length) console.error('FLUTTER: '+bad.join('  '));
})();

/* ===== GEOMETRY -- derived, nothing placed by eye ==================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;
  /* THE BRIDGE BAND. The deck's pivot sits left of centre on purpose: the
     vortex train has to have somewhere to go, and a train that runs out of
     frame two shed cycles after it starts cannot show a rhythm. */
  /* SIZES. The first build drew all of this at about two thirds of these
     numbers and every sweep came back zero -- a 120x14 deck is inside the
     frame, inside its margins, legible by the letter of every check, and on
     the contact sheet it reads as a pencil. The deck is the instrument the
     whole piece is about and it gets the room that says so. */
  const stage={x:IL, y:IT+22, w:IR-IL, h:214};
  const deck ={x:IL+128, y:IT+22+94, half:62, dep:26};
  const bar  ={x:IR-34, y:IT+22+10, w:24, h:190};
  const barZero=bar.y+Math.round(bar.h*0.58);
  /* THE MEASURING BAND, in two acts. swing1 is act one: the swing alone in
     the lower half, centred and large. swing2 is act two, after the gauge
     arrives. Lerped across the WIND boundary -- see swingPos(). */
  const swing1={cx:cx,     cy:IT+290, rope:120, s:1.30};
  const swing2={cx:IL+70,  cy:IT+268, rope:92,  s:0.90};
  const gauge ={cx:IR-92,  cy:IT+306, r:52};
  /* THE ONE RULER. The gauge's mark lands on it in BAND and the shaded band
     is drawn across it; nothing else in this piece has an axis. */
  const scale={x:IL+20, y:IB-74, w:(IR-20)-(IL+20)};
  const stripY=stage.y+stage.h-26;
  return {cx, head, stage, deck, bar, barZero, swing1, swing2, gauge, scale,
          stripY, under:IB-12, open:{cx:LW/2, cy:BOX[1]+128, s:52}};
})();

const RND=H.rng(540);
const JIT=Array.from({length:120},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* ===== pixel-honest polygon drawing ==================================
   Everything here rotates, and canvas transforms antialias -- which is the
   one thing this house style does not do. So the corners are rotated in
   arithmetic and the fill is a scanline at integer rows. */
const rot=(ox,oy,dx,dy,a)=>[ox+dx*Math.cos(a)-dy*Math.sin(a),
                            oy+dx*Math.sin(a)+dy*Math.cos(a)];
function fillPoly(pts,col){
  const ys=pts.map(p=>p[1]);
  const y0=Math.round(Math.min.apply(null,ys)), y1=Math.round(Math.max.apply(null,ys));
  B.fillStyle=col;
  for(let y=y0;y<=y1;y++){
    const xs=[];
    for(let i=0;i<pts.length;i++){
      const a=pts[i], b=pts[(i+1)%pts.length];
      if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))
        xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]));
    }
    if(xs.length<2) continue;
    xs.sort((p,q)=>p-q);
    for(let i=0;i+1<xs.length;i+=2){
      const x0=Math.round(xs[i]), x1=Math.round(xs[i+1]);
      if(x1>x0) B.fillRect(x0,y,x1-x0,1);
    }
  }
}

/* ===== THE TWO FREE OSCILLATORS ======================================
   Both are closed-form functions of time with no state and no boolean, so
   neither can stop when its sentence does. The deck's amplitude is the
   piece's whole second half: it is flat while the bar is draining and
   exponential from GROW, because energy going IN each cycle is energy that
   was not there to be removed. */
const DECK_T0=()=>BEAT.SWING.sc-6;
function deckAmp(m){
  const g=(typeof BEAT!=='undefined'&&BEAT.GROW)?BEAT.GROW.sc:1e9;
  const base=0.085;                                  // ~5 degrees, all piece
  if(m<g) return base;
  return Math.min(0.40, base*Math.exp((m-g)*0.125));
}
const deckTilt=(m)=>deckAmp(m)*Math.sin(2*Math.PI*F_DECK*(m-DECK_T0()));
/* the deck's angular SPEED, normalised -- ALIGN draws the force arrow
   against this, which is the entire mechanism: the air's push is in phase
   with the velocity, which is what damping is, with the sign turned round. */
const deckVel=(m)=>Math.cos(2*Math.PI*F_DECK*(m-DECK_T0()));

function swingAmp(m){
  const a=(typeof VO!=='undefined')?VO[1].t[0]:0;
  if(m<a) return 0;
  const off=VO[16].t[2];                             // "Take the hand away"
  const grow=Math.min(0.40, 0.10+0.05*Math.floor((m-a)*F_SWING));
  if(m<off) return grow;
  return grow*Math.exp(-(m-off)*0.62);
}
const swingAng=(m)=>swingAmp(m)*Math.sin(2*Math.PI*F_SWING*(m-(VO[1].t[0]||0)));

/* the swing's place in the frame, in time. ONE source, read by swingRig()
   and by the pointer table, so the two can never disagree about where the
   seat is -- #053 lost three sweeps to captions positioned from a constant
   while the instrument they belonged to had moved. */
function swingPos(m){
  const a=(typeof BEAT!=='undefined'&&BEAT.WIND)?BEAT.WIND.sc-0.6:1e9;
  const k=H.ease.inOut(H.clamp((m-a)/1.2));
  const A=Q.swing1, Bz=Q.swing2;
  return {cx:H.lerp(A.cx,Bz.cx,k), cy:H.lerp(A.cy,Bz.cy,k),
          rope:H.lerp(A.rope,Bz.rope,k), s:H.lerp(A.s,Bz.s,k)};
}

/* ===== THE ENERGY BAR ================================================
   A running sum of the net energy per HALF swing -- half, not whole,
   because damping does its work on both halves of a cycle and a bar that
   moved once every five seconds moved twice in its own beat and read as
   broken. It never resets, it is never redrawn somewhere else, and rows
   12, 16 and 18 are all read against this one zero line. */
const BAR_OPEN=()=>VO[10].t[2];
const BAR_FLIP=()=>VO[11].t[5];
function barVal(m){
  const a=BAR_OPEN(); if(m<a) return null;
  const b=BAR_FLIP();
  const half=(t)=>Math.floor((t-a)*2*F_DECK);
  if(m<b) return Math.max(-0.80,-0.19*half(m));
  const base=Math.max(-0.80,-0.19*half(b));
  return Math.min(1,base+0.20*(half(m)-half(b)));
}

function energyBar(m,o){
  o=o||{};
  const Bx=Q.bar, z=Q.barZero;
  if(SCENE)SCENE.push({x:Bx.x-6,y:Bx.y-14,w:Bx.w+12,h:Bx.h+28,k:'barbox'});
  rect(Bx.x,Bx.y,Bx.w,Bx.h,H.rgba(H.mix(P.ice,P.ink,0.94)));
  linePix([[Bx.x,Bx.y],[Bx.x+Bx.w,Bx.y],[Bx.x+Bx.w,Bx.y+Bx.h],
           [Bx.x,Bx.y+Bx.h],[Bx.x,Bx.y]],dimc(0.30),1);
  rect(Bx.x-6,z,Bx.w+12,1,dimc(0.18));
  const v=o.val;
  if(v===null||v===undefined) return;
  const up=v>0;
  const room=up?(z-Bx.y-3):(Bx.y+Bx.h-z-3);
  const h=Math.round(Math.min(1,Math.abs(v))*room);
  const col=up?P.red:P.cyan;
  for(let y=0;y<h;y+=5){
    const k=y/Math.max(1,h);
    rect(Bx.x+2, up?(z-5-y):(z+1+y), Bx.w-4, 4,
         H.rgba(H.mix(col,P.ink,0.02+0.36*k)));
  }
  /* saturated and still filling: the end card's whole point is that nothing
     is taking it out, so the bar must not look finished when it runs out of
     track. One chevron, pulsing on the same half-cycle the notches use. */
  if(up&&Math.abs(v)>=0.99){
    const p=((m*2*F_DECK)%1);
    if(p<0.5) linePix([[Bx.x+2,Bx.y-4],[Bx.x+Bx.w/2,Bx.y-10],
                       [Bx.x+Bx.w-2,Bx.y-4]],H.rgba(P.red),1);
  }
}

/* ===== THE DECK SECTION ==============================================
   Eight feet of solid plate girder, closed end to end: a blunt wall the
   air separates from. The truss variant is the SAME silhouette with the
   field left open, which is the only difference that matters and the only
   difference drawn. */
function deckSection(m,o){
  o=o||{};
  const D=Q.deck, a=o.tilt===undefined?deckTilt(m):o.tilt;
  const half=o.half||D.half, dep=o.dep||D.dep, h=dep/2;
  const ox=(o.x===undefined?D.x:o.x), oy=(o.y===undefined?D.y:o.y);
  const hw=half*Math.abs(Math.cos(a))+h*Math.abs(Math.sin(a));
  const hh=half*Math.abs(Math.sin(a))+h*Math.abs(Math.cos(a));
  if(SCENE&&!o.quiet)
    SCENE.push({x:Math.round(ox-hw-8),y:Math.round(oy-hh-10),
                w:Math.round(2*hw+16),h:Math.round(2*hh+22),k:'deckbox'});
  const R=(dx,dy)=>rot(ox,oy,dx,dy,a);
  const lit =H.rgba(P.paper);
  const mid =H.rgba(H.mix(P.bone,P.ink,0.10));
  const deep=H.rgba(H.mix(P.bone,P.ink,0.38));
  if(o.truss){
    fillPoly([R(-half,-h),R(half,-h),R(half,-h+4),R(-half,-h+4)],lit);
    fillPoly([R(-half,h-3),R(half,h-3),R(half,h),R(-half,h)],mid);
    const n=7, step=(2*half)/n;
    for(let i=0;i<n;i++){
      const x0=-half+i*step, x1=x0+step;
      linePix([R(x0,-h+4),R(x1,h-3)],H.rgba(H.mix(P.green,P.ink,0.30)),1);
      linePix([R(x1,-h+4),R(x0,h-3)],H.rgba(H.mix(P.green,P.ink,0.30)),1);
    }
    for(let i=0;i<=n;i++)
      linePix([R(-half+i*step,-h+4),R(-half+i*step,h-3)],deep,1);
  }else{
    fillPoly([R(-half,-h),R(half,-h),R(half,h),R(-half,h)],deep);
    fillPoly([R(-half,-h),R(half,-h),R(half,-h+4),R(-half,-h+4)],lit);
    /* the two plate girders -- the blunt faces, and the whole reason the
       threshold sat where it did */
    for(const s of [-1,1])
      fillPoly([R(s*(half-8),-h),R(s*half,-h),R(s*half,h),R(s*(half-8),h)],mid);
    for(let x=-half+12;x<half-10;x+=11)
      linePix([R(x,-h+6),R(x,h-1)],H.rgba(H.mix(P.bone,P.ink,0.52)),1);
  }
  linePix([R(-half,-h),R(half,-h),R(half,h),R(-half,h),R(-half,-h)],
          H.rgba(H.mix(P.paper,P.ink,0.10)),2);
  /* the pivot: one degree of freedom, and the piece never draws a second */
  if(!o.nopivot){
    fillPoly([[ox-9,oy+h+11],[ox+9,oy+h+11],[ox,oy+h+1]],dimc(0.24));
    rect(ox-2,oy-2,5,5,H.rgba(P.gold));
  }
  return {a,hw,hh};
}

/* ===== THE AIR =======================================================
   Dashes, travelling. Upstream only while the section is solid: the point
   of the plate girder is that the air does NOT get through, and drawing a
   streamline out the other side would answer row 15 twelve beats early. */
function airflow(m,o){
  o=o||{};
  const D=Q.deck, tilt=o.tilt===undefined?deckTilt(m):o.tilt;
  const n=o.n||7, x0=Q.stage.x+4, x1=D.x-D.half-10;
  const col=H.rgba(H.mix(P.ice,P.ink,o.dim?0.56:0.26));
  const still=H.rgba(H.mix(P.ice,P.ink,o.dim?0.84:0.72));
  for(let i=0;i<n;i++){
    const f=(i/(n-1))-0.5;
    const y=Math.round(D.y+f*58-tilt*22*(1-Math.abs(f))); // bends with the deck
    rect(x0,y,x1-x0,1,still);
    for(let k=0;k<2;k++){
      const ph=((m*0.75+i*0.19+k*0.5)%1);
      rect(Math.round(x0+ph*(x1-x0-12)),y,12,1,col);
    }
  }
  if(o.through){          /* only the truss lets it out the other side */
    const x2=D.x+D.half+10, x3=x2+70;
    for(let i=0;i<n;i++){
      const f=(i/(n-1))-0.5;
      const y=Math.round(D.y+f*58-tilt*22*(1-Math.abs(f)));
      rect(x2,y,x3-x2,1,H.rgba(H.mix(P.green,P.ink,0.72)));
      for(let k=0;k<2;k++){
        const ph=((m*0.75+i*0.19+k*0.5)%1);
        rect(Math.round(x2+ph*(x3-x2-12)),y,12,1,
             H.rgba(H.mix(P.green,P.ink,0.14)));
      }
    }
  }
}

/* one shed vortex, drawn as a short spiral */
function swirl(x,y,r,dir,col,al){
  const steps=28, pts=[];
  for(let i=0;i<=steps;i++){
    const th=(i/steps)*12.6*dir, rr=r*(0.10+0.90*Math.pow(i/steps,1.35));
    pts.push([x+Math.cos(th)*rr, y+Math.sin(th)*rr*0.80]);
  }
  linePix(pts,H.rgba(H.mix(col,P.ink,0.05+0.46*(1-H.clamp(al)))),2);
}

/* ===== THE VORTEX TRAIN ==============================================
   The wind, and the wind does not stop. Once WIND starts it, it sheds for
   the rest of the piece at F_SHED -- which is the number the refutation is
   made of, so it is the shed RATE and not a decorative speed. */
const SHED_T0=()=>VO[4].t[6];
function vortexTrain(m,o){
  o=o||{};
  const D=Q.deck, t0=SHED_T0();
  if(m<t0) return 0;
  const x0=D.x+D.half+12, x1=Q.stage.x+Q.stage.w-44;
  const spd=o.spd||28, life=(x1-x0)/spd;
  const k0=Math.floor((m-t0)*F_SHED);
  let shown=0;
  for(let i=0;i<=Math.ceil(life*F_SHED)+1;i++){
    const k=k0-i; if(k<0) continue;
    const age=(m-t0)-k/F_SHED; if(age<0) continue;
    const x=x0+age*spd; if(x>x1) continue;
    const up=(k%2===0)?-1:1;
    swirl(x, D.y+up*15, 7+age*1.5, up, (k%2?P.cyan:P.ice), 1-age/life);
    shown++;
  }
  return shown;
}

/* ===== THE METRONOME -- the hinge, drawn as an object =================
   It carries a rate and a thing to compare that rate against, and its lock
   bracket is COMPUTED from the two phases. In TWIST it is set to the air
   and the bracket genuinely cannot hold, because 0.847 against 0.2 does
   not line up; in BRIDGE it is set to the deck and holds for the rest of
   the piece. No boolean anywhere says "now it fails". */
function metronome(m,o){
  o=o||{};
  const x=Math.round(o.x), y=Math.round(o.y), s=o.s||1;
  const bw=Math.round(24*s), bh=Math.round(34*s);
  if(SCENE&&!o.quiet)
    SCENE.push({x:x-bw/2-10,y:y-bh-14,w:bw+20,h:bh+20,k:'metrobox'});
  fillPoly([[x-bw/2,y],[x+bw/2,y],[x+bw/4,y-bh],[x-bw/4,y-bh]],
           H.rgba(H.mix(P.gold,P.ink,0.34)));
  linePix([[x-bw/2,y],[x+bw/2,y],[x+bw/4,y-bh],[x-bw/4,y-bh],[x-bw/2,y]],
          H.rgba(H.mix(P.gold,P.ink,0.04)),2);
  /* the caller may hand in the arm ANGLE rather than a rate. It has to be
     able to: the metronome changes what it is keeping time with twice, and a
     rate swapped mid-travel jumps the arm's phase, which reads as a glitch
     rather than as a hand-off. Blending the two angles is continuous by
     construction. */
  const ang=(o.ang===undefined)
    ? 0.62*Math.sin(2*Math.PI*((m-(o.t0||0))*(o.rate||F_SWING)))
    : o.ang;
  const L=bh*0.92;
  linePix([[x,y-3],[x+Math.sin(ang)*L, y-3-Math.cos(ang)*L]],H.rgba(P.gold),2);
  rect(Math.round(x+Math.sin(ang)*L)-3,Math.round(y-3-Math.cos(ang)*L)-3,6,6,
       H.rgba(P.gold));
  if(o.lit!==undefined){
    const lit=o.lit;
    const c=H.rgba(lit?P.green:H.mix(P.red,P.ink,0.34));
    linePix([[x-bw/2-8,y-bh+4],[x-bw/2-8,y+3]],c,2);
    linePix([[x+bw/2+8,y-bh+4],[x+bw/2+8,y+3]],c,2);
    return lit;
  }
  return false;
}

/* ===== THE SWING -- the thing the bridge is NOT =======================
   On frame from row 2 to SHUT. The hand is a separate argument from the
   seat: swingAmp() grows while the hand is on it and decays the moment row
   17 takes it off, and the deck beside it does neither. */
function swingRig(m,o){
  o=o||{};
  const S=swingPos(m), s=S.s;
  const ang=o.ang===undefined?swingAng(m):o.ang;
  const beamW=Math.round(104*s), rope=S.rope;
  const bx=Math.round(S.cx), by=Math.round(S.cy);
  const sx=bx+Math.sin(ang)*rope, sy=by+Math.cos(ang)*rope;
  if(SCENE)SCENE.push({x:Math.round(bx-beamW/2-14),y:by-14,
                       w:beamW+28,h:Math.round(rope+30),k:'swingbox'});
  /* the frame: an A on each side and a beam across */
  const fc=dimc(0.28);
  linePix([[bx-beamW/2,by],[bx+beamW/2,by]],fc,2);
  linePix([[bx-beamW/2+6,by],[bx-beamW/2-12,by+Math.round(rope*0.56)]],fc,2);
  linePix([[bx+beamW/2-6,by],[bx+beamW/2+12,by+Math.round(rope*0.56)]],fc,2);
  /* the ropes and the seat */
  const gc=H.rgba(H.mix(P.grass,P.ink,0.06));
  linePix([[bx-5,by],[sx-8,sy]],gc,2);
  linePix([[bx+5,by],[sx+8,sy]],gc,2);
  rect(Math.round(sx)-13,Math.round(sy),27,5,H.rgba(P.grass));
  /* the arc it is cutting, so a still frame still says "swinging" */
  const A=swingAmp(m);
  if(A>0.01){
    for(let i=-7;i<=7;i++){
      const th=A*(i/7);
      rect(Math.round(bx+Math.sin(th)*rope)-1,
           Math.round(by+Math.cos(th)*rope)+10,2,2,dimc(0.34));
    }
  }
  /* THE HAND. It pushes once a cycle, at the far end of the arc, and it is
     the only thing in the lower half that ever stops. */
  if(o.hand){
    const ph=((m-(VO[1].t[0]||0))*F_SWING)%1;
    const push=ph>0.72?H.clamp((ph-0.72)/0.16):0;
    const hx=bx-Math.sin(A)*rope-16-push*-10, hy=by+Math.cos(A)*rope;
    const hc=H.rgba(H.mix(P.orange,P.ink,push>0?0.00:0.22));
    rect(Math.round(hx)-8,Math.round(hy)-6,13,12,hc);
    rect(Math.round(hx)+5,Math.round(hy)-2,7,4,hc);
  }
  return {bx,by,sx,sy,rope,beamW,amp:A};
}

/* ===== THE WIND GAUGE ================================================
   A dial with a needle that climbs and stops twice, leaving a mark each
   time. The second mark is the object BAND drops onto the ruler -- it is
   not redrawn there, it travels. */
function windGauge(m,o){
  o=o||{};
  const G=Q.gauge;
  if(SCENE)SCENE.push({x:G.cx-G.r-8,y:G.cy-G.r-8,w:2*G.r+16,h:2*G.r+26,k:'gaugebox'});
  const a0=Math.PI*0.80, a1=Math.PI*0.20;      // sweep, left to right over the top
  const ang=(v)=>a0+(a1-a0)*H.clamp(v/SCALE_MAX);
  const pts=[];
  for(let i=0;i<=26;i++){
    const a=a0+(a1-a0)*(i/26);
    pts.push([G.cx+Math.cos(a)*G.r, G.cy-Math.sin(a)*G.r]);
  }
  linePix(pts,dimc(0.26),2);
  for(let v=0;v<=SCALE_MAX;v+=12){
    const a=ang(v);
    linePix([[G.cx+Math.cos(a)*(G.r-6),G.cy-Math.sin(a)*(G.r-6)],
             [G.cx+Math.cos(a)*G.r,    G.cy-Math.sin(a)*G.r]],dimc(0.22),2);
  }
  for(const mk of (o.marks||[])){
    const a=ang(mk);
    linePix([[G.cx+Math.cos(a)*(G.r-10),G.cy-Math.sin(a)*(G.r-10)],
             [G.cx+Math.cos(a)*(G.r+4), G.cy-Math.sin(a)*(G.r+4)]],
            H.rgba(mk>=U_MPH?P.red:P.gold),2);
  }
  const v=o.val===undefined?0:o.val;
  const a=ang(v);
  linePix([[G.cx,G.cy],[G.cx+Math.cos(a)*(G.r-8),G.cy-Math.sin(a)*(G.r-8)]],
          H.rgba(P.orange),2);
  rect(G.cx-3,G.cy-3,7,7,H.rgba(P.orange));
  px('MPH',G.cx,G.cy+12,14,dimc(0.26),'center','"Silkscreen"');
  return {ang};
}
/* the needle's own history: 38 at dawn, 42 by ten. A ramp with two stops,
   so the beat has motion for its whole length and the marks are LEFT by
   something rather than drawn. */
function gaugeVal(m){
  const s=VO[3].t[0];
  if(m<s) return 0;
  const a=VO[3].t[16], b=VO[3].t[18];
  if(m<a) return H.lerp(0,U_DAWN,H.ease.out(H.clamp((m-s)/Math.max(0.4,a-s))));
  if(m<b) return U_DAWN;
  return H.lerp(U_DAWN,U_MPH,H.ease.inOut(H.clamp((m-b)/1.6)));
}
const gaugeMarks=(m)=>{
  const out=[];
  if(m>=VO[3].t[16]) out.push(U_DAWN);
  if(m>=VO[3].t[18]+1.4) out.push(U_MPH);
  return out;
};

/* ===== THE ONE RULER =================================================
   Laid out under the gauge in SIGN, shaded with the wind-tunnel band, and
   then the gauge's own 42 mark lands on it. A band, never a line: three
   estimates exist in one paper and the damping they all depend on was
   never measured. */
function mphScale(m,o){
  o=o||{};
  const S=Q.scale, k=H.clamp(o.open===undefined?1:o.open);
  if(k<=0.01) return;
  const w=Math.round(S.w*k), x=S.x, y=S.y;
  if(SCENE)SCENE.push({x:x-4,y:y-30,w:w+8,h:64,k:'scalebox'});
  const X=(v)=>x+(v/SCALE_MAX)*S.w;
  rect(x,y,w,2,dimc(0.28));
  for(let v=0;v<=SCALE_MAX;v+=8){
    if(X(v)>x+w) break;
    rect(Math.round(X(v)),y+2,2,6,dimc(0.24));
    px(String(v),Math.round(X(v)),y+10,14,dimc(0.30),'center','"Silkscreen"');
  }
  if(o.band>0.01){
    const bx=Math.round(X(BAND_LO)), bw=Math.round(X(BAND_HI)-X(BAND_LO));
    const bh=Math.round(16*H.clamp(o.band));
    for(let yy=0;yy<bh;yy++)
      dline(y-2-yy,bx,bx+bw,H.rgba(P.ink),
            H.rgba(H.mix(P.orange,P.ink,0.18)),0.78);
    linePix([[bx,y-2-bh],[bx+bw,y-2-bh]],H.rgba(H.mix(P.orange,P.ink,0.06)),2);
    px(BAND_LO+'-'+BAND_HI,Math.round((bx+bx+bw)/2),y-2-bh-16,14,
       H.rgba(P.orange),'center','"Silkscreen"');
  }
  if(o.mark!==undefined&&o.mark!==null){
    const mx=Math.round(X(U_MPH));
    const my=Math.round(H.lerp(Q.gauge.cy,y-6,H.ease.inOut(H.clamp(o.mark))));
    linePix([[mx,my],[mx,y-1]],H.rgba(P.red),2);
    rect(mx-3,my-3,7,7,H.rgba(P.red));
    if(o.mark>=0.98)
      px(String(U_MPH),mx,y-50,32,H.rgba(P.red),'center','"Silkscreen"');
  }
}

/* ===== THE TWO RHYTHMS, SIDE BY SIDE ==================================
   TWIST's whole argument. Two tick rows under the deck, one pulsing at the
   air's rate and one at the bridge's, drifting continuously against each
   other. If a viewer cannot see them running out of step the episode is an
   assertion that the textbook is wrong, which the brief forbids. */
function rhythmStrips(m,o){
  o=o||{};
  /* THE LABELS SIT IN A LEFT GUTTER, not above the rail. Printed at yy-13
     they were crossed by every tick that scrolled past: a tick is drawn
     yy-8..yy+9, so the bottom half of each name had a bar through it. */
  const y=Q.stripY, lab0=Q.stage.x+2, x0=lab0+102, w=(IR-10)-x0;
  if(SCENE)SCENE.push({x:lab0-6,y:y-14,w:(x0+w)-lab0+12,h:44,k:'stripbox'});
  const row=(yy,rate,t0,col,lab)=>{
    rect(x0,yy,w,2,dimc(0.34));
    px(lab,lab0,yy-6,14,H.rgba(H.mix(col,P.ink,0.18)),null,'"Silkscreen"');
    const span=12;                                   // seconds shown
    const k0=Math.ceil((m-span-t0)*rate);
    for(let k=k0;;k++){
      const tk=t0+k/rate; if(tk>m) break;
      const fx=Math.round(x0+w-((m-tk)/span)*w);
      if(fx<x0) continue;
      const fresh=H.clamp(1-(m-tk)/1.1);
      rect(fx,yy-8,2,17,H.rgba(H.mix(col,P.ink,0.04+0.42*(1-fresh))));
      if(fresh>0.5) rect(fx-2,yy-11,5,5,H.rgba(col));
    }
  };
  row(y,      F_SHED, SHED_T0(), P.cyan, 'THE AIR');
  row(y+26,   F_DECK, DECK_T0(), P.gold, 'THE BRIDGE');
}

/* ===== ALIGN's TWO ARROWS ============================================
   The force arrow and the motion arrow, on the deck, through every cycle.
   The force arrow is drawn FROM deckVel -- it is in phase with the
   velocity by construction, which is the whole mechanism, and nothing had
   to be typed to make them line up. */
function phaseArrows(m,o){
  o=o||{};
  const D=Q.deck, a=deckTilt(m), v=deckVel(m);
  const R=(dx,dy)=>rot(D.x,D.y,dx,dy,a);
  /* the force follows whichever quantity the beat is about. 'tilt' is the
     angle of attack (BRIDGE row 9: the force DEPENDS on the twist); 'vel' is
     the velocity (ALIGN row 10: it arrives when the deck is moving fastest,
     which is the mechanism). One function, so the two readings are drawn by
     the same arrow and the viewer sees it change allegiance. */
  const f=(o.src==='tilt')?(a/Math.max(0.001,deckAmp(m))):v;
  const tipM=R(D.half*0.52, -26*v), rootM=R(D.half*0.52,0);
  const tipF=R(-D.half*0.52, 26*f*(o.sign||1)), rootF=R(-D.half*0.52,0);
  const arrow=(r,t,col,lab,labAbove)=>{
    linePix([r,t],col,1);
    const dx=t[0]-r[0], dy=t[1]-r[1], L=Math.max(1,Math.hypot(dx,dy));
    const ux=dx/L, uy=dy/L;
    linePix([[t[0]-ux*6-uy*4,t[1]-uy*6+ux*4],t,
             [t[0]-ux*6+uy*4,t[1]-uy*6-ux*4]],col,1);
    /* THE FORCE LABEL IS RIGHT-ALIGNED off the metronome's left edge. Centred
       on the arrow root it ran from x94 to x178 and the metronome, clamped
       under the pivot at x148..188, stood in its last three letters. */
    if(lab) px(lab,labAbove?Math.round(r[0]):Q.deck.x-26,
               Math.round(labAbove?r[1]-46:r[1]+34),14,col,
               labAbove?'center':'right','"Silkscreen"');
  };
  if(!o.forceOnly)
    arrow(rootM,tipM,H.rgba(P.gold),o.labels?'MOTION':null,true);
  arrow(rootF,tipF,H.rgba(o.sign>0?P.red:(o.sign<0?P.cyan:P.orange)),
        o.labels?(o.sign>0?'AIR ADDS':(o.sign<0?'AIR REMOVES':'AIR')):null,false);
}

/* ===== THE COLD OPEN =================================================
   The deck section drops in and settles onto its pivot. It keeps a small
   rock from the moment it lands, so the piece never has to START the
   oscillation later -- BEATS.md asks for exactly this and it costs
   nothing. */
function COLDOPEN(U,gag){
  const M=U.M, o=Q.open;
  const land=0.95;
  const k=H.ease.out(H.clamp(M/land));
  /* The drop is 70px and not 150. The dialog's bottom edge is DLG[1]+DLG[3]
     = 306, and a section starting at cy-150 begins its fall BEHIND the card:
     checkCard measured the window hiding 37% of the object at t=0. The desk
     object has to be visible for the whole cold open, so the fall has to
     start under the card, not above it. */
  const y=Math.round(H.lerp(o.cy-70,o.cy,k));
  const settle=M>land?Math.exp(-(M-land)*1.6)*0.26:0;
  const rock=M>land?Math.sin(2*Math.PI*F_DECK*(M-land))*0.075:0;
  const tilt=(settle?Math.sin((M-land)*9)*settle:0)+rock;
  /* the pier the pivot stands on */
  if(M>land*0.6){
    fillPoly([[o.cx-16,o.cy+42],[o.cx+16,o.cy+42],[o.cx+9,o.cy+11],[o.cx-9,o.cy+11]],
             dimc(0.52));
  }
  deckSection(M,{x:o.cx,y:y,tilt:tilt,half:o.s,dep:16,quiet:true});
  const g=H.clamp(gag/0.9);
  if(g>0.35) px('ONE SECTION, END ON',o.cx,o.cy+56,14,dimc(0.34),'center','"Silkscreen"');
  /* the object's extent WHERE IT IS, not the union of everywhere it has
     been: a box drawn over the whole fall reads as an object sitting behind
     the card for a second it is nowhere near. */
  if(SCENE)SCENE.push({x:o.cx-o.s-20,y:y-20,w:2*o.s+40,h:(o.cy+64)-(y-20),k:'hookbox'});
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=[
  {n:0,  x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]},
  {n:1,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:2,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:3,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:4,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:5,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:6,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:7,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:8,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:9,  x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:10, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:11, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:12, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:13, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:14, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:15, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:16, x:PX+26, y:CAPY, s:CAPSZ, r:PARK},
  {n:17, x:BOX[0]+56, y:BOX[1]+16, s:14},
];
/* THE POINTER IS AN INSTRUMENT, and this piece needs it exactly once.
   BEATS.md names row 14 as the one sentence with no motion of its own: a
   mark landing on a scale is a plate landing. The hand travels the band and
   stops past its far end, which is the comparison the sentence makes. */
const ACTS=(()=>{
  const A=[], S=Q.scale;
  const X=(v)=>Math.round(S.x+(v/SCALE_MAX)*S.w);
  A.push({t0:+(VO[13].t[0]-0.30).toFixed(3), t1:+(VO[13].t[0]+1.10).toFixed(3),
          a:[X(BAND_LO),S.y-26], b:[X(U_MPH),S.y-26], r:PARK});
  return A;
})();

const CAPS=[['THE WORD EVERYONE IS GIVEN: RESONANCE.',1,7],
            ['AN OUTSIDE PUSH, AT ITS OWN RATE.',2,8],
            [U_DAWN+' MPH AT DAWN, '+U_MPH+' BY TEN.',3,21],
            ['THE AIR PEELS OFF IN A BEAT.',4,12],
            ['THE DECK: ONE TWIST IN '+T_DECK+'s.',5,7],
            [RATIO+'x APART. NOT THE WIND\'S TIME.',6,4],
            ['IT KEPT THE BRIDGE\'S TIME.',7,6],
            ['TWISTING CHANGES THE ANGLE.',8,7],
            ['SO THE FORCE FOLLOWS THE MOTION.',9,14],
            ['DAMPING, WITH THE SIGN TURNED ROUND.',10,9],
            ['PAST A THRESHOLD IT FEEDS INSTEAD.',11,9],
            ['TUNNELS: '+BAND_LO+' TO '+BAND_HI+' MPH.',12,11],
            ['THAT MORNING: '+U_MPH+'.',13,6],
            [D_FT+' FT OF SOLID PLATE DID IT.',14,8],
            ['A TRUSS WOULD HAVE PASSED THE AIR.',14,16],
            ['BIGGER EVERY CYCLE, FOR AN HOUR.',15,8],
            ['A SWING STOPS WHEN THE HAND DOES.',16,9]];
const BOOSTS=[[1,7,1.48,0.34],[3,19,1.50,0.36],[6,4,1.54,0.40],
              [7,6,1.52,0.38],[11,8,1.48,0.34],[13,6,1.56,0.42],
              [16,9,1.46,0.34]];
const BEATLABEL=(T)=>
    T<BEAT.SWING.sc  ? 'TACOMA NARROWS'
  : T<BEAT.WIND.sc   ? 'WHAT RESONANCE IS'
  : T<BEAT.TWIST.sc  ? U_DAWN+' -> '+U_MPH+' MPH'
  : T<BEAT.BRIDGE.sc ? RATIO+'x OUT OF STEP'
  : T<BEAT.ALIGN.sc  ? 'KEEPING ITS OWN TIME'
  : T<BEAT.SIGN.sc   ? 'FORCE FOLLOWS MOTION'
  : T<BEAT.BAND.sc   ? 'THE SIGN FLIPS'
  : T<BEAT.GROW.sc   ? BAND_LO+'-'+BAND_HI+' VS '+U_MPH
  : T<BEAT.END.sc    ? 'CYCLE ON CYCLE' : 'NO HAND';
const WINNAME='flutter';
const MUSIC=[66,[146.83,174.61,220.00,196.00,174.61,146.83,130.81,146.83]];
function SCORE_EVENTS(add,w){
  add(BEAT.SWING.sc+0.25,'click');
  for(let t=VO[1].t[0];t<VO[16].t[2];t+=1/F_SWING) add(t,'tag',1);   // the hand
  add(w(2,8),'blip',2);                        // the metronome starts
  for(let t=VO[3].t[0];t<VO[3].t[18];t+=0.5) add(t,'blip',4);        // the needle
  add(w(3,19),'knock');                        // 42 is clocked
  for(let t=VO[4].t[6];t<BEAT.END.sc;t+=1/F_SHED) add(t,'blip',3);   // shedding
  add(w(6,4),'buzz',1);                        // the lock fails
  add(w(7,6),'snap');                          // it clamps onto the deck
  add(w(8,7),'draw');                          // the angle changes
  add(w(9,14),'mos');                           // the arrows line up
  add(w(10,9),'sub');                          // the bar drains
  add(w(11,8),'zap');                          // the sign flips
  add(w(12,11),'draw');                         // the band is shaded
  add(w(13,6),'knock');                        // the mark lands
  add(w(14,16),'open');                        // the truss drops in
  for(let t=BEAT.GROW.sc;t<BEAT.END.sc;t+=T_DECK) add(t,'crack');    // cycle on cycle
  add(w(16,9),'crumble');                      // the swing dies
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
    const NOTE=(s,y,col)=>px(s,Q.cx,y,14,col||dim(0.26),'center','"Silkscreen"');
    /* A LABEL BELONGS TO ITS INSTRUMENT. The swing's caption used to be
       centred on the frame at a fixed drop below the seat, which in act two
       put it over the middle of the ruler -- "AND IT STOPS" landed on the
       shaded band's own "16-30". It is the swing's label, so it is placed
       from the swing, and it cannot reach the ruler because the swing never
       does. */
    /* ...and the same for the deck. These captions used to sit at the foot
       of the stage, which was empty until the two rhythm strips moved in and
       stayed; after that they landed on the strips' own "THE BRIDGE" label
       three times. A caption about the deck goes above the deck. */
    const DECKNOTE=(s,col)=>px(s,Q.cx,Q.deck.y-58,14,
                               col||dim(0.26),'center','"Silkscreen"');
    const SWINGNOTE=(s,col)=>{ const S=swingPos(M);
      px(s,Math.round(S.cx),Math.round(S.cy+S.rope+16),14,
         col||dim(0.26),'center','"Silkscreen"'); };

    /* --- THE THREE PHASES. Every rhythm in this piece is one of these, and
       nothing anywhere keeps its own private clock. The lock bracket on the
       metronome is COMPUTED from two of them, so "it fails to lock" is a
       fact about 0.847 against 0.2 and not a flag somebody set. --- */
    const phSwing=(m)=>(m-VO[1].t[0])*F_SWING;
    const phAir  =(m)=>(m-SHED_T0())*F_SHED;
    const phDeck =(m)=>(m-DECK_T0())*F_DECK;
    const armOf  =(ph)=>0.62*Math.sin(2*Math.PI*ph);
    const inStep =(a,b)=>Math.abs(((a-b)%1+1.5)%1-0.5)<0.07;

    /* --- THE METRONOME'S JOURNEY. Three stations and two crossings, and the
       arm angle is BLENDED across each crossing rather than the rate being
       swapped, so the hand-off is continuous. Station A is over the hand,
       keeping the swing's time; station B is up at the vortex train, keeping
       the air's; station C is clamped under the deck's pivot, keeping the
       bridge's. B is the only one where the bracket cannot hold. --- */
    const MET=(m)=>{
      /* Station A RIDES THE SWING. It is "over the hand", and the hand moves
         when the swing migrates left at WIND -- pinned to a constant it ended
         up sitting on top of the wind gauge for a whole beat. */
      const S=swingPos(m);
      const A={x:S.cx+86*S.s, y:S.cy+S.rope*0.55, s:1.00},
            Bs={x:Q.deck.x+124, y:Q.stage.y+58, s:0.95},
            C={x:Q.deck.x,      y:250,           s:0.95};
      const aS=armOf(phSwing(m)), aA=armOf(phAir(m)), aD=armOf(phDeck(m));
      if(m<BEAT.TWIST.sc-0.5)
        return {x:A.x,y:A.y,s:A.s,ang:aS,lit:true,at:'swing'};
      if(m<VO[7].t[0]){
        const k=H.ease.inOut(mp(BEAT.TWIST.sc-0.5,BEAT.TWIST.sc+1.0));
        return {x:H.lerp(A.x,Bs.x,k), y:H.lerp(A.y,Bs.y,k), s:H.lerp(A.s,Bs.s,k),
                ang:H.lerp(aS,aA,k), lit:k<0.5?true:inStep(phAir(m),phDeck(m)),
                at:'air'};
      }
      const k=H.ease.inOut(mp(VO[7].t[0],VO[7].t[6]));
      return {x:H.lerp(Bs.x,C.x,k), y:H.lerp(Bs.y,C.y,k), s:H.lerp(Bs.s,C.s,k),
              ang:H.lerp(aA,aD,k), lit:k<0.5?inStep(phAir(m),phDeck(m)):true,
              at:'deck'};
    };
    const METRO=(o)=>{ const q=MET(M);
      metronome(M,{x:q.x,y:q.y,s:q.s,ang:q.ang,lit:q.lit});
      /* clamped on: a short tie from the metronome up to the pivot, so the
         object reads as attached to the bridge and not merely beside it */
      if(q.at==='deck'&&!o)
        linePix([[q.x,q.y-Math.round(34*q.s)-3],[Q.deck.x,Q.deck.y+Q.deck.dep/2+12]],
                H.rgba(H.mix(P.gold,P.ink,0.26)),2);
      return q; };

    /* --- THE SWAP. Row 15 cuts the solid plate away and lowers a truss of
       the same depth into its place -- and then row 16 is the real bridge
       again, so it has to come back. A counterfactual that stays on screen
       stops being one. --- */
    const trussK=(m)=>{
      const a=VO[14].t[9], b=VO[14].t[18], g=BEAT.GROW.sc-0.5;
      if(m<a) return 0;
      if(m<g)  return H.ease.inOut(H.clamp((m-a)/Math.max(0.6,b-a)));
      return 1-H.ease.inOut(H.clamp((m-g)/1.0));
    };

    /* --- THE RULER'S THREE MOVES: it unrolls, the band is shaded across it,
       and then the gauge's own mark comes down onto it. --- */
    const scaleArgs=(m)=>({
      open: mp(VO[12].t[0], VO[12].t[0]+1.4),
      band: mp(VO[12].t[8], VO[12].t[11]+0.9),
      mark: m<VO[13].t[0]?null:mp(VO[13].t[4], VO[13].t[6]+1.3)});

    /* ===== THE ONE DIAGRAM ===============================================
       Every beat is this, read differently. Nothing below decides whether an
       oscillator is running -- they all run from the moment they arrive, and
       a beat only chooses what it points at. */
    const FRAME=(o)=>{
      o=o||{};
      const tk=o.truss===undefined?trussK(M):o.truss;
      if(T>=BEAT.WIND.sc) airflow(M,{dim:o.dimAir, through:tk>0.55});
      if(tk<0.999){ B.save(); B.globalAlpha=1-tk;
        deckSection(M,{quiet:tk>0.5}); B.restore(); }
      if(tk>0.001){ B.save(); B.globalAlpha=tk;
        deckSection(M,{truss:true,quiet:tk<=0.5}); B.restore(); }
      if(T>=BEAT.WIND.sc){ B.save(); B.globalAlpha=1-0.72*tk;
        vortexTrain(M,{}); B.restore(); }
      if(T>=BEAT.WIND.sc) rhythmStrips(M,{});
      if(T>=BEAT.ALIGN.sc-0.4) energyBar(M,{val:barVal(M)});
      if(T>=BEAT.SWING.sc) swingRig(M,{hand:M<VO[16].t[2]});
      if(T>=BEAT.WIND.sc) windGauge(M,{val:gaugeVal(M),marks:gaugeMarks(M)});
      if(T>=BEAT.SIGN.sc) mphScale(M,scaleArgs(M));
      if(T>=BEAT.SWING.sc-0.3) METRO(o.noTie);
    };

    /* ============ HOOK -- handled by COLDOPEN ========================== */

    /* ============ SWING -- what resonance IS, before the bridge did not
       have one. The hand pushes once a cycle and the arc grows push by
       push; the metronome arrives over it in row 3 and the bracket holds,
       because a push at the thing's own rate is exactly a lock. ========= */
    if(T>=BEAT.SWING.sc&&T<BEAT.WIND.sc){
      HEAD(after(2,0)?'IN TIME, AND FROM OUTSIDE':'WHAT RESONANCE IS');
      FRAME();
      if(!after(2,0)) SWINGNOTE('A HAND. ONE PUSH A CYCLE.',dim(0.28));
      else SWINGNOTE('THE ARC GROWS, PUSH BY PUSH',H.rgba(H.mix(P.grass,P.ink,0.22)));
      px('THE BRIDGE',Q.stage.x+2,Q.deck.y-62,14,dim(0.30),null,'"Silkscreen"');
    }

    /* ============ WIND -- the morning, and the only periodic thing the air
       was doing. The needle leaves two marks; the second is the object BAND
       drops onto the ruler eight beats later. ========================== */
    if(T>=BEAT.WIND.sc&&T<BEAT.TWIST.sc){
      HEAD(after(4,0)?'THE AIR SHEDS, IN A BEAT':'7 NOVEMBER 1940');
      FRAME();
      if(after(4,6))
        px('ONE EVERY 1.2s',Q.deck.x+Q.deck.half+18,Q.deck.y-54,14,
           H.rgba(H.mix(P.cyan,P.ink,0.08)),null,'"Silkscreen"');
      if(!after(4,0))
        px(String(Math.round(gaugeVal(M))),Q.gauge.cx,Q.gauge.cy+30,32,
           H.rgba(gaugeVal(M)>=U_MPH?P.red:P.orange),'center','"Silkscreen"');
    }

    /* ============ TWIST -- the refutation, and it is a picture, not a
       sentence. Two tick rows under the deck, drifting continuously. The
       metronome is up at the train now, set to the air, and its bracket
       catches green for a fifth of a second every cycle and a half and
       then loses it again -- which is what four-times-out-of-step looks
       like when you draw it instead of asserting it. ==================== */
    if(T>=BEAT.TWIST.sc&&T<BEAT.BRIDGE.sc){
      HEAD(after(6,0)?'IT NEVER LINES UP':'TWO RHYTHMS, SIDE BY SIDE');
      FRAME();
      if(after(6,0))
        px(RATIO+'x',Q.stage.x+Q.stage.w-46,Q.stripY-62,32,
           H.rgba(P.red),'right','"Silkscreen"');
    }

    /* ============ BRIDGE -- THE TURN. The metronome leaves the air and
       crosses the frame onto the deck. Then the angle: twist it, and the
       angle it meets the air at changes, so the force follows the twist. */
    if(T>=BEAT.BRIDGE.sc&&T<BEAT.ALIGN.sc){
      HEAD(after(8,0)?'THE ANGLE IT MEETS THE AIR':'IT KEPT THE BRIDGE\'S TIME');
      FRAME();
      if(after(8,0)) phaseArrows(M,{src:'tilt',sign:0,forceOnly:true,labels:after(8,13)});
      if(after(8,13))
        DECKNOTE('THE FORCE FOLLOWS THE TWIST',
                 H.rgba(H.mix(P.orange,P.ink,0.18)));
    }

    /* ============ ALIGN -- the two arrows, in phase, through every cycle;
       then the energy bar opens and starts draining a notch per half swing.
       The force arrow is drawn FROM the velocity, so "they line up" is not
       a claim the beat makes -- it is the only thing it can draw. ======= */
    if(T>=BEAT.ALIGN.sc&&T<BEAT.SIGN.sc){
      HEAD(after(10,0)?'DAMPING, SIGN REVERSED':'HARDEST WHEN IT IS FASTEST');
      FRAME();
      phaseArrows(M,{src:'vel',sign:after(10,0)?-1:0,labels:true});
      if(after(10,10))
        blockTag(Q.bar.x-30,Q.barZero+18,'OUT',14,P.cyan,P.ink);
    }

    /* ============ SIGN -- the same bar crosses zero and fills, and the
       ruler unrolls under the gauge with the band shaded across it. Not a
       line: three estimates, and the damping they depend on was never
       measured on the bridge. ========================================== */
    if(T>=BEAT.SIGN.sc&&T<BEAT.BAND.sc){
      HEAD(after(12,0)?'WHAT THE TUNNELS MEASURED':'PAST A SPEED, IT FEEDS');
      FRAME();
      phaseArrows(M,{src:'vel',sign:barVal(M)>0?1:-1,labels:true});
      /* ON A PLATE. The vortex train drifts right at exactly this height, so
         a bare label has a spiral through it every shed cycle. */
      blockTag(Q.bar.x-30,Q.barZero-18,'IN',14,P.red,P.ink);
    }

    /* ============ BAND -- row 14 is the one sentence in the piece with no
       motion of its own, so it is carried by the deck (rocking harder), the
       bar (still filling) and the pointer. Row 15 recovers it completely:
       the plate is cut away and a truss of the same depth takes its place,
       and the air goes through. ======================================== */
    if(T>=BEAT.BAND.sc&&T<BEAT.GROW.sc){
      HEAD(after(14,9)?D_FT+' FT OF PLATE IS WHY':'PAST THE FAR END OF IT');
      FRAME();
      if(after(14,9))
        DECKNOTE(trussK(M)>0.5?'AN OPEN TRUSS PASSES IT':'A BLUNT WALL. THE AIR LETS GO.',
                 H.rgba(trussK(M)>0.5?H.mix(P.green,P.ink,0.14):H.mix(P.bone,P.ink,0.26)));
    }

    /* ============ GROW -- the most continuous thing in the piece, beside
       the one thing that stops. deckAmp() is exponential from this beat and
       swingAmp() decays from row 17; neither is told to by this block. == */
    if(T>=BEAT.GROW.sc&&T<BEAT.END.sc){
      HEAD(after(16,0)?'THE HAND COMES OFF':'BIGGER EVERY CYCLE');
      FRAME();
      if(after(16,0)) SWINGNOTE('AND IT STOPS',H.rgba(H.mix(P.grass,P.ink,0.46)));
    }

    /* ============ END -- the dead swing beside the live deck, the bar
       still filling. The whole takeaway is a comparison held for one
       sentence, so nothing new may arrive here. ======================== */
    if(T>=BEAT.END.sc){
      FRAME();
      px('NOTHING IS TAKING IT OUT',Q.cx,Q.head,16,
         H.rgba(H.mix(P.red,P.ink,0.14)),'center','"Silkscreen"');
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
