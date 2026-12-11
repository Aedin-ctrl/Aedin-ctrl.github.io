/* ===== #055 -- HOW DO YOU KNOW HOW FAR AWAY A STAR IS? ==============
   HOW WOULD YOU KNOW. The gate, the sources and the refusal list live in
   ../next20/055-ladder/GATE.md; what follows is the short form that has
   to stay in front of anyone editing this file.

   THE ONE DIAGRAM: A BASELINE, A WEDGE AND A DISTANCE STRIP -- and then
   one LINE that the wedge is slid underneath. The wedge set in SHIFT is
   the single object the first half is about: COIN fills it with a
   receding coin, PARSEC opens it to a whole arcsecond, GAIA kills it
   inside an error band, and END props the period-luminosity line up with
   it. The strip laid down in COIN is what PARSEC reads, what GAIA
   rescales, what LEAVITT deliberately greys out, and what RUNG finally
   puts an answer on.

   THE LAST SHOT IS THE ARGUMENT. The second rung is a new instrument --
   PERIOD's line -- and the end card is the FIRST instrument physically
   holding it up. Nothing else in this piece is allowed to be a new
   picture: the twenty five blinking stars in LEAVITT are points INSIDE
   the cloud the strip already placed, not a new scene.

   WHAT IS MEASURED IS AN ANGLE, AND THEN A TIME. Neither is a distance.
   That substitution is the whole episode, and the piece never lets a
   distance appear without showing which one it was traded for.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that parallax is "how we measure the distance to stars", full
     stop. Gaia's own numbers put a ten percent distance at about five
     thousand parsecs, a few percent of the way across one galaxy. Rung
     one is a SMALL ruler, and the only reason it matters is that rung
     two is calibrated on it.
   - NOT that Leavitt discovered that Cepheids are standard candles. She
     found a relation between period and APPARENT magnitude in one cloud,
     in a provisional magnitude scale, with no distance attached to
     anything. Turning that into an absolute luminosity needed a zero
     point somebody else supplied, and the last beat IS that debt.
   - NOT a number for the slope. Leavitt's own data give -2.03 mag/dex;
     the expected value for her plates is -2.55; the modern SMC relation
     in a different index is -3.3 to -3.5. These are not the same
     measurement, and quoting one as "the" slope is false precision. The
     narrator says the DIRECTION -- the slower blink is the brighter star
     -- and the screen shows the line, never its coefficient.
   - NOT that the ladder is shaky or that distances are guesses. The
     honest statement is narrower and more interesting: each rung
     inherits the systematic error of the rung below, which is why a one
     percent geometric distance to one cloud is worth a whole paper. The
     piece says "stands on", never "is unreliable".
   - NOT anything about the Hubble constant, the expansion of the
     universe, or the Hubble tension. That is the next three rungs and a
     live disagreement between methods. The word "galaxy" appears once,
     as the place the last Cepheid is put.
   - NOT that Leavitt was uncredited, or that the circular was a theft.
     The authorship history is real, but it is a history piece and not an
     epistemics one, and the sources that discuss it are secondary. The
     piece names her for the move she made and stops there.
   - NOT that the Magellanic Cloud stars are all at exactly the same
     distance. They are not; the cloud has depth, and that depth is part
     of the scatter in her relation. The claim is the weaker and
     sufficient one: the depth is small against the distance, so the
     unknown is common to all 25 and cancels to first order.
   - NOT a named currency for the coin. The sentence holds for any coin
     between about 2.3 cm (6.2 km) and 2.6 cm (7.0 km), and the spoken
     size and the computed distance must come from the SAME coin -- the
     first draft said "two centimetre" against a distance computed from
     24.26 mm, and two centimetres subtends 0.768 arcsec at 5.37 km.  */
