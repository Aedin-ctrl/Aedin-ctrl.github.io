/* ===== #068 -- HOW DO YOU WEIGH THE EARTH?
   HOW WOULD YOU KNOW. The gate, every source and the full refusal list
   live in ../next20/068-weigh/GATE.md; what follows is the short form.

   THE ONE DIAGRAM: THE HANGING ROD ON ITS WIRE, seen first from inside
   the shed and then through the slit in its end wall, with the ivory
   strip beside it READ THREE WAYS. CREEP reads the strip with no
   labels on it, SWING times the arm and gives the strip labels in
   force, RATIO sets the force that strip now gives against the whole
   Earth's pull on the same ball. The strip stripped bare and then
   relabelled IS the argument.

   THE DEGENERACY, WHICH IS WHY THE SHED EXISTS: a falling stone, a
   pendulum, the Moon -- every local measurement hands back G times M
   as one locked block. Nothing you can do on the ground separates
   them.

   WHAT IS QUOTED, AND WHAT IS COMPUTED
   - QUOTED, Cavendish 1798 (Phil. Trans. 88, 469), read from the JSTOR
     Early Journal Content scan: the arm is "6 feet long", "suspended
     in an horizontal position, by a slender wire 40 inches long", the
     balls "about 2 inches in diameter", the whole "in-closed in a
     narrow wooden case". The method is MICHELL's, and Cavendish says
     so: Michell "contrived a method ... but ... did not live to make
     any experiments with it". Why it is a time measurement, verbatim:
     "it is necessary to ascertain what force is required to draw the
     arm aside through a given space. This Mr. Michell intended to do,
     by putting the arm in motion, and observing the time of its
     vibrations". It is read on "slips of ivory ... divided to 20ths of
     an inch", "through slits cut in the end of the case", from a room
     "which should remain constantly shut". The masses: "Each of the
     weights weighs 2439000 grains", "Each of the balls weighs 11262
     grains", the weights' centres "8,85 inches from the middle line".
     The period: "Time of vibration - == 7' 1"". The result: "the
     density of the earth comes out 5,48 times greater than that of
     water". HE REPORTS A DENSITY. There is no G in the paper, and the
     piece says so on screen.
   - COMPUTED HERE from the grains (1 grain = 64.79891 mg exactly):
     the small ball 0.7298 kg, each weight 158.05 kg, separation
     0.2248 m; the attraction 1.52e-7 N, which is 2.1e-8 of the small
     ball's own 7.16 N weight. Too small to draw true, so the thread is
     drawn thick and says so.
   - QUOTED, CODATA 2022: G = 6.67430e-11 with relative uncertainty
     2.2e-5; the electron mass with 3.1e-10. Computed ratio: 71,000.
   - QUOTED, Li et al. 2018 (Nature 560, 582): two values from ONE
     group, "6.674184" and "6.674484", "with relative standard
     uncertainties of 11.64 and 11.61 parts per million". Computed:
     they differ by 45 ppm, four times what either claims.
   - COMPUTED, and it is the last beat: M = GM/G = 5.9722e24 kg, which
     reproduces the NASA fact sheet's row -- the check that the
     division is being done the way the fact sheet did it -- and the
     mass inherits G's uncertainty and nothing else's: 1.3e20 kg.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that Cavendish measured G. He measured a density, and the
     constant cancels out of his arithmetic.
   - NOT that his number is wrong by a slip. Baily's nineteenth-century
     rework giving 5.448 is contested and is not on screen; the piece
     quotes the number Cavendish printed.
   - NOT "so fix G by definition". #029 kilo spent that shape, and it
     would be wrong here: G is measurable, repeatedly, by many groups,
     and the groups disagree.
   - NOT that the shed was Cavendish's idea. It was Michell's. */
