/* =====================================================================
   #096  pile  --  "how big will the next avalanche be?"
   RUN IT.  Myth: a big avalanche needs a big cause.

   THIS IS A RUN-IT PIECE.  EVERY NUMBER ON SCREEN IS PRODUCED BY THE
   GRID IN THIS PAGE, AT LOAD, FROM A NAMED SEED.  NOTHING IS QUOTED
   FROM A PAPER.  The published work below is here so the run can be
   set beside it, not so it can borrow its authority.

   THE MODEL, STATED SO IT CAN BE REPRODUCED
   -----------------------------------------------------------------
     * a square grid N by N, each cell a non-negative integer z
     * critical value z_c = 3; a cell is unstable when z > 3
     * toppling: z -> z - 4, and each of the four orthogonal
       neighbours z -> z + 1
     * OPEN boundaries on all four sides: a grain pushed off the edge
       leaves and never returns
     * drive: one cell uniformly at random from a seeded generator,
       z -> z + 1, then relax until nothing is unstable
     * avalanche size s = THE NUMBER OF TOPPLINGS.  BTW's 1987 paper
       counts AFFECTED SITES and the 1988 paper counts SLIDINGS;
       THEY ARE NOT THE SAME QUANTITY and the build says on screen
       which it counts.
     * warm-up at least equal to the measured run, discarded

   THE ABELIAN CHECK.  The final grid and the per-drop toppling count
   must not depend on the order unstable cells are processed in.  If
   a build's numbers move when the order moves, it has a bug, not a
   result.  The self-check in _body.js runs the same drops under two
   orders and compares.

   WHAT THIS PAGE'S OWN RUN GETS (seed 11, equal measured drops)
   -----------------------------------------------------------------
     N=16  mean z 2.04   biggest avalanche    445
     N=32  mean z 2.10   biggest avalanche  2,720
     N=64  mean z 2.12   biggest avalanche 15,685
   The board area goes up four times at each step and the biggest
   avalanche goes up about six times and then about six times again.
   THE END OF THE LINE MOVES FASTER THAN THE AREA.  That is the only
   arithmetic in the piece and it is what makes "the end is the
   board, not the physics" visible rather than asserted.

   THE PUBLISHED WORK, read 2026-12-14
   -----------------------------------------------------------------
   Bak, Tang & Wiesenfeld, "Self-Organized Criticality: An
   Explanation of 1/f Noise", Phys. Rev. Lett. 59(4), 381-384, 1987.
   The rule, verbatim (p382): "z(x,y) -> z(x,y) - 4, z(x+-1,y) ->
   z(x+-1,y) + 1 ... if z exceeds a critical value K.  THERE ARE NO
   PARAMETERS since a shift in K simply shifts z."
   THAT SENTENCE IS THE FIRST LEG AND IT IS WHY THERE IS NO DIAL ON
   SCREEN.
   On the end of the line, verbatim: "The falloff at the largest
   cluster sizes is due to finite-size effects, as we checked by
   comparing simulations for different array sizes."

   Bak, Tang & Wiesenfeld, "Self-organized criticality", Phys. Rev. A
   38(1), 364-374, 1988.  Verbatim (p368): "The log-log plot follows
   a pretty respectable straight line, with slope -1.0 ... That this
   slope is close to minus one is certainly suggestive, but OUR
   CURRENT UNDERSTANDING ONLY TELLS US TO EXPECT A POWER LAW WITHOUT
   NAILING DOWN THE EXPONENT."
   THAT SENTENCE IS WHY NO EXPONENT IS SPOKEN OR TYPED ANYWHERE.
   Also verbatim (p366): "The dynamical selection principle leading
   to the least stable stationary state is quite independent of how
   the sand pile is built up ... In all these cases the minimally
   stable state will be reached" -- which is what rows 7 and 8 draw.
   And (p368) on the cut-off: "in the 50x50 array the deviation
   begins around s ~ 200, whereas simulations on a 20x20 array (not
   shown) deviate at s ~ 70."

   THE RICE -- the closing beat
   -----------------------------------------------------------------
   Frette et al., "Avalanche dynamics in a pile of rice", Nature 379,
   49-52, 1996 -- NOT OPENED (nature.com 303'd to an identity
   provider; the Springer mirror did the same; the Internet Archive
   was unreachable).  THE FINDING IS TAKEN FROM THE SAME GROUP'S
   PEER-REVIEWED COMPANION, READ IN FULL:
   Christensen, Corral, Frette, Feder & Jossang, "Tracer Dispersion
   in a Self-Organized Critical System", Phys. Rev. Lett. 77, 107
   (1996), arXiv:cond-mat/9602067.  Verbatim:
     "Only with sufficiently elongated grains, avalanches with a
      power-law distribution occurred."
     "the occurrence of SOC depends on details in the grain-level
      dissipation mechanisms"
   Conditions, verbatim: grains "with length d = 7.6 +- 0.9 mm and
   width 2.0 +- 0.1 mm", between glass plates, "The plate
   separation/grain length ratio d/delta = 0.79".
   CARRIED: this is a quasi-two-dimensional rice pile between glass
   plates, NOT a free-standing heap, and the comparison that failed
   was between two rice varieties of different elongation, NOT
   between rice and sand.  NO EXPERIMENTAL HISTOGRAM IS DRAWN HERE,
   because this package has none to draw.

   CUT -- claims that did not survive
   -----------------------------------------------------------------
     * ANY EXPONENT.  None is spoken, none is typed, none is claimed.
       The published 2D values are about 0.98 and about 1.0; this
       page's own run gets 1.25-1.34 and drifting as the board grows.
       THAT DISAGREEMENT IS REAL AND IS NOT HIDDEN -- it is also
       exactly what BTW's own sentence licenses.  The claim drawn is
       A STRAIGHT LINE WITH NO HUMP IN IT.
     * "The model is about sand."  BTW themselves say they are
       interested in "the general behavior of nonlinear diffusion
       dynamics ... and not in sand piles, per se."  No angle of
       repose, no landslide prediction.
     * "Real sand is critical."  The one experiment with a readable
       source here found the power law for one grain shape and not
       for another, between glass plates.
     * Earthquakes, forest fires, extinctions, markets, power grids.
       That list is why this topic is usually told badly.  It does
       not appear.
     * "The pile settles."  IT NEVER SETTLES.  Grains keep landing
       and avalanches keep happening.  What settles is ONE
       STATISTIC, the average occupancy.
   ===================================================================== */
