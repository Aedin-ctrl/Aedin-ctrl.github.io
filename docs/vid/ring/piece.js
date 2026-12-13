/* ===== #069 -- HOW DO YOU WIPE OUT A DISEASE?
   HOW IT WAS DONE. The gate, every source and the full refusal list live
   in ../next20/069-ring/GATE.md; what follows is the short form.

   THE ONE DIAGRAM: ONE POPULATION, DRAWN ONCE. A grid of squares that
   fills toward a coverage target, drains back, and then pulls apart
   into a map of the same squares as case dots. Everything after that
   happens ON it -- rings light inside it, a contact chain is drawn
   across it, one square is magnified into a figure, and at the end it
   is extinguished dot by dot. The grid and the map are the same
   squares rearranged, never a cut from one picture to another.

   WHAT IS QUOTED, AND WHAT IS NOT
   - QUOTED, Fenner, Henderson, Arita, Jezek & Ladnyi, "Smallpox and its
     Eradication", WHO 1988. Ch.10 on the target: campaigns "were
     expected to reach at least 80% of the population in all areas",
     and "The figure of 80% was not based on any epidemiological
     criterion, but represented what was believed to be an achievable
     goal in a well-conducted programme" -- an earlier assumption being
     "an arbitrary figure with no scientific basis". Why the reported
     coverage was not the real coverage: "the proportion successfully
     vaccinated fell far short of 80[%] because of the use of subpotent
     vaccines and the frequent revaccination of the most easily
     accessible groups".
   - QUOTED, Ch.10, the field findings: patients "usually transmitted
     the disease to very few people and only to those in close
     face-to-face contact. Transmission in markets or schools, for
     example, was uncommon"; outbreaks "tended to be clustered"; "Only
     persons with a rash were able to transmit infection to others".
   - QUOTED, Ch.4 Summary: "there was and is no known animal reservoir
     of variola virus"; the rash "was usually quite distinctive";
     subclinical infections "rarely, if ever, transmitted smallpox";
     "There was an interval of 2-3 weeks between each generation of
     cases, and even during the transmission season an index case
     rarely infected as many as 5 other persons". The incubation
     period, measured exposure-to-symptoms: "usually 10-14 days but, in
     rare instances, as short as 7 or as long as 19".
   - QUOTED, Ch.22 and Ch.23: "on 26 October 1977 ... the world's last
     case of endemic smallpox occurred", Ali Maow Maalin, "a 23-year-old
     cook" in a hospital in Merca; and "Ten months after", Janet
     Parker, "a medical photographer" at Birmingham, who "died on 11
     September". The declaration: the Thirty-third World Health
     Assembly, 8 May 1980.
   - QUOTED, CDC "Smallpox Vaccine" (23 Oct 2024), hedged exactly as
     CDC hedges it: "Within 3 days of being exposed to the virus, the
     vaccine might protect you".
   - NOTHING IS COMPUTED. The only comparison drawn on screen is
     between two sourced intervals: ten to fourteen days to show, two
     to three weeks between generations. That gap is the whole method.

   WHAT THIS PIECE DOES NOT SAY
   - NOT that ring vaccination alone eradicated smallpox. WHO's own
     authors weigh it and say the opposite: mass vaccination had
     already reached some 60 million people in western and central
     Africa before containment was implemented there.
   - NOT that eighty percent is a herd-immunity threshold. No R-nought,
     no curve, no formula appears on that grid.
   - NOT that the campaign was gentle. Food withheld in refugee camps
     and "a police presence" during containment are in the same WHO
     chapter, and they go on screen.
   - NOT that Maalin was the last person to get smallpox. He was the
     last ENDEMIC case. The honest record is two dots.
   - NOT a template for the next outbreak. The method stands on four
     properties of this virus, and the piece takes them away one at a
     time to show the ring close on nobody.
   - NO figure for post-exposure vaccination. CDC says "might protect";
     the narration says it could still help, and stops. */