const PIECE={ no:68, slug:'weigh', tags:['PHYSICS','HISTORY'],
  strand:'HOW WOULD YOU KNOW',
  verbatim:[0],
  myth:"not by weighing it",
  title:"how do you weigh the earth",
  blurb:"Nothing you can measure on the ground gives you the Earth's mass. Drop a stone, time a pendulum, track the Moon, and every one of them hands back the gravitational constant multiplied by the mass, locked together, with no way to separate the two. So you catch gravity between two lumps of lead in a room instead. Cavendish did it in 1798, using an apparatus and a method that were John Michell's: two 158 kilogram weights pulling on two small balls hung from a wire, with a force of about a ten millionth of a newton -- one fifty millionth of a ball's own weight -- read off slips of ivory through slits in the wall of a sealed shed. And the number he actually needed was not the deflection. A twist tells you nothing until you know how stiff the wire is, so he set the arm swinging and timed it: seven minutes and one second for one vibration. He never reports a constant. He reports a density, five point four eight times water, against a modern five point five one three -- six parts in a thousand. The constant he never needed is still the worst known in physics, two parts in a hundred thousand, seventy thousand times worse than the electron's mass, with the two best recent measurements from one laboratory disagreeing by four times what either of them allows. So the mass of the Earth carries that error bar, and no other." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=100.8, VOHASH="eba2af1a0bd4";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:1.668,w:["How", "do", "you", "weigh", "the", "Earth?"],t:[0.83, 1.05, 1.21, 1.45, 1.618, 1.648]},
  {b:'LOCKED',a:3.518,z:8.15,w:["A", "falling", "stone", "measures", "the", "constant", "times", "the", "mass.", "Never", "either", "one", "alone."],t:[3.518, 3.698, 4.128, 4.448, 5.078, 5.228, 5.818, 6.198, 6.538, 7.218, 7.468, 7.828, 7.928]},
  {b:'BALLS',a:10.0,z:13.18,w:["So", "catch", "gravity", "between", "two", "lumps", "of", "led", "in", "a", "room."],t:[10.04, 10.15, 10.54, 11.08, 11.63, 11.85, 12.27, 12.46, 12.65, 12.77, 12.83]},
  {b:'BALLS',a:13.93,z:16.644,w:["The", "big", "ones", "are", "a", "hundred", "and", "fifty", "eight", "kilograms", "each."],t:[13.93, 14.14, 14.35, 14.63, 14.77, 14.91, 15.05, 15.19, 15.33, 15.47, 16.09]},
  {b:'THREAD',a:18.494,z:21.074,w:["They", "pull", "on", "each", "other", "with", "about", "a", "ten", "millionth", "of", "a", "newton."],t:[18.494, 18.674, 18.814, 18.894, 19.054, 19.254, 19.404, 19.654, 19.884, 20.114, 20.574, 20.674, 20.724]},
  {b:'THREAD',a:21.824,z:24.581,w:["One", "fifty", "millionth", "of", "the", "small", "ball's", "own", "weight."],t:[21.824, 22.124, 22.424, 23.014, 23.109, 23.204, 23.484, 23.764, 24.044]},
  {b:'SHED',a:26.431,z:29.634,w:["So", "hang", "the", "small", "ones", "on", "a", "wire", "with", "nothing", "else", "to", "resist."],t:[26.501, 26.561, 26.831, 27.031, 27.361, 27.631, 27.761, 27.821, 28.131, 28.371, 28.781, 29.031, 29.181]},
  {b:'SHED',a:30.384,z:35.079,w:["Seventeen", "ninety", "eight.", "A", "sealed", "shed,", "watched", "from", "outside", "through", "a", "telescope."],t:[30.384, 30.917, 31.451, 31.984, 32.074, 32.614, 33.114, 33.614, 33.894, 34.414, 34.654, 34.694]},
  {b:'CREEP',a:36.929,z:40.749,w:["Roll", "the", "big", "weights", "up,", "and", "a", "spot", "of", "light", "creeps", "along", "a", "scale."],t:[36.969, 37.279, 37.589, 37.799, 38.609, 38.659, 38.779, 38.879, 39.089, 39.209, 39.589, 39.959, 40.279, 40.339]},
  {b:'CREEP',a:41.499,z:43.993,w:["But", "a", "twist", "tells", "you", "nothing", "until", "you", "know", "the", "wire."],t:[41.499, 41.679, 41.759, 42.059, 42.359, 42.539, 42.999, 43.259, 43.419, 43.629, 43.789]},
  {b:'SWING',a:45.843,z:50.56,w:["So", "he", "sets", "the", "arm", "swinging", "and", "times", "it.", "Seven", "minutes", "and", "one", "second."],t:[45.893, 46.003, 46.203, 46.403, 46.678, 46.953, 47.593, 47.883, 48.303, 48.823, 49.233, 49.673, 49.913, 50.093]},
  {b:'SWING',a:51.31,z:55.532,w:["The", "swing", "gives", "the", "stiffness,", "which", "turns", "that", "creep", "into", "a", "force."],t:[51.32, 51.57, 52.01, 52.5, 52.72, 53.56, 53.75, 54.07, 54.37, 54.67, 55.02, 55.1]},
  {b:'RATIO',a:57.382,z:60.563,w:["Now", "set", "that", "pull", "against", "the", "whole", "planet's", "pull", "on", "the", "same", "ball."],t:[57.382, 57.562, 57.742, 58.022, 58.302, 58.642, 58.822, 59.232, 59.547, 59.862, 59.952, 60.092, 60.272]},
  {b:'RATIO',a:61.313,z:66.655,w:["He", "does", "not", "report", "a", "constant.", "He", "reports", "a", "density.", "Five", "point", "four", "eight", "times", "water."],t:[61.313, 61.433, 61.673, 61.893, 62.073, 62.253, 62.993, 63.173, 63.813, 63.903, 64.279, 64.655, 65.031, 65.407, 65.783, 66.323]},
  {b:'CHECK',a:68.505,z:73.783,w:["The", "modern", "figure", "is", "five", "point", "five", "one", "three.", "He", "is", "out", "by", "six", "parts", "in", "a", "thousand."],t:[68.505, 68.825, 69.615, 70.275, 70.521, 70.768, 71.014, 71.26, 71.506, 71.753, 71.999, 72.245, 72.435, 72.555, 72.855, 73.115, 73.185, 73.245]},
  {b:'CHECK',a:74.533,z:78.444,w:["The", "constant", "he", "never", "needed", "is", "still", "the", "worst", "known", "in", "physics."],t:[74.533, 74.783, 75.443, 75.603, 76.013, 76.533, 76.693, 77.093, 77.263, 77.543, 77.833, 77.953]},
  {b:'BARS',a:80.294,z:85.511,w:["Two", "parts", "in", "a", "hundred", "thousand.", "The", "electron's", "mass", "is", "seventy", "thousand", "times", "better."],t:[80.324, 80.464, 80.784, 81.151, 81.519, 81.887, 82.254, 82.524, 83.224, 83.534, 83.951, 84.367, 84.784, 85.114]},
  {b:'BARS',a:86.261,z:91.032,w:["The", "two", "best", "recent", "measurements", "disagree", "by", "four", "times", "what", "either", "allows."],t:[86.261, 86.451, 86.631, 86.931, 87.221, 87.931, 88.441, 89.101, 89.381, 89.881, 90.141, 90.461]},
  {b:'END',a:92.882,z:96.185,w:["So", "the", "mass", "of", "the", "Earth", "carries", "that", "error", "bar,", "and", "no", "other."],t:[92.942, 92.982, 93.142, 93.352, 93.452, 93.612, 93.882, 94.282, 94.669, 95.055, 95.442, 95.662, 95.792]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:1.668},
  LOCKED:{sc:3.12,a:3.518,z:8.15},
  BALLS:{sc:9.6,a:10.0,z:16.644},
  THREAD:{sc:18.09,a:18.494,z:24.581},
  SHED:{sc:26.03,a:26.431,z:35.079},
  CREEP:{sc:36.53,a:36.929,z:43.993},
  SWING:{sc:45.44,a:45.843,z:55.532},
  RATIO:{sc:56.98,a:57.382,z:66.655},
  CHECK:{sc:68.1,a:68.505,z:78.444},
  BARS:{sc:79.89,a:80.294,z:91.032},
  END:{sc:92.48,a:92.882,z:96.185},
};
const SENT={
  HOOK:[0],
  LOCKED:[1],
  BALLS:[2,3],
  THREAD:[4,5],
  SHED:[6,7],
  CREEP:[8,9],
  SWING:[10,11],
  RATIO:[12,13],
  CHECK:[14,15],
  BARS:[16,17],
  END:[18],
};
/* ===== #068 weigh -- THE ONE DIAGRAM ================================
   THE HANGING ROD ON ITS WIRE, inside a sealed case, with the ivory
   strip beside it READ THREE WAYS: with no labels on it, then timed,
   then relabelled in force. Stripping the strip and giving it back is
   the argument, so the strip is one object from CREEP to RATIO. */