const PIECE={ no:55, slug:'ladder', tags:['SPACE','PHYSICS'],
  strand:'HOW WOULD YOU KNOW',
  verbatim:[0],
  myth:"not by how bright it looks",
  title:"how do you know how far away a star is",
  blurb:"A dim star nearby and a bright star far away deliver exactly the same light to the eye, so brightness cannot be the measurement and the first rung has to be geometry. Watch one star from the two ends of the Earth's orbit, three hundred million kilometres apart, and it lands on two different marks against the stars behind it; half that shift is the parallax angle, and for the nearest star it is three quarters of an arcsecond -- a two and a half centimetre coin at six and a half kilometres. One whole arcsecond of shift is what a parsec means. But the angle shrinks in proportion to the distance while the instrument's error does not, so Gaia runs out near five thousand parsecs, and the cloud where this gets interesting is twelve times further. The way past it is the cleverest move in the piece: Henrietta Leavitt's twenty five blinking stars sit inside ONE cloud, so their unknown distance is the same unknown for all of them and cancels out of the comparison entirely. Sort them by blink rate -- a day and a quarter to a hundred and twenty seven days -- and they fall on a line, the slower blink being the brighter star. Time a blink in another galaxy and the line hands you a true brightness; the shortfall against how bright it looks is the distance. And the height of that line was set by parallax. Every rung stands on the one below." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=104.0, VOHASH="9b367e5b6a7a";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.596,w:["How", "do", "you", "know", "how", "far", "away", "a", "star", "is?"],t:[0.82, 0.97, 1.08, 1.25, 1.51, 1.64, 1.81, 2.06, 2.08, 2.3]},
  {b:'LIGHT',a:6.096,z:9.474,w:["A", "dim", "star", "nearby", "and", "a", "bright", "one", "far", "away", "look", "identical."],t:[6.096, 6.216, 6.466, 6.816, 7.376, 7.626, 7.636, 8.036, 8.366, 8.486, 8.796, 8.996]},
  {b:'LIGHT',a:10.224,z:12.605,w:["So", "the", "first", "rung", "cannot", "be", "made", "of", "light."],t:[10.254, 10.384, 10.634, 11.054, 11.424, 11.814, 11.864, 12.094, 12.194]},
  {b:'ORBIT',a:14.455,z:17.384,w:["Look", "at", "one", "star", "tonight,", "and", "again", "in", "six", "months."],t:[14.455, 14.775, 14.935, 15.175, 15.495, 16.075, 16.275, 16.605, 16.735, 16.935]},
  {b:'ORBIT',a:18.134,z:21.381,w:["You", "have", "moved", "three", "hundred", "million", "kilometres", "sideways."],t:[18.144, 18.344, 18.954, 19.177, 19.401, 19.624, 20.209, 20.794]},
  {b:'SHIFT',a:23.231,z:26.434,w:["Against", "the", "stars", "behind", "it,", "the", "near", "one", "has", "shifted."],t:[23.231, 23.691, 23.881, 24.211, 24.751, 24.771, 25.021, 25.361, 25.611, 25.861]},
  {b:'SHIFT',a:27.184,z:30.489,w:["Half", "that", "shift", "is", "the", "angle", "everything", "else", "hangs", "off."],t:[27.214, 27.594, 28.534, 28.544, 28.684, 28.904, 29.274, 29.734, 29.914, 30.124]},
  {b:'COIN',a:32.339,z:35.499,w:["For", "the", "closest", "star", "it", "is", "three", "quarters", "of", "an", "arcsecond."],t:[32.359, 32.509, 32.679, 33.069, 33.419, 33.579, 33.849, 34.149, 34.839, 34.919, 35.319]},
  {b:'COIN',a:36.249,z:40.115,w:["A", "coin", "two", "and", "a", "half", "centimetres", "across,", "six", "and", "a", "half", "kilometres", "away."],t:[36.249, 36.319, 36.649, 36.759, 36.949, 37.009, 37.489, 37.969, 38.409, 38.609, 38.809, 38.869, 39.334, 39.799]},
  {b:'PARSEC',a:41.965,z:47.257,w:["One", "whole", "arcsecond", "of", "shift", "defines", "the", "parsec.", "Three", "and", "a", "quarter", "light", "years."],t:[41.975, 42.185, 42.705, 43.225, 43.375, 43.805, 44.585, 44.915, 45.605, 45.925, 46.115, 46.175, 46.625, 46.945]},
  {b:'GAIA',a:49.107,z:55.595,w:["Gaia", "reads", "them", "to", "two", "hundredths", "of", "a", "milliarcsecond,", "and", "still", "runs", "out", "near", "five", "thousand", "parsecs."],t:[49.167, 49.377, 49.777, 49.977, 50.107, 50.307, 51.037, 51.217, 51.862, 52.507, 52.557, 52.967, 53.317, 53.557, 54.03, 54.504, 54.977]},
  {b:'GAIA',a:56.345,z:60.596,w:["The", "Small", "Magellanic", "Cloud", "is", "sixty", "two", "thousand", "parsecs", "away."],t:[56.345, 56.585, 56.975, 57.775, 58.175, 58.548, 58.92, 59.292, 59.665, 60.205]},
  {b:'LEAVITT',a:62.446,z:66.328,w:["Henrietta", "Leavitt", "had", "twenty", "five", "blinking", "stars", "inside", "that", "cloud."],t:[62.446, 63.011, 63.576, 63.806, 64.036, 64.266, 64.936, 65.286, 65.696, 65.976]},
  {b:'LEAVITT',a:67.078,z:70.496,w:["She", "could", "not", "know", "how", "far", "away", "they", "were,", "and", "did", "not", "need", "to."],t:[67.118, 67.288, 67.638, 67.848, 68.128, 68.328, 68.548, 68.828, 69.398, 69.408, 69.608, 69.808, 70.028, 70.318]},
  {b:'PERIOD',a:72.346,z:77.142,w:["Sort", "them", "by", "blink", "rate,", "from", "a", "day", "and", "a", "quarter", "to", "a", "hundred", "and", "twenty", "seven", "days."],t:[72.396, 72.716, 73.216, 73.266, 74.106, 74.156, 74.456, 74.536, 74.796, 75.056, 75.136, 75.916, 76.049, 76.183, 76.316, 76.449, 76.583, 76.716]},
  {b:'PERIOD',a:77.892,z:82.379,w:["They", "land", "on", "a", "line.", "The", "slower", "the", "blink,", "the", "brighter", "the", "star", "really", "is."],t:[77.902, 78.232, 78.542, 78.732, 79.172, 79.222, 79.422, 79.822, 80.452, 80.682, 80.792, 81.102, 81.352, 81.902, 82.152]},
  {b:'RUNG',a:84.229,z:88.907,w:["Time", "a", "blink", "in", "another", "galaxy", "and", "the", "line", "hands", "you", "its", "true", "brightness."],t:[84.289, 84.619, 84.689, 85.259, 85.339, 86.039, 86.599, 86.694, 86.789, 87.149, 87.469, 87.659, 87.919, 88.279]},
  {b:'RUNG',a:89.657,z:92.357,w:["What", "it", "ought", "to", "be,", "against", "what", "it", "looks", "like,", "is", "the", "distance."],t:[89.657, 89.762, 89.867, 90.127, 90.227, 90.327, 90.697, 90.907, 91.017, 91.267, 91.537, 91.647, 91.797]},
  {b:'END',a:94.207,z:99.418,w:["And", "the", "height", "of", "that", "line", "was", "set", "by", "parallax.", "Every", "rung", "stands", "on", "the", "one", "below."],t:[94.207, 94.447, 94.687, 95.157, 95.397, 95.647, 96.077, 96.267, 96.447, 96.607, 97.527, 97.852, 98.177, 98.707, 98.717, 98.897, 99.077]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.596},
  LIGHT:{sc:5.7,a:6.096,z:12.605},
  ORBIT:{sc:14.05,a:14.455,z:21.381},
  SHIFT:{sc:22.83,a:23.231,z:30.489},
  COIN:{sc:31.94,a:32.339,z:40.115},
  PARSEC:{sc:41.57,a:41.965,z:47.257},
  GAIA:{sc:48.71,a:49.107,z:60.596},
  LEAVITT:{sc:62.05,a:62.446,z:70.496},
  PERIOD:{sc:71.95,a:72.346,z:82.379},
  RUNG:{sc:83.83,a:84.229,z:92.357},
  END:{sc:93.81,a:94.207,z:99.418},
};
const SENT={
  HOOK:[0],
  LIGHT:[1,2],
  ORBIT:[3,4],
  SHIFT:[5,6],
  COIN:[7,8],
  PARSEC:[9],
  GAIA:[10,11],
  LEAVITT:[12,13],
  PERIOD:[14,15],
  RUNG:[16,17],
  END:[18],
};
/* ===== #055 ladder -- THE ONE DIAGRAM ================================
   A BASELINE, A WEDGE AND A DISTANCE STRIP -- and then ONE LINE that the
   wedge is slid underneath.

   The wedge is not a drawing of a wedge. It is CONSTRUCTED: the star sits
   at a height above the baseline, a sightline runs from each end of the
   baseline through the star and on to the background plane, and the two
   marks it leaves there are the parallax shift. Push the star up and the
   shift narrows because the geometry says so -- there is no separate
   "shift" variable anywhere in this file, and GAIA's beat cannot cheat.

   THE STRIP IS THE QUANTITATIVE INSTRUMENT AND THE WEDGE IS THE
   MECHANISM. They are deliberately not to the same scale: an error band
   ten pixels wide against a shift that has to survive out to five
   thousand parsecs would be a band narrower than one pixel. So the wedge
   shows the HALVING, step by step, with the step counted on screen, and
   every number is read off the strip. No number is ever printed on the
   wedge.

   TWO ACTS. Until PERIOD the sky owns most of the frame, because the
   wedge needs height to narrow in. At PERIOD the sky compresses, the
   period-luminosity plot takes the middle, and the strip steps down to
   the floor -- where RUNG puts the answer on it and END reads it.

   THE LAST SHOT IS THE ARGUMENT: the wedge slides back in under the
   line, as the thing propping it up.                                   */

/* --- the arithmetic. Every spoken number is recomputed below. --- */
const AU_M   = 149597870700;      // BIPM SI brochure 9th ed., Table 8, exact
const BASE_AU= 2;                 // the baseline is two au, not one
const BASE_KM= BASE_AU*AU_M/1000; // 299,195,741 km -- "three hundred million"
const ARCSEC = 648000/Math.PI;    // 206264.806... -- au in a parsec, by definition
const PC_M   = ARCSEC*AU_M;       // 3.0857e16 m
const LY_M   = 9460730472580800;  // exact: the SI second x the exact c
const PC_LY  = PC_M/LY_M;         // 3.26156 -- "three and a quarter"
const PROX_MAS = 768.0665;        // Gaia DR3 source_id 5853498713190525696
const PROX_AS  = PROX_MAS/1000;   // 0.7680665 -- "three quarters of an arcsecond"
const PROX_PC  = 1/PROX_AS;       // 1.30197
const PROX_LY  = PROX_PC*PC_LY;   // 4.2465 -- the published value, so: a check
const COIN_CM  = 2.426;           // "two and a half centimetres"
const COIN_KM  = (COIN_CM/100)*ARCSEC/1000/PROX_AS;   // 6.515 -- "six and a half"
const GAIA_SIG = 0.02;            // mas, ESA DR3: median uncertainty at G<15
const GAIA_PC  = 1000/(10*GAIA_SIG);                  // 5000 -- a 10% distance
const SMC_PC   = 62440;           // Graczyk 2020, 62.44 +/- 0.47 (stat) kpc
const RATIO    = 12;              // "twelve times further"
const NSTARS   = 25;              // Leavitt & Pickering 1912, HCO Circular 173
const P_MIN    = 1.253, P_MAX = 127.0;    // days, HV 1505 and HV 821