const PIECE={ no:69, slug:'ring', tags:['BIOLOGY','HISTORY'],
  strand:'HOW IT WAS DONE',
  verbatim:[0],
  myth:"not everyone",
  title:"how do you wipe out a disease",
  blurb:"The plan was coverage: vaccinate eighty out of every hundred people, in every country. Nobody could say why eighty -- WHO's own history calls it an arbitrary figure with no scientific basis, an achievable goal rather than an epidemiological one -- and in the field it was never reached, because vaccine lost its potency in the heat and the same easily reached arms were done twice. So the teams stopped counting arms and went looking for cases: find one, vaccinate the household, then the neighbours, then the ring outside them. That works because smallpox did not spread evenly. It needed close face-to-face contact, markets and schools were not where it went, an index case rarely infected as many as five others, and each generation of cases was two to three weeks apart -- while the time from catching it to showing a rash was ten to fourteen days. The ring closes first. You do not need immunity everywhere, only where the virus is. It was not always gentle: food was withheld, and teams arrived with police. And it worked because of what smallpox is -- only a person with a visible rash could pass it on, there was no animal reservoir, and almost no quiet cases walking around. Take any of that away and the ring is drawn around the wrong people." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=108.0, VOHASH="964d5cb3c948";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.104,w:["How", "do", "you", "wipe", "out", "a", "disease?"],t:[0.81, 0.95, 1.05, 1.24, 1.4, 1.54, 1.6]},
  {b:'TARGET',a:3.954,z:8.381,w:["The", "plan", "was", "everyone.", "Eighty", "out", "of", "every", "hundred,", "in", "every", "country."],t:[3.954, 4.184, 4.584, 4.724, 5.329, 5.934, 6.204, 6.284, 6.779, 7.274, 7.604, 7.814]},
  {b:'TARGET',a:9.131,z:13.567,w:["Nobody", "could", "say", "why", "eighty.", "It", "was", "what", "a", "good", "campaign", "was", "thought", "to", "manage."],t:[9.131, 9.671, 10.181, 10.391, 10.941, 11.491, 11.601, 11.801, 11.971, 12.021, 12.231, 12.661, 12.821, 13.191, 13.281]},
  {b:'ARMS',a:15.417,z:20.49,w:["The", "real", "number", "was", "lower.", "Vaccine", "died", "in", "the", "heat,", "and", "the", "easy", "arms", "were", "done", "twice."],t:[15.427, 15.617, 15.877, 16.277, 16.477, 16.967, 17.447, 17.697, 17.887, 18.557, 18.577, 18.787, 18.997, 19.277, 19.547, 20.107, 20.127]},
  {b:'CASES',a:22.34,z:26.203,w:["So", "the", "teams", "stopped", "counting", "arms", "and", "went", "looking", "for", "cases", "instead."],t:[22.4, 22.49, 22.71, 23.13, 23.6, 24.19, 24.52, 24.69, 24.92, 25.33, 25.5, 25.79]},
  {b:'CASES',a:26.953,z:31.507,w:["Find", "one.", "Vaccinate", "the", "house,", "then", "the", "neighbours,", "then", "the", "ring", "outside", "them."],t:[26.983, 27.353, 27.893, 28.593, 28.823, 29.353, 29.593, 29.973, 30.353, 30.573, 30.723, 31.253, 31.343]},
  {b:'CLUSTER',a:33.357,z:36.027,w:["It", "works", "because", "this", "never", "spread", "evenly."],t:[33.357, 33.477, 33.837, 34.297, 34.567, 34.907, 35.467]},
  {b:'CLUSTER',a:36.777,z:41.244,w:["It", "needed", "face", "to", "face", "contact.", "Markets", "and", "schools", "were", "not", "where", "it", "went."],t:[36.777, 36.967, 37.547, 38.067, 38.137, 38.537, 39.257, 39.717, 39.827, 40.327, 40.547, 40.627, 40.897, 40.987]},
  {b:'BRANCH',a:43.094,z:45.923,w:["One", "case", "rarely", "gave", "it", "to", "as", "many", "as", "five."],t:[43.094, 43.374, 43.674, 44.174, 44.504, 44.664, 44.824, 44.984, 45.314, 45.534]},
  {b:'BRANCH',a:46.673,z:49.734,w:["And", "each", "step", "of", "the", "chain", "took", "two", "or", "three", "weeks."],t:[46.673, 46.933, 47.203, 47.503, 47.653, 48.053, 48.313, 48.563, 48.833, 48.943, 49.323]},
  {b:'RACE',a:51.584,z:56.5,w:["Catching", "it", "to", "showing", "it", "was", "ten", "to", "fourteen", "days.", "The", "ring", "closes", "first."],t:[51.914, 52.464, 52.594, 52.854, 53.204, 53.414, 53.679, 53.944, 54.394, 54.844, 54.884, 55.154, 55.514, 56.144]},
  {b:'RACE',a:57.25,z:61.078,w:["Someone", "already", "exposed", "could", "still", "be", "vaccinated,", "and", "might", "be", "spared."],t:[57.33, 57.71, 58.17, 58.64, 58.9, 59.05, 59.23, 60.17, 60.35, 60.64, 60.76]},
  {b:'ONLY',a:62.928,z:66.754,w:["You", "do", "not", "need", "immunity", "everywhere.", "Only", "where", "the", "virus", "is."],t:[62.928, 63.168, 63.328, 63.568, 63.898, 64.548, 65.528, 65.778, 66.088, 66.278, 66.588]},
  {b:'ONLY',a:67.504,z:72.194,w:["It", "was", "not", "always", "gentle.", "Food", "was", "withheld,", "and", "teams", "arrived", "with", "police."],t:[67.504, 67.654, 67.884, 68.114, 68.544, 69.304, 69.604, 69.884, 70.704, 70.864, 71.104, 71.494, 71.654]},
  {b:'RASH',a:74.044,z:76.159,w:["This", "worked", "because", "of", "what", "smallpox", "is."],t:[74.044, 74.284, 74.674, 75.064, 75.184, 75.454, 75.894]},
  {b:'RASH',a:76.909,z:80.84,w:["Nothing", "else", "carried", "it.", "No", "animal,", "no", "quiet", "case", "walking", "around."],t:[76.909, 77.309, 77.549, 78.089, 78.239, 78.399, 79.109, 79.289, 79.839, 80.129, 80.439]},
  {b:'RASH',a:81.59,z:85.883,w:["Take", "any", "of", "that", "away", "and", "the", "ring", "is", "drawn", "around", "the", "wrong", "people."],t:[81.65, 81.93, 82.17, 82.33, 82.66, 83.06, 83.31, 83.59, 83.98, 84.19, 84.83, 85.13, 85.27, 85.52]},
  {b:'LAST',a:87.733,z:93.264,w:["The", "last", "natural", "case", "was", "a", "hospital", "cook", "in", "Somalia,", "in", "October", "nineteen", "seventy", "seven."],t:[87.753, 87.933, 88.203, 88.673, 88.983, 89.143, 89.203, 89.793, 90.253, 90.533, 91.533, 91.613, 92.103, 92.594, 93.084]},
  {b:'LAST',a:94.014,z:98.783,w:["Ten", "months", "later", "a", "laboratory", "in", "England", "infected", "a", "photographer,", "and", "she", "died."],t:[94.014, 94.274, 94.534, 94.854, 94.924, 95.674, 95.824, 96.334, 96.984, 97.064, 98.214, 98.384, 98.554]},
  {b:'END',a:100.633,z:103.422,w:["Declared", "gone", "from", "the", "world", "in", "May,", "nineteen", "eighty."],t:[100.643, 101.103, 101.343, 101.583, 101.763, 102.063, 102.173, 102.708, 103.242]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.104},
  TARGET:{sc:3.55,a:3.954,z:13.567},
  ARMS:{sc:15.02,a:15.417,z:20.49},
  CASES:{sc:21.94,a:22.34,z:31.507},
  CLUSTER:{sc:32.96,a:33.357,z:41.244},
  BRANCH:{sc:42.69,a:43.094,z:49.734},
  RACE:{sc:51.18,a:51.584,z:61.078},
  ONLY:{sc:62.53,a:62.928,z:72.194},
  RASH:{sc:73.64,a:74.044,z:85.883},
  LAST:{sc:87.33,a:87.733,z:98.783},
  END:{sc:100.23,a:100.633,z:103.422},
};
const SENT={
  HOOK:[0],
  TARGET:[1,2],
  ARMS:[3],
  CASES:[4,5],
  CLUSTER:[6,7],
  BRANCH:[8,9],
  RACE:[10,11],
  ONLY:[12,13],
  RASH:[14,15,16],
  LAST:[17,18],
  END:[19],
};
/* ===== #069 ring -- THE ONE DIAGRAM =================================
   ONE POPULATION, DRAWN ONCE. A grid of squares fills toward a coverage
   target and drains back; the SAME squares then pull apart into a map,
   and everything after that happens on it -- rings light inside it, a
   contact chain is drawn across it, one square is magnified into a
   figure, and at the end it is extinguished dot by dot.

   The grid and the map are the same array, lerped. Nothing is cut. */

/* --- what the sources say, and nothing else -------------------------- */
const TARGET_PCT=80;        // Ch.10: "expected to reach at least 80%"
const INC_LO=10, INC_HI=14; // Ch.4: incubation "usually 10-14 days"
const GEN_LO=2,  GEN_HI=3;  // Ch.4: "2-3 weeks between each generation"
const R_MAX=5;              // Ch.4: "rarely infected as many as 5"
const LAST_Y=1977, LAST_M=10, LAST_D=26;   // Merca, 26 October 1977
const PARK_Y=1978, PARK_M=8,  PARK_D=27;   // Birmingham, confirmed 27 Aug
const DECL='MAY 1980';                     // WHA33, 8 May 1980