/* --- Cavendish's own numbers, in grains ------------------------------ */
const GR_KG=64.79891e-6;             // kg, exact by definition
const GR_BALL=11262, GR_WT=2439000;  // "Each of the balls weighs 11262 grains"
const M_BALL=GR_BALL*GR_KG;          // 0.7298 kg
const M_WT=GR_WT*GR_KG;              // 158.05 kg
const D_SEP=8.85*0.0254;             // "8,85 inches from the middle line"
const PERIOD=7*60+1;                 // "Time of vibration - == 7' 1""
const ARM_FT=6, WIRE_IN=40, DIV=20;  // 6 ft arm, 40 in wire, 20ths of an inch
const RHO_CAV=5.48;                  // "5,48 times greater than that of water"
/* --- the modern side -------------------------------------------------- */
const G=6.67430e-11, G_U=2.2e-5;     // CODATA 2022
const ME_U=3.1e-10;                  // the electron mass, same table
const G_A=6.674184e-11, G_B=6.674484e-11, U_A=11.64e-6, U_B=11.61e-6;
const GM=3.986004418e14, R_E=6371000;
const NASA_M=5.9722e24, NASA_RHO=5513, RHO_MOD=5.513;
const g0=9.81;

/* --- what follows, counted here --------------------------------------- */
const F_PULL=G*M_BALL*M_WT/(D_SEP*D_SEP);     // 1.52e-7 N
const W_BALL=M_BALL*g0;                       // 7.16 N
const FRAC=F_PULL/W_BALL;                     // 2.1e-8 of its own weight
const ONE_IN=1/FRAC;                          // one in forty seven million
const RHO_ERR=(RHO_MOD-RHO_CAV)/RHO_MOD*1000; // parts per thousand
const U_RATIO=G_U/ME_U;                       // 71,000 times better
const DISAGREE=(G_B-G_A)/((G_A+G_B)/2);       // 45 ppm, one group
const DIS_SIG=DISAGREE/Math.max(U_A,U_B);     // about four times
const M_E=GM/G;                               // the whole point
const M_U=M_E*G_U;                            // 1.3e20 kg, all of it G's
const RHO_E=M_E/((4/3)*Math.PI*Math.pow(R_E,3));

(()=>{ const bad=[];
  if(!(F_PULL>1.45e-7&&F_PULL<1.60e-7))
    bad.push('the attraction comes out '+F_PULL.toExponential(2)
             +' N, not about a ten millionth');
  if(!(ONE_IN>4.0e7&&ONE_IN<5.5e7))
    bad.push('the pull is one in '+(ONE_IN/1e6).toFixed(0)+' million of the '
             +'ball\'s weight, which is not "one fifty millionth"');
  if(!(RHO_ERR>4&&RHO_ERR<8))
    bad.push('Cavendish is out by '+RHO_ERR.toFixed(1)+' parts in a thousand, '
             +'not six');
  if(!(U_RATIO>6.4e4&&U_RATIO<7.8e4))
    bad.push('the electron mass is '+Math.round(U_RATIO)+'x better, which is '
             +'not "seventy thousand"');
  if(!(DIS_SIG>3.5&&DIS_SIG<4.5))
    bad.push('the two results disagree by '+DIS_SIG.toFixed(1)
             +' times what either allows, not four');
  /* THE INDEPENDENT CHECK, and it is two rows of somebody else's table
     reproduced from one division. M comes from GM/G; the fact sheet's mass
     row and its density row were not used to get it, and both have to come
     back out. If either misses, the constants are being read wrong and
     every number in the last two beats is wrong with them. */
  if(Math.abs(M_E-NASA_M)/NASA_M>2e-4)
    bad.push('GM/G gives '+(M_E/1e24).toFixed(4)+'e24 kg, which does not '
             +'reproduce the fact sheet\'s '+(NASA_M/1e24).toFixed(4)+'e24');
  if(Math.abs(RHO_E-NASA_RHO)/NASA_RHO>1e-3)
    bad.push('that mass gives a mean density of '+RHO_E.toFixed(0)
             +' kg/m3, which does not reproduce the fact sheet\'s '+NASA_RHO);
  if(Math.abs(M_U/M_E-G_U)>1e-9)
    bad.push('the mass must inherit G\'s relative uncertainty exactly');
  /* and the thread really is too thin to draw */
  if(!(FRAC*300<0.02))
    bad.push('drawn true against a 300px weight arrow the thread would be '
             +(FRAC*300).toFixed(3)+'px, which would not need exaggerating');
  if(bad.length) console.error('WEIGH: '+bad.join('  '));
})();

/* ===== geometry ====================================================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;
  const sc={cx:cx, top:412, w:160, h:28};        // the kitchen scale
  const globe={cx:cx, cy:342, r:52};
  const tile={x:150, y:268, w:148, h:66};        // the locked readout
  const stone={x:98, y0:140, y1:392};
  const big={cx:300, cy:252, r:50};              // the lead
  const sml={cx:142, cy:252, r:20};
  const stack={x:54, base:470, w:46, per:13};
  const arrow={y0:300, y1:534};                  // the ball's own weight
  const shed={x:72, y:214, w:288, h:168};
  const strip={x0:88, x1:356, y:472, h:24, n:14};
  const clock={cx:316, cy:170, r:42};
  const two={ax:146, bx:266, y0:170, y1:470};    // the two arrows
  const jar={w:68, h:168, base:472, ax:116, bx:246};
  const row={y:306, x0:74, x1:362, n:5};         // constants and their bars
  const blow={ax:128, bx:268, y:352, w:56};
  return {cx, head, sc, globe, tile, stone, big, sml, stack, arrow, shed,
          strip, clock, two, jar, row, blow,
          open:{cx:cx, cy:360, ground:470}};
})();
const RND=H.rng(683);
const JIT=Array.from({length:400},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* ===== THE SCALE THAT CANNOT DO IT (cold open) ======================= */
function kitchen(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const S=Q.sc, Gl=Q.globe, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:S.cx-S.w/2-8,y:Gl.cy-Gl.r-14,
                       w:S.w+16,h:(S.top+S.h)-(Gl.cy-Gl.r)+26,k:'scalebox'});
  const drop=Math.round(u*22);
  B.fillStyle=H.rgba(H.mix(P.teal,P.ink,0.34));
  B.beginPath(); B.arc(Gl.cx,Gl.cy+drop,Gl.r,0,2*Math.PI); B.fill();
  B.strokeStyle=dimc(0.28); B.lineWidth=2;
  B.beginPath(); B.arc(Gl.cx,Gl.cy+drop,Gl.r,0,2*Math.PI); B.stroke();
  rect(S.cx-S.w/2,S.top+drop,S.w,S.h,H.rgba(H.mix(P.navy,P.ink,0.42)));
  linePix([[S.cx-S.w/2,S.top+drop],[S.cx+S.w/2,S.top+drop],
           [S.cx+S.w/2,S.top+S.h+drop],[S.cx-S.w/2,S.top+S.h+drop],
           [S.cx-S.w/2,S.top+drop]],dimc(0.32),2);
  for(let i=0;i<5;i++)
    rect(S.cx-S.w/2+10+i*34,S.top+S.h+drop+2,6,Math.round(6-u*5),dimc(0.40));
}

