/* ===== #058 -- HOW DOES A FLOCK OF THOUSANDS TURN AT ONCE? ==========
   MECHANISM. The gate, every source and the full refusal list live in
   ../next20/058-murmur/GATE.md; what follows is the short form that has
   to stay in front of anyone editing this file.

   THE ONE DIAGRAM: ONE DOT WITH SEVEN LINES OUT OF IT, INSIDE A FLOCK
   THAT IS STRETCHED, SQUEEZED AND DOUBLED AROUND IT. Seven of the ten
   beats are that same live flock. The sphere raised in SPHERE is not a
   competing picture -- it is the CONSTRUCTION of those seven lines:
   rows 7-9 rebuild it rank by rank, row 10 fits two rules to the fading
   it shows, and row 11 is the answer falling out of it. From there the
   sphere retires, because its result is riding on the bird.

   ONLY ONE OBJECT NEVER COMES BACK: the two-camera rig, which exists to
   say where the data came from and is gone in nine seconds.

   THE SEVEN LINES ARE DRAWN SPREAD AROUND THE BIRD, not as "the nearest
   seven". A rule that takes the seven closest birds does not make a
   cohesive flock -- it clusters. The fix that works is spatially
   BALANCED, with the neighbours evenly distributed in angle, and that is
   also what the measured anisotropy looks like.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that there is a leader. The refutation is positive, not
     rhetorical: turns systematically start on the OUTER TIPS, a
     different bird each time, chosen by where it happens to be standing,
     and the delays are spatially structured, which rules out one
     stimulus hitting everyone at once. There is a first bird and no
     leader.
   - NOT telepathy, and NOT an electromagnetic field. Both were genuinely
     proposed in print -- Selous 1931, Heppner and Haffner 1974. One
     clause, as a dated historical fact, and no argument with it after.
   - NOT that birds count to seven. The measurement is that the angular
     structure fades with neighbour RANK and goes isotropic between the
     sixth and seventh, independent of density. It is a statement about
     what the interaction range is measured IN. The paper's own
     speculation about numerical discrimination in pigeons is offered as
     a suggestion and is not used.
   - NOT that the flock is at a critical point, and NOT a power-law
     exponent. The authors say of their own fits that "it would be unwise
     to commit to any of these". The piece draws the measured thing --
     correlation length proportional to flock size -- and stops.
   - NOT that this is how birds work. It is how STARLINGS were measured
     to work, over one roost in Rome, in ten flocking events across two
     winter months. Surf scoters on water fit a METRIC zonal model. The
     narration says starling, names Rome and the year, and never
     generalises.
   - NOT the predator-attack percentages. Ballerini's 43% against 5% is a
     2D simulation run at n_c = 3, not a field measurement, and putting
     it on screen would dress a model as data. The piece draws the
     qualitative failure a metric rule suffers when a flock stretches and
     attaches no figure to it.
   - NOT that a central signal would be too slow. Nobody has measured a
     failed central signal. The speed comparison made here is between the
     measured turning wave and a chain of individual reactions, which is
     a different and sourceable claim.
   - NOT Potts's chorus-line mechanism. His observation that the wave
     outruns a reaction chain is used, with its species named; his
     explanation is not what the modern work concludes, and this piece
     offers NO mechanism for the speed beyond saying the measured wave
     travels rather than diffuses.
   - NOT a density ratio computed from the spacing. The twentyfold figure
     is the published DENSITY column, 0.04 to 0.8 birds per cubic metre.
     Cubing the spacing ratio gives about eleven, and the two are not the
     same measurement.  */