/* --- the one comparison the piece draws, in days --------------------- */
const INC_MID=(INC_LO+INC_HI)/2;           // 12 days to show
const GEN_D_LO=GEN_LO*7, GEN_D_HI=GEN_HI*7;
const GEN_MID=(GEN_D_LO+GEN_D_HI)/2;       // 17.5 days to pass it on
const MARGIN=GEN_MID-INC_MID;              // 5.5 days of warning
const GAP_MONTHS=Math.round(((PARK_Y-LAST_Y)*12+(PARK_M-LAST_M))
                            +(PARK_D-LAST_D)/30);

(()=>{ const bad=[];
  /* THE WHOLE METHOD IS THIS INEQUALITY. If showing a rash did not
     happen before the next generation of cases, there would be no
     window to close a ring in and the piece would be false. */
  if(!(INC_HI<=GEN_D_LO))
    bad.push('the rash can show as late as '+INC_HI+' days but the next '
             +'generation starts at '+GEN_D_LO+': there is no window');
  if(!(MARGIN>4&&MARGIN<8))
    bad.push('the typical warning is '+MARGIN.toFixed(1)+' days, which is '
             +'not the "about a fortnight to close the ring" the gate claims');
  /* and the two dots really are ten months apart */
  if(GAP_MONTHS!==10)
    bad.push('the two last cases are '+GAP_MONTHS+' months apart, not ten');
  if(!(TARGET_PCT===80&&R_MAX===5))
    bad.push('the sourced figures have been edited');
  if(bad.length) console.error('RING: '+bad.join('  '));
})();

/* ===== geometry ====================================================== */
const Q=(()=>{
  const cx=Math.round((IL+IR)/2), head=IT+4;
  const grid={cols:18, rows:21, px:16, sq:11, x0:cx-18*16/2+3, y0:156};
  const map={cx:cx, cy:320, rx:150, ry:148};
  const clock={cx:338, cy:150, r:34};
  const fig={cx:118, cy:286, s:10};            // the magnified figure
  const win={x0:76, x1:356, y:490, h:14};      // the infectious window
  const zoo={y:402, x0:96, n:4, px:66};        // no animal reservoir
  const tick={x0:96, x1:352, y:530};           // the day ruler, RACE
  return {cx, head, grid, map, clock, fig, win, zoo, tick,
          open:{cx:cx, cy:400, ground:470}};
})();
const GN=Q.grid.cols*Q.grid.rows;              // 378 people, drawn once
const RND=H.rng(1977);
const JIT=Array.from({length:GN*3},()=>RND());
const dimc=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* ===== THE POPULATION ================================================
   Built once: where each person sits in the grid, where the same person
   sits on an evenly settled map, and where they sit once the map has
   been allowed to clump. Three positions, one array, lerped between --
   which is what makes the map the grid and not a second picture. */
const POP=(()=>{
  const G=Q.grid, M=Q.map, A=[];
  /* seven lobes make a country-shaped cloud without rejection sampling,
     which yields almost nothing under overlapping exclusion zones and
     fails silently (METHOD, "count what the generator produced"). */
  const LOBE=[[-0.10,-0.62,0.48,0.26],[-0.52,-0.26,0.38,0.30],[0.30,-0.34,0.50,0.30],
              [-0.22,0.06,0.56,0.30],[0.44,0.10,0.42,0.28],[-0.46,0.44,0.40,0.26],
              [0.14,0.52,0.56,0.28],[0.52,0.62,0.30,0.20]];
  const CLUST=[[-0.62,-0.46],[0.40,-0.62],[-0.18,-0.04],[0.60,0.16],
               [-0.52,0.62],[0.24,0.70]];
  for(let i=0;i<GN;i++){
    const c=i%G.cols, r=(i/G.cols)|0;
    const a=JIT[i*3], b=JIT[i*3+1], d=JIT[i*3+2];
    const L=LOBE[i%LOBE.length];
    const th=a*Math.PI*2, rr=Math.sqrt(b);
    const K=CLUST[(i*7)%CLUST.length];
    A.push({
      gx:G.x0+c*G.px, gy:G.y0+r*G.px,                 // in the grid
      mx:Math.round(M.cx+(L[0]+Math.cos(th)*rr*L[2])*M.rx),
      my:Math.round(M.cy+(L[1]+Math.sin(th)*rr*L[3])*M.ry),
      kx:Math.round(M.cx+(K[0]+(a-0.5)*0.22)*M.rx),   // once it clumps
      ky:Math.round(M.cy+(K[1]+(b-0.5)*0.22)*M.ry),
      j:d, cl:(i*7)%CLUST.length });
  }
  return A;
})();
/* the order the squares fill in: scattered, but the same every run */
const ORDER=(()=>{ const o=POP.map((_,i)=>i), r=H.rng(80);
  for(let i=o.length-1;i>0;i--){ const k=(r()*(i+1))|0; const t=o[i];o[i]=o[k];o[k]=t; }
  return o; })();
const RANK=(()=>{ const r=new Array(GN); ORDER.forEach((i,k)=>r[i]=k); return r; })();
/* the easily-reached arms: one corner of the grid, done twice */
const EASY=ORDER.filter(i=>(i%Q.grid.cols)<5&&((i/Q.grid.cols)|0)>13).slice(0,34);
/* who is a case. Cluster 2 carries the chain, so its cases come first */
const CASES=(()=>{ const c=[]; for(let k=0;k<POP.length&&c.length<11;k++){
  const i=ORDER[k]; if(POP[i].cl%2===0) c.push(i); } return c; })();
/* FOUR PEOPLE SPREAD ACROSS ONE CLUSTER. Picked by nearest-ky they came
   out nearly collinear and the three links drew as one red bar. */
const CHAIN=(()=>{
  const c=POP.map((p,i)=>({p,i})).filter(o=>o.p.cl===2)
    .sort((a,b)=>(a.p.kx+a.p.ky)-(b.p.kx+b.p.ky)).map(o=>o.i);
  const n=c.length;
  return [c[0],c[Math.round(n*0.36)],c[Math.round(n*0.68)],c[n-1]];
})();

/* ===== drawing primitives ============================================ */
const person=(x,y,s,col)=>{                    // a 5x9 pictogram at s=1
  rect(x+s,y,s*3,s*2,col);                     // head
  rect(x+s*2,y+s*2,s,s,col);                   // neck -- or it floats
  rect(x,y+s*3,s*5,s*3,col);                   // shoulders
  rect(x+s,y+s*6,s,s*3,col); rect(x+s*3,y+s*6,s,s*3,col);    // legs
};
const ringArc=(cx,cy,r,col,th)=>{              // a ring, drawn in pixels
  const n=Math.max(16,Math.round(r*1.1)), pts=[];
  for(let i=0;i<=n;i++){ const a=i/n*Math.PI*2;
    pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); }
  linePix(pts,col,th||2);
};
const burn=(x,y,m,seed,k)=>{                   // a case dot, never static
  const f=0.62+0.38*Math.abs(Math.sin(m*3.1+seed*1.7));
  rect(x-2,y-2,5,5,H.rgba(H.mix(P.red,P.ink,0.55-0.45*f),k===undefined?1:k));
  rect(x-1,y-1,3,3,H.rgba(P.red,(k===undefined?1:k)*f));
};