/* ===== G AND M, LOCKED =============================================== */
function locked(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const T=Q.tile, S=Q.stone, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:S.x-14,y:S.y0-16,w:(T.x+T.w)-S.x+28,
                       h:(S.y1-S.y0)+48,k:'lockbox'});
  /* the stone, falling, over and over, because every drop says the same */
  const ph=(m*0.55)%1;
  rect(S.x,Math.round(S.y0+ph*(S.y1-S.y0)),12,12,
       H.rgba(H.mix(P.bone,P.ink,0.20)));
  rect(S.x-10,S.y1+4,32,4,H.rgba(H.mix(P.earth,P.ink,0.40)));
  /* and the readout: two tiles that will not come apart */
  rect(T.x,T.y,T.w,T.h,H.rgba(H.mix(P.navy,P.ink,0.48)));
  linePix([[T.x,T.y],[T.x+T.w,T.y],[T.x+T.w,T.y+T.h],[T.x,T.y+T.h],[T.x,T.y]],
          dimc(0.32),2);
  const gap=Math.round(6*Math.abs(Math.sin(m*2.2))*u);   // it strains, and holds
  px('G',T.x+30-gap,T.y+18,32,H.rgba(H.mix(P.gold,P.ink,0.10)),
     'center','"Silkscreen"');
  px('M',T.x+T.w-30+gap,T.y+18,32,H.rgba(H.mix(P.gold,P.ink,0.10)),
     'center','"Silkscreen"');
  rect(T.x+T.w/2-2,T.y+10,4,T.h-20,H.rgba(H.mix(P.red,P.ink,0.26)));
  if(u>0.5) px('ONE NUMBER, NOT TWO',T.x-4,T.y+T.h+10,14,
               H.rgba(H.mix(P.red,P.ink,0.22)),null,'"Silkscreen"');
}

/* ===== THE LEAD ======================================================
   Two balls, and the big one counted up in weights until the stack
   reads what it reads. */
function lead(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const Bg=Q.big, Sm=Q.sml, St=Q.stack, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:St.x-10,y:Bg.cy-Bg.r-16,
                       w:(Bg.cx+Bg.r)-St.x+20,h:(St.base)-(Bg.cy-Bg.r)+26,
                       k:'leadbox'});
  const ball=(c,col)=>{
    B.fillStyle=H.rgba(H.mix(col,P.ink,0.40)); B.beginPath();
    B.arc(c.cx,c.cy,c.r,0,2*Math.PI); B.fill();
    B.strokeStyle=dimc(0.26); B.lineWidth=2; B.beginPath();
    B.arc(c.cx,c.cy,c.r,0,2*Math.PI); B.stroke();
  };
  ball(Bg,P.bone); ball(Sm,P.bone);
  if(u>0.6){
    px(Math.round(M_WT)+' KG',Bg.cx,Bg.cy-Bg.r-22,14,dimc(0.26),
       'center','"Silkscreen"');
    px(M_BALL.toFixed(2)+' KG',Sm.cx,Sm.cy-Sm.r-22,14,dimc(0.26),
       'center','"Silkscreen"');
  }
  /* the stack: the big weight counted up */
  const n=H.clamp(o.count||0);
  if(n>0.02){
    const rows=Math.round(12*H.ease.out(n));
    for(let i=0;i<rows;i++)
      rect(St.x,St.base-(i+1)*St.per,St.w,St.per-2,
           H.rgba(H.mix(P.orange,P.ink,i%2?0.36:0.24)));
    if(n>0.9) px('COUNTED UP',St.x,St.base-12*St.per-18,14,
                 H.rgba(H.mix(P.orange,P.ink,0.20)),null,'"Silkscreen"');
  }
}

/* ===== THE THREAD ====================================================
   Drawn thick on purpose. Against the ball's own weight arrow the true
   thread is a fiftieth of a pixel, and the screen says so. */
function thread(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const Bg=Q.big, Sm=Q.sml, A=Q.arrow, u=H.ease.out(k);
  const y=Math.round((Bg.cy+Sm.cy)/2);
  for(let x=Sm.cx+Sm.r;x<Bg.cx-Bg.r;x+=7)
    rect(x,y,4,2,H.rgba(H.mix(P.cyan,P.ink,0.10)));
  if(u>0.3) px(F_PULL.toExponential(1).replace('e-7','E-7')+' N',
               Sm.cx+58,y-22,14,
               H.rgba(H.mix(P.cyan,P.ink,0.16)),'center','"Silkscreen"');
  if(u>0.5) px('THREAD DRAWN THICK',IL+20,IT+96,14,dimc(0.34),
               null,'"Silkscreen"');
  /* and what it is up against */
  const w=H.clamp(o.weight||0);
  if(w>0.02){
    const y1=Math.round(H.lerp(A.y0,A.y1,H.ease.out(w)));
    rect(Sm.cx-1,A.y0,3,y1-A.y0,H.rgba(H.mix(P.red,P.ink,0.22)));
    rect(Sm.cx-5,y1-6,11,6,H.rgba(H.mix(P.red,P.ink,0.22)));
    if(w>0.8){
      px('ITS OWN WEIGHT',Sm.cx+10,A.y1-40,14,
         H.rgba(H.mix(P.red,P.ink,0.20)),null,'"Silkscreen"');
      px('ONE IN '+(ONE_IN/1e6).toFixed(0)+' MILLION',Sm.cx+10,A.y1-20,14,
         dimc(0.30),null,'"Silkscreen"');
    }
  }
}

/* ===== THE SHED ======================================================
   The rod on its wire, in a closed case, read from outside through a
   slit. One object: everything after this reads IT. */