const PIECE={ no:96, slug:'pile', tags:['PHYSICS','NATURE'],
  strand:'RUN IT',
  verbatim:[0],
  myth:"a big cause",
  title:"how big will the next avalanche be",
  blurb:"One grain at a time on a grid: cells that reach four empty into their neighbours. The pile picks its own level with no dial to set, and the only size the system has is the one we gave it -- the edge of the board." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=92.3, VOHASH="1c7ab6d928a3";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.56,w:["How", "big", "will", "the", "next", "avalanche", "be?"],t:[0.83, 0.99, 1.18, 1.43, 1.78, 1.87, 2.42]},
  {b:'RULE',a:4.41,z:8.409,w:["One", "grain", "at", "a", "time", "onto", "a", "grid.", "Each", "cell", "counts", "what", "it", "is", "holding."],t:[4.42, 4.68, 5.21, 5.35, 5.44, 5.84, 6.2, 6.28, 6.99, 7.21, 7.43, 7.79, 7.91, 8.03, 8.09]},
  {b:'RULE',a:9.159,z:13.339,w:["When", "a", "cell", "reaches", "four,", "it", "gives", "one", "to", "each", "neighbour", "and", "keeps", "none."],t:[9.159, 9.489, 9.569, 9.889, 10.789, 10.919, 11.019, 11.269, 11.449, 11.579, 12.014, 12.449, 12.689, 13.019]},
  {b:'RULE',a:14.089,z:18.094,w:["At", "the", "edge,", "grains", "fall", "off", "and", "are", "gone.", "That", "is", "the", "whole", "rule."],t:[14.089, 14.249, 14.499, 15.139, 15.519, 15.819, 16.259, 16.319, 16.569, 17.189, 17.409, 17.519, 17.669, 18.074]},
  {b:'SETTLE',a:19.944,z:22.519,w:["The", "pile", "fills", "up,", "and", "then", "it", "stops", "filling", "up."],t:[19.944, 20.264, 20.694, 21.444, 21.464, 21.584, 21.734, 21.824, 22.014, 22.304]},
  {b:'SETTLE',a:23.269,z:26.184,w:["It", "settles", "at", "about", "two", "grains", "a", "cell", "and", "stays", "there."],t:[23.269, 23.399, 23.879, 24.239, 24.349, 24.549, 24.819, 25.089, 25.409, 25.639, 25.919]},
  {b:'SAME',a:28.034,z:32.814,w:["Start", "it", "empty,", "start", "it", "flat,", "start", "it", "buried.", "Same", "level,", "every", "time."],t:[28.144, 28.314, 28.484, 29.154, 30.584, 30.629, 30.674, 30.719, 30.764, 31.354, 31.764, 32.144, 32.554]},
  {b:'SAME',a:33.564,z:36.82,w:["Nothing", "was", "set", "to", "that.", "There", "is", "no", "dial", "here", "to", "turn."],t:[33.574, 34.014, 34.194, 34.394, 34.514, 35.004, 35.384, 35.604, 35.674, 35.944, 36.424, 36.454]},
  {b:'COST',a:38.67,z:40.994,w:["Now", "add", "one", "grain,", "and", "watch", "what", "it", "costs."],t:[38.67, 38.93, 39.19, 39.45, 39.91, 40.08, 40.37, 40.6, 40.7]},
  {b:'COST',a:41.744,z:47.178,w:["Sometimes", "nothing.", "Sometimes", "one", "cell.", "Sometimes", "most", "of", "the", "board", "goes,", "from", "the", "same", "grain."],t:[41.804, 42.414, 43.044, 43.744, 43.984, 44.584, 45.164, 45.554, 45.744, 45.884, 46.084, 46.344, 46.564, 46.724, 46.934]},
  {b:'TURN',a:49.028,z:51.642,w:["So", "stop", "asking", "how", "big,", "and", "ask", "how", "often."],t:[49.088, 49.238, 49.508, 49.998, 50.478, 50.508, 50.848, 50.888, 51.128]},
  {b:'TURN',a:52.392,z:57.0,w:["Every", "avalanche", "so", "far,", "sorted", "by", "size.", "It", "is", "a", "straight", "line."],t:[52.392, 52.902, 53.862, 54.022, 54.572, 55.322, 55.582, 55.897, 56.212, 56.312, 56.362, 56.772]},
  {b:'LINE',a:58.85,z:63.437,w:["Straight", "across", "decades,", "with", "no", "bump", "anywhere", "on", "it", "that", "says", "typical."],t:[58.89, 59.61, 60.18, 60.85, 61.21, 61.39, 61.79, 62.21, 62.38, 62.57, 62.71, 63.0]},
  {b:'CUTOFF',a:65.287,z:67.847,w:["But", "the", "line", "ends.", "Past", "there,", "nothing."],t:[65.287, 65.587, 65.887, 66.727, 66.857, 66.987, 67.437]},
  {b:'CUTOFF',a:68.597,z:72.614,w:["That", "end", "is", "the", "board.", "Make", "the", "board", "bigger", "and", "the", "end", "moves", "out", "with", "it."],t:[68.607, 68.907, 69.277, 69.317, 69.557, 70.237, 70.507, 70.917, 71.077, 71.667, 71.817, 71.877, 71.967, 72.207, 72.357, 72.547]},
  {b:'OURS',a:74.464,z:77.091,w:["The", "only", "size", "this", "system", "has", "is", "the", "one", "we", "gave", "it."],t:[74.494, 74.674, 74.954, 75.234, 75.514, 76.014, 76.134, 76.254, 76.424, 76.594, 76.704, 76.934]},
  {b:'END',a:78.941,z:81.179,w:["And", "a", "real", "pile", "of", "sand", "does", "not", "do", "this."],t:[78.941, 79.161, 79.231, 79.521, 79.811, 79.951, 80.241, 80.581, 80.751, 80.891]},
  {b:'END',a:81.929,z:87.701,w:["When", "they", "tried", "it", "in", "a", "laboratory,", "only", "long", "thin", "grains", "made", "the", "line.", "Round", "ones", "did", "not."],t:[81.929, 82.199, 82.469, 82.809, 82.959, 83.069, 83.129, 83.849, 84.229, 84.609, 84.989, 85.759, 85.929, 86.209, 86.889, 87.189, 87.429, 87.609]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.56},
  RULE:{sc:4.01,a:4.41,z:18.094},
  SETTLE:{sc:19.54,a:19.944,z:26.184},
  SAME:{sc:27.63,a:28.034,z:36.82},
  COST:{sc:38.27,a:38.67,z:47.178},
  TURN:{sc:48.63,a:49.028,z:57.0},
  LINE:{sc:58.45,a:58.85,z:63.437},
  CUTOFF:{sc:64.89,a:65.287,z:72.614},
  OURS:{sc:74.06,a:74.464,z:77.091},
  END:{sc:78.54,a:78.941,z:87.701},
};
const SENT={
  HOOK:[0],
  RULE:[1,2,3],
  SETTLE:[4,5],
  SAME:[6,7],
  COST:[8,9],
  TURN:[10,11],
  LINE:[12],
  CUTOFF:[13,14],
  OURS:[15],
  END:[16,17],
};
/* ===== THE MODEL.  EVERYTHING ON SCREEN COMES OUT OF THIS. =========
   z_c = 3.  A cell holding more than 3 topples: it gives up four
   grains, one to each orthogonal neighbour.  All four sides are OPEN
   -- a grain pushed off an edge leaves and is counted as lost.  The
   drive adds one grain to one cell picked by a seeded generator.
   s = THE NUMBER OF TOPPLINGS (not the number of cells touched: BTW
   1987 counts sites, BTW 1988 counts slidings, and the screen says
   which this is).  No parameter anywhere but the board's size.     */