/* ===== THE GRID ======================================================
   HOOK, TARGET and ARMS. o.fill is how much of the population has been
   reached, o.line is where the target sits, o.drain pulls it back and
   o.twice re-ticks the arms that were easy to reach. ================= */
function popGrid(m,o){
  const G=Q.grid, W=G.cols*G.px-(G.px-G.sq), Hh=G.rows*G.px-(G.px-G.sq);
  if(GBOX)GBOX.push({x:G.x0,y:G.y0,w:W,h:Hh,k:'popgrid'});
  const fill=H.clamp(o.fill||0), drain=H.clamp(o.drain||0);
  const reach=Math.round(GN*fill*(1-drain*0.42));
  const done={};
  for(let k=0;k<reach;k++) done[ORDER[k]]=1;
  for(let i=0;i<GN;i++){
    const p=POP[i], on=done[i];
    rect(p.gx,p.gy,G.sq,G.sq,
         H.rgba(on?H.mix(P.cyan,P.ink,0.18):H.mix(P.bone,P.ink,0.80)));
  }
  /* the arms that were easy to reach, ticked a second time: a mark ON a
     square that was already counted, which is exactly the double count */
  if(o.twice>0.01){
    const n=Math.round(EASY.length*H.clamp(o.twice));
    for(let k=0;k<n;k++){ const p=POP[EASY[k]];
      const f=0.5+0.5*Math.sin(m*4.2+k);
      rect(p.gx+2,p.gy+2,G.sq-4,G.sq-4,H.rgba(H.mix(P.gold,P.ink,0.20),f));
    }
  }
  /* the target. It is a line across the population, and in row 3 it
     slides, because WHO's own history says the figure had no criterion
     behind it. No curve and no threshold may be drawn on this grid. */
  if(o.line>0.01){
    const slide=o.slide?Math.sin(m*0.62)*0.11:0;
    const frac=H.clamp(TARGET_PCT/100+slide);
    const y=Math.round(G.y0+Hh-Hh*frac);
    const col=H.rgba(H.mix(P.gold,P.ink,0.14),H.clamp(o.line));
    for(let x=G.x0-10;x<G.x0+W+10;x+=8) rect(x,y,5,2,col);
    /* THE TARGET IS NAMED IN THE GUTTER, not on its own line. Hung at
       the line's right end it ran off the panel AND the dashes were
       drawn through it, which is two faults in one label. */
    px('TARGET '+Math.round(frac*100)+'%',G.x0+W,G.y0+Hh+12,14,col,
       'right','"Silkscreen"');
  }
  if(o.reached) px(Math.round(reach/GN*100)+'% REACHED',G.x0,G.y0+Hh+12,14,
                   dimc(0.30),null,'"Silkscreen"');
}

/* ===== THE MAP =======================================================
   The same squares, moved. o.k is the morph (0 grid, 1 map), o.clump
   pulls them into clusters, o.dim fades the untouched population, and
   o.ring/o.ring2 grow the two rings around every live case. ========= */
function caseMap(m,o){
  const G=Q.grid, M=Q.map, k=H.clamp(o.k||0), cl=H.clamp(o.clump||0);
  const e=H.ease.inOut(k), dim=H.clamp(o.dim||0);
  /* THE BOX IS WHAT WAS DRAWN. Registering the map's own extent made
     every label on an EMPTY map overlap it -- in LAST and END the dots
     have gone out one by one and there is nothing there to sit on. */
  let bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9;
  const live=o.live||CASES;
  const R1=(o.ring||0)*44, R2=(o.ring2||0)*78;
  /* ONLY THE RINGS THAT ARE DRAWN MAKE ANYBODY IMMUNE. Marking the
     neighbours of all eleven cases while drawing one ring turned half
     the map cyan with nothing on screen to account for it. */
  const ringed=o.oneRing?live.slice(0,1):live;
  const immune=(x,y)=>{                         // inside any lit ring
    for(const c of ringed){ const p=POP[c];
      const px_=H.lerp(p.gx+G.sq/2,H.lerp(p.mx,p.kx,cl),e);
      const py_=H.lerp(p.gy+G.sq/2,H.lerp(p.my,p.ky,cl),e);
      const d=Math.hypot(x-px_,y-py_);
      if(d<Math.max(R1,R2)) return 1; }
    return 0;
  };
  for(let i=0;i<GN;i++){
    const p=POP[i];
    const x=Math.round(H.lerp(p.gx+G.sq/2,H.lerp(p.mx,p.kx,cl),e));
    const y=Math.round(H.lerp(p.gy+G.sq/2,H.lerp(p.my,p.ky,cl),e));
    if(o.gone&&o.gone(i,x,y)) continue;
    const s=Math.round(H.lerp(G.sq,4,e));
    const im=(R1>1||R2>1)&&immune(x,y);
    const base=im?H.mix(P.cyan,P.ink,0.26):H.mix(P.bone,P.ink,0.50+dim*0.34);
    rect(x-s/2,y-s/2,s,s,H.rgba(base,im?1:1-dim*0.62));
    if(x<bx0)bx0=x; if(x>bx1)bx1=x; if(y<by0)by0=y; if(y>by1)by1=y;
  }
  if(GBOX&&bx1>bx0) GBOX.push({x:bx0-3,y:by0-3,w:bx1-bx0+6,h:by1-by0+6,k:'casemap'});
  if(o.cases>0.01){
    live.forEach((c,j)=>{ const p=POP[c];
      const x=Math.round(H.lerp(p.gx+G.sq/2,H.lerp(p.mx,p.kx,cl),e));
      const y=Math.round(H.lerp(p.gy+G.sq/2,H.lerp(p.my,p.ky,cl),e));
      burn(x,y,m,j,H.clamp(o.cases));
    });
  }
  /* the rings, GROWN. A ring that appears instead of growing is the
     rule-2 snap this beat exists to avoid. */
  if(R1>1||R2>1){
    ringed.forEach(c=>{ const p=POP[c];
      const x=Math.round(H.lerp(p.gx+G.sq/2,H.lerp(p.mx,p.kx,cl),e));
      const y=Math.round(H.lerp(p.gy+G.sq/2,H.lerp(p.my,p.ky,cl),e));
      const br=0.84+0.16*Math.sin(m*1.6+c);
      if(R1>1) ringArc(x,y,R1,H.rgba(H.mix(P.cyan,P.ink,0.18),br),2);
      if(R2>1) ringArc(x,y,R2,H.rgba(H.mix(P.cyan,P.ink,0.46),br*0.8),2);
    });
  }
}

/* ===== THE CHAIN =====================================================
   Drawn ON the population, between four people who are already on the
   map, so it is the same chain BRANCH counts and RACE beats. o.n is how
   far it has got, in links; a half link draws half an arrow. ======== */