function shedRig(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const S=Q.shed, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:S.x-10,y:S.y-26,w:S.w+20,h:S.h+46,k:'shedbox'});
  /* the case */
  const walls=H.clamp(o.case===undefined?1:o.case);
  if(walls>0.02){
    linePix([[S.x,S.y],[S.x+S.w,S.y],[S.x+S.w,S.y+S.h],[S.x,S.y+S.h],
             [S.x,S.y]],dimc(0.26+0.14*(1-walls)),2);
    rect(S.x,S.y,S.w,S.h,H.rgba(H.mix(P.navy,P.ink,0.68)));
    /* the slit in the end wall, and the telescope outside it */
    if(walls>0.6){
      rect(S.x+S.w-3,S.y+S.h/2-12,6,24,H.rgba(H.mix(P.gold,P.ink,0.22)));
      rect(S.x+S.w+10,S.y+S.h/2-5,26,10,H.rgba(H.mix(P.bone,P.ink,0.40)));
      px('A SLIT, FROM OUTSIDE',S.x+2,S.y+S.h+10,14,dimc(0.32),
         null,'"Silkscreen"');
    }
  }
  /* the wire, the rod, and the two small balls on its ends */
  const cxm=S.x+S.w/2, pivot=S.y+30, ry=S.y+S.h/2+10;
  rect(cxm-1,pivot,2,ry-pivot,H.rgba(H.mix(P.ice,P.ink,0.22)));
  px(WIRE_IN+' IN WIRE',cxm+8,pivot+6,14,
     H.rgba(H.mix(P.ice,P.ink,0.26)),null,'"Silkscreen"');
  const sw=(o.swing||0);
  const half=Math.round(96*(1-0.08*Math.abs(sw)));
  const dy=Math.round(sw*12);
  linePix([[cxm-half,ry-dy],[cxm+half,ry+dy]],
          H.rgba(H.mix(P.bone,P.ink,0.26)),3);
  [[-1,-dy],[1,dy]].forEach(([s,d])=>{
    B.fillStyle=H.rgba(H.mix(P.bone,P.ink,0.36)); B.beginPath();
    B.arc(cxm+s*half,ry+d,10,0,2*Math.PI); B.fill();
  });
  if(o.lab) px(ARM_FT+' FT ARM',cxm-half,ry+24,14,dimc(0.30),
               null,'"Silkscreen"');
  /* and the big weights, rolled up from outside */
  const wt=H.clamp(o.weights||0);
  if(wt>0.02){
    const off=Math.round(H.lerp(74,30,H.ease.inOut(wt)));
    [[-1],[1]].forEach(([s])=>{
      B.fillStyle=H.rgba(H.mix(P.orange,P.ink,0.34)); B.beginPath();
      B.arc(cxm+s*half+s*off,ry+s*dy,15,0,2*Math.PI); B.fill();
    });
  }
}

/* ===== THE IVORY STRIP ===============================================
   Read three ways: a spot creeping with nothing to read it against,
   then the same strip given labels in force. */
function strip(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<0.01) return;
  const S=Q.strip, w=S.x1-S.x0;
  if(SCENE)SCENE.push({x:S.x0-10,y:S.y-34,w:w+20,h:S.h+62,k:'stripbox'});
  rect(S.x0,S.y,w,S.h,H.rgba(H.mix(P.paper,P.ink,0.40)));
  for(let i=0;i<=S.n;i++){
    const x=Math.round(S.x0+i*w/S.n);
    rect(x,S.y,2,i%2?S.h/2:S.h,H.rgba(H.mix(P.ink,P.paper,0.30)));
  }
  /* the labels, which are the whole argument when they are missing */
  const lab=H.clamp(o.labels||0);
  if(lab>0.05){
    for(let i=0;i<=S.n;i+=2){
      const x=Math.round(S.x0+i*w/S.n);
      px(o.force?(i/S.n*F_PULL*1e7).toFixed(1):String(i),x,S.y+S.h+6,14,
         H.rgba(H.mix(o.force?P.cyan:P.bone,P.ink,0.30)),'center',
         '"Silkscreen"');
    }
    px(o.force?'x 1E-7 NEWTONS':'DIVISIONS OF A '+DIV+'TH OF AN INCH',
       S.x0,S.y-20,14,
       H.rgba(H.mix(o.force?P.cyan:P.bone,P.ink,0.30)),null,'"Silkscreen"');
  }else if(o.bare){
    px('NO UNITS YET',S.x0,S.y-20,14,H.rgba(H.mix(P.red,P.ink,0.22)),
       null,'"Silkscreen"');
  }
  /* the lit spot */
  const s=H.clamp(o.spot||0);
  if(s>0.01){
    const x=Math.round(S.x0+6+H.ease.inOut(s)*(w-16));
    rect(x,S.y-6,6,S.h+12,H.rgba(H.mix(P.gold,P.ink,0.06)));
  }
}

/* ===== THE CLOCK =====================================================
   The number he actually needed. */
function clockFace(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const C=Q.clock, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:C.cx-C.r-10,y:C.cy-C.r-24,w:2*C.r+20,h:2*C.r+58,
                       k:'clockbox'});
  B.fillStyle=H.rgba(H.mix(P.navy,P.ink,0.50)); B.beginPath();
  B.arc(C.cx,C.cy,C.r,0,2*Math.PI); B.fill();
  B.strokeStyle=dimc(0.28); B.lineWidth=2; B.beginPath();
  B.arc(C.cx,C.cy,C.r,0,2*Math.PI); B.stroke();
  const a=-Math.PI/2+2*Math.PI*((m*0.22)%1);
  rect(Math.round(C.cx+Math.cos(a)*C.r*0.6)-1,
       Math.round(C.cy+Math.sin(a)*C.r*0.6)-1,3,3,
       H.rgba(H.mix(P.gold,P.ink,0.08)));
  linePix([[C.cx,C.cy],[C.cx+Math.cos(a)*C.r*0.6,C.cy+Math.sin(a)*C.r*0.6]],
          H.rgba(H.mix(P.gold,P.ink,0.14)),2);
  if(u>0.5) px("7' 1\"",C.cx,C.cy+C.r+8,16,
               H.rgba(H.mix(P.gold,P.ink,0.12)),'center','"Silkscreen"');
  if(u>0.8) px('ONE VIBRATION',C.cx,C.cy-C.r-20,14,dimc(0.30),'center',
               '"Silkscreen"');
}

/* ===== THE TWO PULLS =================================================
   The lead's pull on the ball, and the whole planet's, on one scale --
   except it does not fit on one scale, which is the point. */
function twoPulls(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const T=Q.two, u=H.ease.out(k), span=T.y1-T.y0;
  if(SCENE)SCENE.push({x:T.ax-40,y:T.y0-26,w:(T.bx+60)-(T.ax-40),
                       h:span+58,k:'pullbox'});
  const unit=26;                       // the lead's pull, drawn as one length
  rect(T.ax-2,T.y0,4,Math.round(unit*u),H.rgba(H.mix(P.cyan,P.ink,0.14)));
  px('THE LEAD',T.ax+10,T.y0+2,14,H.rgba(H.mix(P.cyan,P.ink,0.22)),
     null,'"Silkscreen"');
  const n=Math.round(span/unit*H.clamp(o.cut||0));
  rect(T.bx-2,T.y0,4,Math.round(span*u),H.rgba(H.mix(P.red,P.ink,0.22)));
  for(let i=0;i<n;i++)
    rect(T.bx-7,T.y0+i*unit,14,2,H.rgba(H.mix(P.bone,P.ink,0.26)));
  px('THE EARTH',T.bx+10,T.y0+2,14,H.rgba(H.mix(P.red,P.ink,0.20)),
     null,'"Silkscreen"');
  if(o.cut>0.8) px('AND THE CONSTANT CANCELS',T.ax-34,T.y1+20,14,dimc(0.30),
                   null,'"Silkscreen"');
}