(()=>{ const bad=[];
  if(Math.abs(BASE_KM/1e6-300)>10)  bad.push('two au is '+(BASE_KM/1e6).toFixed(1)+' million km, not 300');
  if(Math.abs(PC_LY-3.25)>0.05)     bad.push('a parsec is '+PC_LY.toFixed(3)+' ly, not three and a quarter');
  if(Math.abs(PROX_AS-0.75)>0.05)   bad.push('the nearest parallax is '+PROX_AS.toFixed(4)+'", not three quarters');
  /* the one external cross-check in the piece: a distance computed from
     Gaia's own parallax has to land on the published 4.2465 ly, or the
     parsec definition above is wrong somewhere. */
  if(Math.abs(PROX_LY-4.2465)>0.01) bad.push('1/'+PROX_AS+' arcsec is '+PROX_LY.toFixed(4)+' ly, not 4.2465');
  /* the spoken coin size and the spoken distance must come from the SAME
     coin. The first draft said "two centimetre" against a distance computed
     from 24.26 mm, and two centimetres subtends 0.768" at 5.37 km. */
  if(Math.abs(COIN_KM-6.5)>0.25)    bad.push('a '+COIN_CM+' cm coin at '+PROX_AS+'" is '+COIN_KM.toFixed(2)+' km, not 6.5');
  if(GAIA_PC!==5000)                bad.push('ten sigma at '+GAIA_SIG+' mas is '+GAIA_PC+' pc, not 5000');
  if(Math.floor(SMC_PC/GAIA_PC)!==RATIO)
    bad.push('the cloud is '+(SMC_PC/GAIA_PC).toFixed(1)+'x further, not '+RATIO);
  if(P_MAX/P_MIN<100)               bad.push('the periods must span two decades for the line to mean anything');
  if(NSTARS!==25)                   bad.push('the circular has 25 variables');
  if(bad.length) console.error('LADDER: '+bad.join('  '));
})();

/* ===== GEOMETRY -- derived, and in two acts ========================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;
  const W=144;                                   // half the baseline, in pixels
  /* ACT ONE: the sky owns most of the frame. The wedge narrows by the star
     climbing toward the background plane, so the thing it needs above all
     is HEIGHT -- a short sky makes every parallax in the piece look the
     same width. */
  const A={ backY:IT+34, baseY:IT+408, stripY:IT+470 };     //  96 / 470 / 532
  /* ACT TWO, from PERIOD: the sky gives up two thirds of itself to the
     period-luminosity plot and the strip steps down to the floor. */
  const Bk={ backY:IT+30, baseY:IT+174, stripY:IB-30 };     //  92 / 236 / 568
  const plot={ x:IL+46, y:IT+206, w:(IR-16)-(IL+46), h:188 };  // 86..376, 268..456
  const cloud={ x:IR-86, y:IT+96, r:44 };
  const gal  ={ x:IR-54, y:IT+72, r:20 };
  return {cx, head, W, A, Bk, plot, cloud, gal,
          bx0:cx-W, bx1:cx+W,
          open:{cx:LW/2, cy:BOX[1]+126, s:50}};
})();