function PILE(N,seed,fill){
  const n2=N*N, z=new Int32Array(n2); let s=(seed>>>0)||1, lost=0;
  if(fill) z.fill(fill);
  const st=[];
  const rnd=()=>{ s=(s*16807)%2147483647; return s; };
  const relax=(mask)=>{ let n=0;
    while(st.length){ const i=st.pop(); if(z[i]<=3) continue;
      z[i]-=4; n++; if(mask) mask[i]=1;
      const x=i%N, y=(i-x)/N;
      if(x>0){ const j=i-1; if(++z[j]>3) st.push(j); } else lost++;
      if(x<N-1){ const j=i+1; if(++z[j]>3) st.push(j); } else lost++;
      if(y>0){ const j=i-N; if(++z[j]>3) st.push(j); } else lost++;
      if(y<N-1){ const j=i+N; if(++z[j]>3) st.push(j); } else lost++;
      if(z[i]>3) st.push(i); }
    return n; };
  return { z, N, get lost(){return lost;},
    drop(mask){ const i=rnd()%n2; if(++z[i]>3) st.push(i); return relax(mask); },
    mean(){ let t=0; for(let i=0;i<n2;i++) t+=z[i]; return t/n2; } };
}

const SIM=(()=>{
  const SEED=11, WARM=40000, MEAS=40000, BW=0.2;
  /* HOW MANY AVALANCHES OF EACH SIZE.  Bins are equal in log10, and
     each count is divided by HOW MANY WHOLE SIZES THE BIN HOLDS -- s
     is a count of topplings, so bin 1 holds only s=1 while bin 11
     holds s=10..15.  Without that division the small end zigzags for
     no reason but the binning.  No slope is fitted and none is
     claimed; the drawn claim is "straight, then it stops".        */
  const hist=(sizes)=>{ const m=new Map();
    for(const v of sizes){ if(v<1) continue;
      const b=Math.floor(Math.log10(v)/BW); m.set(b,(m.get(b)||0)+1); }
    const out=[];
    for(const b of [...m.keys()].sort((x,y)=>x-y)){
      const lo=Math.ceil(Math.pow(10,b*BW)), hi=Math.ceil(Math.pow(10,(b+1)*BW))-1;
      const w=hi-lo+1; if(w<1) continue;
      out.push([Math.log10((lo+hi)/2), Math.log10(m.get(b)/w)]); }
    return out; };

  const boards=[]; let trace=null, shots=null, zeros=0, snaps=[];
  const SNAP=[1500,4000,9000,18000,40000];
  for(const N of [16,32,64]){
    const p=PILE(N,SEED), tr=[];
    for(let i=1;i<=WARM;i++){ p.drop();
      if(N===32){ if(i%250===0) tr.push([i,p.mean()]);
                  if(SNAP.indexOf(i)>=0) snaps.push({n:i,z:Int32Array.from(p.z),mean:p.mean()}); } }
    const sizes=new Int32Array(MEAS), mask=new Int32Array(N*N);
    let mx=0, mxAt=0, sz=null, sm=null, s0=null, s1=null;
    for(let i=0;i<MEAS;i++){
      if(N===32) mask.fill(0);
      const v=p.drop(N===32?mask:null); sizes[i]=v;
      if(N===32){
        if(v===0){ zeros++; if(!s0) s0={n:i+1,s:0,z:Int32Array.from(p.z),m:Int32Array.from(mask)}; }
        if(v===1&&!s1) s1={n:i+1,s:1,z:Int32Array.from(p.z),m:Int32Array.from(mask)};
        if(v>mx){ mx=v; mxAt=i+1; sz=Int32Array.from(p.z); sm=Int32Array.from(mask); }
      } else if(v>mx){ mx=v; mxAt=i+1; }
    }
    const sorted=Array.from(sizes).sort((a,b)=>a-b);
    boards.push({N,mean:p.mean(),max:mx,at:mxAt,
                 p999:sorted[Math.floor(0.999*MEAS)],h:hist(sizes)});
    if(N===32){ trace=tr; shots={zero:s0,one:s1,big:{n:mxAt,s:mx,z:sz,m:sm}}; }
  }
  /* SAME -- three STABLE starts at three different levels, two seeds
     each, so the level is not one lucky drop sequence.             */
  const alt=[];
  for(const [nm,f] of [['EMPTY',0],['FLAT 2',2],['FULL 3',3]])
    for(const sd of [11,29]){
      const p=PILE(32,sd,f), pts=[[0,p.mean()]];
      for(let i=1;i<=6000;i++){ p.drop(); if(i%150===0) pts.push([i,p.mean()]); }
      alt.push({name:nm,seed:sd,pts,end:p.mean()});
    }
  /* the small board the RULE beat replays, grain by grain ========= */
  const D=9, d=PILE(D,7), fr=[]; let first=0, firstLost=0;
  for(let i=1;i<=220;i++){ const was=d.lost, m=new Int32Array(D*D), v=d.drop(m);
    if(v>0&&!first) first=i;
    if(d.lost>was&&!firstLost) firstLost=i;
    fr.push({z:Int32Array.from(d.z),m,s:v,lost:d.lost}); }
  /* the abelian check: the order cells are relaxed in must not change
     a single avalanche's size.  Stack order above, queue order here. */
  const abelian=(()=>{ const q=PILE(16,5), a=[];
    for(let i=0;i<1500;i++) a.push(q.drop());
    const z=new Int32Array(256), Q=[]; let s=5, ok=true;
    const rnd=()=>{ s=(s*16807)%2147483647; return s; };
    for(let k=0;k<1500;k++){ const i0=rnd()%256; if(++z[i0]>3) Q.push(i0);
      let n=0;
      while(Q.length){ const i=Q.shift(); if(z[i]<=3) continue;
        z[i]-=4; n++; const x=i%16, y=(i-x)/16;
        if(x>0&&++z[i-1]>3) Q.push(i-1);
        if(x<15&&++z[i+1]>3) Q.push(i+1);
        if(y>0&&++z[i-16]>3) Q.push(i-16);
        if(y<15&&++z[i+16]>3) Q.push(i+16);
        if(z[i]>3) Q.push(i); }
      if(n!==a[k]) ok=false; }
    return ok; })();
  return {boards,trace,alt,snaps,shots,fr,first,firstLost,zeros,abelian,SEED,WARM,MEAS,D};
})();