const PIECE={ no:58, slug:'murmur', tags:['WILDLIFE','NATURE'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not a leader",
  title:"how does a flock of thousands turn at once",
  blurb:"Stand under a murmuration and it does not look like thousands of birds agreeing, it looks like one object, and the first instinct is to go looking for the bird in charge. There isn't one: turns start on the outer tips of the flock, a different bird every time. What each bird tracks is not everyone within some distance of it but a fixed NUMBER of neighbours -- about six and a half, measured from stereo photographs of real flocks over Rome in 2005. The evidence is a density test: across ten flocks the spacing ran from seventy centimetres to a metre and a half, a twentyfold change in density, and the count did not move while the range in metres tracked the spacing exactly. A rule written in metres loses its neighbours the moment a flock spreads and the edges come off; a rule written in neighbours does not. But seven neighbours is a reach of about a metre and a flock is eighty metres across -- so the second half is how far the agreement runs. It is measured at about a third of the flock's linear size, whatever that size is, across flocks from a hundred and twenty birds to four thousand. There is no fixed distance anywhere in the system, so a turn never fades. And it is fast: a starling takes about eighty milliseconds to react, so a chain of reactions would crawl at twelve and a half metres a second. The real turning wave runs at twenty to forty, and it travels rather than diffuses." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=108.5, VOHASH="cc406e244faf";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:3.056,w:["How", "does", "a", "flock", "of", "thousands", "turn", "at", "once?"],t:[0.83, 0.98, 1.22, 1.28, 1.67, 1.7, 2.25, 2.49, 2.61]},
  {b:'LEADER',a:6.556,z:12.393,w:["No", "leader.", "Thought", "transference", "was", "once", "proposed", "in", "print.", "A", "different", "bird", "starts", "each", "turn."],t:[6.556, 6.806, 7.636, 8.076, 8.956, 9.116, 9.386, 9.926, 10.056, 10.636, 10.696, 11.126, 11.766, 11.876, 12.126]},
  {b:'LEADER',a:13.143,z:16.869,w:["No", "bird", "can", "watch", "them", "all,", "so", "each", "watches", "a", "few.", "Which", "few?"],t:[13.143, 13.293, 13.593, 13.813, 14.183, 14.703, 14.963, 15.023, 15.433, 15.843, 15.903, 16.383, 16.693]},
  {b:'CAMERAS',a:18.719,z:24.329,w:["Photograph", "one", "flock", "from", "two", "cameras", "and", "every", "bird", "goes", "back", "into", "three", "dimensions."],t:[18.809, 19.599, 19.879, 20.299, 20.649, 20.909, 21.559, 21.719, 22.139, 22.479, 22.809, 23.199, 23.529, 23.719]},
  {b:'CAMERAS',a:25.079,z:29.154,w:["Rome,", "two", "thousand", "five.", "Up", "to", "two", "thousand", "six", "hundred", "birds."],t:[25.079, 25.619, 26.159, 26.699, 27.239, 27.389, 27.637, 27.885, 28.133, 28.381, 28.629]},
  {b:'SPHERE',a:31.004,z:33.2,w:["Look", "at", "where", "one", "bird's", "neighbours", "sit", "around", "it."],t:[31.004, 31.224, 31.334, 31.604, 31.764, 32.169, 32.574, 32.734, 33.044]},
  {b:'SPHERE',a:33.95,z:38.561,w:["The", "nearest", "is", "never", "straight", "ahead", "or", "behind.", "There", "is", "a", "hole", "along", "the", "line", "of", "flight."],t:[33.96, 34.16, 34.65, 34.79, 35.14, 35.87, 36.05, 36.19, 36.87, 37.16, 37.31, 37.32, 37.55, 37.84, 38.01, 38.23, 38.35]},
  {b:'RANK',a:40.411,z:43.93,w:["The", "second", "nearest", "shows", "it", "less.", "The", "third,", "less", "again."],t:[40.411, 40.631, 41.081, 41.611, 41.971, 42.141, 42.691, 42.861, 43.241, 43.621]},
  {b:'RANK',a:44.68,z:47.376,w:["By", "the", "sixth", "or", "seventh,", "the", "hole", "has", "gone."],t:[44.68, 44.86, 45.17, 45.63, 45.78, 46.64, 46.795, 46.95, 47.11]},
  {b:'SEVEN',a:49.226,z:52.008,w:["The", "pattern", "fades", "with", "rank,", "not", "with", "distance."],t:[49.226, 49.446, 49.966, 50.336, 50.636, 51.086, 51.256, 51.486]},
  {b:'SEVEN',a:52.758,z:57.961,w:["Each", "bird", "is", "tracking", "a", "number", "of", "neighbours,", "not", "a", "radius.", "About", "six", "and", "a", "half."],t:[52.758, 53.058, 53.408, 53.568, 54.118, 54.188, 54.628, 55.083, 55.538, 55.848, 55.948, 56.898, 57.268, 57.548, 57.708, 57.778]},
  {b:'TEST',a:59.811,z:65.952,w:["Then", "the", "test.", "Spacing", "across", "those", "flocks", "ran", "from", "seventy", "centimetres", "to", "a", "metre", "and", "a", "half."],t:[59.811, 60.151, 60.401, 60.971, 61.431, 61.861, 62.281, 62.671, 63.101, 63.574, 64.048, 64.521, 64.631, 64.896, 65.161, 65.421, 65.531]},
  {b:'TEST',a:66.702,z:69.534,w:["Twenty", "times", "the", "density,", "and", "the", "number", "never", "moved."],t:[66.702, 67.202, 67.612, 67.862, 68.532, 68.652, 68.772, 69.002, 69.202]},
  {b:'TEST',a:70.284,z:75.69,w:["A", "rule", "in", "metres", "loses", "its", "neighbours", "as", "soon", "as", "the", "flock", "spreads,", "and", "the", "edges", "come", "off."],t:[70.284, 70.354, 70.654, 70.954, 71.254, 71.624, 72.084, 72.544, 72.684, 73.104, 73.224, 73.554, 73.974, 74.644, 74.724, 74.874, 75.124, 75.374]},
  {b:'REACH',a:77.54,z:81.804,w:["But", "seven", "is", "a", "short", "reach,", "and", "a", "flock", "is", "eighty", "metres", "across."],t:[77.55, 77.82, 78.28, 78.46, 78.55, 79.01, 79.5, 79.77, 79.86, 80.34, 80.707, 81.073, 81.44]},
  {b:'REACH',a:82.554,z:87.775,w:["They", "measured", "how", "far", "the", "agreement", "runs.", "About", "a", "third", "of", "the", "flock,", "whatever", "its", "size."],t:[82.564, 82.794, 83.284, 83.644, 83.694, 83.824, 84.404, 85.334, 85.644, 85.714, 85.914, 86.144, 86.274, 86.794, 87.324, 87.514]},
  {b:'FADE',a:89.625,z:93.486,w:["There", "is", "no", "fixed", "distance", "anywhere", "in", "it.", "So", "a", "turn", "never", "fades."],t:[89.635, 90.015, 90.285, 90.315, 90.765, 91.325, 92.095, 92.305, 92.415, 92.535, 92.575, 92.795, 93.055]},
  {b:'END',a:95.336,z:99.797,w:["A", "starling", "needs", "eighty", "milliseconds", "to", "react.", "Bird", "to", "bird,", "that", "crawls."],t:[95.336, 95.346, 95.976, 96.416, 96.856, 97.806, 98.406, 98.516, 98.766, 98.826, 99.056, 99.276]},
  {b:'END',a:100.547,z:103.914,w:["The", "real", "turn", "crosses", "four", "hundred", "birds", "in", "half", "a", "second."],t:[100.547, 100.767, 101.067, 101.4, 101.734, 102.067, 102.4, 102.734, 103.067, 103.401, 103.734]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:3.056},
  LEADER:{sc:6.16,a:6.556,z:16.869},
  CAMERAS:{sc:18.32,a:18.719,z:29.154},
  SPHERE:{sc:30.6,a:31.004,z:38.561},
  RANK:{sc:40.01,a:40.411,z:47.376},
  SEVEN:{sc:48.83,a:49.226,z:57.961},
  TEST:{sc:59.41,a:59.811,z:75.69},
  REACH:{sc:77.14,a:77.54,z:87.775},
  FADE:{sc:89.22,a:89.625,z:93.486},
  END:{sc:94.94,a:95.336,z:103.914},
};
const SENT={
  HOOK:[0],
  LEADER:[1,2],
  CAMERAS:[3,4],
  SPHERE:[5,6],
  RANK:[7,8],
  SEVEN:[9,10],
  TEST:[11,12,13],
  REACH:[14,15],
  FADE:[16],
  END:[17,18],
};
/* ===== #058 murmur -- THE ONE DIAGRAM ================================
   ONE DOT WITH SEVEN LINES OUT OF IT, INSIDE A FLOCK THAT IS STRETCHED,
   SQUEEZED AND DOUBLED AROUND IT.

   The flock is ONE array of birds, declared once, and every beat is that
   array read differently: stretched in TEST, scaled in FADE, raced
   across in END. The sphere in SPHERE is the construction of the seven
   lines and retires once they exist.

   THE SEVEN LINES ARE SPREAD IN ANGLE, not taken as the nearest seven.
   A nearest-seven rule clusters and does not hold a flock together; the
   rule that works is spatially balanced, and that is also what the
   measured anisotropy looks like. If this build ever picks neighbours by
   plain distance it has drawn the wrong claim.                        */