const RND=H.rng(550);
const JIT=Array.from({length:160},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* the act-two blend, and the three heights everything is placed from. One
   source, so a caption and the instrument it belongs to can never disagree
   about where the baseline is. */
function actK(m){
  const a=(typeof BEAT!=='undefined'&&BEAT.PERIOD)?BEAT.PERIOD.sc-0.8:1e9;
  return H.ease.inOut(H.clamp((m-a)/1.4));
}
const backY =(m)=>Math.round(H.lerp(Q.A.backY, Q.Bk.backY, actK(m)));
const baseY =(m)=>Math.round(H.lerp(Q.A.baseY, Q.Bk.baseY, actK(m)));
const stripY=(m)=>Math.round(H.lerp(Q.A.stripY,Q.Bk.stripY,actK(m)));

/* ===== THE WEDGE, CONSTRUCTED ========================================
   sep is what the two sightlines leave on the background plane. It is a
   function of where the star is, and the star's height is a function of
   the separation we want -- one closed form, inverted, so the beat can
   ask for either and the picture stays consistent.

     t   = (baseY-backY)/(baseY-starY)
     sep = 2W(t-1)                                                      */
const SEP_PROX=120;                       // the nearest star's drawn shift
function starYfor(sep,m){
  const Hh=baseY(m)-backY(m);
  const u=(2*Q.W)/(sep+2*Q.W);             // = (baseY-starY)/Hh
  return baseY(m)-u*Hh;
}
const sepFor=(d)=>SEP_PROX*PROX_PC/Math.max(1e-6,d);   // shift goes as 1/distance
function marksFor(sep,m){
  const t=1+sep/(2*Q.W);
  return {a:Q.bx0+t*Q.W, b:Q.bx1-t*Q.W, y:backY(m)};
}

/* ===== pixel-honest helpers ========================================== */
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
function starGlyph(x,y,s,col){
  x=Math.round(x); y=Math.round(y); s=Math.max(1,Math.round(s));
  rect(x-s,y,2*s+1,1,col); rect(x,y-s,1,2*s+1,col);
  if(s>=3){ rect(x-1,y-1,3,3,col); }
}

/* ===== THE BACKGROUND FIELD -- nailed down ===========================
   These never move. That is the entire content of row 6: the near star
   lands on two different marks and the field behind it does not budge. */
function backField(m,o){
  o=o||{};
  const y0=backY(m)-10, h=26;
  if(SCENE)SCENE.push({x:IL,y:y0-6,w:IR-IL,h:h+12,k:'fieldbox'});
  rect(IL,backY(m),IR-IL,2,dimc(0.34));
  for(let i=0;i<22;i++){
    const j=JIT[i];
    starGlyph(IL+8+j[0]*(IR-IL-16), y0+j[1]*h, j[2]>0.72?3:2,
              dimc(0.14+j[2]*0.26));
  }
}

/* ===== THE BASELINE, AND THE EARTH ON IT =============================
   The Earth does not stop when its sentence does: once ORBIT starts it, it
   runs the half orbit over and over for the rest of the piece. The two
   ends are what the two sightlines come from, so a still frame still says
   "measured twice, from here and from here". */
const ORBIT_T0=()=>VO[3].t[0];
const ORBIT_P =14;                                 // seconds per half orbit
function orbitPhase(m){ const t0=ORBIT_T0();
  return m<t0?0:((m-t0)/ORBIT_P)%1; }
function baseline(m,o){
  o=o||{}; const by=baseY(m);
  if(SCENE)SCENE.push({x:Q.bx0-16,y:by-18,w:(Q.bx1-Q.bx0)+32,h:38,k:'basebox'});
  rect(Q.bx0,by,Q.bx1-Q.bx0,2,dimc(0.20));
  for(const s of [-1,1]){
    const x=s<0?Q.bx0:Q.bx1;
    rect(x-2,by-9,5,20,dimc(0.14));
  }
  /* counted off, because "three hundred million kilometres" is a LENGTH and
     a length that is not divided is just a line */
  if(o.segs){
    for(let i=0;i<=12;i++){
      const x=Math.round(Q.bx0+(i/12)*(Q.bx1-Q.bx0));
      rect(x,by+3,1,Math.min(6,2+o.segs*5),dimc(0.34));
    }
  }
  /* the Earth, travelling. The half orbit is drawn as the travel itself --
     the piece never draws an ellipse, because the ellipse is not the
     measurement and a ring would invite the viewer to count it. */
  const ph=orbitPhase(m);
  const ex=Q.bx0+(0.5-0.5*Math.cos(2*Math.PI*ph))*(Q.bx1-Q.bx0);
  if(m>=ORBIT_T0()){
    rect(Math.round(ex)-4,by-11,9,9,H.rgba(H.mix(P.ice,P.ink,0.10)));
    rect(Math.round(ex)-4,by-11,9,3,H.rgba(P.paper));
  }
  return {ex,by};
}

/* ===== THE SIGHTLINE THE EARTH IS DRAGGING ===========================
   One line, from wherever the Earth is, through the star, on to the
   background plane. The mark it leaves there SWEEPS -- which is the whole
   of row 4, and it is the same construction the wedge freezes two
   sentences later. */
function liveSight(m,o){
  o=o||{};
  const by=baseY(m), sy=starYfor(o.sep,m), bY=backY(m);
  const ph=orbitPhase(m);
  const ex=Q.bx0+(0.5-0.5*Math.cos(2*Math.PI*ph))*(Q.bx1-Q.bx0);
  const t=(bY-by)/(sy-by), mx=ex+t*(Q.cx-ex);
  if(SCENE)SCENE.push({x:Q.bx0-10,y:bY-16,w:(Q.bx1-Q.bx0)+20,h:(by-bY)+30,k:'sightbox'});
  linePix([[ex,by-6],[mx,bY]],H.rgba(H.mix(P.cyan,P.ink,0.22)),2);
  rect(Math.round(mx)-2,bY-12,5,24,H.rgba(P.gold));
  starGlyph(Q.cx,sy,5,H.rgba(P.paper));
  return {mx,sy};
}

/* ===== THE TWO STARS THE GAUGE CANNOT TELL APART =====================
   LIGHT was a gauge on its own in the first build, which made it a dial
   measuring nothing. The near dim one and the far bright one have to be
   ON SCREEN, because the beat is that these two deliver the same reading.
*/
function twoStars(m,o){
  o=o||{};
  const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  const push=H.ease.inOut(H.clamp(o.push||0));
  const gy=baseY(m)-96, sy=gy-108;
  if(SCENE)SCENE.push({x:Q.cx-128,y:sy-34,w:256,h:(gy-sy)+34,k:'twostarbox'});
  B.save(); B.globalAlpha=k;
  /* the near one never moves. The far one is dragged back and brightened
     as it goes, until the two readings meet -- and the gauge is the only
     thing that says they have. */
  const near=[Q.cx-82, sy+14], far=[Q.cx+82, H.lerp(sy+14,sy-18,push)];
  starGlyph(near[0],near[1],4,H.rgba(H.mix(P.gold,P.ink,0.16)));
  starGlyph(far[0], far[1], Math.round(H.lerp(3,7,push)),
            H.rgba(H.mix(P.orange,P.ink,0.34-0.3*push)));
  px('NEAR, DIM',near[0],near[1]+16,14,dimc(0.30),'center','"Silkscreen"');
  px('FAR, BRIGHT',far[0], far[1]-26,14,dimc(0.30),'center','"Silkscreen"');
  for(const [p,c] of [[near,P.gold],[far,P.orange]])
    linePix([[p[0],p[1]+26],[Q.cx,gy-6]],H.rgba(H.mix(c,P.ink,0.56)),1);
  B.restore();
}

/* ===== THE WEDGE =====================================================
   Two sightlines, the two marks they leave, and the angle at the star. */
function wedge(m,o){
  o=o||{};
  const sep=o.sep, by=baseY(m), sy=starYfor(sep,m), mk=marksFor(sep,m);
  if(SCENE)SCENE.push({x:Q.bx0-10,y:backY(m)-14,w:(Q.bx1-Q.bx0)+20,
                       h:(by-backY(m))+28,k:'wedgebox'});
  const leg=H.rgba(H.mix(P.cyan,P.ink,o.faint?0.48:0.16));
  const ray=H.rgba(H.mix(P.cyan,P.ink,o.faint?0.74:0.56));
  if(o.sight!==false){
    linePix([[Q.bx0,by],[Q.cx,sy]],leg,2);
    linePix([[Q.bx1,by],[Q.cx,sy]],leg,2);
    linePix([[Q.cx,sy],[mk.a,mk.y]],ray,1);
    linePix([[Q.cx,sy],[mk.b,mk.y]],ray,1);
  }
  /* the instrument's own error, a FIXED width -- drawn UNDER the marks so
     the marks can sink into it. The whole of GAIA is this band not
     shrinking while everything else does. */
  if(o.band>0.01){
    const bw=Math.max(2,Math.round(10*H.clamp(o.band)));
    const bx=Math.round(Q.cx-bw/2);
    rect(bx,mk.y-16,bw,32,H.rgba(H.mix(P.red,P.ink,0.54)));
    rect(bx,mk.y-16,1,32,H.rgba(P.red));
    rect(bx+bw-1,mk.y-16,1,32,H.rgba(P.red));
  }
  /* the two marks the SAME star leaves, against a field that has not moved */
  if(o.marks!==false){
    for(const [x,c] of [[mk.a,P.gold],[mk.b,P.orange]]){
      rect(Math.round(x)-2,mk.y-13,5,26,H.rgba(c));
    }
    /* the shift bar is on from the moment the second mark exists. It is
       what GAIA's band is compared against, so it can never be optional. */
    rect(Math.round(Math.min(mk.a,mk.b)),mk.y+17,
         Math.max(1,Math.round(Math.abs(mk.a-mk.b))),4,H.rgba(P.red));
  }
  /* HALF that shift is the angle -- drawn as the half wedge, from the star
     down to the middle of the baseline */
  if(o.half) linePix([[Q.cx,by],[Q.cx,sy]],H.rgba(H.mix(P.red,P.ink,0.10)),2);
  /* the instrument's own error, a FIXED width. The whole of GAIA is this
     band not shrinking while everything else does. */
  starGlyph(Q.cx,sy,7,H.rgba(P.paper));
  return {sy,sep,mk};
}

/* ===== THE BRIGHTNESS GAUGE -- it exists to be killed =================
   Two needles driven to the same reading by a dim near star and a bright
   far one. It is wiped off in row 3 and the baseline is laid where it
   stood, which is the only reason the baseline arrives feeling earned. */
function brightGauge(m,o){
  o=o||{};
  const k=H.clamp(o.k===undefined?1:o.k), gy=baseY(m)-96;
  if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  const gx=Q.cx, r=52;
  if(SCENE)SCENE.push({x:gx-r-30,y:gy-r-14,w:2*r+60,h:r+70,k:'gaugebox'});
  const pts=[];
  for(let i=0;i<=24;i++){ const a=Math.PI*0.82+(Math.PI*0.18-Math.PI*0.82)*(i/24);
    pts.push([gx+Math.cos(a)*r, gy-Math.sin(a)*r]); }
  linePix(pts,dimc(0.28),2);
  const push=H.ease.inOut(H.clamp(o.push||0));
  /* both needles end on the same reading. That IS the beat. */
  const aa=Math.PI*0.82+(Math.PI*0.18-Math.PI*0.82)*H.lerp(0.26,0.62,push);
  const ab=Math.PI*0.82+(Math.PI*0.18-Math.PI*0.82)*H.lerp(0.94,0.62,push);
  for(const [a,c] of [[aa,P.gold],[ab,P.orange]]){
    linePix([[gx,gy],[gx+Math.cos(a)*(r-8),gy-Math.sin(a)*(r-8)]],H.rgba(c),2);
  }
  rect(gx-3,gy-3,7,7,dimc(0.16));
  px('WHAT REACHES THE EYE',gx,gy+12,14,dimc(0.30),'center','"Silkscreen"');
  B.restore();
}

/* ===== THE ONE DISTANCE STRIP ========================================
   Laid down in COIN, read by PARSEC, rescaled by GAIA, deliberately
   greyed out in LEAVITT, and finally written on in RUNG. It carries its
   unit in type you cannot miss, because the unit changes once and a strip
   that rescales silently is a lie. */
function distStrip(m,o){
  o=o||{};
  const st=o.state; if(!st) return;
  const y=stripY(m), x0=IL+24, x1=IR-24, w=x1-x0;
  if(SCENE)SCENE.push({x:x0-6,y:y-64,w:w+12,h:116,k:'stripbox'});
  const open=H.clamp(o.open===undefined?1:o.open);
  const ww=Math.round(w*open);
  B.save(); if(o.grey) B.globalAlpha=0.30;
  rect(x0,y,ww,2,dimc(0.28));
  const X=(v)=>x0+(v/st.max)*w;
  for(let i=0;i<=st.n;i++){
    const v=st.max*(i/st.n), x=Math.round(X(v));
    if(x>x0+ww) break;
    rect(x,y+2,2,6,dimc(0.24));
    px(st.fmt(v),x,y+10,14,dimc(0.32),'center','"Silkscreen"');
  }
  px(st.unit,x1,y+28,16,H.rgba(H.mix(P.gold,P.ink,0.18)),'right','"Silkscreen"');
  (o.marks||[]).forEach((mk,i)=>{
    const x=Math.round(X(mk.v)); if(x>x0+ww) return;
    const up=10;
    rect(x-2,y-up,5,up,H.rgba(mk.c||P.gold));
    if(mk.lab){
      /* Bars used to alternate 14 and 30 tall, so a tall bar reached into the
         row the SHORT bar's label was using: the cloud at 62k and the answer
         at 68k are 26px apart on a 70k axis, and the cloud's bar ran through
         the answer's words. Every bar is now the same short height and every
         label sits above all of them, on one of two rows. */
      const row=y-28-(i%2)*18;
      const near=(x>x1-56)?'right':((x<x0+56)?null:'center');
      px(mk.lab, near==='right'?x1:(near===null?x0:x), row,14,
         H.rgba(mk.c||P.gold),near,'"Silkscreen"');
    }
  });
  B.restore();
}
/* the strip's three states. The unit changes exactly once, at PARSEC. */
function stripState(m){
  if(m<VO[8].t[0]) return null;
  if(m<VO[9].t[5])  return {max:8, n:4, unit:'KM', fmt:(v)=>String(Math.round(v))};
  if(m<VO[10].t[13]) return {max:6, n:6, unit:'PARSECS', fmt:(v)=>String(Math.round(v))};
  return {max:70000, n:5, unit:'PARSECS',
          fmt:(v)=>v===0?'0':(Math.round(v/1000)+'k')};
}

/* ===== THE COIN ======================================================
   It recedes until it subtends the same angle the star does. The coin is
   never a measurement -- it is the only way anybody has ever been told
   what three quarters of an arcsecond is. */
function coinRecede(m,o){
  o=o||{};
  const k=H.ease.inOut(H.clamp(o.k||0));
  const y=Math.round(H.lerp(baseY(m)-54, backY(m)+42, k));
  const r=Math.round(H.lerp(26,4,k));
  const x=Math.round(Q.cx+96);
  if(SCENE)SCENE.push({x:x-30,y:backY(m)+30,w:60,h:(baseY(m)-40)-(backY(m)+30),k:'coinbox'});
  const col=H.rgba(H.mix(P.gold,P.ink,0.14+0.3*k));
  const pts=[]; for(let i=0;i<=16;i++){ const a=i/16*2*Math.PI;
    pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r*0.95]); }
  linePix(pts,col,2);
  if(r>8) px(COIN_CM.toFixed(1).replace('.',',')+'cm',x,y+r+6,14,dimc(0.34),'center','"Silkscreen"');
  return {x,y,r};
}