const B16=SIM.boards[0], B32=SIM.boards[1], B64=SIM.boards[2];
const RATIO1=B32.max/B16.max, RATIO2=B64.max/B32.max;
const GRAIN_L=7.6, GRAIN_W=2.0;          /* mm, Christensen et al 1996 */

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const ctr=(s,x)=>Math.round(x-s.length*4.67);
const com=(n)=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* --- self-check --------------------------------------------------- */
(()=>{ const bad=[];
  if(!SIM.abelian) bad.push('the avalanche size depends on the relaxing order');
  for(const b of SIM.boards){
    if(!(b.mean>1.9&&b.mean<2.3)) bad.push('N='+b.N+' did not settle near two');
    if(!(b.h.length>10)) bad.push('N='+b.N+' has too few points to plot');
    if(Math.abs(b.h[b.h.length-1][0]-Math.log10(b.max))>0.2)
       bad.push('the plot does not reach N='+b.N+"'s biggest avalanche");
    if(!(b.h[0][1]>b.h[b.h.length-1][1]+2)) bad.push('N='+b.N+' does not fall across the plot');
  }
  if(!(B16.max<B32.max&&B32.max<B64.max)) bad.push('the cut-off did not grow with the board');
  if(!(RATIO1>4&&RATIO2>4)) bad.push('the cut-off did not outrun the board area');
  const ends=SIM.alt.map(a=>a.end);
  if(Math.max(...ends)-Math.min(...ends)>0.12) bad.push('the six starts did not meet at one level');
  if(!(SIM.alt[0].pts[0][1]===0&&SIM.alt[4].pts[0][1]===3))
      bad.push('the starts were not at three different levels');
  if(!(SIM.first>0&&SIM.firstLost>SIM.first)) bad.push('the demo never toppled, or lost before it toppled');
  if(!(SIM.zeros>0&&SIM.zeros<SIM.MEAS)) bad.push('every drop cost the same');
  if(!(SIM.shots.zero&&SIM.shots.one&&SIM.shots.big.s>100))
      bad.push('the three example drops are not all there');
  if(bad.length) console.error('#096 self-check: '+bad.join(' | '));
})();

/* ===== the board, drawn ============================================ */
function gridOf(o){
  const x=o.x, y=o.y, c=o.c, N=o.N, z=o.z, k=o.k==null?1:o.k;
  for(let i=0;i<N*N;i++){
    const v=Math.min(3,z[i]);
    const col = (o.m&&o.m[i]) ? H.rgba(H.mix(P.gold,P.ink,0.16),k)
              : z[i]>3        ? H.rgba(H.mix(P.red,P.ink,0.20),k)
              : v===0         ? H.rgba(H.mix(P.bone,P.ink,0.90),k*0.55)
              :                 H.rgba(H.mix(P.bone,P.ink,0.92-v*0.26),k);
    rect(x+(i%N)*c, y+Math.floor(i/N)*c, c-1, c-1, col);
  }
  if(o.nums) for(let i=0;i<N*N;i++){ if(!z[i]) continue;
    px(''+Math.min(9,z[i]), x+(i%N)*c+Math.round(c/2)-5,
       y+Math.floor(i/N)*c+Math.round(c/2)-7, 14,
       H.rgba(H.mix(P.ink,P.bone,z[i]>=2?0.08:0.62),k), null, '"Silkscreen"'); }
  linePix([[x-2,y-2],[x+N*c,y-2],[x+N*c,y+N*c],[x-2,y+N*c],[x-2,y-2]],dim(0.70),1);
}

/* ===== the log-log plot ============================================ */
const HX0=104, HX1=382, HY0=184, HY1=460;
const XMX=4.4, YLO=-3, YHI=3.5;
const hx=(v)=>HX0+Math.round(H.clamp(v/XMX)*(HX1-HX0));
const hy=(v)=>HY1-Math.round(H.clamp((v-YLO)/(YHI-YLO))*(HY1-HY0));
const DEC=(d)=>d===0?'1':d>0?'1'+'0'.repeat(d):'0.'+'0'.repeat(-d-1)+'1';
function axesOf(xdec,ylo,yhi){
  linePix([[HX0,HY0],[HX0,HY1],[HX1,HY1]],dim(0.68),1);
  for(let d=0;d<=xdec;d++){ const X=hx(d);
    linePix([[X,HY1],[X,HY1+5]],dim(0.56),1);
    px(DEC(d), X-Math.round(DEC(d).length*4.67), HY1+10, 14, dim(0.58), null, '"Silkscreen"'); }
  for(let d=ylo;d<=yhi;d++){ const Y=hy(d);
    linePix([[HX0-5,Y],[HX0,Y]],dim(0.56),1);
    px(DEC(d), HX0-9, Y-7, 14, dim(0.58), 'right', '"Silkscreen"'); }
}
function histOf(o){
  const pts=o.h.filter(p=>p[0]<=XMX&&p[1]>=YLO).map(p=>[hx(p[0]),hy(p[1])]);
  const n=Math.max(1,Math.round(H.clamp(o.on==null?1:o.on)*pts.length));
  if(n>1) linePix(pts.slice(0,n),o.col,o.w||1);
  for(let i=0;i<n;i++) rect(pts[i][0]-2,pts[i][1]-2,5,5,o.col);
  return pts[n-1];
}

/* ===== the trace of the average ==================================== */
function traceOf(o){
  const x0=o.x0, x1=o.x1, y0=o.y0, y1=o.y1, zmax=o.zmax, n=o.n;
  const tx=(i)=>x0+Math.round(i/n*(x1-x0));
  const ty=(v)=>y1-Math.round(H.clamp(v/zmax)*(y1-y0));
  const pts=o.pts.filter(p=>p[0]<=n).map(p=>[tx(p[0]),ty(p[1])]);
  const m=Math.max(2,Math.round(H.clamp(o.on==null?1:o.on)*pts.length));
  linePix(pts.slice(0,m),o.col,o.w||2);
  return {tx,ty,last:pts[m-1]};
}