/* --- the arithmetic. Every spoken number is recomputed below. --- */
const NC       = 6.5;            // topological range, Ballerini 2008 (+/- 0.9)
const NC_SE    = 0.9;
const R1_MIN   = 0.68, R1_MAX = 1.51;   // m, nearest-neighbour spacing
/* THE TWENTYFOLD IS THE PUBLISHED DENSITY COLUMN, not the spacing cubed.
   Cubing the spacing ratio gives about eleven; they are not the same
   measurement and the narration speaks the density one. */
const DENS_MIN = 0.04, DENS_MAX = 0.8;  // birds/m^3, Ballerini Table 1
const DENS_X   = DENS_MAX/DENS_MIN;     // 20
const NC_R2    = 0.00021;        // n_c against spacing: flat
const RC_R2    = 0.78;           // r_c against spacing: tracks it
const XI_FRAC  = 0.35;           // correlation length / flock linear size
const NFLOCKS  = 24, N_MIN = 122, N_MAX = 4268;
const L_MIN    = 9.1, L_MAX = 85.7;     // m, flock linear size
const C_MIN    = 20, C_MAX = 40; // m/s, measured turning-wave speed
const T_REACT  = 0.080;          // s, starling startle latency (lab)
const GAP_M    = 1.0;            // m, neighbour gap (0.68-1.51 measured)
const CHAIN    = GAP_M/T_REACT;  // 12.5 m/s -- a chain of reactions
const BIRDS_X  = 400;            // birds crossed in a little over half a second
const ROME     = 2005, NBIRDS = 2600;

(()=>{ const bad=[];
  if(Math.round(DENS_X)!==20)
    bad.push('the density column runs '+DENS_X.toFixed(1)+'x, not twenty');
  /* the trap this check exists for: the spacing ratio CUBED is about
     eleven, and if anybody ever rewrites DENS_X from R1 this fires */
  if(Math.abs(Math.pow(R1_MAX/R1_MIN,3)-DENS_X)<2)
    bad.push('DENS_X looks like it came from the spacing, which gives 11');
  if(!(NC_R2<0.01)) bad.push('the count has to be FLAT against spacing');
  if(!(RC_R2>0.5))  bad.push('the metric range has to TRACK spacing');
  if(Math.abs(CHAIN-12.5)>0.1)
    bad.push('a 1 m gap at '+T_REACT+' s is '+CHAIN.toFixed(1)+' m/s, not 12.5');
  /* the whole of END: the real wave is two to three times a reaction
     chain, which is also the factor Potts measured in dunlin in 1984 */
  if(!(C_MIN/CHAIN>1.5&&C_MAX/CHAIN<3.5))
    bad.push('the wave is '+(C_MIN/CHAIN).toFixed(1)+'-'+(C_MAX/CHAIN).toFixed(1)+'x a chain, not two to three');
  if(!(Math.round(NC)===7||Math.round(NC)===6))
    bad.push('six and a half has to round to the seven lines drawn');
  if(!(L_MAX/L_MIN>8)) bad.push('the flocks must span nearly a decade in size for XI_FRAC to mean anything');
  if(Math.abs(XI_FRAC-0.35)>0.01) bad.push('the correlation length is 0.35 L');
  if(bad.length) console.error('MURMUR: '+bad.join('  '));
})();

/* ===== GEOMETRY -- two acts ========================================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;             // 216 / 66
  /* ACT ONE: the flock owns the top, the sphere is built underneath */
  const A ={ fx:IL+8, fy:IT+34, fw:(IR-8)-(IL+8), fh:238 };   // 48..384, 96..334
  /* ACT TWO, from SEVEN: the flock gives up the middle to the chart */
  const Bk={ fx:IL+8, fy:IT+30, fw:(IR-8)-(IL+8), fh:150 };   // 92..242
  const sph ={ cx:cx, cy:IT+378, r:84 };                      // 440
  const chart={ x:IL+48, y:IT+218, w:(IR-28)-(IL+48), h:150 };// 88..364, 280..430
  const rule ={ y:IB-44 };                                    // 554
  return {cx, head, A, Bk, sph, chart, rule,
          open:{cx:LW/2, cy:BOX[1]+118, s:50}};
})();

const RND=H.rng(580);
const JIT=Array.from({length:420},()=>[RND(),RND(),RND()]);
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

function stageAt(m){
  /* [when, top, height]. The flock is big whenever nothing else needs the
     room, small when the sphere, the chart or the race does. */
  const K=[[0,              IT+34, 380],
           [BEAT.SPHERE.sc, IT+34, 200],
           [BEAT.SEVEN.sc,  IT+30, 150],
           [BEAT.TEST.sc,   IT+34, 330],
           [BEAT.FADE.sc,   IT+30, 150]];
  let a=K[0];
  for(const k of K) if(m>=k[0]-0.8) a=k; else break;
  const i=K.indexOf(a);
  const prev=i>0?K[i-1]:a;
  const u=H.ease.inOut(H.clamp((m-(a[0]-0.8))/1.4));
  return [H.lerp(prev[1],a[1],u), H.lerp(prev[2],a[2],u)];
}
const fY =(m)=>Math.round(stageAt(m)[0]);
const fH =(m)=>Math.round(stageAt(m)[1]);

const TURN_P=5.6;                // seconds between turns on screen

/* ===== THE FLOCK =====================================================
   ONE array. A bird's seat in the flock never changes; what changes is
   how far apart the seats are (TEST), how big the whole thing is (FADE)
   and whether the turn has reached it yet. */
const NB=150;
const FLOCK=Array.from({length:NB},(_,i)=>{
  const j=JIT[i];
  /* an ellipsoidal blob, denser in the middle, with two outer tips --
     turns start on a tip, which is the LEADER beat's whole point */
  const a=j[0]*2*Math.PI, r=Math.pow(j[1],0.62);
  return {u:Math.cos(a)*r, v:Math.sin(a)*r*0.72, z:j[2], ph:j[0]*7.1};
});
const TIPS=[0,1,2,3].map(k=>{
  let best=0, bd=-1;
  for(let i=0;i<NB;i++){
    const b=FLOCK[i];
    const d=b.u*Math.cos(k*Math.PI/2+0.4)+b.v*Math.sin(k*Math.PI/2+0.4);
    if(d>bd){bd=d;best=i;}
  }
  return best;
});
const FOCAL=(()=>{ let best=0,bd=1e9;
  for(let i=0;i<NB;i++){ const d=FLOCK[i].u*FLOCK[i].u+FLOCK[i].v*FLOCK[i].v;
    if(d<bd){bd=d;best=i;} }
  return best; })();