/* ===== THE CLOUD, AND HER TWENTY FIVE =================================
   Points INSIDE the cloud the strip already placed -- not a new scene.
   Each blinks at its own real period, scaled so the slowest is visibly
   slower than the fastest, which is the only property PERIOD sorts on. */
const PERIODS=(()=>{
  const out=[];
  for(let i=0;i<NSTARS;i++){
    const f=i/(NSTARS-1);
    out.push(P_MIN*Math.pow(P_MAX/P_MIN,f));
  }
  return out;                       // the real endpoints, log-spaced between
})();
const LOGP=(p)=>Math.log(p)/Math.LN10;
/* apparent brightness falls with the log of the period: the DIRECTION is
   what the piece claims, and no slope is ever printed. */
const MAGOF=(p,i)=>0.18+0.64*(LOGP(p)-LOGP(P_MIN))/(LOGP(P_MAX)-LOGP(P_MIN))
                   +(JIT[60+i][0]-0.5)*0.07;
function cloudPos(i){
  const j=JIT[100+i], a=j[0]*2*Math.PI, rr=Math.sqrt(j[1])*Q.cloud.r*0.86;
  return [Q.cloud.x+Math.cos(a)*rr, Q.cloud.y+Math.sin(a)*rr*0.78];
}
function cloudBlob(m,o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  if(SCENE)SCENE.push({x:Q.cloud.x-Q.cloud.r-10,y:Q.cloud.y-Q.cloud.r-10,
                       w:2*Q.cloud.r+20,h:2*Q.cloud.r+20,k:'cloudbox'});
  B.save(); B.globalAlpha=k*(o.fade===undefined?1:o.fade);
  const pts=[];
  for(let i=0;i<=20;i++){ const a=i/20*2*Math.PI;
    const rr=Q.cloud.r*(0.86+0.14*Math.sin(a*3+1.1));
    pts.push([Q.cloud.x+Math.cos(a)*rr,Q.cloud.y+Math.sin(a)*rr*0.78]); }
  linePix(pts,dimc(0.44),1);
  B.restore();
}

/* ===== THE PERIOD-LUMINOSITY PLOT -- the second rung ==================
   A log period axis, because the relation is a relation in log period and
   a linear axis would bend the line into a curve and then the piece would
   be drawing something that is not true. The vertical axis carries no
   numbers: what Leavitt had was apparent magnitude in a provisional
   scale, and the piece will not invent a zero point she did not have. */
function plotXY(i,p){
  const PL=Q.plot;
  const f=(LOGP(p)-LOGP(P_MIN))/(LOGP(P_MAX)-LOGP(P_MIN));
  return [PL.x+18+f*(PL.w-34), PL.y+PL.h-18-MAGOF(p,i)*(PL.h-40)];
}
function plPlot(m,o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const PL=Q.plot;
  if(SCENE)SCENE.push({x:PL.x-6,y:PL.y-10,w:PL.w+12,h:PL.h+22,k:'plotbox'});
  B.save(); B.globalAlpha=k;
  rect(PL.x,PL.y+PL.h,PL.w,2,dimc(0.28));
  rect(PL.x,PL.y,2,PL.h,dimc(0.28));
  for(const d of [1,10,100]){
    const x=Math.round(plotXY(0,d)[0]);
    rect(x,PL.y+PL.h+2,2,6,dimc(0.24));
    px(String(d)+'d',x,PL.y+PL.h+10,14,dimc(0.32),'center','"Silkscreen"');
  }
  px('BRIGHTER',PL.x+6,PL.y-2,14,dimc(0.30),null,'"Silkscreen"');
  px('SLOWER BLINK',PL.x+PL.w-2,PL.y+PL.h+26,14,dimc(0.32),'right','"Silkscreen"');
  /* the line, drawn through them and never given a coefficient */
  if(o.line>0.01){
    const a=plotXY(0,P_MIN), b=plotXY(NSTARS-1,P_MAX);
    const kk=H.ease.inOut(H.clamp(o.line));
    linePix([[a[0],a[1]-((JIT[60][0]-0.5)*0.07)*(PL.h-40)],
             [H.lerp(a[0],b[0],kk),
              H.lerp(a[1],b[1],kk)-((JIT[60][0]-0.5)*0.07)*(PL.h-40)]],
            H.rgba(H.mix(P.green,P.ink,0.12)),2);
  }
  B.restore();
}
/* the twenty five, wherever they are: in the cloud, on the way out, or on
   the axis. ONE function, so no star can be in two places. */
function variables(m,o){
  o=o||{};
  const out=H.ease.inOut(H.clamp(o.out||0));
  for(let i=0;i<NSTARS;i++){
    const p=PERIODS[i];
    const c=cloudPos(i), q=plotXY(i,p);
    const x=H.lerp(c[0],q[0],out), y=H.lerp(c[1],q[1],out);
    /* each blinks at its own period, compressed so the slowest is visibly
       slower -- the sort in PERIOD is on this and nothing else */
    const rate=0.95/Math.pow(p/P_MIN,0.42);
    const ph=((m*rate+JIT[40+i][2])%1);
    const lit=0.34+0.66*Math.pow(Math.max(0,Math.sin(ph*Math.PI)),2.2);
    starGlyph(x,y,out>0.5?2:(lit>0.75?2:1),
              H.rgba(H.mix(P.cyan,P.ink,0.06+(1-lit)*0.52)));
  }
}

/* ===== OUGHT vs LOOKS ================================================
   Two bars, and the gap between them lifted onto the strip. The gap is
   the only place in this piece where a distance is produced rather than
   measured, and it is produced by subtraction. */