/* ===== the cold open: a heap, and one grain landing on it ========== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.10,BEAT.RULE.sc-0.30)));
  const BASE=512, C=14, COL=[5,4,3,2,1];       /* drawn LOW, clear of DLG */
  for(let i=0;i<9;i++){
    const h=COL[Math.abs(i-4)];
    for(let j=0;j<h;j++)
      rect(146+i*C, BASE-(j+1)*C, C-2, C-2,
           H.rgba(H.mix(P.bone,P.ink,0.84-Math.min(2,j)*0.20),k));
  }
  const fy=Math.round(380+g*86);
  rect(286,fy,C-2,C-2,H.rgba(H.mix(P.gold,P.ink,0.16),k));
  if(g>0.72){
    rect(300,BASE-C*2,C-2,C-2,H.rgba(H.mix(P.gold,P.ink,0.16),k*(g-0.72)*3.5));
    rect(314,BASE-C,C-2,C-2,H.rgba(H.mix(P.gold,P.ink,0.16),k*(g-0.72)*3.5));
  }
}

/* ===== the piece's declarations ===================================== */
const Q={open:{cx:216,cy:446,ground:512}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[3]-0.25).toFixed(3), t1:+(VO[2].t[3]+1.30).toFixed(3),
          a:[320,470], b:[216,470], r:PARK});
  A.push({t0:+(VO[9].t[6]-0.25).toFixed(3), t1:+(VO[9].t[6]+1.30).toFixed(3),
          a:[320,470], b:[216,268], r:PARK});
  return A; })();

const CAPS=[['ONE GRAIN AT A TIME.',1,5],
            ['FOUR? GIVE ONE TO EACH.',2,4],
            ['AT THE EDGE IT IS GONE.',3,5],
            ['IT STOPS FILLING UP.',4,6],
            ['ABOUT TWO GRAINS A CELL.',5,4],
            ['SAME LEVEL, EVERY START.',6,6],
            ['THERE IS NO DIAL.',7,6],
            ['ADD ONE. WATCH THE COST.',8,5],
            ['NOTHING, ONE, OR MOST OF IT.',9,6],
            ['NOT HOW BIG. HOW OFTEN.',10,6],
            ['SORTED BY SIZE: A LINE.',11,5],
            ['NO BUMP THAT SAYS TYPICAL.',12,5],
            ['BUT THE LINE ENDS.',13,3],
            ['BIGGER BOARD, LATER END.',14,6],
            ['THE ONLY SIZE WE GAVE IT.',15,5],
            ['REAL SAND DOES NOT.',16,6],
            ['LONG GRAINS DID. ROUND DID NOT.',17,6]];