function chainOn(m,o){
  const G=Q.grid, M=Q.map, cl=H.clamp(o.clump===undefined?1:o.clump);
  const at=(i)=>{ const p=POP[i];
    return [Math.round(H.lerp(p.mx,p.kx,cl)),Math.round(H.lerp(p.my,p.ky,cl))]; };
  const n=o.n||0;
  for(let s=0;s<CHAIN.length-1;s++){
    const f=H.clamp(n-s); if(f<=0) break;
    const a=at(CHAIN[s]), b=at(CHAIN[s+1]);
    const col=H.rgba(H.mix(P.red,P.ink,0.22),0.9);
    linePix([a,[Math.round(H.lerp(a[0],b[0],f)),Math.round(H.lerp(a[1],b[1],f))]],col,2);
    rect(a[0]-2,a[1]-2,5,5,col);
    if(f>0.92){ const p=at(CHAIN[s+1]); rect(p[0]-2,p[1]-2,5,5,col); }
  }
  /* the market: a knot of people who move all the time and never pass
     it on. A crowd that mills and transmits nothing IS the sentence. */
  if(o.market>0.01){
    const a=H.clamp(o.market);
    for(let i=0;i<GN;i++){ const p=POP[i]; if(p.cl!==4) continue;
      const x=Math.round(H.lerp(p.mx,p.kx,cl)+Math.sin(m*2.3+p.j*9)*2.2);
      const y=Math.round(H.lerp(p.my,p.ky,cl)+Math.cos(m*1.9+p.j*7)*2.2);
      rect(x-1,y-1,3,3,H.rgba(H.mix(P.bone,P.ink,0.40),a));
    }
    /* named under the crowd it names, not under the whole map */
    const mk=POP.find(q=>q.cl===4);
    const lab='MARKET: NOTHING PASSES', hw=glyph(lab,14,'"Silkscreen"').w/2+2;
    px(lab,Math.round(Math.max(IL+hw,Math.min(IR-hw,mk.kx))),
       Math.min(IB-30,mk.ky+34),14,
       H.rgba(H.mix(P.bone,P.ink,0.34),a),'center','"Silkscreen"');
  }
}

/* ===== THE BRANCHES, COUNTED =========================================
   One figure, the branches off it drawn one at a time and counted, and
   the clock that will not let the next one start. =================== */
function branches(m,o){
  const cx=150, cy=300, n=H.clamp(o.n||0,0,R_MAX);
  person(cx-20,cy-18,4,H.rgba(H.mix(P.red,P.ink,0.18)));
  const ANG=[-0.95,-0.15,0.68,1.45,2.1];
  for(let i=0;i<R_MAX;i++){
    const f=H.clamp(n-i); if(f<=0) break;
    const a=ANG[i], L=96;
    const bx=cx+Math.cos(a)*L, by=cy+Math.sin(a)*L;
    const col=H.rgba(H.mix(P.red,P.ink,0.30),0.92);
    linePix([[cx+8,cy],[cx+8+(bx-cx-8)*f,cy+(by-cy)*f]],col,2);
    if(f>0.9){ person(Math.round(bx),Math.round(by)-16,3,
                      H.rgba(H.mix(P.bone,P.ink,0.34)));
      /* the figure is 5s wide; at +14 the digit was drawn on its arm */
      px(String(i+1),Math.round(bx)+22,Math.round(by)-8,14,
         dimc(0.26),null,'"Silkscreen"'); }
  }
  px('RARELY AS MANY AS '+R_MAX,78,cy+118,14,dimc(0.30),null,'"Silkscreen"');
}
function clockFace(m,o){
  const C=Q.clock, k=H.clamp(o.k||0);
  if(k<=0.01) return;
  if(GBOX)GBOX.push({x:C.cx-C.r-2,y:C.cy-C.r-2,w:C.r*2+4,h:C.r*2+4,k:'clock'});
  ringArc(C.cx,C.cy,C.r,dimc(0.40),2);
  const turns=o.turns===undefined?m*0.5:o.turns;
  const a=-Math.PI/2+turns*Math.PI*2;
  linePix([[C.cx,C.cy],[C.cx+Math.cos(a)*(C.r-7),C.cy+Math.sin(a)*(C.r-7)]],
          H.rgba(H.mix(P.gold,P.ink,0.14)),2);
  rect(C.cx-2,C.cy-2,4,4,dimc(0.22));
  px(GEN_LO+'-'+GEN_HI+' WEEKS',C.cx,C.cy+C.r+10,14,dimc(0.30),'center','"Silkscreen"');
}

/* ===== THE RACE ======================================================
   The ruler is in DAYS, and both sourced intervals are marked on it:
   the rash shows between 10 and 14, the next generation starts between
   14 and 21. The ring closes inside the gap or the method is dead. == */
function dayRuler(m,o){
  const R=Q.tick, span=24, k=H.clamp(o.k||0);
  const X=(d)=>Math.round(R.x0+(R.x1-R.x0)*d/span);
  rect(R.x0,R.y,R.x1-R.x0,2,dimc(0.44));
  for(let d=0;d<=span;d+=7){ rect(X(d),R.y-4,2,10,dimc(0.34));
    px(String(d),X(d),R.y+12,14,dimc(0.34),'center','"Silkscreen"'); }
  /* EACH BAR REGISTERS ITSELF, and its label is hung in the empty run
     of ruler to its left -- on the same row, never over the bar. */
  const bar=(a,b,y,col,lab)=>{
    const w=Math.round((X(b)-X(a))*k); if(w<1) return;
    rect(X(a),y,w,5,H.rgba(col,0.9));
    if(GBOX)GBOX.push({x:X(a),y:y,w:w,h:5,k:'bar'+a});
    if(k>0.72) px(lab,X(a)-8,y-5,14,H.rgba(col),'right','"Silkscreen"');
  };
  bar(INC_LO,INC_HI,R.y-18,H.mix(P.cyan,P.ink,0.12),'SHOWS '+INC_LO+'-'+INC_HI);
  bar(GEN_D_LO,GEN_D_HI,R.y-34,H.mix(P.red,P.ink,0.22),
      'PASSES ON '+GEN_D_LO+'-'+GEN_D_HI);
  px('DAYS',R.x1+4,R.y+6,14,dimc(0.34),null,'"Silkscreen"');
}

/* ===== ONE PERSON, MAGNIFIED =========================================
   The square that becomes a figure. The rash is what makes the method
   work: it is the only thing that can transmit, and it is visible. == */