function oughtLooks(m,o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  /* IN THE SKY BAND, not in the plot. Inside the plot the only free room
     is where the axis labels already are, and three attempts at nudging
     these two words around them traded one collision for another. By act
     two the sky is empty, it is 140px tall, and the bars read better big. */
  const PL=Q.plot, bx=IL+56, by=Q.Bk.baseY-30, hh=88;
  if(SCENE)SCENE.push({x:bx-18,y:by-hh-18,w:154,h:hh+50,k:'barsbox'});
  B.save(); B.globalAlpha=k;
  /* the two labels are STACKED, not placed side by side: two five-letter
     words under two bars fifty pixels apart still touch, and nudging the
     spacing is a fix that comes back the next time a word changes. */
  const tops={};
  const bar=(x,f,col,lab)=>{
    const h=Math.round(hh*f);
    for(let y=0;y<h;y+=5) rect(x,by-5-y,24,4,H.rgba(H.mix(col,P.ink,0.06+0.34*(y/Math.max(1,h)))));
    px(lab,x+12,by+6,14,H.rgba(H.mix(col,P.ink,0.20)),'center','"Silkscreen"');
    tops[lab]=by-5-h;
  };
  bar(bx,0.92,P.gold,'OUGHT');
  bar(bx+96,0.92*(1-0.62*H.ease.out(H.clamp(o.gap||0))),P.orange,'LOOKS');
  /* the gap, bracketed -- it is the only subtraction in the piece and the
     only place a distance is produced rather than measured */
  if(o.gap>0.2){
    const t0=tops['OUGHT'], t1=tops['LOOKS'], gx=bx+84;
    linePix([[gx,t0],[gx,t1]],H.rgba(P.red),2);
    linePix([[gx-5,t0],[gx+5,t0]],H.rgba(P.red),2);
    linePix([[gx-5,t1],[gx+5,t1]],H.rgba(P.red),2);
  }
  B.restore();
}

/* ===== READING THE LINE BACKWARDS ====================================
   A period goes in at the foot of the axis and a true brightness comes
   out at the side. The piece draws the line being READ, not a new line:
   it is the same object PERIOD built, used in the other direction. */
function readBack(m,o){
  o=o||{};
  const k=H.clamp(o.k||0); if(k<=0.01) return;
  const PL=Q.plot, i=18, p=PERIODS[i], q=plotXY(i,p);
  if(SCENE)SCENE.push({x:PL.x-6,y:PL.y-16,w:PL.w+12,h:PL.h+30,k:'readbox'});
  B.save(); B.globalAlpha=k;
  /* the galaxy, named once and drawn once */
  const G=Q.gal, gp=[];
  for(let a2=0;a2<=20;a2++){ const th=a2/20*2*Math.PI;
    gp.push([G.x+Math.cos(th)*G.r,G.y+Math.sin(th)*G.r*0.56]); }
  linePix(gp,dimc(0.46),1);
  px('ANOTHER GALAXY',G.x,G.y-G.r-16,14,dimc(0.32),'center','"Silkscreen"');
  const ph=((m*0.5)%1), lit=0.3+0.7*Math.max(0,Math.sin(ph*Math.PI));
  starGlyph(G.x,G.y,2,H.rgba(H.mix(P.cyan,P.ink,0.06+(1-lit)*0.5)));
  /* the period arrives at the axis, climbs to the line, and leaves sideways */
  const up=H.ease.inOut(H.clamp(o.up||0));
  linePix([[q[0],PL.y+PL.h],[q[0],H.lerp(PL.y+PL.h,q[1],up)]],
          H.rgba(H.mix(P.gold,P.ink,0.14)),2);
  if(up>0.92){
    linePix([[q[0],q[1]],[PL.x+2,q[1]]],H.rgba(H.mix(P.green,P.ink,0.12)),2);
    px('TRUE BRIGHTNESS',PL.x+8,q[1]-18,14,
       H.rgba(H.mix(P.green,P.ink,0.18)),null,'"Silkscreen"');
  }
  px('A BLINK, TIMED',q[0],PL.y+PL.h+42,14,
     H.rgba(H.mix(P.gold,P.ink,0.22)),'center','"Silkscreen"');
  B.restore();
}

/* ===== THE LADDER, IN ONE PICTURE ====================================
   The end card. The wedge is not redrawn here as a decoration -- it is
   the first rung, put physically underneath the second one. If this
   frame reads as two unrelated diagrams the episode has not landed. */
function propWedge(m,o){
  o=o||{};
  const k=H.ease.inOut(H.clamp(o.k||0)); if(k<=0.01) return;
  const PL=Q.plot, w=112, x=PL.x+16, yTop=468, yBot=yTop+58;
  if(SCENE)SCENE.push({x:x-14,y:yTop-18,w:w+28,h:(yBot-yTop)+34,k:'propbox'});
  B.save(); B.globalAlpha=k;
  const apex=[x+w/2, yTop+6];
  linePix([[x,yBot],[x+w,yBot]],dimc(0.28),2);
  linePix([[x,yBot],apex],H.rgba(H.mix(P.cyan,P.ink,0.26)),2);
  linePix([[x+w,yBot],apex],H.rgba(H.mix(P.cyan,P.ink,0.26)),2);
  starGlyph(apex[0],apex[1],3,H.rgba(P.paper));
  /* the strut: this is the whole sentence */
  linePix([[apex[0],apex[1]-4],[apex[0],PL.y+PL.h+Math.round(14*(1-k))]],
          H.rgba(H.mix(P.gold,P.ink,0.18)),2);
  px('RUNG ONE HOLDS IT UP',x+w+14,yTop+40,14,
     H.rgba(H.mix(P.gold,P.ink,0.20)),null,'"Silkscreen"');
  B.restore();
}

/* ===== THE COLD OPEN =================================================
   Two stars on a flat field, equally bright, with nothing in the picture
   that could separate them. The gag is that one of them quietly doubles
   its distance and nothing on screen changes. */
function COLDOPEN(U,gag){
  const M=U.M, o=Q.open;
  const g=H.clamp(gag/0.9);
  rect(o.cx-110,o.cy+30,220,2,dimc(0.46));
  const puff=(x,s)=>{ for(let i=0;i<9;i++){ const j=JIT[i+20];
      rect(Math.round(x-s*1.6+j[0]*s*3.2),Math.round(o.cy-18+j[1]*s*1.2),1,1,
           H.rgba(H.mix(P.cyan,P.ink,0.52+j[2]*0.3))); } };
  for(const [x,ph] of [[o.cx-58,0],[o.cx+58,0.5]]){
    const tw=0.86+0.14*Math.sin(M*2.1+ph*6.3);
    starGlyph(x,o.cy-18,5,H.rgba(H.mix(P.paper,P.ink,(1-tw)*0.5)));
    puff(x,6);
  }
  if(g>0.30) px('THE SAME, TO THE EYE',o.cx,o.cy+46,14,dimc(0.34),'center','"Silkscreen"');
  if(SCENE)SCENE.push({x:o.cx-118,y:o.cy-44,w:236,h:106,k:'hookbox'});
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=17;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  S.push({n:18, x:BOX[0]+56, y:BOX[1]+16, s:14});
  return S; })();
/* THE POINTER IS AN INSTRUMENT, and this piece needs it twice: row 6,
   where the argument is that the FIELD did not move (an absence, and an
   absence does not move either), and row 14, where the strip is taken
   away and what matters is the thing that is no longer there. */
const ACTS=(()=>{
  const A=[];
  const mk=marksFor(SEP_PROX,0);
  A.push({t0:+(VO[5].t[0]-0.30).toFixed(3), t1:+(VO[5].t[0]+1.05).toFixed(3),
          a:[Math.round(mk.a),Math.round(Q.A.backY)-18],
          b:[Math.round(mk.b),Math.round(Q.A.backY)-18], r:PARK});
  A.push({t0:+(VO[13].t[0]-0.30).toFixed(3), t1:+(VO[13].t[0]+1.00).toFixed(3),
          a:[Math.round(Q.cx),Math.round(Q.A.stripY)-26],
          b:[Math.round(IL+56),Math.round(Q.A.stripY)-26], r:PARK});
  return A;
})();