/* where a bird is on screen, given the beat's stretch and scale */
function birdAt(m,i,o){
  o=o||{};
  const b=FLOCK[i], sx=o.sx===undefined?1:o.sx, sc=o.scale===undefined?1:o.scale;
  const drift=Math.sin(m*0.9+b.ph)*3.2, bob=Math.cos(m*1.3+b.ph*1.7)*2.4;
  return [Q.cx + b.u*(Q.A.fw*0.46)*sx*sc + drift,
          fY(m)+fH(m)/2 + b.v*(fH(m)*0.46)*sc + bob];
}
/* THE TURN. A wave front travelling across the flock in u; a bird turns
   when the front passes it. One variable, so no beat can fake a turn. */
function turnOf(m,i,o){
  o=o||{};
  if(o.wave===undefined) return 0;
  const b=FLOCK[i], f=o.wave;                 // -1.2 .. 1.2, the front in u
  const from=o.from===undefined?-1:o.from;    // which side it started
  const passed=from>0 ? (b.u>f) : (b.u<f);
  return passed?1:0;
}
function birdGlyph(x,y,ang,col,s){
  x=Math.round(x); y=Math.round(y);
  const c=Math.cos(ang), sn=Math.sin(ang), L=s||3;
  linePix([[x-c*L-sn*L*0.8, y-sn*L+c*L*0.8],[x+c*L,y+sn*L],
           [x-c*L+sn*L*0.8, y-sn*L-c*L*0.8]],col,1);
}
function flock(m,o){
  o=o||{}; const k=H.clamp(o.k===undefined?1:o.k); if(k<=0.01) return;
  if(SCENE)SCENE.push({x:Q.A.fx-6,y:fY(m)-8,w:Q.A.fw+12,h:fH(m)+16,k:'flockbox'});
  B.save(); B.globalAlpha=k;
  const base=o.ang===undefined?0:o.ang;
  for(let i=0;i<NB;i++){
    if(o.only!==undefined&&i!==o.only) continue;
    const p=birdAt(m,i,o), t=turnOf(m,i,o);
    const ang=base+t*Math.PI/2+Math.sin(m*1.1+FLOCK[i].ph)*0.08;
    const lit=(o.litTip!==undefined&&i===TIPS[o.litTip])||(o.focal&&i===FOCAL);
    birdGlyph(p[0],p[1],ang,
      H.rgba(H.mix(lit?P.gold:P.ice,P.ink,lit?0.06:(o.faint?0.56:0.22))),
      lit?4:3);
  }
  B.restore();
}

/* ===== LEADER: the two things that are NOT happening ================= */
function broadcast(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const p=birdAt(m,FOCAL,o);
  B.save(); B.globalAlpha=k;
  for(let r=18;r<=84;r+=22){
    const pts=[];
    for(let i=0;i<=48;i++){ const a=i/48*2*Math.PI;
      pts.push([p[0]+r*Math.cos(a), p[1]+r*0.58*Math.sin(a)]); }
    for(let i=0;i<48;i++) if(i%4<2)
      linePix([pts[i],pts[i+1]],H.rgba(H.mix(P.cyan,P.ink,0.18)),2);
  }
  /* struck through: it was proposed in print, and it is not what happens */
  linePix([[p[0]-70,p[1]-40],[p[0]+70,p[1]+40]],H.rgba(P.red),2);
  B.restore();
}
/* four real turns, each starting on a DIFFERENT outer tip */
function tipMarks(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  B.save(); B.globalAlpha=k;
  for(let t=0;t<4;t++){
    const p=birdAt(m,TIPS[t],o);
    const r=7+Math.round(3*Math.sin(m*3+t));
    linePix([[p[0]-r,p[1]],[p[0],p[1]-r],[p[0]+r,p[1]],[p[0],p[1]+r],[p[0]-r,p[1]]],
            H.rgba(H.mix(P.gold,P.ink,0.18)),1);
  }
  B.restore();
}

/* ===== CAMERAS: the only object that never comes back ================ */
function cameraRig(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const y=IB-58, L=[IL+26,y], R=[IR-26,y];
  if(SCENE)SCENE.push({x:IL+12,y:fY(m),w:(IR-12)-(IL+12),h:(y+16)-fY(m),k:'rigbox'});
  B.save(); B.globalAlpha=k;
  for(const C of [L,R]){
    rect(C[0]-7,C[1]-5,15,11,H.rgba(H.mix(P.bone,P.ink,0.42)));
    const sp=H.ease.inOut(H.clamp(o.open||0));
    for(const s of [-1,1])
      linePix([[C[0],C[1]-6],[Q.cx+s*Q.A.fw*0.30*sp, fY(m)+fH(m)*0.5]],
              H.rgba(H.mix(P.cyan,P.ink,0.56)),1);
  }
  /* one flat dot pushed back until it sits at a depth */
  if(o.depth>0.01){
    const u=H.ease.inOut(H.clamp(o.depth));
    const p=birdAt(m,FOCAL,o);
    linePix([[p[0],p[1]],[p[0]+26*u,p[1]-16*u]],H.rgba(H.mix(P.gold,P.ink,0.30)),1);
    birdGlyph(p[0]+26*u,p[1]-16*u,0,H.rgba(P.gold),4);
  }
  B.restore();
}

/* ===== THE NEIGHBOUR SPHERE ==========================================
   Built rank by rank. The claim is a HOLE along the line of flight that
   fills in as the rank goes up -- so the hole is computed from the rank
   and nothing else. */
function nSphere(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const S=Q.sph, rank=o.rank===undefined?1:o.rank;
  if(SCENE)SCENE.push({x:S.cx-S.r-10,y:S.cy-S.r*0.74-26,
                       w:2*S.r+20,h:2*S.r*0.74+52,k:'sphbox'});
  B.save(); B.globalAlpha=k;
  const pts=[];
  for(let i=0;i<=40;i++){ const a=i/40*2*Math.PI;
    pts.push([S.cx+S.r*Math.cos(a), S.cy+S.r*0.74*Math.sin(a)]); }
  linePix(pts,dimc(0.34),2);
  linePix([[S.cx-S.r-14,S.cy],[S.cx+S.r+14,S.cy]],dimc(0.46),1);
  px('LINE OF FLIGHT',S.cx,S.cy+S.r*0.74+18,14,dimc(0.34),'center','"Silkscreen"');
  /* the anisotropy: at rank 1 the fore/aft band is empty; by 6-7 it is
     as full as anywhere else. gamma is the only thing that moves. */
  const gamma=H.clamp(1-(rank-1)/5.6);
  if(gamma>0.02){
    B.save(); B.globalAlpha=k*gamma*0.9;
    for(const sgn of [-1,1])
      for(let dy=-26;dy<=26;dy+=4)
        dline(Math.round(S.cy+dy),
              Math.round(S.cx+(sgn<0?-S.r*1.02:S.r*0.52)),
              Math.round(S.cx+(sgn<0?-S.r*0.52:S.r*1.02)),
              H.rgba(P.ink),H.rgba(H.mix(P.red,P.ink,0.26)),0.72);
    B.restore();
  }
  for(let i=0;i<72;i++){
    const j=JIT[200+i], a=j[0]*2*Math.PI;
    const fore=Math.abs(Math.cos(a));
    if(fore>0.70 && j[1]<gamma) continue;             // the hole
    const rr=0.78+0.22*j[2];
    birdGlyph(S.cx+S.r*rr*Math.cos(a), S.cy+S.r*0.74*rr*Math.sin(a),
              a,H.rgba(H.mix(P.ice,P.ink,0.14)),3);
  }
  birdGlyph(S.cx,S.cy,0,H.rgba(P.gold),7);
  px('NEIGHBOUR '+rank,S.cx,S.cy-S.r*0.74-16,14,
     H.rgba(H.mix(P.gold,P.ink,0.22)),'center','"Silkscreen"');
  B.restore();
}