function rashFigure(m,o){
  const F=Q.fig, k=H.clamp(o.k||0), rash=H.clamp(o.rash||0);
  if(k<=0.01) return;
  const s=Math.round(H.lerp(3,F.s,H.ease.out(k)));
  const x=F.cx-s*2, y=F.cy-s*4;
  if(GBOX)GBOX.push({x:x-6,y:y-6,w:s*5+12,h:s*9+12,k:'figure'});
  person(x,y,s,H.rgba(H.mix(P.bone,P.ink,0.34)));
  if(rash>0.01){
    const n=Math.round(26*rash);
    for(let i=0;i<n;i++){ const a=JIT[i*3], b=JIT[i*3+1];
      const onHead=i%3===0;
      const px_=onHead?x+s+Math.round(a*s*3):x+Math.round(a*s*5);
      const py_=onHead?y+Math.round(b*s*3):y+s*4+Math.round(b*s*3);
      rect(px_,py_,2,2,H.rgba(H.mix(P.red,P.ink,0.10)));
    }
  }
  /* the infectious window: lit only while the rash is showing, which
     is the property the whole strategy is standing on */
  const W=Q.win;
  if(GBOX)GBOX.push({x:W.x0,y:W.y,w:W.x1-W.x0,h:W.h,k:'window'});
  rect(W.x0,W.y,W.x1-W.x0,W.h,H.rgba(H.mix(P.bone,P.ink,0.84)));
  /* WIPING THE RASH OFF DOES NOT CLOSE THE WINDOW. The person is still
     infectious for exactly as long; what has gone is anyone's ability to
     see it, so the lit span stays and only its colour is taken away. */
  const hide=H.clamp(o.hide||0);
  const lit=Math.round((W.x1-W.x0)*0.46*Math.max(rash,hide));
  rect(W.x0+Math.round((W.x1-W.x0)*0.30),W.y,lit,W.h,
       H.rgba(H.mix(H.mix(P.red,P.ink,0.26),H.mix(P.bone,P.ink,0.80),hide)));
  px(hide>0.5?'STILL OPEN. NOBODY CAN SEE IT':'CAN PASS IT ON ONLY HERE',
     W.x0,W.y-20,14,hide>0.5?H.rgba(P.red,1):dimc(0.30),null,'"Silkscreen"');
  /* and nothing else carried it */
  if(o.zoo>0.01){
    const Z=Q.zoo, g=H.clamp(o.zoo);
    for(let i=0;i<Z.n;i++){
      const gone=H.clamp(g*Z.n-i);
      const col=H.rgba(H.mix(P.bone,P.ink,0.40+gone*0.46));
      const zx=Z.x0+i*Z.px;
      rect(zx,Z.y,16,9,col); rect(zx+13,Z.y-5,6,6,col);
      rect(zx+1,Z.y+9,3,5,col); rect(zx+11,Z.y+9,3,5,col);
      if(gone>0.8) linePix([[zx-3,Z.y+14],[zx+21,Z.y-8]],
                           H.rgba(H.mix(P.bone,P.ink,0.52)),2);
    }
    px('NO RESERVOIR',Q.zoo.x0,Q.zoo.y+22,14,dimc(0.30),null,'"Silkscreen"');
  }
}

/* ===== THE LAST TWO ==================================================
   The map clearing dot by dot, then one dot left burning, then a second
   far from it while the first cools over the ten months between. ==== */
function lastTwo(m,o){
  const M=Q.map, two=H.clamp(o.two||0);
  const A=[M.cx+86,M.cy+84], B=[M.cx-112,M.cy-104];
  /* THE TEN MONTHS ARE THE FIRST DOT COOLING, not a counter. A number
     ticking over is text, and text is not motion (BEATS.md). */
  const cool=H.clamp(o.cool||0);
  burn(A[0],A[1],m,1,Math.max(0.20,(1-two*0.70)*(1-cool)));
  if(two>0.01) burn(B[0],B[1],m,5,Math.max(0.20,two)*(1-cool*0.80));
  /* both labels live in the gutters above and below the population, and
     reach their dot with a leader: on the map they sat on the dots. */
  const LY=M.cy+M.ry+22, UY=M.cy-M.ry-26;
  /* a centred label whose dot is near the edge hangs off the panel, so
     each one is pulled back until it fits and keeps its leader */
  const fit=(str,x)=>{ const hw=glyph(str,14,'"Silkscreen"').w/2+2;
    return Math.round(Math.max(IL+hw,Math.min(IR-hw,x))); };
  const s1='MERCA, OCT '+LAST_Y, s2='BIRMINGHAM, AUG '+PARK_Y;
  linePix([[A[0],A[1]+6],[A[0],LY-4]],dimc(0.46),2);
  px(s1,fit(s1,A[0]),LY,14,dimc(0.24),'center','"Silkscreen"');
  const bOn=o.labels?1:H.clamp((two-0.35)/0.35);
  if(bOn>0.01){ const a=bOn;
    linePix([[B[0],B[1]-6],[B[0],UY+16]],H.rgba(H.mix(P.bone,P.ink,0.46),a),2);
    px(s2,fit(s2,B[0]),UY,14,H.rgba(H.mix(P.bone,P.ink,0.24),a),'center','"Silkscreen"');
  }
  if(o.empty>0.01) ringArc(M.cx,M.cy,Math.round(54+10*Math.sin(m*1.3)),
                           H.rgba(H.mix(P.cyan,P.ink,0.40),H.clamp(o.empty)),2);
}

/* ===== THE COLD OPEN =================================================
   The population, untouched. Nothing has happened to it yet. ======== */
function COLDOPEN(UU,gag){
  const k=UU.mp(0.30,VO[0].z+0.10);
  /* HALF PITCH. At the grid's own 16px the population was 336px tall and
     its top five rows were drawn behind the dialog, which owns the upper
     half of the desktop. At 8 it sits whole, under the card. */
  const G=Q.grid, n=Math.round(GN*H.ease.out(H.clamp(k)));
  const pp=8, sq=5;
  const x0=Q.open.cx-G.cols*pp/2, y0=Q.open.cy-G.rows*pp/2;
  const at=(i)=>[x0+(i%G.cols)*pp, y0+((i/G.cols)|0)*pp];
  for(let i=0;i<n;i++){ const a=at(ORDER[i]);
    rect(a[0],a[1],sq,sq,H.rgba(H.mix(P.bone,P.ink,0.56)));
  }
  /* the gag: one square lights, and a ring opens around it */
  if(gag>0.2){
    const g=H.clamp((gag-0.2)/0.8), a=at(CASES[0]);
    burn(a[0]+sq/2,a[1]+sq/2,UU.M,0,1);
    ringArc(a[0]+sq/2,a[1]+sq/2,Math.round(5+g*40),
            H.rgba(H.mix(P.cyan,P.ink,0.22),1-g*0.55),2);
  }
}

/* ===== the piece's declarations ====================================== */
const PARK=[368,596];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<=19;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice, and both times at something that is NOT there:
   row 2, the target line with nothing holding it up; row 16, the ring
   drawn around people who are no longer the right people. */
const ACTS=(()=>{
  const A=[];
  A.push({t0:+(VO[2].t[3]-0.25).toFixed(3), t1:+(VO[2].t[3]+1.20).toFixed(3),
          a:[Q.grid.x0-16, Q.grid.y0+40],
          b:[Q.grid.x0-16, Q.grid.y0+Q.grid.rows*Q.grid.px-40], r:PARK});
  A.push({t0:+(VO[16].t[7]-0.25).toFixed(3), t1:+(VO[16].t[7]+1.15).toFixed(3),
          a:[Q.map.cx-96, Q.map.cy-72],
          b:[Q.map.cx+88, Q.map.cy+64], r:PARK});
  return A;
})();