const CAPS=[['NEAR AND DIM, FAR AND BRIGHT: SAME.',1,11],
            ['SO RUNG ONE IS NOT MADE OF LIGHT.',2,8],
            ['LOOK TWICE, SIX MONTHS APART.',3,9],
            ['THE BASELINE: 300 MILLION KM.',4,7],
            ['THE FIELD BEHIND IT DID NOT MOVE.',5,9],
            ['HALF THE SHIFT IS THE ANGLE.',6,9],
            ['NEAREST STAR: 3/4 OF AN ARCSECOND.',7,10],
            ['A COIN AT '+Math.round(COIN_KM*10)/10+' KM.',8,13],
            ['1 ARCSECOND = 1 PARSEC = 3.26 LY.',9,13],
            ['GAIA RUNS OUT NEAR '+GAIA_PC+' PC.',10,16],
            ['THE CLOUD IS '+RATIO+'x FURTHER.',11,9],
            [NSTARS+' BLINKERS, ONE CLOUD.',12,9],
            ['ONE UNKNOWN, SHARED: IT CANCELS.',13,13],
            ['SORTED BY BLINK: '+P_MIN.toFixed(2)+'d TO '+P_MAX+'d.',14,17],
            ['SLOWER BLINK, BRIGHTER STAR.',15,14],
            ['A PERIOD IN, A BRIGHTNESS OUT.',16,13],
            ['OUGHT MINUS LOOKS IS THE DISTANCE.',17,12]];
const BOOSTS=[[1,11,1.48,0.34],[4,7,1.50,0.36],[6,9,1.52,0.38],
              [9,13,1.50,0.36],[10,16,1.54,0.40],[13,13,1.56,0.42],
              [15,14,1.48,0.34],[17,12,1.50,0.36]];
const BEATLABEL=(T)=>
    T<BEAT.LIGHT.sc   ? 'TWO STARS'
  : T<BEAT.ORBIT.sc   ? 'LIGHT CANNOT TELL'
  : T<BEAT.SHIFT.sc   ? '300 MILLION KM'
  : T<BEAT.COIN.sc    ? 'THE SHIFT'
  : T<BEAT.PARSEC.sc  ? '3/4 ARCSECOND'
  : T<BEAT.GAIA.sc    ? '1 ARCSEC = 1 PARSEC'
  : T<BEAT.LEAVITT.sc ? 'OUT NEAR '+GAIA_PC+' PC'
  : T<BEAT.PERIOD.sc  ? NSTARS+' IN ONE CLOUD'
  : T<BEAT.RUNG.sc    ? 'THEY FALL ON A LINE'
  : T<BEAT.END.sc     ? 'OUGHT VS LOOKS' : 'RUNG ON RUNG';