/* ===== TWO JARS ======================================================
   What he actually reported: not a constant, a density. */
function jars(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const J=Q.jar, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:J.ax-10,y:J.base-J.h-54,w:(J.bx+J.w)-J.ax+20,
                       h:J.h+80,k:'jarbox'});
  const per=J.h/6;
  const box=(x,lab,hh)=>{
    linePix([[x,J.base-hh],[x,J.base],[x+J.w,J.base],[x+J.w,J.base-hh]],
            dimc(0.30),2);
    px(lab,x+J.w/2,J.base+8,14,dimc(0.28),'center','"Silkscreen"');
  };
  box(J.ax,'WATER',per); box(J.bx,'EARTH',J.h);
  rect(J.ax+3,J.base-per+3,J.w-6,per-5,H.rgba(H.mix(P.ice,P.ink,0.22)));
  px('ONE JAR',J.ax,J.base-per-20,14,dimc(0.30),null,'"Silkscreen"');
  /* the water jar stacked up until it matches */
  const stacked=RHO_CAV*H.ease.out(k);
  for(let i=0;i<Math.floor(stacked);i++)
    rect(J.bx+3,J.base-(i+1)*per+3,J.w-6,per-5,
         H.rgba(H.mix(P.ice,P.ink,i%2?0.22:0.38)));
  const frac=stacked-Math.floor(stacked);
  if(frac>0.02)
    rect(J.bx+3,J.base-Math.floor(stacked)*per-Math.round(frac*per)+3,
         J.w-6,Math.round(frac*per),H.rgba(H.mix(P.ice,P.ink,0.22)));
  if(u>0.85){
    px(RHO_CAV.toFixed(2)+' x WATER',J.ax,J.base+40,14,
       H.rgba(H.mix(P.ice,P.ink,0.16)),null,'"Silkscreen"');
    px('NOT A CONSTANT',J.ax,J.base-J.h-26,14,
       H.rgba(H.mix(P.gold,P.ink,0.20)),null,'"Silkscreen"');
  }
  /* and the modern mark, a hair above */
  if(o.modern>0.3){
    const y=Math.round(J.base-RHO_MOD*per);
    dline(y,J.bx-6,J.bx+J.w+6,H.mix(P.red,P.ink,0.14),
          H.mix(P.red,P.ink,0.14),1);
    px(RHO_MOD.toFixed(3),J.bx-6,y-18,14,
       H.rgba(H.mix(P.red,P.ink,0.16)),'right','"Silkscreen"');
    if(o.modern>0.7) px(RHO_ERR.toFixed(0)+' PARTS IN A THOUSAND',J.ax,
                        J.base-J.h-44,14,dimc(0.30),null,'"Silkscreen"');
  }
}

/* ===== THE ROW OF CONSTANTS ==========================================
   Every bar a hairline, and then gravity's. */
function barRow(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const R=Q.row, u=H.ease.out(k), w=R.x1-R.x0;
  if(SCENE)SCENE.push({x:R.x0-10,y:R.y-54,w:w+20,h:108,k:'rowbox'});
  const NAMES=['C','H','E','ME','G'];
  for(let i=0;i<R.n;i++){
    const x=Math.round(R.x0+10+i*(w-20)/(R.n-1));
    const last=(i===R.n-1);
    const hh=last?Math.round(46*H.clamp(o.open||0)):1;
    rect(x-1,R.y-hh,3,2*hh+2,
         H.rgba(H.mix(last?P.red:P.bone,P.ink,last?0.14:0.30)));
    rect(x-6,R.y-1,13,3,H.rgba(H.mix(last?P.red:P.bone,P.ink,0.22)));
    /* GRAVITY'S BAR IS THE ONLY ONE WITH HEIGHT, and it is drawn symmetric
       about R.y: it reaches R.y+48, straight down through a centred label.
       The other four are hairlines and keep theirs underneath. */
    if(u>0.6) px(NAMES[i],last?x-8:x,R.y+14,14,
                 H.rgba(H.mix(last?P.red:P.bone,P.ink,last?0.18:0.34)),
                 last?'right':'center','"Silkscreen"');
  }
  if(u>0.8) px('HOW WELL EACH IS KNOWN',R.x0,R.y-48,14,dimc(0.32),
               null,'"Silkscreen"');
}

/* ===== TWO BARS, BLOWN UP ============================================ */
function blowUp(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const Bw=Q.blow, u=H.ease.out(k);
  if(SCENE)SCENE.push({x:Bw.ax-14,y:Bw.y-120,w:(Bw.bx+Bw.w)-Bw.ax+28,
                       h:200,k:'blowbox'});
  const one=(x,rel,lab,c)=>{
    const h=Math.max(1,Math.round(rel/G_U*52*u));
    rect(x+Bw.w/2-2,Bw.y-h,4,2*h+2,H.rgba(H.mix(c,P.ink,0.18)));
    rect(x,Bw.y-h-2,Bw.w,4,H.rgba(H.mix(c,P.ink,0.18)));
    rect(x,Bw.y+h,Bw.w,4,H.rgba(H.mix(c,P.ink,0.18)));
    px(lab,x+Bw.w/2,Bw.y+64,14,dimc(0.28),'center','"Silkscreen"');
  };
  one(Bw.ax,G_U,'G',P.red);
  one(Bw.bx,ME_U,'ELECTRON',P.cyan);
  if(u>0.6){
    px(G_U.toExponential(1).toUpperCase(),Bw.ax+Bw.w/2,Bw.y-80,14,
       H.rgba(H.mix(P.red,P.ink,0.18)),'center','"Silkscreen"');
    px(Math.round(U_RATIO/1000)+',000x BETTER',Bw.bx+Bw.w/2,Bw.y-80,14,
       H.rgba(H.mix(P.cyan,P.ink,0.18)),'center','"Silkscreen"');
  }
  if(u>0.85) px('BARS DRAWN TO SCALE AGAINST G',Bw.ax-14,Bw.y+86,14,
                dimc(0.34),null,'"Silkscreen"');
}