const CAPS=[['THE PLAN WAS EVERYONE.',1,3],
            [TARGET_PCT+'% IN EVERY COUNTRY.',1,8],
            ['NO CRITERION BEHIND IT.',2,4],
            ['THE REAL NUMBER WAS LOWER.',3,4],
            ['THE EASY ARMS, DONE TWICE.',3,13],
            ['COUNT CASES, NOT ARMS.',4,10],
            ['HOUSE, NEIGHBOURS, RING.',5,10],
            ['IT NEVER SPREAD EVENLY.',6,5],
            ['NOT MARKETS. NOT SCHOOLS.',7,8],
            ['RARELY AS MANY AS '+R_MAX+'.',8,8],
            [GEN_LO+'-'+GEN_HI+' WEEKS A GENERATION.',9,9],
            [INC_LO+'-'+INC_HI+' DAYS TO SHOW.',10,8],
            ['THE RING CLOSES FIRST.',10,12],
            ['EXPOSED IS NOT TOO LATE.',11,6],
            ['ONLY WHERE THE VIRUS IS.',12,9],
            ['AND NOT ALWAYS GENTLE.',13,7],
            ['A RASH YOU CAN SEE.',14,5],
            ['NO ANIMAL. NO QUIET CASE.',15,5],
            ['TAKE IT AWAY AND IT FAILS.',16,9],
            ['MERCA, OCTOBER '+LAST_Y+'.',17,11],
            ['AND BIRMINGHAM, TEN MONTHS ON.',18,9]];