const WINNAME='ladder';
const MUSIC=[64,[164.81,196.00,246.94,220.00,196.00,164.81,146.83,164.81]];
function SCORE_EVENTS(add,w){
  add(BEAT.LIGHT.sc+0.25,'click');
  add(w(1,11),'snap');                       // both needles on one reading
  add(w(2,8),'crumble');                     // the gauge is wiped off
  for(let t=VO[3].t[0];t<BEAT.END.sc;t+=ORBIT_P/2) add(t,'blip',2);  // the orbit
  add(w(4,7),'draw');                        // the baseline counted off
  add(w(5,9),'knock');                       // the second mark
  add(w(6,9),'sub');                         // halved
  add(w(7,10),'open');                       // the coin arrives
  add(w(8,13),'tag',1);                      // it stops at 6.5 km
  add(w(9,13),'zap');                        // the parsec
  for(let i=0;i<4;i++) add(VO[10].t[9]+i*0.55,'sub');               // halving steps
  add(w(10,16),'crack');                     // it dies inside the band
  add(w(11,9),'mos');                        // the strip rescales
  for(let i=0;i<NSTARS;i++) add(VO[12].t[5]+i*0.055,'blip',i%8);     // 25 arrive
  add(w(13,13),'buzz',1);                    // the strip greys out
  add(w(14,17),'draw');                      // they sort
  add(w(15,14),'snap');                      // the line lands
  add(w(16,13),'tag',2);                     // a period in
  add(w(17,12),'knock');                     // the gap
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
    /* A CAPTION BELONGS TO ITS INSTRUMENT, not to the frame. Each of these
       places from the live geometry of the thing it is talking about, so
       when the two acts move the baseline and the strip the labels go with
       them -- #054 lost three sweeps to captions pinned to constants. */
    const SKYNOTE=(s,col)=>px(s,Q.cx,baseY(M)+16,14,col||dim(0.26),'center','"Silkscreen"');
    const BACKNOTE=(s,col)=>px(s,Q.cx,backY(M)+30,14,col||dim(0.26),'center','"Silkscreen"');

    /* --- THE DRIVING VARIABLE. Everything about the wedge is computed from
       ONE separation, and the separation is computed from where the star
       is. GAIA pushes the star back in halving steps; nothing else in the
       piece is allowed to touch it. --- */
    const STEP=0.62;                       // seconds a halving takes
    const sepAt=(m)=>{
      if(m<VO[9].t[5]) return SEP_PROX;                 // the nearest star
      const g=VO[10].t[9];                              // "and still runs out"
      if(m<g){                                          // PARSEC opens it to 1"
        const k=H.ease.inOut(mp(VO[9].t[5],VO[9].t[7]));
        return H.lerp(SEP_PROX,SEP_PROX*PROX_PC,k);
      }
      /* four halvings, each eased, so the star is pushed rather than
         teleported -- a shift that snaps is a shift nobody believes */
      const f=(m-g)/STEP, n=Math.min(4,Math.floor(f));
      const fr=n>=4?0:H.ease.inOut(H.clamp(f-n));
      return SEP_PROX*PROX_PC*H.lerp(Math.pow(2,-n),Math.pow(2,-(n+1)),fr);
    };
    const halvings=(m)=>{ const g=VO[10].t[9];
      return m<g?0:Math.min(4,Math.floor((m-g)/STEP)); };

    /* the sky dims out while the plot owns the frame, and the wedge comes
       back as the prop in END rather than lingering as clutter */
    const skyK=(m)=>{
      const a=BEAT.PERIOD.sc-0.8;
      return m<a?1:H.lerp(1,0.26,H.ease.inOut(H.clamp((m-a)/1.4)));
    };
    const wedgeK=(m)=>{
      const a=BEAT.PERIOD.sc-0.8;
      return m<a?1:1-H.ease.inOut(H.clamp((m-a)/1.0));
    };
    const stripMarks=(m)=>{
      const st=stripState(m); if(!st) return [];
      if(st.unit==='KM')
        return m<VO[8].t[8]?[]:[{v:COIN_KM,c:P.gold,lab:COIN_KM.toFixed(1)}];
      if(st.max===6)
        return [{v:PROX_PC,c:P.gold,lab:'NEAREST'},
                ...(after(9,7)?[{v:1,c:P.cyan,lab:'1 PC'}]:[])];
      const out=[{v:GAIA_PC,c:P.red,lab:'GAIA ENDS'}];
      if(after(11,7)) out.push({v:SMC_PC,c:P.cyan,lab:'THE CLOUD'});
      if(after(17,10)) out.push({v:68000,c:P.green,lab:'THE ANSWER'});
      return out;
    };

    /* ===== THE ONE DIAGRAM =============================================
       A baseline, a wedge and a distance strip -- and then one line the
       wedge is slid underneath. Every beat is this, read differently. */
    const FRAME=(o)=>{
      o=o||{};
      const sk=skyK(M), wk=wedgeK(M);
      B.save(); B.globalAlpha=sk;
      if(T>=BEAT.ORBIT.sc-0.4) backField(M,{});
      if(T>=BEAT.ORBIT.sc-0.4) baseline(M,{segs:after(4,3)?mp(VO[4].t[3],VO[4].t[7]):0});
      B.restore();
      if(T>=BEAT.SHIFT.sc&&wk>0.01){
        B.save(); B.globalAlpha=wk;
        wedge(M,{sep:sepAt(M), shift:o.shift, half:o.half,
                 band:o.band, faint:o.faintSight});
        B.restore();
      }
      if(T>=BEAT.GAIA.sc) cloudBlob(M,{k:mp(VO[11].t[0],VO[11].t[5]),
                                       fade:T>=BEAT.PERIOD.sc?0.5:1});
      if(T>=BEAT.COIN.sc)
        distStrip(M,{state:stripState(M), marks:stripMarks(M),
                     open:mp(VO[8].t[0],VO[8].t[6]), grey:o.grey});
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ LIGHT -- the gauge exists only to be killed ========
       Two needles, driven to one reading by a dim near star and a bright
       far one. Row 3 wipes it off and lays the baseline where it stood,
       which is the only reason the baseline arrives feeling earned. */
    if(T>=BEAT.LIGHT.sc&&T<BEAT.ORBIT.sc){
      HEAD(after(2,0)?'SO RUNG ONE IS GEOMETRY':'WHAT REACHES THE EYE');
      const kill=after(2,0)?mp(VO[2].t[0],VO[2].t[6]):0;
      const push=mp(VO[1].t[4],VO[1].t[10]);
      twoStars(M,{k:1-kill, push:push});
      brightGauge(M,{k:1-kill, push:push});
      if(kill>0.3){
        B.save(); B.globalAlpha=H.ease.out(kill);
        backField(M,{}); baseline(M,{segs:0});
        B.restore();
      }
      if(after(1,10)&&kill<0.3)
        px('TWO STARS, ONE READING',Q.cx,baseY(M)-28,14,
           H.rgba(H.mix(P.red,P.ink,0.22)),'center','"Silkscreen"');
    }

    /* ============ ORBIT -- the baseline, and the Earth on it ========== */
    if(T>=BEAT.ORBIT.sc&&T<BEAT.SHIFT.sc){
      HEAD(after(4,0)?'THE BASELINE IS THE ORBIT':'LOOK TWICE, SIX MONTHS APART');
      FRAME();
      liveSight(M,{sep:SEP_PROX});
      if(after(4,3))
        SKYNOTE(Math.round(BASE_KM/1e6)+' MILLION KM, END TO END',
                H.rgba(H.mix(P.ice,P.ink,0.16)));
      else BACKNOTE('THE SAME STAR, BOTH TIMES',dim(0.30));
    }

    /* ============ SHIFT -- the two marks, and the field that did not
       move. The marks are not placed: they are where the two sightlines
       meet the background plane, so a beat cannot draw a shift the
       geometry does not have. ========================================= */
    if(T>=BEAT.SHIFT.sc&&T<BEAT.COIN.sc){
      HEAD(after(6,0)?'HALF OF IT IS THE ANGLE':'TWO MARKS, ONE STAR');
      FRAME({half:after(6,0)});
      if(after(6,0))
        SKYNOTE('THE ANGLE EVERYTHING HANGS OFF',
                H.rgba(H.mix(P.red,P.ink,0.22)));
      else BACKNOTE('THE FIELD BEHIND IT HAS NOT MOVED',dim(0.28));
    }

    /* ============ COIN -- what three quarters of an arcsecond IS. The
       coin is never a measurement; it is the only way anyone has ever
       been told how small that angle is. =============================== */
    if(T>=BEAT.COIN.sc&&T<BEAT.PARSEC.sc){
      HEAD(after(8,0)?'A COIN, FAR ENOUGH AWAY':'THREE QUARTERS OF AN ARCSECOND');
      FRAME({half:true, faintSight:after(8,0)});
      coinRecede(M,{k:mp(VO[7].t[6],VO[8].t[7])});
    }

    /* ============ PARSEC -- the wedge opens to a whole arcsecond, and
       the star slides to the distance that angle demands. The unit on
       the strip changes HERE and nowhere else. ======================== */
    if(T>=BEAT.PARSEC.sc&&T<BEAT.GAIA.sc){
      HEAD('ONE ARCSECOND IS ONE PARSEC');
      FRAME({half:true});
      if(after(9,8))
        SKYNOTE(PC_LY.toFixed(2)+' LIGHT YEARS',
                H.rgba(H.mix(P.cyan,P.ink,0.14)));
    }

    /* ============ GAIA -- the error band does not shrink. Four halvings
       against one fixed width, and then the strip rescales and the dead
       zone is a sliver at the near end. ================================ */
    if(T>=BEAT.GAIA.sc&&T<BEAT.LEAVITT.sc){
      HEAD(after(11,0)?'THE CLOUD IS '+RATIO+'x FURTHER':'THE BAND DOES NOT SHRINK');
      FRAME({band:after(10,9)?1:0, half:true});
      if(after(10,9)&&!after(11,0)){
        const n=halvings(M);
        px(n?'x'+Math.pow(2,n):'x1',Q.cx+Q.W+2,backY(M)-10,32,
           H.rgba(n>=4?P.red:P.orange),'right','"Silkscreen"');
        if(n>=4) BACKNOTE('LOST INSIDE THE INSTRUMENT',
                          H.rgba(H.mix(P.red,P.ink,0.20)));
      }
    }

    /* ============ LEAVITT -- twenty five points INSIDE the cloud the
       strip already placed, and then the strip taken away. Taking it
       away only works because it has been under everything since COIN. */
    if(T>=BEAT.LEAVITT.sc&&T<BEAT.PERIOD.sc){
      HEAD(after(13,0)?'ONE UNKNOWN, SHARED BY ALL':'TWENTY FIVE, IN ONE CLOUD');
      FRAME({grey:after(13,0), band:1, half:true});
      variables(M,{out:0});
      if(!after(13,0))
        px(String(NSTARS),Q.cloud.x,Q.cloud.y+Q.cloud.r+10,32,
           H.rgba(P.cyan),'center','"Silkscreen"');
      else
        px('THE SAME d, FOR ALL '+NSTARS+' -- SO IT CANCELS',Q.cx,
           Q.cloud.y+Q.cloud.r+22,14,H.rgba(H.mix(P.green,P.ink,0.16)),
           'center','"Silkscreen"');
    }

    /* ============ PERIOD -- the second rung. They leave the cloud and
       sort themselves along a log period axis, because the relation is a
       relation in LOG period and a linear axis would bend a straight
       thing into a curve. ============================================= */
    if(T>=BEAT.PERIOD.sc&&T<BEAT.RUNG.sc){
      HEAD(after(15,0)?'SLOWER BLINK, BRIGHTER STAR':'SORT THEM BY BLINK RATE');
      FRAME({grey:true});
      plPlot(M,{k:mp(BEAT.PERIOD.sc-0.6,BEAT.PERIOD.sc+0.8),
                line:after(15,0)?mp(VO[15].t[0],VO[15].t[4]):0});
      variables(M,{out:mp(VO[14].t[4],VO[15].t[1])});
    }

    /* ============ RUNG -- the same line read backwards, and then the
       only subtraction in the piece: what it ought to be against what it
       looks like. ===================================================== */
    if(T>=BEAT.RUNG.sc&&T<BEAT.END.sc){
      HEAD(after(17,0)?'OUGHT, AGAINST LOOKS':'A PERIOD IN, A BRIGHTNESS OUT');
      FRAME({grey:!after(17,8)});
      plPlot(M,{k:1,line:1});
      variables(M,{out:1});
      readBack(M,{k:mp(VO[16].t[0],VO[16].t[5]), up:mp(VO[16].t[6],VO[16].t[12])});
      oughtLooks(M,{k:after(17,0)?mp(VO[17].t[0],VO[17].t[4]):0,
                    gap:after(17,5)?mp(VO[17].t[5],VO[17].t[9]):0});
    }

    /* ============ END -- the ladder, drawn as a ladder. ============== */
    if(T>=BEAT.END.sc){
      HEAD('EVERY RUNG STANDS ON THE ONE BELOW');
      FRAME({grey:false});
      plPlot(M,{k:1,line:1});
      variables(M,{out:1});
      propWedge(M,{k:mp(BEAT.END.sc+0.3,VO[18].t[9])});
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