/* ===== THE RANK CURVE, AND THE TWO CANDIDATE RULES =================== */
const ANIS=(r)=>H.clamp(1-(r-1)/5.6);
function rankCurve(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const C=Q.chart;
  if(SCENE)SCENE.push({x:C.x-8,y:C.y-14,w:C.w+16,h:C.h+40,k:'curvebox'});
  B.save(); B.globalAlpha=k;
  rect(C.x,C.y+C.h,C.w,2,dimc(0.26));
  rect(C.x,C.y,2,C.h,dimc(0.26));
  px('ANISOTROPY',C.x+6,C.y-10,14,dimc(0.30),null,'"Silkscreen"');
  px('NEIGHBOUR RANK',C.x+C.w-2,C.y+C.h+22,14,dimc(0.30),'right','"Silkscreen"');
  const X=(r)=>C.x+ (r-1)/9*C.w, Y=(a)=>C.y+C.h-a*(C.h-16);
  for(let r=1;r<=10;r+=3)
    px(String(r),X(r),C.y+C.h+4,14,dimc(0.30),'center','"Silkscreen"');
  /* the measurement */
  const n=Math.max(1,Math.round(10*H.clamp(o.draw||0)));
  const pts=[];
  for(let r=1;r<=n;r++){ pts.push([X(r),Y(ANIS(r))]);
    rect(Math.round(X(r))-2,Math.round(Y(ANIS(r)))-2,5,5,H.rgba(P.ice)); }
  if(pts.length>1) linePix(pts,H.rgba(H.mix(P.ice,P.ink,0.22)),2);
  /* two rules laid over it. A rule in metres has no reason to fade at
     any particular rank, so it is drawn flat -- and it misses. */
  if(o.rules>0.01){
    B.save(); B.globalAlpha=k*H.clamp(o.rules);
    linePix([[X(1),Y(0.62)],[X(10),Y(0.62)]],H.rgba(H.mix(P.red,P.ink,0.34)),2);
    px('A RADIUS IN METRES',X(10),Y(0.62)-22,14,
       H.rgba(H.mix(P.red,P.ink,0.24)),'right','"Silkscreen"');
    px('A COUNT OF NEIGHBOURS',X(10),Y(0.62)+10,14,
       H.rgba(H.mix(P.green,P.ink,0.20)),'right','"Silkscreen"');
    B.restore();
  }
  if(o.mark>0.01){
    const y0=C.y, y1=C.y+C.h, gx=X(NC);
    /* BROKEN AROUND THE TWO CAPTIONS. Both of them span the whole plot, so
       a rule drawn in one piece from y0 to y1 went straight through the U
       of "A RADIUS IN METRES" and between the words of "A COUNT OF
       NEIGHBOURS". A ruled line that stops at a label is ordinary; a label
       with a line through it is not. */
    const col=H.rgba(H.mix(P.gold,P.ink,0.18));
    if(o.rules>0.01){
      linePix([[gx,y0],[gx,Y(0.62)-26]],col,2);
      linePix([[gx,Y(0.62)+26],[gx,y1]],col,2);
    } else linePix([[gx,y0],[gx,y1]],col,2);
    px(NC.toFixed(1),gx+6,y0+2,32,H.rgba(P.gold),null,'"Silkscreen"');
  }
  B.restore();
}

/* ===== THE SEVEN LINES -- SPREAD IN ANGLE, riding the focal bird ===== */
const NLINES=Math.round(NC);
function sevenLines(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const p=birdAt(m,FOCAL,o);
  const L=(o.len===undefined?30:o.len);
  B.save(); B.globalAlpha=k;
  for(let i=0;i<NLINES;i++){
    /* EVENLY DISTRIBUTED IN ANGLE. Not the nearest seven: that rule
       clusters and will not hold a flock together. */
    const a=i/NLINES*2*Math.PI+m*0.22;
    linePix([[p[0],p[1]],[p[0]+L*Math.cos(a),p[1]+L*0.72*Math.sin(a)]],
            H.rgba(H.mix(P.green,P.ink,0.26)),1);
    rect(Math.round(p[0]+L*Math.cos(a))-2,Math.round(p[1]+L*0.72*Math.sin(a))-2,
         5,5,H.rgba(H.mix(P.green,P.ink,0.10)));
  }
  birdGlyph(p[0],p[1],0,H.rgba(P.gold),5);
  B.restore();
}

/* ===== THE DENSITY TEST ==============================================
   The same flock stretched, with the count riding it and a metric
   control beside it losing its edges. */
function densityRead(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const x=IL+14, y=Q.rule.y-30;
  if(SCENE)SCENE.push({x:x-6,y:y-22,w:220,h:54,k:'densbox'});
  B.save(); B.globalAlpha=k;
  const sx=o.sx===undefined?1:o.sx;
  const spac=H.lerp(R1_MIN,R1_MAX,H.clamp((sx-1)/1.2));
  px('SPACING  '+spac.toFixed(2)+' M',x,y-16,14,
     H.rgba(H.mix(P.cyan,P.ink,0.20)),null,'"Silkscreen"');
  px('COUNT    '+NC.toFixed(1),x,y+4,14,
     H.rgba(H.mix(P.green,P.ink,0.14)),null,'"Silkscreen"');
  B.restore();
}
/* the control: a rule in metres, drawn as a fixed circle that keeps its
   radius while the flock spreads -- so its edges fall out of it */