const BOOSTS=[[1,3,1.52,0.38],[1,8,1.50,0.36],[2,4,1.54,0.40],
              [3,4,1.52,0.38],[3,13,1.58,0.44],[4,10,1.54,0.40],
              [5,10,1.56,0.42],[6,5,1.52,0.38],[7,8,1.54,0.40],
              [8,8,1.58,0.44],[9,9,1.56,0.42],[10,8,1.58,0.44],
              [10,12,1.56,0.42],[11,6,1.52,0.38],[12,9,1.54,0.40],
              [13,7,1.56,0.42],[14,5,1.52,0.38],[15,5,1.54,0.40],
              [16,9,1.58,0.44],[17,11,1.56,0.42],[18,9,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.TARGET.sc  ? 'NOT EVERYONE'
  : T<BEAT.ARMS.sc    ? TARGET_PCT+'% IN EVERY COUNTRY'
  : T<BEAT.CASES.sc   ? 'THE EASY ARMS, TWICE'
  : T<BEAT.CLUSTER.sc ? 'FIND A CASE'
  : T<BEAT.BRANCH.sc  ? 'IT CLUSTERS'
  : T<BEAT.RACE.sc    ? 'RARELY AS MANY AS '+R_MAX
  : T<BEAT.ONLY.sc    ? INC_LO+'-'+INC_HI+' DAYS TO SHOW'
  : T<BEAT.RASH.sc    ? 'ONLY WHERE IT IS'
  : T<BEAT.LAST.sc    ? 'A RASH YOU CAN SEE'
  : T<BEAT.END.sc     ? 'MERCA, THEN BIRMINGHAM'
  :                     DECL;
const WINNAME='ring';
const MUSIC=[64,[164.81,196.00,246.94,220.00,196.00,174.61,164.81,146.83]];
function SCORE_EVENTS(add,w){
  add(BEAT.TARGET.sc+0.2,'open');
  for(let i=0;i<14;i++) add(VO[1].t[4]+i*0.22,'blip',i%5);   // the grid fills
  add(w(2,4),'buzz',0);                                       // no criterion
  for(let i=0;i<10;i++) add(VO[3].t[5]+i*0.26,'click');       // draining back
  add(w(3,13),'tag',1);                                       // ticked twice
  add(BEAT.CASES.sc+0.3,'snap');                              // the map opens
  for(let i=0;i<3;i++) add(VO[5].t[4]+i*0.52,'draw');         // the rings grow
  add(w(6,5),'mos');                                          // it clumps
  for(let i=0;i<6;i++) add(VO[7].t[6]+i*0.20,'blip',i%4);     // the market
  for(let i=0;i<4;i++) add(VO[8].t[4]+i*0.40,'knock');        // the branches
  for(let i=0;i<8;i++) add(VO[9].t[4]+i*0.34,'click');        // the clock
  add(w(10,11),'zap',1);                                      // the ring shuts
  add(w(11,6),'tag',0);
  add(BEAT.ONLY.sc+0.2,'open');
  add(w(13,5),'buzz',1);                                      // not gentle
  for(let i=0;i<6;i++) add(VO[14].t[4]+i*0.24,'blip',i%3);    // the rash
  for(let i=0;i<4;i++) add(VO[15].t[4]+i*0.36,'crack');       // the animals
  add(w(16,9),'crumble');                                     // it escapes
  for(let i=0;i<8;i++) add(VO[17].t[4]+i*0.28,'snap');        // the map clears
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

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ TARGET -- the plan was coverage, and the number it
       was measured against would not hold still. ================== */
    if(T>=BEAT.TARGET.sc&&T<BEAT.ARMS.sc){
      HEAD(after(2,0)?'AND NOBODY COULD SAY WHY':'EIGHTY IN EVERY COUNTRY');
      popGrid(M,{fill:mp(BEAT.TARGET.sc+0.05,VO[2].t[14]),
                 line:T>=VO[1].t[4]?mp(VO[1].t[4],VO[1].t[8]):0,
                 slide:after(2,3),
                 reached:after(1,8)});
    }

    /* ============ ARMS -- it drains back: subpotent vaccine, and the
       same easily reached arms counted a second time. ============= */
    if(T>=BEAT.ARMS.sc&&T<BEAT.CASES.sc){
      HEAD(after(3,12)?'THE EASY ARMS, DONE TWICE':'THE REAL NUMBER WAS LOWER');
      popGrid(M,{fill:1, line:1, slide:false, reached:true,
                 drain:mp(VO[3].t[4],VO[3].t[9]),
                 twice:T>=VO[3].t[12]?mp(VO[3].t[12],VO[3].t[16]):0});
    }

    /* ============ CASES -- stop counting arms. The same squares pull
       apart into the country they live in, and a ring grows. ====== */
    if(T>=BEAT.CASES.sc&&T<BEAT.CLUSTER.sc){
      HEAD(after(5,0)?'HOUSE, NEIGHBOURS, THEN THE RING':'GO LOOKING FOR CASES');
      const k=mp(BEAT.CASES.sc+0.05,VO[4].t[11]);
      caseMap(M,{k:k, cases:T>=VO[4].t[8]?mp(VO[4].t[8],VO[5].t[1]):0,
                 oneRing:true,
                 ring :T>=VO[5].t[2]?mp(VO[5].t[2],VO[5].t[6]):0,
                 ring2:T>=VO[5].t[7]?mp(VO[5].t[7],VO[5].t[12]):0});
    }

    /* ============ CLUSTER -- why a ring is enough: it never spread
       evenly, and the crowd it did not spread in is drawn too. ==== */
    if(T>=BEAT.CLUSTER.sc&&T<BEAT.BRANCH.sc){
      HEAD(after(7,5)?'NOT MARKETS. NOT SCHOOLS.':'IT NEVER SPREAD EVENLY');
      caseMap(M,{k:1, cases:1, clump:mp(BEAT.CLUSTER.sc+0.05,VO[6].t[6])});
      if(after(7,0)) chainOn(M,{n:mp(VO[7].t[0],VO[7].t[5])*3,
                                market:T>=VO[7].t[6]?mp(VO[7].t[6],VO[7].t[9]):0});
    }

    /* ============ BRANCH -- one case, its branches counted out, and
       the clock that holds the next generation back. ============== */
    if(T>=BEAT.BRANCH.sc&&T<BEAT.RACE.sc){
      HEAD(after(9,0)?'AND EACH STEP TOOK WEEKS':'RARELY AS MANY AS '+R_MAX);
      branches(M,{n:mp(VO[8].t[2],VO[8].t[9])*R_MAX*0.62});
      clockFace(M,{k:T>=VO[9].t[0]?mp(VO[9].t[0],VO[9].t[4]):0,
                   turns:(M-BEAT.BRANCH.sc)*0.22});
    }

    /* ============ RACE -- the two sourced intervals, on one ruler,
       and the ring shutting inside the gap between them. ========== */
    if(T>=BEAT.RACE.sc&&T<BEAT.ONLY.sc){
      HEAD(after(11,0)?'EXPOSED IS NOT TOO LATE':'THE RING CLOSES FIRST');
      const shut=T>=VO[10].t[10]?mp(VO[10].t[10],VO[10].t[13]):0;
      caseMap(M,{k:1, cases:1, clump:1, oneRing:true,
                 ring:H.lerp(0.30,1,shut)});
      chainOn(M,{n:1+H.clamp(mp(VO[10].t[0],VO[10].t[9]))*1.4-shut*0.5});
      dayRuler(M,{k:mp(BEAT.RACE.sc+0.05,VO[10].t[9])});
      if(after(11,0)){
        const v=mp(VO[11].t[0],VO[11].t[9]);
        const p=POP[CHAIN[2]], x=Math.round(H.lerp(p.mx,p.kx,1)),
              y=Math.round(H.lerp(p.my,p.ky,1));
        ringArc(x,y,Math.round(16+10*v),H.rgba(H.mix(P.cyan,P.ink,0.14),v),2);
        px('VACCINATED AFTER EXPOSURE',Q.map.cx,Q.map.cy-Q.map.ry-14,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),v),'center','"Silkscreen"');
      }
    }

    /* ============ ONLY -- immunity only where the virus is, and what
       that cost the people inside the rings. ====================== */
    if(T>=BEAT.ONLY.sc&&T<BEAT.RASH.sc){
      HEAD(after(13,0)?'AND IT WAS NOT ALWAYS GENTLE':'ONLY WHERE THE VIRUS IS');
      /* FOUR RINGS, ONE EACH. Eleven cases with two rings apiece drew
         twenty-two overlapping circles and the beat read as scribble --
         and the sentence is that you need almost none of them. */
      caseMap(M,{k:1, cases:1, clump:1, ring:0.50, live:CASES.slice(0,4),
                 dim:mp(BEAT.ONLY.sc+0.05,VO[12].t[10])});
      if(after(13,0)){
        /* the ring tightens and the figure inside does NOT step away */
        const v=mp(VO[13].t[0],VO[13].t[12]);
        const p=POP[CASES[0]], x=p.kx, y=p.ky;
        ringArc(x,y,Math.round(H.lerp(48,24,H.ease.inOut(v))),
                H.rgba(H.mix(P.red,P.ink,0.14),0.95),2);
        person(x-5,y-9,2,H.rgba(H.mix(P.gold,P.ink,0.10)));
        px('FOOD WITHHELD',Q.map.cx,Q.map.cy+Q.map.ry+22,14,
           H.rgba(P.red,H.clamp(v*2)),'center','"Silkscreen"');
        if(v>0.52) px('AND TEAMS CAME WITH POLICE',Q.map.cx,Q.map.cy+Q.map.ry+40,14,
                      H.rgba(P.red,H.clamp((v-0.52)/0.3)),'center','"Silkscreen"');
      }
    }

    /* ============ RASH -- the four properties it all stands on, and
       what happens to the ring when one is taken away. ============ */
    if(T>=BEAT.RASH.sc&&T<BEAT.LAST.sc){
      HEAD(after(16,0)?'AROUND THE WRONG PEOPLE'
         : after(15,0)?'NOTHING ELSE CARRIED IT'
         :             'ONLY A RASH CAN PASS IT ON');
      const wipe=T>=VO[16].t[0]?mp(VO[16].t[0],VO[16].t[5]):0;
      rashFigure(M,{k:mp(BEAT.RASH.sc+0.05,VO[14].t[6]),
                    rash:(T>=VO[14].t[3]?mp(VO[14].t[3],VO[15].t[0]):0)*(1-wipe),
                    hide:wipe,
                    zoo:T>=VO[15].t[3]?mp(VO[15].t[3],VO[15].t[10]):0});
      if(wipe>0.02){
        /* with no rash to see, the chain is not traced and runs off */
        const y=Q.fig.cy-40, x0=Q.fig.cx+70;
        const f=H.clamp((wipe-0.1)/0.9);
        linePix([[x0,y],[Math.round(H.lerp(x0,IR+6,f)),y-26]],
                H.rgba(H.mix(P.red,P.ink,0.22),0.9),2);
        px('NOT TRACED',x0+6,y+8,14,
           H.rgba(H.mix(P.red,P.ink,0.30),f),null,'"Silkscreen"');
      }
    }

    /* ============ LAST -- the map goes out dot by dot, and then there
       are two dots on it, ten months apart. ======================= */
    if(T>=BEAT.LAST.sc&&T<BEAT.END.sc){
      HEAD(after(18,0)?'AND THEN ONE MORE':'THE LAST NATURAL CASE');
      /* THE PEOPLE STAY. Clearing the whole population left an empty
         panel with one red pixel in it; what goes out are the CASES. */
      const out=mp(BEAT.LAST.sc+0.05,VO[17].t[9]);
      caseMap(M,{k:1, clump:1, dim:0.55,
                 cases:1-out, live:CASES.filter((_,j)=>j/CASES.length>out)});
      lastTwo(M,{two:T>=VO[18].t[0]?mp(VO[18].t[0],VO[18].t[11]):0});
    }

    /* ============ END -- both dots cooling, and a ring around nobody. */
    if(T>=BEAT.END.sc){
      HEAD(DECL);
      caseMap(M,{k:1, cases:0, clump:1, dim:0.86});
      lastTwo(M,{two:1, labels:1, cool:mp(BEAT.END.sc+0.3,VO[19].t[8])*0.84,
                 empty:mp(BEAT.END.sc+0.4,VO[19].t[8])});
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