const BOOSTS=[[1,5,1.56,0.42],[2,4,1.52,0.38],[3,5,1.58,0.44],
              [4,6,1.60,0.46],[5,4,1.54,0.40],[6,6,1.56,0.42],
              [7,6,1.52,0.38],[8,5,1.60,0.46],[9,6,1.58,0.44],
              [10,6,1.54,0.40],[11,5,1.56,0.42],[12,5,1.52,0.38],
              [13,3,1.60,0.46],[14,6,1.58,0.44],[15,5,1.54,0.40],
              [16,6,1.56,0.42],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.RULE.sc   ? 'ONE GRAIN'
  : T<BEAT.SETTLE.sc ? 'THE WHOLE RULE'
  : T<BEAT.SAME.sc   ? 'IT PICKS A LEVEL'
  : T<BEAT.COST.sc   ? 'NO DIAL'
  : T<BEAT.TURN.sc   ? 'WHAT ONE GRAIN COSTS'
  : T<BEAT.LINE.sc   ? 'NOT HOW BIG'
  : T<BEAT.CUTOFF.sc ? 'HOW OFTEN'
  : T<BEAT.OURS.sc   ? 'THE LINE ENDS'
  : T<BEAT.END.sc    ? 'OUR SIZE, NOT NATURE'
  :                    'ONLY LONG GRAINS';
const WINNAME='pile';
const MUSIC=[70,[110.00,146.83,164.81,110.00,130.81,164.81,196.00,146.83]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<6;i++) add(VO[1].t[4]+i*0.46,'knock');
  add(w(2,4),'crack');
  for(let i=0;i<4;i++) add(VO[2].t[6]+i*0.26,'blip',i%4);
  for(let i=0;i<7;i++) add(VO[3].t[4]+i*0.22,'crumble');
  for(let i=0;i<5;i++) add(VO[4].t[3]+i*0.30,'knock');
  add(w(5,3),'sub');
  for(let i=0;i<3;i++) add(VO[6].t[3]+i*0.62,'tag',i%3);
  add(w(7,4),'click');
  add(w(8,3),'knock');
  add(w(9,1),'click');
  add(w(9,4),'snap');
  add(w(9,8),'crumble');
  add(w(10,5),'open');
  for(let i=0;i<8;i++) add(VO[11].t[4]+i*0.18,'blip',i%4);
  for(let i=0;i<6;i++) add(VO[12].t[3]+i*0.22,'blip',i%4);
  add(w(13,3),'zap',0);
  for(let i=0;i<3;i++) add(VO[14].t[6]+i*0.52,'draw');
  add(w(15,4),'note',0);
  add(w(16,4),'mos');
  add(w(17,8),'tag',1);
  add(w(17,14),'buzz');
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

    /* ============ RULE -- the whole rule, grain by grain ========== */
    if(T>=BEAT.RULE.sc&&T<BEAT.SETTLE.sc){
      HEAD('THE WHOLE RULE');
      const A=VO[2].a, B=VO[3].a, LAST=170;
      const fi = T<A ? Math.round(H.clamp(mp(BEAT.RULE.sc,A))*(SIM.first-1))
               : T<B ? (SIM.first-1)+Math.round(H.clamp(mp(A,B))*(SIM.firstLost-SIM.first))
               :       (SIM.firstLost-1)+Math.round(H.clamp(mp(B,BEAT.SETTLE.sc))*(LAST-SIM.firstLost));
      const F=SIM.fr[Math.max(0,Math.min(SIM.fr.length-1,fi))];
      gridOf({x:72,y:112,c:32,N:SIM.D,z:F.z,m:F.m,nums:true});
      px(SIM.D+' BY '+SIM.D+' CELLS',72,90,14,FAINT,null,'"Silkscreen"');

      if(T<A){                                   /* filling, one at a time */
        px('GRAINS DROPPED',72,440,14,FAINT,null,'"Silkscreen"');
        px(com(fi+1),72,462,32,GOLD,null,'"Silkscreen"');
        px('EACH CELL COUNTS WHAT IT HOLDS',72,506,14,MID,null,'"Silkscreen"');
      } else if(T<B){                            /* the toppling rule */
        const u=H.clamp(mp(VO[2].t[3],VO[2].z));
        const IX=100, IY=424, IC=34;
        const bef=[0,1,0, 1,4,2, 0,2,1], aft=[0,2,0, 2,0,3, 0,3,1];
        const cells=u<0.46?bef:aft;
        for(let i=0;i<9;i++){
          const v=cells[i], mid=(i===4);
          rect(IX+(i%3)*IC, IY+Math.floor(i/3)*IC, IC-2, IC-2,
               mid&&v>3 ? RED
             : mid      ? H.rgba(H.mix(P.bone,P.ink,0.90),0.55)
             : u<0.46   ? H.rgba(H.mix(P.bone,P.ink,0.86-Math.min(2,v)*0.22))
             :            H.rgba(H.mix(P.gold,P.ink,0.16)));
          px(''+v, IX+(i%3)*IC+12, IY+Math.floor(i/3)*IC+10, 14,
             H.rgba(H.mix(P.ink,P.bone,v>=2?0.08:0.62)),null,'"Silkscreen"');
        }
        px(u<0.46?'IT REACHES FOUR':'IT KEEPS NONE',226,436,14,u<0.46?RED:GOLD,null,'"Silkscreen"');
        px('GIVES ONE TO EACH',226,462,14,MID,null,'"Silkscreen"');
        px('OF ITS FOUR',226,484,14,MID,null,'"Silkscreen"');
        px('NEIGHBOURS',226,506,14,MID,null,'"Silkscreen"');
      } else {                                   /* the open edge */
        const g=H.clamp(mp(VO[3].t[3],VO[3].z));
        if(g>0.08){
          for(let i=0;i<9;i++){
            const yy=112+i*32+14;
            linePix([[66,yy],[46,yy]],H.rgba(H.mix(P.red,P.ink,0.20),0.8),2);
            linePix([[72+9*32+2,yy],[72+9*32+22,yy]],H.rgba(H.mix(P.red,P.ink,0.20),0.8),2);
          }
        }
        px('OVER THE EDGE AND GONE',72,440,14,RED,null,'"Silkscreen"');
        px(com(F.lost),72,462,32,RED,null,'"Silkscreen"');
        px('NOTHING COMES BACK. THAT IS THE RULE.',56,520,14,MID,null,'"Silkscreen"');
      }
      NOTE('ONE SMALL BOARD, RUN IN THIS PAGE',560);
    }

    /* ============ SETTLE -- it picks its own level ================ */
    if(T>=BEAT.SETTLE.sc&&T<BEAT.SAME.sc){
      HEAD('IT PICKS A LEVEL');
      const a=H.clamp(mp(VO[4].t[2],VO[4].z));
      const b=H.clamp(mp(VO[5].t[3],VO[5].z));
      const si=Math.min(SIM.snaps.length-1,Math.round(H.clamp(a*0.7+b*0.3)*(SIM.snaps.length-1)));
      const S=SIM.snaps[si];
      gridOf({x:152,y:92,c:4,N:32,z:S.z});
      px('32 BY 32, '+com(S.n)+' DROPPED',152,228,14,FAINT,null,'"Silkscreen"');

      const TY0=272, TY1=468, TX0=104, TX1=384, ZM=3;
      const tyz=(v)=>TY1-Math.round(H.clamp(v/ZM)*(TY1-TY0));
      if(b>0.25){ const LY=tyz(B32.mean);
        linePix([[TX0,LY],[TX1,LY]],H.rgba(H.mix(P.gold,P.ink,0.16),0.9),1); }
      traceOf({pts:SIM.trace,x0:TX0,x1:TX1,y0:TY0,y1:TY1,zmax:ZM,
               n:SIM.WARM,on:Math.max(a,b),col:CYAN,w:2});
      linePix([[TX0,TY0],[TX0,TY1],[TX1,TY1]],dim(0.68),1);
      for(let z=0;z<=3;z++){ const Y=tyz(z);
        linePix([[TX0-5,Y],[TX0,Y]],dim(0.56),1);
        px(''+z,TX0-9,Y-7,14,dim(0.58),'right','"Silkscreen"'); }
      px('AVERAGE PER CELL',TX0,250,14,FAINT,null,'"Silkscreen"');
      px('0',TX0-4,TY1+10,14,dim(0.58),null,'"Silkscreen"');
      px(com(SIM.WARM),TX1,TY1+10,14,dim(0.58),'right','"Silkscreen"');
      px('GRAINS DROPPED',TX1,TY1+30,14,FAINT,'right','"Silkscreen"');
      if(b>0.25) px(B32.mean.toFixed(2)+' A CELL',TX1,tyz(B32.mean)-20,14,GOLD,'right','"Silkscreen"');
      if(b>0.7) px('IT NEVER STOPS. ONE NUMBER DOES.',56,530,14,MID,null,'"Silkscreen"');
      NOTE('THIS PAGE, AT LOAD',560);
    }

    /* ============ SAME -- three starts, one level, no dial ======== */
    if(T>=BEAT.SAME.sc&&T<BEAT.COST.sc){
      HEAD('NO DIAL');
      const a=H.clamp(mp(VO[6].t[2],VO[6].z));
      const b=H.clamp(mp(VO[7].t[3],VO[7].z));
      const TY0=176, TY1=470, TX0=132, TX1=384, ZM=3.4;
      linePix([[TX0,TY0],[TX0,TY1],[TX1,TY1]],dim(0.68),1);
      const ty=(v)=>TY1-Math.round(H.clamp(v/ZM)*(TY1-TY0));
      for(let z=0;z<=3;z++){ linePix([[TX0-5,ty(z)],[TX0,ty(z)]],dim(0.56),1);
        if(z===1) px('1',TX0-9,ty(z)-7,14,dim(0.58),'right','"Silkscreen"'); }
      const COLS=[FAINT,CYAN,RED];
      for(let i=0;i<SIM.alt.length;i++){
        const grp=Math.floor(i/2), on=H.clamp(a*3-grp);
        if(on<0.02) continue;
        traceOf({pts:SIM.alt[i].pts,x0:TX0,x1:TX1,y0:TY0,y1:TY1,zmax:ZM,
                 n:6000,on:on,col:COLS[grp],w:i%2?1:2});
      }
      const NM=['EMPTY','FLAT 2','FULL 3'], LV=[0,2,3];
      for(let g=0;g<3;g++) if(a*3>g)
        px(NM[g],TX0-9,ty(LV[g])-7,14,COLS[g],'right','"Silkscreen"');
      px('AVERAGE PER CELL',TX0,158,14,FAINT,null,'"Silkscreen"');
      px('6,000 GRAINS',TX1,TY1+10,14,FAINT,'right','"Silkscreen"');
      if(b>0.2){
        const LY=ty(2.09);
        linePix([[TX0,LY],[TX1,LY]],H.rgba(H.mix(P.gold,P.ink,0.16),0.9),1);
        px('ALL SIX END HERE',TX1,LY-20,14,GOLD,'right','"Silkscreen"');
      }
      if(b>0.45) px('NOTHING WAS SET TO THAT LEVEL',56,512,14,MID,null,'"Silkscreen"');
      if(b>0.7)  px('THERE IS NO PARAMETER BUT THE BOARD',56,534,14,RED,null,'"Silkscreen"');
      NOTE('THREE STARTS, TWO SEEDS EACH',560);
    }

    /* ============ COST -- the same grain, three bills ============= */
    if(T>=BEAT.COST.sc&&T<BEAT.TURN.sc){
      HEAD('WHAT ONE GRAIN COSTS');
      const a=H.clamp(mp(VO[8].t[2],VO[8].z));
      const b=H.clamp(mp(VO[9].t[1],VO[9].z));
      const SH=[SIM.shots.zero,SIM.shots.one,SIM.shots.big];
      const idx=b<0.02?0:Math.min(2,Math.floor(b*3));
      const S=SH[idx];
      gridOf({x:88,y:124,c:8,N:32,z:S.z,m:b>0.02?S.m:null});
      px('DROP '+com(S.n),56,394,14,FAINT,null,'"Silkscreen"');
      px(com(S.s),388,386,32,S.s>100?RED:GOLD,'right','"Silkscreen"');
      px(S.s===1?'TOPPLING':'TOPPLINGS',388,422,14,FAINT,'right','"Silkscreen"');
      const BX0=112, BXW=264, LN=Math.log10(SIM.shots.big.s+1);
      for(let i=0;i<3;i++){
        if(b<0.02||i>idx) continue;
        const Y=458+i*30, w=Math.round(Math.log10(SH[i].s+1)/LN*BXW);
        rect(BX0,Y,Math.max(6,w),9,i===idx?H.rgba(H.mix(P.gold,P.ink,0.16))
                                         :H.rgba(H.mix(P.bone,P.ink,0.62)));
        px(com(SH[i].s),108,Y-3,14,i===idx?GOLD:FAINT,'right','"Silkscreen"');
      }
      if(a>0.4&&b<0.02) px('ADD ONE GRAIN AND SEE',56,470,14,MID,null,'"Silkscreen"');
      if(b>0.72) px('SAME BOARD. SAME GRAIN.',56,578,14,RED,null,'"Silkscreen"');
      NOTE('SIZE = TOPPLINGS, NOT CELLS',560);
    }

    /* ============ TURN -- stop asking how big ===================== */
    if(T>=BEAT.TURN.sc&&T<BEAT.LINE.sc){
      HEAD('NOT HOW BIG');
      const a=H.clamp(mp(VO[10].t[2],VO[10].z));
      const b=H.clamp(mp(VO[11].t[2],VO[11].z));
      if(b<0.02){
        if(a>0.1) px('NOT: HOW BIG WILL IT BE',56,250,20,FAINT,null,'"Silkscreen"');
        if(a>0.6) px('BUT: HOW OFTEN THAT BIG',56,320,20,GOLD,null,'"Silkscreen"');
        if(a>0.85) px(com(SIM.MEAS)+' DROPS ARE WAITING',56,400,14,MID,null,'"Silkscreen"');
      } else {
        axesOf(4,-3,3);
        histOf({h:B32.h,on:b,col:CYAN});
        px('HOW MANY THAT SIZE',HX0,164,14,FAINT,null,'"Silkscreen"');
        px('AVALANCHE SIZE',HX1,HY1+28,14,FAINT,'right','"Silkscreen"');
        if(b>0.55) px('EVERY AVALANCHE IN '+com(SIM.MEAS)+' DROPS,',56,512,14,MID,null,'"Silkscreen"');
        if(b>0.8)  px('SORTED BY SIZE. '+com(SIM.zeros)+' COST NOTHING.',56,534,14,FAINT,null,'"Silkscreen"');
        if(b>0.95) px('BOTH SCALES GO BY TENS',56,556,14,FAINT,null,'"Silkscreen"');
      }
      NOTE('COUNTED PER UNIT OF SIZE',578);
    }

    /* ============ LINE -- straight, and no bump =================== */
    if(T>=BEAT.LINE.sc&&T<BEAT.CUTOFF.sc){
      HEAD('HOW OFTEN');
      const a=H.clamp(mp(VO[12].t[1],VO[12].z));
      axesOf(4,-3,3);
      histOf({h:B32.h,on:1,col:CYAN});
      px('HOW MANY THAT SIZE',HX0,164,14,FAINT,null,'"Silkscreen"');
      px('AVALANCHE SIZE',HX1,HY1+28,14,FAINT,'right','"Silkscreen"');
      if(a>0.1){                       /* a scan that looks for a peak */
        const X=hx(0.1+a*3.2);
        linePix([[X,HY0+6],[X,HY1-2]],H.rgba(H.mix(P.gold,P.ink,0.16),0.55),1);
      }
      if(a>0.35){
        const BE=Math.log10(B32.max);
        linePix([[hx(0),510],[hx(BE),510]],dim(0.62),1);
        linePix([[hx(0),506],[hx(0),514]],dim(0.62),1);
        linePix([[hx(BE),506],[hx(BE),514]],dim(0.62),1);
        px('OVER THREE DECADES OF SIZE',56,520,14,FAINT,null,'"Silkscreen"');
      }
      if(a>0.7) px('NO BUMP ANYWHERE THAT SAYS TYPICAL',56,542,14,GOLD,null,'"Silkscreen"');
      NOTE('NO SLOPE IS CLAIMED HERE',560);
    }

    /* ============ CUTOFF -- the line ends, and the board says where */
    if(T>=BEAT.CUTOFF.sc&&T<BEAT.OURS.sc){
      HEAD('THE LINE ENDS');
      const a=H.clamp(mp(VO[13].t[2],VO[13].z));
      const b=H.clamp(mp(VO[14].t[3],VO[14].z));
      axesOf(4,-3,3);
      px('HOW MANY THAT SIZE',HX0,164,14,FAINT,null,'"Silkscreen"');
      px('AVALANCHE SIZE',HX1,HY1+28,14,FAINT,'right','"Silkscreen"');
      const SET=[[B16,FAINT],[B32,CYAN],[B64,GOLD]];
      histOf({h:B32.h,on:1,col:CYAN});
      if(a>0.3&&b<0.35){ const X=hx(Math.log10(B32.max));
        linePix([[X,hy(-3)],[X,hy(-1.6)]],CYAN,2);
        px('PAST HERE, NOTHING',HX0+14,hy(-1.1),14,CYAN,null,'"Silkscreen"'); }
      if(a>0.5&&b<0.3) px('NOT ONE BIGGER IN '+com(SIM.MEAS)+' DROPS',56,500,14,FAINT,null,'"Silkscreen"');
      if(b>0.05){
        histOf({h:B16.h,on:H.clamp(b*3),col:FAINT});
        histOf({h:B64.h,on:H.clamp(b*3-1),col:GOLD});
        for(let i=0;i<3;i++){ if(b*3<i) continue;
          const X=hx(Math.log10(SET[i][0].max));
          linePix([[X,hy(-3)],[X,hy(-1.6)]],SET[i][1],2); }
      }
      if(b>0.45){
        px('BOARD',112,512,14,FAINT,null,'"Silkscreen"');
        px('BIGGEST',324,512,14,FAINT,'right','"Silkscreen"');
        for(let i=0;i<3;i++){ if(b*3-1.2<i*0.4) continue;
          const Y=530+i*18, B=SET[i][0];
          px(B.N+' BY '+B.N,112,Y,14,SET[i][1],null,'"Silkscreen"');
          px(com(B.max),324,Y,14,SET[i][1],'right','"Silkscreen"'); }
      }
      if(b>0.82){
        px('x'+RATIO1.toFixed(1),384,548,14,GOLD,'right','"Silkscreen"');
        px('x'+RATIO2.toFixed(1),384,566,14,GOLD,'right','"Silkscreen"');
      }
    }

    /* ============ OURS -- the only size in it ===================== */
    if(T>=BEAT.OURS.sc&&T<BEAT.END.sc){
      HEAD('OUR SIZE, NOT NATURE');
      const a=H.clamp(mp(VO[15].a,VO[15].z));
      px('THE THREE BOARDS, TO SCALE',56,122,14,FAINT,null,'"Silkscreen"');
      const XS=[56,100,176];
      for(let i=0;i<3;i++){ if(a*3<i*0.35) continue;
        const N=SIM.boards[i].N*2;
        rect(XS[i],150,N,N,H.rgba(H.mix(P.bone,P.ink,0.86-i*0.18)));
        linePix([[XS[i],150],[XS[i]+N,150],[XS[i]+N,150+N],[XS[i],150+N],[XS[i],150]],dim(0.70),1); }
      const CX=[176,264,356];
      if(a>0.18){
        px('CELLS',56,300,14,FAINT,null,'"Silkscreen"');
        for(let i=0;i<3;i++) px(com(SIM.boards[i].N*SIM.boards[i].N),CX[i],300,14,MID,'right','"Silkscreen"');
        px('x4',196,324,14,FAINT,null,'"Silkscreen"');
        px('x4',288,324,14,FAINT,null,'"Silkscreen"');
      }
      if(a>0.38){
        px('BIGGEST',56,362,14,FAINT,null,'"Silkscreen"');
        for(let i=0;i<3;i++) px(com(SIM.boards[i].max),CX[i],362,14,GOLD,'right','"Silkscreen"');
        px('x'+RATIO1.toFixed(1),196,386,14,GOLD,null,'"Silkscreen"');
        px('x'+RATIO2.toFixed(1),288,386,14,GOLD,null,'"Silkscreen"');
      }
      if(a>0.58){
        px('THE END OF THE LINE OUTRUNS',56,440,14,RED,null,'"Silkscreen"');
        px('THE BOARD THAT MADE IT',56,462,14,RED,null,'"Silkscreen"');
      }
      if(a>0.76){
        px('THE ONLY SIZE IN HERE',56,504,20,GOLD,null,'"Silkscreen"');
        px('IS THE ONE WE GAVE IT',56,534,20,GOLD,null,'"Silkscreen"');
      }
    }

    /* ============ END -- and the rice ============================= */
    if(T>=BEAT.END.sc){
      HEAD('ONLY LONG GRAINS');
      const a=H.clamp(mp(VO[16].a,VO[16].z));
      const b=H.clamp(mp(VO[17].a,VO[17].z));
      const COLH=[1,2,3,4,5,6,5,4,3,2,1];
      for(let i=0;i<11;i++){ const on=H.clamp(a*2.4-i*0.07); if(on<0.02) continue;
        for(let j=0;j<COLH[i];j++)
          rect(128+i*16, 238-j*10, 14, 8,
               H.rgba(H.mix(P.bone,P.ink,0.86-Math.min(2,j)*0.14),on)); }
      if(a>0.22) px('A REAL PILE OF SAND',56,262,14,MID,null,'"Silkscreen"');
      if(a>0.62) px('THE MODEL IS NOT ONE',56,284,14,RED,null,'"Silkscreen"');
      if(b<0.05){
        if(a>0.40){ px('IT HAS AN ANGLE, GRAVITY,',56,330,14,FAINT,null,'"Silkscreen"');
                    px('AND GRAINS THAT ROLL',56,352,14,FAINT,null,'"Silkscreen"'); }
        if(a>0.75)  px('THE GRID HAS NONE OF THAT',56,390,14,RED,null,'"Silkscreen"');
        if(a>0.88){ px('NOT IN SAND PILES, PER SE',56,448,14,GOLD,null,'"Silkscreen"');
                    NOTE('BAK, TANG, WIESENFELD, 1988',470); }
      }
      if(b>0.04){
        const MM=16;                       /* 1 mm drawn as 16 pixels */
        rect(72,330,Math.round(GRAIN_L*MM),Math.round(GRAIN_W*MM),
             H.rgba(H.mix(P.gold,P.ink,0.16),H.clamp(b*8)));
        px(GRAIN_L.toFixed(1)+' BY '+GRAIN_W.toFixed(1)+' MM',72,374,14,FAINT,null,'"Silkscreen"');
        if(b>0.14) px('MADE THE LINE',226,334,14,GOLD,null,'"Silkscreen"');
        if(b>0.30){
          rect(74,418,40,40,H.rgba(H.mix(P.bone,P.ink,0.58),H.clamp(b*5-1.5)));
          rect(68,426,52,24,H.rgba(H.mix(P.bone,P.ink,0.58),H.clamp(b*5-1.5)));
          px('ROUNDER GRAINS',72,470,14,FAINT,null,'"Silkscreen"');
          if(b>0.42) px('DID NOT',226,426,14,RED,null,'"Silkscreen"');
        }
        if(b>0.60){
          px('BETWEEN GLASS PLATES,',56,508,14,MID,null,'"Silkscreen"');
          px('TWO VARIETIES OF RICE',56,530,14,MID,null,'"Silkscreen"');
        }
        NOTE('CHRISTENSEN ET AL, PRL 77, 107 (1996)',566);
      }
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