function metricControl(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const p=birdAt(m,FOCAL,o), R=30;
  B.save(); B.globalAlpha=k;
  const pts=[];
  for(let i=0;i<=32;i++){ const a=i/32*2*Math.PI;
    pts.push([p[0]+R*Math.cos(a),p[1]+R*0.72*Math.sin(a)]); }
  linePix(pts,H.rgba(H.mix(P.red,P.ink,0.34)),2);
  let inside=0;
  for(let i=0;i<NB;i++){
    const q=birdAt(m,i,o);
    const dx=(q[0]-p[0])/R, dy=(q[1]-p[1])/(R*0.72);
    if(dx*dx+dy*dy<=1) inside++;
  }
  px('IN RANGE  '+inside,p[0]+R+8,p[1]-7,14,
     H.rgba(H.mix(P.red,P.ink,inside<3?0.10:0.30)),null,'"Silkscreen"');
  B.restore();
}

/* ===== REACH: how far the agreement runs ============================= */
function reachRuler(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const y=fY(m)+fH(m)+46, x0=Q.cx, L=(IR-30)-Q.cx;
  if(SCENE)SCENE.push({x:x0-10,y:y-34,w:L+24,h:52,k:'rulerbox'});
  B.save(); B.globalAlpha=k;
  rect(x0,y,Math.round(L*H.clamp(o.out||0)),2,H.rgba(H.mix(P.cyan,P.ink,0.26)));
  for(let f=0;f<=1.001;f+=0.25) rect(x0+Math.round(L*f),y-5,1,11,dimc(0.30));
  px('FLOCK SIZE L',x0+L,y+8,14,dimc(0.30),'right','"Silkscreen"');
  if(o.stop>0.01){
    const sx=x0+Math.round(L*XI_FRAC);
    linePix([[sx,y-24],[sx,y+6]],H.rgba(H.mix(P.gold,P.ink,0.14)),2);
    px('0.35 L',sx+6,y-24,14,H.rgba(P.gold),null,'"Silkscreen"');
  }
  B.restore();
}
/* FADE: two flocks, different sizes, the SAME fraction agreeing */
function twoFlocks(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const yy=Q.chart.y+40;
  if(SCENE)SCENE.push({x:IL+14,y:yy-52,w:(IR-14)-(IL+14),h:118,k:'twobox'});
  B.save(); B.globalAlpha=k;
  for(const [i,L,lab] of [[0,44,L_MIN.toFixed(0)+' M'],[1,118,L_MAX.toFixed(0)+' M']]){
    const cxp=i?IR-150:IL+100, cyp=yy+10;
    const pts=[];
    for(let a=0;a<=32;a++){ const t=a/32*2*Math.PI;
      pts.push([cxp+L*Math.cos(t),cyp+L*0.42*Math.sin(t)]); }
    linePix(pts,dimc(0.40),1);
    const r=L*XI_FRAC;
    const q=[];
    for(let a=0;a<=32;a++){ const t=a/32*2*Math.PI;
      q.push([cxp+r*Math.cos(t),cyp+r*0.42*Math.sin(t)]); }
    linePix(q,H.rgba(H.mix(P.gold,P.ink,0.18)),2);
    px(lab,cxp,cyp+L*0.42+8,14,dimc(0.30),'center','"Silkscreen"');
  }
  px('THE SAME THIRD, EITHER WAY',Q.cx,yy-46,14,
     H.rgba(H.mix(P.gold,P.ink,0.20)),'center','"Silkscreen"');
  B.restore();
}

/* ===== END: the chain against the measured wave ====================== */
function waveRace(m,o){
  o=o||{}; const k=H.clamp(o.k||0); if(k<=0.01) return;
  const y0=Q.chart.y+42, x0=IL+30, L=(IR-30)-(IL+30);
  if(SCENE)SCENE.push({x:x0-10,y:y0-28,w:L+20,h:92,k:'racebox'});
  B.save(); B.globalAlpha=k;
  for(const [i,sp,lab,c] of [[0,CHAIN,'BIRD TO BIRD  '+CHAIN.toFixed(1)+' M/S',P.red],
                             [1,C_MIN,'MEASURED  '+C_MIN+'-'+C_MAX+' M/S',P.green]]){
    const yy=y0+i*44;
    rect(x0,yy,L,2,dimc(0.24));
    const f=H.clamp((o.t||0)*sp/C_MIN);
    if(i===0){
      /* a chain steps, bird by bird -- that is what makes it slow */
      const n=Math.floor(f*L/14);
      for(let s=0;s<=n;s++) rect(x0+s*14,yy-5,3,11,H.rgba(H.mix(c,P.ink,0.26)));
    } else {
      rect(x0,yy-5,Math.round(L*f),11,H.rgba(H.mix(c,P.ink,0.46)));
      rect(x0+Math.round(L*f)-2,yy-7,3,15,H.rgba(c));
    }
    px(lab,x0,yy-20,14,H.rgba(H.mix(c,P.ink,0.22)),null,'"Silkscreen"');
  }
  B.restore();
}

/* ===== THE COLD OPEN ================================================= */
function COLDOPEN(UU,gag){
  /* U IS THE HELPER BUNDLE, NOT A NUMBER (see _xhead.js). Arithmetic on
     it is NaN, rect() floors NaN to zero, and the object is drawn flat
     against the top edge or not at all. The progress comes from mp. */
  const U=UU.mp(0.30, VO[0].z+0.10);
  const o=Q.open;
  if(SCENE)SCENE.push({x:o.cx-130,y:o.cy-60,w:260,h:130,k:'hookbox'});
  const sw=H.ease.inOut(H.clamp((U-0.45)*2.2));
  for(let i=0;i<70;i++){
    const j=JIT[300+i], a=j[0]*2*Math.PI, r=Math.pow(j[1],0.6);
    const x=o.cx+Math.cos(a)*r*112, y=o.cy+Math.sin(a)*r*50
            +Math.sin(UU.M*2+j[2]*6)*2.6;
    birdGlyph(x,y,sw*Math.PI/2,H.rgba(H.mix(P.ice,P.ink,0.22)),3);
  }
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=17;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  S.push({n:18, x:BOX[0]+56, y:BOX[1]+16, s:14});
  return S; })();