/* ===== TWO RESULTS THAT DO NOT MEET ================================== */
function clash(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const u=H.ease.out(k), y0=240, gap=66, x0=96, w=240;
  if(SCENE)SCENE.push({x:x0-10,y:y0-34,w:w+20,h:gap+96,k:'clashbox'});
  const mid=(G_A+G_B)/2, spanV=(G_B-G_A)*2.6;
  const X=(v)=>Math.round(x0+w/2+((v-mid)/spanV)*w);
  const one=(y,v,uu,lab,c)=>{
    const half=Math.max(2,Math.round((v*uu)/spanV*w));
    rect(X(v)-half,y,2*half,4,H.rgba(H.mix(c,P.ink,0.18)));
    rect(X(v)-1,y-7,3,18,H.rgba(H.mix(c,P.ink,0.08)));
    px(lab,x0,y-16,14,H.rgba(H.mix(c,P.ink,0.22)),null,'"Silkscreen"');
  };
  one(y0,G_A,U_A,'METHOD ONE',P.cyan);
  if(u>0.4) one(y0+gap,G_B,U_B,'METHOD TWO',P.orange);
  if(u>0.8){
    px('ONE GROUP, ONE LABORATORY',x0,y0+gap+40,14,dimc(0.30),
       null,'"Silkscreen"');
    px(Math.round(DISAGREE*1e6)+' PPM APART',x0,y0+gap+60,14,
       H.rgba(H.mix(P.red,P.ink,0.22)),null,'"Silkscreen"');
    px(DIS_SIG.toFixed(0)+'x WHAT EITHER ALLOWS',x0,y0+gap+80,14,
       H.rgba(H.mix(P.red,P.ink,0.22)),null,'"Silkscreen"');
  }
}

/* ===== THE MASS, AND WHAT IT INHERITS ================================ */
function massOut(m,o){
  o=o||{}; const k=H.clamp(o.k); if(k<0.01) return;
  const u=H.ease.out(k), y=300;
  if(SCENE)SCENE.push({x:72,y:y-34,w:288,h:120,k:'massbox'});
  const s=(M_E/1e24).toFixed(5);
  const shown=s.slice(0,Math.max(1,Math.round(s.length*Math.min(1,u*1.6))));
  px(shown,Q.cx,y,32,H.rgba(H.mix(P.gold,P.ink,0.06)),'center','"Silkscreen"');
  px('x 10^24 KG',Q.cx,y+40,14,dimc(0.30),'center','"Silkscreen"');
  if(u>0.75){
    px('+/- '+(M_U/1e20).toFixed(1)+' x 10^20 KG',Q.cx,y+62,14,
       H.rgba(H.mix(P.red,P.ink,0.20)),'center','"Silkscreen"');
    px('ALL OF IT FROM THE SHED',Q.cx,y+82,14,dimc(0.32),'center',
       '"Silkscreen"');
  }
}

function COLDOPEN(UU,gag){
  const k=UU.mp(0.30, VO[0].z+0.10);
  kitchen(UU.M,{k:k});
  if(gag>0.2){
    const g=H.clamp(gag);
    for(let i=0;i<4;i++){
      const a=(g*1.2+i/4)%1;
      rect(Math.round(Q.sc.cx-Q.sc.w/2-18+a*(Q.sc.w+36)),Q.sc.top+Q.sc.h+40,
           4,2,dimc(0.46));
    }
  }
}

/* ===== the piece's declarations ====================================== */
const PARK=[372,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=18;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice, and both times at a thing that is missing: row 9,
   the strip with no units on it; row 12, the gap between the two pulls. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[9].t[7]-0.25).toFixed(3), t1:+(VO[9].t[7]+1.20).toFixed(3),
          a:[Q.strip.x1-30, Q.strip.y-40],
          b:[Q.strip.x0+40, Q.strip.y+Q.strip.h+10], r:PARK});
  A.push({t0:+(VO[12].t[6]-0.25).toFixed(3), t1:+(VO[12].t[6]+1.15).toFixed(3),
          a:[Q.two.ax, Q.two.y0+30],
          b:[Q.two.bx, Q.two.y1-40], r:PARK});
  return A;
})();

const CAPS=[['ONE NUMBER, NOT TWO.',1,7],
            ['LEAD, IN A ROOM.',2,6],
            [Math.round(M_WT)+' KG EACH.',3,8],
            ['ABOUT 1E-7 NEWTONS.',4,9],
            ['ONE IN FIFTY MILLION.',5,6],
            ['HUNG ON A WIRE.',6,7],
            ['A SEALED SHED, 1798.',7,5],
            ['A SPOT OF LIGHT CREEPS.',8,10],
            ['UNTIL YOU KNOW THE WIRE.',9,8],
            ['SEVEN MINUTES, ONE SEC.',10,10],
            ['THE SWING GIVES FORCE.',11,8],
            ['AGAINST THE WHOLE PLANET.',12,8],
            ['A DENSITY, NOT A CONSTANT.',13,7],
            ['SIX PARTS IN A THOUSAND.',14,12],
            ['THE WORST KNOWN.',15,9],
            ['70,000 TIMES WORSE.',16,11],
            ['THE BARS DO NOT MEET.',17,8],
            ['AND NO OTHER ERROR BAR.',18,9]];