/* THE POINTER, twice: row 6, where the claim is about an ABSENCE (a hole,
   and nothing else in the frame can show a thing that is not there), and
   row 13, where the argument is a comparison between two circles the eye
   has to be walked across. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[6].t[6]-0.25).toFixed(3), t1:+(VO[6].t[6]+1.10).toFixed(3),
          a:[Math.round(Q.sph.cx-Q.sph.r+10), Q.sph.cy],
          b:[Math.round(Q.sph.cx+Q.sph.r-10), Q.sph.cy], r:PARK});
  A.push({t0:+(VO[13].t[8]-0.25).toFixed(3), t1:+(VO[13].t[8]+1.05).toFixed(3),
          a:[Math.round(Q.cx), Math.round(Q.Bk.fy+Q.Bk.fh/2)],
          b:[Math.round(IR-50), Math.round(Q.Bk.fy+Q.Bk.fh/2)], r:PARK});
  return A;
})();

const CAPS=[['NO LEADER. A DIFFERENT BIRD.',1,12],
            ['A HANDFUL EACH -- WHICH ONES?',2,10],
            ['TWO CAMERAS, THREE DIMENSIONS.',3,12],
            ['ROME '+ROME+', '+NBIRDS+' BIRDS.',4,8],
            ['WHERE THE NEIGHBOURS SIT.',5,7],
            ['A HOLE ALONG THE LINE OF FLIGHT.',6,13],
            ['THE SECOND SHOWS IT LESS.',7,8],
            ['BY SIX OR SEVEN: GONE.',8,6],
            ['FADES WITH RANK, NOT DISTANCE.',9,6],
            ['A NUMBER: ABOUT '+NC.toFixed(1)+'.',10,12],
            ['SPACING: '+R1_MIN+' M TO '+R1_MAX+' M.',11,13],
            [Math.round(DENS_X)+'x DENSITY, SAME NUMBER.',12,7],
            ['METRES LOSE THE EDGES.',13,13],
            ['SEVEN IS ABOUT A METRE.',14,9],
            ['AGREEMENT: '+XI_FRAC+' OF THE FLOCK.',15,13],
            ['NO FIXED DISTANCE IN IT.',16,8],
            ['A CHAIN WOULD DO '+CHAIN.toFixed(1)+' M/S.',17,9],
            [BIRDS_X+' BIRDS, HALF A SECOND.',18,9]];
const BOOSTS=[[1,12,1.52,0.38],[2,10,1.48,0.34],[6,13,1.54,0.40],
              [8,6,1.50,0.36],[9,6,1.52,0.38],[10,12,1.58,0.44],
              [12,7,1.56,0.42],[13,13,1.50,0.36],[15,13,1.54,0.40],
              [18,9,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.LEADER.sc  ? 'ONE OBJECT'
  : T<BEAT.CAMERAS.sc ? 'NO LEADER'
  : T<BEAT.SPHERE.sc  ? 'ROME '+ROME
  : T<BEAT.RANK.sc    ? 'A HOLE, FORE AND AFT'
  : T<BEAT.SEVEN.sc   ? 'RANK BY RANK'
  : T<BEAT.TEST.sc    ? 'ABOUT '+NC.toFixed(1)
  : T<BEAT.REACH.sc   ? Math.round(DENS_X)+'x DENSITY'
  : T<BEAT.FADE.sc    ? XI_FRAC+' OF THE FLOCK'
  : T<BEAT.END.sc     ? 'NO FIXED DISTANCE' : 'FASTER THAN A CHAIN';
const WINNAME='murmur';
const MUSIC=[72,[146.83,174.61,220.00,261.63,220.00,174.61,164.81,146.83]];
function SCORE_EVENTS(add,w){
  for(let t=BEAT.LEADER.sc;t<BEAT.END.sc+6;t+=TURN_P) add(t,'mos');  // each turn
  add(w(1,2),'buzz',1);                      // thought transference, struck out
  add(w(1,12),'knock');                      // a different tip each time
  add(w(3,2),'draw');                        // the cones open
  add(w(3,12),'click');                      // the dot takes a depth
  add(w(5,5),'open');                        // the sphere
  add(w(6,13),'tag',1);                      // the hole
  add(w(7,5),'sub'); add(w(8,4),'sub');      // rank by rank
  add(w(9,6),'draw');                        // the curve
  add(w(10,11),'snap');                      // six and a half
  add(w(11,6),'mos');                        // the flock stretches
  add(w(12,6),'zap');                        // the count does not move
  add(w(13,8),'crack');                      // the edges come off
  add(w(15,7),'draw');                       // the ruler runs out
  add(w(15,12),'tag',2);                     // it stops at a third
  add(w(16,8),'snap');
  add(w(17,6),'buzz',0);                     // the chain crawls
  add(w(18,6),'zap');                        // the real wave
  add(BEAT.END.sc,'click');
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
    /* A CAPTION BELONGS TO ITS INSTRUMENT: these place from the live
       geometry of the thing they talk about, never from a constant. */
    const FLOCKNOTE=(s,col)=>px(s,Q.cx,fY(M)+fH(M)+16,14,col||dim(0.26),
                                'center','"Silkscreen"');
    const SPHNOTE=(s,col)=>px(s,Q.sph.cx,Q.sph.cy+Q.sph.r*0.74+18,14,
                              col||dim(0.26),'center','"Silkscreen"');
    const CHARTNOTE=(s,col)=>px(s,Q.cx,Q.chart.y+Q.chart.h+40,14,
                                col||dim(0.26),'center','"Silkscreen"');

    /* ===== THE DRIVING VARIABLES =======================================
       Three. Which way the flock is pointing, how far apart its birds
       are, and how far the turn has got. Nothing else moves the flock. */

    /* THE TURN. One front, travelling in u. A bird turns when the front
       passes it -- so no beat can draw a turn the wave has not reached. */
    const waveAt=(m)=>{
      const f=((m-BEAT.HOOK.sc)/TURN_P)%2;
      return {wave:H.lerp(-1.25,1.25,H.clamp(f)), from:-1};
    };
    const angAt=(m)=>{
      const n=Math.floor((m-BEAT.HOOK.sc)/TURN_P);
      return (n%4)*Math.PI/2*0 + 0;     /* the base heading stays put: the
          90 degrees belongs to the wave, and a second rotation underneath
          it would make the turn unreadable */
    };
    /* the stretch -- TEST is the only beat allowed to move it, and it
       moves it from the measured packed spacing to the measured spread */
    const sxAt=(m)=>{
      if(m<VO[11].t[6]) return 1;
      if(m>=VO[13].t[0]) return 2.2;
      return H.lerp(1,2.2,H.ease.inOut(mp(VO[11].t[6],VO[12].t[6])));
    };
    const FA=(m)=>({...waveAt(m), sx:sxAt(m), ang:angAt(m)});

    /* ===== THE ONE DIAGRAM ============================================= */
    const FRAME=(o)=>{
      o=o||{};
      const a=FA(M);
      flock(M,{...a, faint:o.faint, litTip:o.litTip, focal:o.focal,
               k:o.flockK===undefined?1:o.flockK});
      if(o.seven) sevenLines(M,{...a, k:o.seven, len:o.sevenLen});
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ LEADER -- the refutation is POSITIVE. A broadcast
       from one central bird is struck through; four real turns are
       marked, each on a different outer tip. ======================== */
    if(T>=BEAT.LEADER.sc&&T<BEAT.CAMERAS.sc){
      HEAD(after(2,0)?'HOW MANY, AND WHICH?':'A DIFFERENT BIRD EACH TIME');
      FRAME({litTip:Math.floor(M/2.2)%4});
      broadcast(M,{...FA(M), k:after(1,2)&&!after(1,8)?
                     mp(VO[1].t[2],VO[1].t[4]):(after(1,8)?0:0)});
      tipMarks(M,{...FA(M), k:after(1,8)?mp(VO[1].t[8],VO[1].t[12]):0});
      if(after(2,6)) FLOCKNOTE('NONE OF THEM SEES THE FLOCK',
                               H.rgba(H.mix(P.green,P.ink,0.20)));
    }

    /* ============ CAMERAS -- where the data came from. The one object
       in the piece that never comes back, and it is gone in nine
       seconds. ==================================================== */
    if(T>=BEAT.CAMERAS.sc&&T<BEAT.SPHERE.sc){
      HEAD(after(4,0)?'ROME, '+ROME:'TWO CAMERAS, THREE DIMENSIONS');
      FRAME({faint:true});
      cameraRig(M,{...FA(M), k:mp(VO[3].t[0],VO[3].t[4]),
                   open:mp(VO[3].t[2],VO[3].t[8]),
                   depth:mp(VO[3].t[8],VO[3].t[12])});
      if(after(4,4)) FLOCKNOTE('UP TO '+NBIRDS+' BIRDS',
                               H.rgba(H.mix(P.gold,P.ink,0.18)));
    }

    /* ============ SPHERE -- the construction. A hole along the line of
       flight, which is a measurement about ANGLE and not about who is
       closest. ==================================================== */
    if(T>=BEAT.SPHERE.sc&&T<BEAT.RANK.sc){
      HEAD(after(6,0)?'A HOLE ALONG THE LINE OF FLIGHT':'WHERE THE NEIGHBOURS SIT');
      FRAME({faint:true, focal:true, flockK:0.7});
      nSphere(M,{k:mp(VO[5].t[0],VO[5].t[5]), rank:1});
    }

    /* ============ RANK -- the same sphere rebuilt, rank by rank. The
       hole is computed from the rank, so the fading cannot be faked. */
    if(T>=BEAT.RANK.sc&&T<BEAT.SEVEN.sc){
      const r=after(8,0)?(after(8,4)?7:6):(after(7,5)?3:2);
      HEAD(after(8,0)?'BY THE SIXTH OR SEVENTH, GONE':'THE SECOND SHOWS IT LESS');
      FRAME({faint:true, focal:true, flockK:0.7});
      nSphere(M,{k:1, rank:r});
      if(after(8,4)) px('ISOTROPIC',Q.sph.cx,Q.sph.cy+Q.sph.r*0.74+36,14,
                        H.rgba(H.mix(P.green,P.ink,0.18)),'center','"Silkscreen"');
    }

    /* ============ SEVEN -- the chart beat. Two candidate rules laid on
       the measured fading; the one that fits is a COUNT, and the seven
       lines fall out of it. From here they ride the bird. ========== */
    if(T>=BEAT.SEVEN.sc&&T<BEAT.TEST.sc){
      HEAD(after(10,0)?'A NUMBER, NOT A RADIUS':'IT FADES WITH RANK');
      FRAME({seven:after(10,8)?mp(VO[10].t[8],VO[10].t[11]):0});
      rankCurve(M,{k:mp(BEAT.SEVEN.sc-0.4,BEAT.SEVEN.sc+0.9),
                   draw:mp(VO[9].t[0],VO[9].t[6]),
                   rules:after(9,4)?mp(VO[9].t[4],VO[10].t[2]):0,
                   mark:after(10,8)?mp(VO[10].t[8],VO[10].t[11]):0});
    }

    /* ============ TEST -- the clincher. Twenty times the density and
       the count does not move, while a rule in metres loses its
       neighbours and the edges come off. =========================== */
    if(T>=BEAT.TEST.sc&&T<BEAT.REACH.sc){
      HEAD(after(13,0)?'A RULE IN METRES LOSES THEM'
          :after(12,0)?Math.round(DENS_X)+'x THE DENSITY, SAME NUMBER'
                      :'THEN THE TEST');
      FRAME({seven:1, focal:true});
      densityRead(M,{...FA(M), k:mp(VO[11].t[4],VO[11].t[9])});
      if(after(13,0)) metricControl(M,{...FA(M), k:mp(VO[13].t[0],VO[13].t[4])});
    }

    /* ============ REACH -- seven neighbours is about a metre, and the
       flock is eighty across. The ruler runs out from the bird until
       the agreement stops, and it stops at a THIRD of the flock. === */
    if(T>=BEAT.REACH.sc&&T<BEAT.FADE.sc){
      HEAD(after(15,0)?'ABOUT A THIRD OF THE FLOCK':'SEVEN IS A SHORT REACH');
      FRAME({seven:1, sevenLen:14});
      reachRuler(M,{k:mp(VO[14].t[0],VO[14].t[5]),
                    out:H.ease.inOut(mp(VO[15].t[0],VO[15].t[7])),
                    stop:after(15,7)?mp(VO[15].t[7],VO[15].t[12]):0});
      if(after(14,6)) FLOCKNOTE(Math.round(L_MAX)+' M ACROSS',
                                H.rgba(H.mix(P.cyan,P.ink,0.20)));
    }

    /* ============ FADE -- no fixed distance anywhere in it. Two flocks
       of very different size, each agreeing over the SAME fraction. */
    if(T>=BEAT.FADE.sc&&T<BEAT.END.sc){
      HEAD('NO FIXED DISTANCE IN IT');
      FRAME({faint:true, flockK:0.55});
      twoFlocks(M,{k:mp(VO[16].t[0],VO[16].t[5])});
      if(after(16,8)) CHARTNOTE('SO A TURN NEVER FADES',
                                H.rgba(H.mix(P.green,P.ink,0.18)));
    }

    /* ============ END -- the measured wave against a chain of
       reactions. The chain STEPS, bird by bird; the wave travels. The
       factor is two to three, which is also what Potts measured in
       dunlin in 1984. ============================================= */
    if(T>=BEAT.END.sc){
      HEAD('FASTER THAN A CHAIN OF REACTIONS');
      FRAME({faint:true, flockK:0.55});
      waveRace(M,{k:mp(VO[17].t[0],VO[17].t[4]),
                  t:Math.max(0,M-VO[17].t[6])*0.42});
      if(after(18,6)) CHARTNOTE(BIRDS_X+' BIRDS IN HALF A SECOND',
                                H.rgba(H.mix(P.green,P.ink,0.14)));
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