const BOOSTS=[[1,7,1.52,0.38],[2,6,1.50,0.36],[3,8,1.56,0.42],
              [4,9,1.58,0.44],[5,6,1.54,0.40],[6,7,1.52,0.38],
              [7,5,1.56,0.42],[8,10,1.58,0.44],[9,8,1.56,0.42],
              [10,10,1.58,0.44],[11,8,1.56,0.42],[12,8,1.54,0.40],
              [13,7,1.52,0.38],[14,12,1.56,0.42],[15,9,1.54,0.40],
              [16,11,1.58,0.44],[17,8,1.56,0.42],[18,9,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.LOCKED.sc ? 'NOT BY WEIGHING IT'
  : T<BEAT.BALLS.sc  ? 'ONE NUMBER, NOT TWO'
  : T<BEAT.THREAD.sc ? 'TWO LUMPS OF LEAD'
  : T<BEAT.SHED.sc   ? 'A TEN MILLIONTH'
  : T<BEAT.CREEP.sc  ? 'A SEALED SHED, 1798'
  : T<BEAT.SWING.sc  ? 'A SPOT OF LIGHT'
  : T<BEAT.RATIO.sc  ? "SEVEN MINUTES, ONE SEC"
  : T<BEAT.CHECK.sc  ? 'A DENSITY, NOT A G'
  : T<BEAT.BARS.sc   ? 'THE WORST KNOWN'
  : T<BEAT.END.sc    ? 'THE BARS DO NOT MEET'
  :                    'AND NO OTHER';
const WINNAME='weigh';
const MUSIC=[68,[146.83,185.00,220.00,196.00,185.00,164.81,146.83,130.81]];
function SCORE_EVENTS(add,w){
  add(BEAT.LOCKED.sc+0.2,'open');
  add(w(1,7),'buzz',1);                                     // it will not split
  for(let i=0;i<12;i++) add(VO[3].t[3]+i*0.20,'click');     // the weights stack
  add(w(4,8),'draw');                                        // the thread
  add(w(5,5),'tag',1);
  add(BEAT.SHED.sc+0.3,'snap');                              // the case closes
  add(w(7,4),'mos');
  for(let i=0;i<10;i++) add(VO[8].t[6]+i*0.22,'blip',i%5);   // the spot creeps
  add(w(9,7),'buzz',0);                                      // no units
  for(let i=0;i<8;i++) add(VO[10].t[5]+i*0.34,'knock');      // the swing
  add(w(11,8),'draw');                                       // the labels back
  for(let i=0;i<9;i++) add(VO[12].t[6]+i*0.24,'tag',i%3);    // cut into lengths
  for(let i=0;i<6;i++) add(VO[13].t[9]+i*0.28,'click');      // the jars stack
  add(w(15,9),'buzz',1);
  add(BEAT.BARS.sc+0.2,'open');
  add(BEAT.END.sc+0.3,'mos');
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

    /* ============ LOCKED -- why there is no direct measurement: every
       drop hands back one number with two things inside it. ======== */
    if(T>=BEAT.LOCKED.sc&&T<BEAT.BALLS.sc){
      HEAD('EVERY DROP SAYS THE SAME THING');
      locked(M,{k:mp(BEAT.LOCKED.sc+0.05,VO[1].t[8])});
    }

    /* ============ BALLS -- so catch it between two lumps of lead, and
       count the big one up until the stack says what it is. ======= */
    if(T>=BEAT.BALLS.sc&&T<BEAT.THREAD.sc){
      HEAD(after(3,0)?'A HUNDRED AND FIFTY EIGHT KILOS':'CATCH IT IN A ROOM');
      lead(M,{k:mp(BEAT.BALLS.sc+0.05,VO[2].t[6]),
              count:T>=VO[3].t[2]?mp(VO[3].t[2],VO[3].t[10]):0});
    }

    /* ============ THREAD -- the force, drawn thick because true it is
       a fiftieth of a pixel, against the ball's own weight. ======= */
    if(T>=BEAT.THREAD.sc&&T<BEAT.SHED.sc){
      HEAD(after(5,0)?'AGAINST ITS OWN WEIGHT':'ABOUT A TEN MILLIONTH');
      lead(M,{k:1, count:1});
      thread(M,{k:mp(BEAT.THREAD.sc+0.05,VO[4].t[11]),
                weight:T>=VO[5].t[0]?mp(VO[5].t[0],VO[5].t[8]):0});
    }

    /* ============ SHED -- THE INSTRUMENT. The rod on its wire, the
       case closing round it, and the slit it is read through. ===== */
    if(T>=BEAT.SHED.sc&&T<BEAT.CREEP.sc){
      HEAD(after(7,0)?'WATCHED FROM OUTSIDE':'NOTHING ELSE TO RESIST');
      shedRig(M,{k:1, lab:after(6,6),
                 case:T>=VO[7].t[2]?mp(VO[7].t[2],VO[7].t[10]):0,
                 swing:0.10*Math.sin(M*0.9)});
    }

    /* ============ CREEP -- the weights roll up and a spot of light
       walks the strip. Then the labels come off it. ============== */
    if(T>=BEAT.CREEP.sc&&T<BEAT.SWING.sc){
      HEAD(after(9,0)?'AND IT TELLS YOU NOTHING':'A SPOT OF LIGHT CREEPS');
      shedRig(M,{k:1, case:1, weights:mp(VO[8].t[2],VO[8].t[8]),
                 swing:0.10*Math.sin(M*0.9)});
      strip(M,{spot:mp(VO[8].t[6],VO[8].t[13]),
               labels:after(9,2)?0:1, bare:after(9,2)});
    }

    /* ============ SWING -- the number he actually needed, and the same
       strip handed back with units on it. ======================== */
    if(T>=BEAT.SWING.sc&&T<BEAT.RATIO.sc){
      HEAD(after(11,0)?'WHICH TURNS A CREEP INTO A FORCE':'SO HE TIMES IT');
      shedRig(M,{k:1, case:1, swing:Math.sin(M*1.5)});
      clockFace(M,{k:mp(BEAT.SWING.sc+0.05,VO[10].t[13])});
      strip(M,{spot:1, force:after(11,4),
               labels:after(11,4)?mp(VO[11].t[4],VO[11].t[11]):0,
               bare:!after(11,4)});
    }

    /* ============ RATIO -- the lead's pull against the planet's, and
       what he actually reported at the end of it. ================ */
    if(T>=BEAT.RATIO.sc&&T<BEAT.CHECK.sc){
      if(!after(13,0)){
        HEAD('AGAINST THE WHOLE PLANET');
        twoPulls(M,{k:mp(BEAT.RATIO.sc+0.05,VO[12].t[5]),
                    cut:T>=VO[12].t[5]?mp(VO[12].t[5],VO[12].t[12]):0});
      }else{
        HEAD('HE REPORTS A DENSITY');
        jars(M,{k:mp(VO[13].t[4],VO[13].t[15]), modern:0});
      }
    }

    /* ============ CHECK -- how close he was, and then the constant he
       never needed, lined up against the ones that are known. ==== */
    if(T>=BEAT.CHECK.sc&&T<BEAT.BARS.sc){
      if(!after(15,0)){
        HEAD('SIX PARTS IN A THOUSAND');
        jars(M,{k:1, modern:mp(BEAT.CHECK.sc+0.05,VO[14].t[16])});
      }else{
        HEAD('STILL THE WORST KNOWN');
        barRow(M,{k:mp(VO[15].t[0],VO[15].t[7]),
                  open:mp(VO[15].t[6],VO[15].t[11])});
      }
    }

    /* ============ BARS -- the same bar, blown up beside one that is
       known, and then two results that will not meet. ============ */
    if(T>=BEAT.BARS.sc&&T<BEAT.END.sc){
      if(!after(17,0)){
        HEAD('SEVENTY THOUSAND TIMES BETTER');
        blowUp(M,{k:mp(BEAT.BARS.sc+0.05,VO[16].t[12])});
      }else{
        HEAD('AND THEY DO NOT OVERLAP');
        clash(M,{k:mp(VO[17].t[0],VO[17].t[10])});
      }
    }

    /* ============ END -- the division, and what it inherits. ======== */
    if(T>=BEAT.END.sc){
      HEAD('THE MASS CARRIES THAT BAR');
      massOut(M,{k:mp(BEAT.END.sc+0.1,VO[18].t[10])});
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
