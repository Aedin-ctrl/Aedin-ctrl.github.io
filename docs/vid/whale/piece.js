/* =====================================================================
   #098  whale  --  "how do you tell the age of a whale?"
   HOW WOULD YOU KNOW.  Myth: you count rings.

   THE SUBJECT IS ONE EYE IN SECTION and the width of one bar.  No
   ocean, no boat, no map, no body of a whale beyond the single body
   length that Table 1 records for the one animal.  The species is
   never named aloud; the end card names it.

   THE FAMOUS PAPER WAS NOT OPENED.  George, Bada, Zeh et al. 1999,
   Can. J. Zool. 77:571-580, is the citation behind every "211 year
   old whale" on the internet.  Semantic Scholar reports it CLOSED
   with the abstract elided; cdnsciencepub 403, core.ac.uk 403,
   openpolar bot-blocked, all tried 2026-12-14.  NOTHING IN THIS
   PIECE COMES FROM IT.  "211 +- 35" APPEARS NOWHERE, SPOKEN, TYPED
   OR DRAWN, and a live guard (SAY) shouts in the console if a string
   carrying 211, 177 or 245 ever reaches the screen.

   PRIMARY 1 -- Rosa, George, Zeh, Botta, Bada et al. (2004), IWC
   Scientific Committee paper SC/56/BRG6, hosted by the North Slope
   Borough Department of Wildlife Management.  Read 2026-12-14.
   It is a working paper, not journal-refereed; the source card says
   so.  Verbatim:
     "Teeth are not present, ear plugs do not appear to form and
      baleen aging is reliable only up to approximately eleven years
      of age due to wear at the distal ends of the baleen plates."
     "Ninety-eight eye globes (from 84 individual bowhead whales)"
     "five individuals exceeded 100 years of age; all of them were
      male"
     "Racemization rate (kAsp) was based on data from earlier studies
      of humans and fin whales"
     "Uncertainty in the kAsp rate is a major contributor to
      uncertainty, particularly in the older ages"
   TABLE 1, the three oldest rows, are the only ages on screen:
     95WW5  14.6 m  M  age 213  SE 36.5
     95B7              age 160  SE 28.4
     95B9              age 174  SE 30.5
   THE HERO NUMBER IS 213 WITH A STANDARD ERROR OF 36.5, not 211,
   and "standard error" is Table 1's own column head: it is never
   softened to "plus or minus" or widened to a confidence interval.
   The borrowed rate carried a relative standard error of
   0.39/2.35 = 16.6 per cent; 36.5/213 = 17.1 per cent.  THE ERROR ON
   THE AGE IS THE ERROR ON THE RATE, and the arithmetic is in the
   self-check.

   PRIMARY 2 -- Rosa, George, Zeh, Botta, Bada et al. (2013), Marine
   Mammal Science 29(3):424-445, open access, journal-refereed.  Read
   2026-12-14.  Gives the first bowhead-specific constant,
   kAsp = 0.000977 +- 0.000145, against the borrowed 0.001175, and
   says why, verbatim: the fin whale data "contained obvious
   outliers", were fitted by "ordinary least squares rather than a
   robust technique" and "probably obtained a negatively biased
   value"; and "Fin whale deep body temperature is 36.1 C ... while
   bowhead deep body temperature is 33.8 C ... Our bowhead kAsp ...
   is therefore, as expected, lower."
   ITS 42 ANIMALS ARE A DIFFERENT SAMPLE and do not contain the 1995
   whales.  The piece therefore states the direction of the RATE and
   makes no claim at all about which way any age moves.  The cloud
   slides both ways, with no arrowhead.

   PRIMARY 3 -- Campana, Finnsdottir & Sigurdsson (2024), Frontiers
   in Marine Science 11:1327752, open access.  Read 2026-12-14.
   Verbatim: earplug "ageing accuracy is completely unknown" and
   "there are no direct age assessments that confirm that earplug
   laminations provide an accurate measure of age"; bomb radiocarbon
   on three fin whales then aged them to within 1, 5 and 4 years.
   2024 is the date that makes row 12 true: the method the 1999 rate
   was calibrated against had never been checked against a known age.

   THE PICTURE DEVIATES FROM THE BEAT SHEET IN ONE PLACE, ON PURPOSE.
   BEATS.md asks for "a field of age against body length".  Table 1's
   body lengths were not extracted for the whole sample and only one
   is known here, so an age-against-length scatter would be forty
   invented coordinates.  The build draws a ONE-AXIS field instead:
   age up the side, the seventy-nine animals under a hundred years as
   a tally resting on the floor (a COUNT, which is sourced), and the
   five that exceeded a hundred as individual pins -- three at their
   real ages, two drawn as open range markers because the extract
   gives only that they passed a hundred.  Nothing on the field has a
   coordinate the source does not state.

   CUT -- claims that did not survive
   -----------------------------------------------------------------
     * THE 1879 BOMB-LANCE FRAGMENT.  George & Bockstoce 2008, Polar
       Biology, doi:10.1007/s00300-008-0407-2: link.springer.com 303s
       to an authorize endpoint, openpolar bot-blocked, 2026-12-14.
       No primary source for the patent date or the recovery was
       read, so the whole minimum-age leg is out of the script.
     * THE BOWHEAD GENOME (Keane et al. 2015) was not read and is not
       cited.  Adding an unopened source is borrowing authority.
     * "ABOUT TWENTY YEARS" FOR BALEEN.  The North Slope Borough's own
       web page says twenty; the peer-reviewed paper from the same
       people says eleven.  The piece says eleven and the caption may
       not say twenty.
     * "177 TO 245".  News coverage applying a rounded percentage to
       a number this package could not open.  Secondary twice over.
     * ANY CLAIM THAT THE 213 HAS BEEN CONFIRMED OR OVERTURNED.  The
       2013 paper revises the clock, not that animal's reading.
     * ANY DECAY CURVE.  #031 spent radiometric dating.  There the
       clock is trustworthy and the surprise is what it says; here
       the clock is the problem.  A half-life curve on screen would
       be re-running #031.
   ===================================================================== */
const PIECE={ no:98, slug:'whale', tags:['WILDLIFE','BIOLOGY'],
  strand:'HOW WOULD YOU KNOW',
  verbatim:[0],
  myth:"you count rings",
  title:"how do you tell the age of a whale",
  blurb:"This animal has no teeth, grows no earplug, and its baleen wears away in about eleven years, so the only clock left is the core of the lens of its eye. Count how many of its molecules have flipped to their mirror form and the answer comes back past two hundred years -- but the flipping rate was borrowed, and the oldest estimate carries a standard error of thirty six years that almost nobody repeats." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=96.2, VOHASH="57e04e1217b5";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.857,w:["How", "old", "is", "a", "whale", "nobody", "watched?"],t:[0.84, 1.0, 1.2, 1.39, 1.48, 1.72, 2.11]},
  {b:'NOCLOCK',a:4.707,z:8.921,w:["The", "usual", "clocks", "are", "all", "missing", "from", "this", "animal.", "It", "has", "no", "teeth."],t:[4.707, 4.927, 5.287, 5.827, 5.947, 6.167, 6.657, 6.967, 7.257, 7.947, 8.097, 8.327, 8.477]},
  {b:'NOCLOCK',a:9.671,z:14.331,w:["It", "grows", "no", "earplug,", "and", "its", "baleen", "wears", "away", "after", "about", "eleven", "years."],t:[9.671, 9.901, 10.491, 11.046, 11.601, 11.741, 11.881, 12.171, 12.431, 12.891, 13.231, 13.601, 13.971]},
  {b:'EYE',a:16.181,z:20.301,w:["What", "is", "left", "is", "the", "middle", "of", "the", "eye,", "which", "is", "finished", "before", "birth."],t:[16.181, 16.541, 17.081, 17.141, 17.261, 17.531, 18.061, 18.251, 18.821, 18.871, 19.101, 19.211, 19.781, 20.011]},
  {b:'EYE',a:21.051,z:24.466,w:["Nothing", "replaces", "it.", "Whatever", "is", "put", "there", "at", "the", "start", "stays", "there."],t:[21.051, 21.521, 22.191, 22.411, 22.851, 22.961, 23.101, 23.501, 23.661, 23.751, 23.931, 24.251]},
  {b:'FLIP',a:26.316,z:30.785,w:["The", "molecules", "in", "it", "are", "handed,", "and", "they", "slowly", "turn", "into", "their", "mirror", "image."],t:[26.316, 26.566, 27.316, 27.596, 27.636, 27.886, 28.416, 28.506, 28.636, 29.296, 29.596, 29.836, 30.136, 30.476]},
  {b:'FLIP',a:31.535,z:35.743,w:["Count", "how", "many", "have", "flipped", "and", "you", "have", "a", "clock,", "running", "since", "before", "it", "was", "born."],t:[31.535, 31.975, 32.165, 32.445, 33.095, 33.135, 33.295, 33.375, 33.535, 33.685, 34.435, 34.735, 34.945, 35.275, 35.335, 35.485]},
  {b:'READ',a:37.593,z:41.455,w:["Measure", "enough", "eyes", "and", "the", "answer", "comes", "back", "far", "past", "a", "century."],t:[37.593, 38.253, 38.713, 39.143, 39.263, 39.383, 39.663, 39.903, 40.363, 40.513, 40.773, 41.033]},
  {b:'READ',a:42.205,z:44.513,w:["One", "of", "them", "came", "back", "at", "over", "two", "hundred", "years."],t:[42.205, 42.395, 42.535, 42.785, 43.035, 43.335, 43.445, 43.705, 43.965, 44.225]},
  {b:'RATE',a:46.363,z:49.914,w:["But", "none", "of", "that", "is", "measured.", "The", "flipping", "rate", "has", "to", "be", "supplied."],t:[46.373, 46.563, 46.833, 46.963, 47.233, 47.363, 47.983, 48.173, 48.683, 48.933, 49.113, 49.383, 49.583]},
  {b:'RATE',a:50.664,z:56.53,w:["The", "first", "study", "borrowed", "one", "from", "people,", "and", "from", "a", "whale", "aged", "by", "counting", "layers", "in", "an", "earplug."],t:[50.664, 50.884, 51.254, 51.624, 52.214, 52.434, 52.744, 53.354, 53.484, 53.694, 53.744, 54.084, 54.514, 55.124, 55.444, 55.784, 55.944, 56.084]},
  {b:'RATE',a:57.28,z:60.964,w:["That", "counting", "method", "had", "still", "never", "been", "checked", "against", "a", "known", "age."],t:[57.28, 57.54, 57.98, 58.35, 58.52, 58.82, 59.2, 59.46, 59.91, 60.24, 60.32, 60.72]},
  {b:'ERROR',a:62.814,z:66.696,w:["So", "the", "error", "on", "the", "clock", "is", "the", "error", "on", "a", "number", "nobody", "measured", "here."],t:[62.874, 62.934, 63.124, 63.434, 63.554, 63.744, 64.094, 64.224, 64.424, 64.764, 64.944, 65.024, 65.574, 66.104, 66.454]},
  {b:'ERROR',a:67.446,z:71.347,w:["The", "oldest", "estimate", "carries", "a", "standard", "error", "of", "thirty", "six", "years."],t:[67.446, 67.646, 68.056, 68.626, 69.066, 69.146, 69.666, 70.046, 70.249, 70.453, 70.656]},
  {b:'ERROR',a:72.097,z:75.829,w:["The", "figure", "that", "gets", "repeated", "is", "the", "middle", "of", "that", "bar,", "with", "the", "bar", "cut", "off."],t:[72.097, 72.247, 72.547, 72.747, 72.947, 73.377, 73.577, 73.737, 74.057, 74.227, 74.567, 74.857, 75.032, 75.207, 75.437, 75.637]},
  {b:'TEMP',a:77.679,z:81.987,w:["And", "when", "the", "rate", "was", "finally", "measured", "on", "this", "whale", "itself,", "it", "came", "out", "slower."],t:[77.679, 77.859, 78.109, 78.479, 78.539, 78.869, 79.149, 79.669, 79.769, 79.949, 80.219, 81.089, 81.179, 81.359, 81.489]},
  {b:'END',a:83.837,z:86.931,w:["So", "the", "honest", "answer", "is", "a", "band,", "and", "the", "band", "is", "wide."],t:[83.887, 84.007, 84.267, 84.777, 85.287, 85.457, 85.537, 86.007, 86.147, 86.287, 86.467, 86.567]},
  {b:'END',a:87.681,z:91.58,w:["Well", "past", "a", "hundred.", "How", "far", "past", "is", "still", "the", "width", "of", "a", "bar."],t:[87.681, 87.951, 88.321, 88.691, 89.061, 89.451, 89.831, 90.431, 90.481, 90.771, 90.951, 91.231, 91.351, 91.421]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.857},
  NOCLOCK:{sc:4.31,a:4.707,z:14.331},
  EYE:{sc:15.78,a:16.181,z:24.466},
  FLIP:{sc:25.92,a:26.316,z:35.743},
  READ:{sc:37.19,a:37.593,z:44.513},
  RATE:{sc:45.96,a:46.363,z:60.964},
  ERROR:{sc:62.41,a:62.814,z:75.829},
  TEMP:{sc:77.28,a:77.679,z:81.987},
  END:{sc:83.44,a:83.837,z:91.58},
};
const SENT={
  HOOK:[0],
  NOCLOCK:[1,2],
  EYE:[3,4],
  FLIP:[5,6],
  READ:[7,8],
  RATE:[9,10,11],
  ERROR:[12,13,14],
  TEMP:[15],
  END:[16,17],
};
/* ===== every number, and where it came from =========================
   Rosa et al. 2004, IWC SC/56/BRG6 (North Slope Borough), Table 1 and
   text; Rosa et al. 2013, Mar. Mamm. Sci. 29(3):424-445; Campana,
   Finnsdottir & Sigurdsson 2024, Front. Mar. Sci. 11:1327752.
   All read 2026-12-14.  George et al. 1999 was NOT opened and nothing
   here comes from it.                                               */
const AGE_HI=213, SE_HI=36.5;              /* Table 1, animal 95WW5   */
const PINS=[[160,28.4],[174,30.5],[213,36.5]];  /* 95B7, 95B9, 95WW5  */
const LEN_HI=14.6;                         /* metres, the same animal */
const N_GLOBE=98, N_IND=84, N_OVER=5;      /* "98 eye globes (from 84
                                              individual bowhead
                                              whales)"; "five
                                              individuals exceeded 100
                                              years of age"           */
const N_UNDER=N_IND-N_OVER;
const BALEEN_YR=11;                        /* "approximately eleven"  */
const K_BORROW=0.001175, K_BOW=0.000977, K_BOW_SE=0.000145;
const RATE2K=2.35e-3, RATE2K_SE=0.39e-3;   /* the combined human+fin
                                              estimate the 1999 rate
                                              came from               */
const T_HUM=37.0, T_FIN=36.1, T_BOW=33.8;  /* deep body temperature C */
const VALID_YEAR=2024, VALID_N=3, VALID_OFF=[1,5,4];
const SRC04='ROSA ET AL. 2004, SC/56/BRG6';
const SRC13='ROSA ET AL. 2013, MAR MAMM SCI';
const SRC24='CAMPANA ET AL. 2024';

/* The closed 1999 paper gave the figure everyone repeats.  It was not
   read.  Nothing carrying it may reach the screen, so every drawn
   string goes through SAY.                                           */
const SAY=(s)=>{ if(/\b211\b|\b177\b|\b245\b|TWO HUNDRED AND ELEVEN/.test(s))
    console.error('#098: a figure from the unread paper on screen: '+s); return s; };

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* --- self-check ---------------------------------------------------- */
(()=>{ const bad=[];
  if(AGE_HI!==213||SE_HI!==36.5) bad.push('the hero row is not Table 1 row 95WW5');
  if(Math.abs(SE_HI/AGE_HI-0.171)>0.002) bad.push('the relative error on the age moved');
  if(Math.abs(RATE2K_SE/RATE2K-0.166)>0.002) bad.push('the relative error on the rate moved');
  if(Math.abs(SE_HI/AGE_HI-RATE2K_SE/RATE2K)>0.01)
    bad.push('the two relative errors no longer agree, which is the whole turn');
  if(!(K_BOW<K_BORROW)) bad.push('the measured rate is not below the borrowed one');
  if(!(T_HUM>T_FIN&&T_FIN>T_BOW)) bad.push('the three temperatures are out of order');
  if(BALEEN_YR!==11) bad.push('the baleen limit is not the peer-reviewed eleven');
  if(N_UNDER!==79||N_IND!==84||N_OVER!==5) bad.push('the counts do not add up to 84');
  if(!(N_GLOBE>N_IND)) bad.push('there were more globes than animals');
  for(const p of PINS) { const r=p[1]/p[0];
    if(r<0.16||r>0.18) bad.push('a pin carries a relative error outside 16-18 per cent'); }
  /* the END card's claim: all three bars overlap */
  for(let i=1;i<PINS.length;i++)
    if(!(PINS[i-1][0]+PINS[i-1][1] > PINS[i][0]-PINS[i][1]))
      bad.push('two bars that the end card overlaps do not overlap');
  if(!(AGE_HI-SE_HI>PINS[1][0])) bad.push('the hero bar reaches past the second pin');
  if(Math.abs(K_BOW_SE/K_BOW-0.148)>0.003) bad.push('the 2013 relative error moved');
  if(VALID_OFF.length!==VALID_N) bad.push('the validation is three whales');
  for(const s of ['OVER TWO HUNDRED YEARS','STANDARD ERROR '+SE_HI,
                  N_UNDER+' UNDER A HUNDRED', AGE_HI+' YEARS'])
    if(/\b211\b|\b177\b|\b245\b/.test(s)) bad.push('a drawn line carries the unread figure');
  if(bad.length) console.error('#098 self-check: '+bad.join(' | '));
})();

/* ===== primitives =================================================== */
function disc(cx,cy,r,col){ cx=Math.round(cx); cy=Math.round(cy);
  for(let dy=-r;dy<=r;dy++){ const hw=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy)));
    if(hw>0) rect(cx-hw,cy+dy,hw*2,1,col); } }
function ring(cx,cy,r,col,w){ const n=Math.max(16,Math.round(r*2.4)), p=[];
  for(let i=0;i<=n;i++){ const a=i/n*Math.PI*2;
    p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); }
  linePix(p,col,w||1); }
/* a filled ellipse with semi-axes a,b turned by rot -- scanline, not
   per-pixel, so the cold open can turn it every frame.               */
function lentil(cx,cy,a,b,rot,col){
  const c=Math.cos(rot), s=Math.sin(rot);
  const A=c*c/(a*a)+s*s/(b*b), E=1/(a*a)-1/(b*b), G=s*s/(a*a)+c*c/(b*b);
  const R=Math.ceil(Math.max(a,b));
  for(let dy=-R;dy<=R;dy++){
    const Bq=2*dy*c*s*E, Cq=dy*dy*G-1, d=Bq*Bq-4*A*Cq;
    if(d<0) continue;
    const q=Math.sqrt(d), x0=(-Bq-q)/(2*A), x1=(-Bq+q)/(2*A);
    const lo=Math.round(cx+x0), hi=Math.round(cx+x1);
    if(hi>lo) rect(lo,Math.round(cy+dy),hi-lo,1,col); }
}
function lentilRing(cx,cy,a,b,rot,col,w){
  const n=40, p=[], c=Math.cos(rot), s=Math.sin(rot);
  for(let i=0;i<=n;i++){ const th=i/n*Math.PI*2, ux=Math.cos(th)*a, uy=Math.sin(th)*b;
    p.push([cx+ux*c-uy*s, cy+ux*s+uy*c]); }
  linePix(p,col,w||1);
}
/* the one diagram: an eye in section.  k fades it in; rot turns it;
   peel 0..1 strips the lens shells; core highlights the nucleus.     */
function eyeSect(cx,cy,R,rot,k,o){
  o=o||{};
  const wall=H.rgba(H.mix(P.bone,P.ink,0.58),k);
  ring(cx,cy,R,wall,2);
  ring(cx,cy,Math.round(R*0.80),H.rgba(H.mix(P.bone,P.ink,0.74),k),1);
  /* the front of the eye, on the side the lens points at */
  const c=Math.cos(rot), s=Math.sin(rot);
  const fx=cx+c*R*0.78, fy=cy+s*R*0.78;
  if(o.cornea!==false){
    const p=[]; for(let i=-6;i<=6;i++){ const a=rot+i*0.10;
      p.push([cx+Math.cos(a)*R*1.03,cy+Math.sin(a)*R*1.03]); }
    linePix(p,H.rgba(H.mix(P.bone,P.ink,0.44),k),2); }
  const lx=cx+c*R*0.46, ly=cy+s*R*0.46;
  const peel=o.peel==null?0:H.clamp(o.peel);
  const shells=[[0.46,0.31,0.50],[0.36,0.24,0.58],[0.27,0.18,0.66]];
  for(let i=0;i<shells.length;i++){
    const u=H.clamp((peel-i*0.28)*3.0);          /* 1 = gone          */
    if(u>0.97) continue;
    const a=R*shells[i][0], b=R*shells[i][1];
    const off=u*R*1.15, dx=-s*off*(i%2?-1:1), dy=c*off*(i%2?-1:1);
    lentilRing(lx+dx,ly+dy,a,b,rot+Math.PI/2,
               H.rgba(H.mix(P.bone,P.ink,shells[i][2]),k*(1-u*0.80)),
               i===0?2:1);
  }
  const ca=R*0.185, cb=R*0.125;
  lentil(lx,ly,ca,cb,rot+Math.PI/2,
         H.rgba(H.mix(o.core?P.gold:P.bone,P.ink,o.core?0.16:0.40),k));
  if(o.optic!==false){
    const ox=cx-c*R, oy=cy-s*R;
    linePix([[ox,oy],[ox-c*R*0.55,oy-s*R*0.55]],H.rgba(H.mix(P.bone,P.ink,0.66),k),3); }
  return [lx,ly,ca,cb];
}
/* the three ageing structures, each drawn once ======================= */
function tooth(x,y,k,strike){
  const c=H.rgba(H.mix(P.bone,P.ink,0.56),k);
  rect(x,y,30,26,c); rect(x+2,y+26,10,30,c); rect(x+18,y+26,10,30,c);
  linePix([[x,y],[x+30,y],[x+30,y+26],[x,y+26],[x,y]],dim(0.78),1);
  for(let i=0;i<4;i++) rect(x+3,y+5+i*5,24,1,H.rgba(H.mix(P.bone,P.ink,0.74),k));
  if(strike>0.02) linePix([[x-4,y+58],[x-4+Math.round(42*H.clamp(strike)),y-4]],
                          H.rgba(H.mix(P.red,P.ink,0.20),k),3);
}
function earplug(x,y,k,layers,strike,sc){
  const c=H.rgba(H.mix(P.bone,P.ink,0.56),k);
  const Hh=Math.round(56*(sc||1)), W0=Math.round(30*(sc||1));
  for(let i=0;i<Hh;i++){ const w=Math.round(W0-i*0.40);
    rect(x+Math.round(W0/2-w/2),y+i,w,1,c); }
  if(layers>0){ const n=Math.min(14,Math.round(layers*14));
    for(let i=0;i<n;i++){ const yy=y+4+Math.round(i*3.6), w=Math.round(W0-3-(yy-y)*0.40);
      if(w>2) rect(x+Math.round(W0/2-w/2),yy,w,1,
           H.rgba(H.mix(i%2?P.gold:P.ink,P.bone,i%2?0.16:0.10),k)); } }
  if(strike>0.02) linePix([[x-4,y+58],[x-4+Math.round(42*H.clamp(strike)),y-4]],
                          H.rgba(H.mix(P.red,P.ink,0.20),k),3);
}
function baleen(x,y,k,wear){
  const c=H.rgba(H.mix(P.bone,P.ink,0.56),k);
  const hgt=Math.round(56*(1-0.62*H.clamp(wear)));
  rect(x+4,y,22,hgt,c);
  linePix([[x+4,y],[x+26,y],[x+26,y+hgt],[x+4,y+hgt],[x+4,y]],dim(0.78),1);
  for(let i=0;i<7;i++) rect(x+6+i*3,y+2,1,hgt-4,H.rgba(H.mix(P.bone,P.ink,0.74),k));
  for(let i=0;i<7;i++){ const fl=Math.round(18*(1-H.clamp(wear*1.2)));
    if(fl>0) rect(x+6+i*3,y+hgt,1,fl,H.rgba(H.mix(P.bone,P.ink,0.70),k)); }
}
/* one handed molecule, and its mirror ================================ */
function mol(x,y,flip,col){
  rect(x,y,1,6,col);
  rect(flip?x-4:x+1,y+5,4,1,col);
  rect(flip?x-2:x+1,y,2,1,col);
}
/* the field: age up the side ========================================= */
const AGEMAX=280, FX0=96, FX1=372, FY0=152, FY1=466;
const ay=(a)=>Math.round(FY1-(a/AGEMAX)*(FY1-FY0));
const PINX=[228,286,344];                 /* the three known animals  */
const OPENX=[128,172];                    /* the two the extract only
                                             puts above a hundred     */
function fieldFrame(k,o){
  o=o||{};
  const ax=H.rgba(H.mix(P.bone,P.ink,0.70),k);
  linePix([[FX0,FY0],[FX0,FY1],[FX1,FY1]],ax,1);
  for(const v of [0,100,200]){ const y=ay(v);
    linePix([[FX0-4,y],[FX0,y]],ax,1);
    px(SAY(''+v),FX0-10,y-7,14,H.rgba(H.mix(P.bone,P.ink,0.64),k),'right','"Silkscreen"'); }
  if(o.band!==false){ const y=ay(100);
    for(let xx=FX0+2;xx<FX1;xx+=7) rect(xx,y,3,1,H.rgba(H.mix(P.bone,P.ink,0.80),k*0.8)); }
}
/* a pin with an optional bar.  bar is in years, 0 for none.          */
function pin(x,age,bar,k,hot){
  const y=ay(age);
  const col=H.rgba(H.mix(hot?P.gold:P.bone,P.ink,hot?0.16:0.46),k);
  linePix([[x,FY1],[x,y]],H.rgba(H.mix(P.bone,P.ink,0.74),k*0.7),1);
  if(bar>0){ const yh=ay(age+bar), yl=ay(age-bar);
    const bc=H.rgba(H.mix(P.cyan,P.ink,0.26),k);
    linePix([[x,yh],[x,yl]],bc,2);
    rect(x-7,yh,15,1,bc); rect(x-7,yl,15,1,bc); }
  rect(x-3,y-3,7,7,col);
}

/* ===== the cold open: one eye, turning ============================== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.10,BEAT.NOCLOCK.sc-0.30)));
  const rot=-0.5+g*1.9+UU.t*0.22;
  eyeSect(216,452,62,rot,k,{});
}

/* ===== the piece's declarations ===================================== */
const Q={open:{cx:216,cy:452,ground:524}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[3].t[4]-0.25).toFixed(3), t1:+(VO[3].t[4]+1.30).toFixed(3),
          a:[320,470], b:[216,320], r:PARK});
  A.push({t0:+(VO[12].t[4]-0.25).toFixed(3), t1:+(VO[12].t[4]+1.30).toFixed(3),
          a:[320,470], b:[216,300], r:PARK});
  return A; })();

const CAPS=[['NO TEETH TO SECTION.',1,5],
            ['BALEEN QUITS AT ELEVEN.',2,6],
            ['THE MIDDLE IS INERT.',3,4],
            ['LAID DOWN ONCE, KEPT.',4,5],
            ['HANDED, AND SLOWLY TURNING.',5,6],
            ['THE COUNT IS THE CLOCK.',6,4],
            ['PAST A CENTURY.',7,5],
            ['ONE WENT MUCH FURTHER.',8,4],
            ['THE RATE WAS SUPPLIED.',9,5],
            ['BORROWED FROM TWO SPECIES.',10,6],
            ['UNCHECKED UNTIL 2024.',11,4],
            ['THE WIDTH COMES WITH IT.',12,5],
            ['SE OF THIRTY SIX YEARS.',13,4],
            ['THE BAR GETS DROPPED.',14,5],
            ['MEASURED HERE: SLOWER.',15,4],
            ['A BAND, NOT A FIGURE.',16,5],
            ['THE TOP STAYS OPEN.',17,4]];
const BOOSTS=[[1,5,1.56,0.42],[2,6,1.52,0.38],[3,4,1.58,0.44],
              [4,5,1.60,0.46],[5,6,1.54,0.40],[6,4,1.56,0.42],
              [7,5,1.52,0.38],[8,4,1.60,0.46],[9,5,1.58,0.44],
              [10,6,1.54,0.40],[11,4,1.56,0.42],[12,5,1.52,0.38],
              [13,4,1.60,0.46],[14,5,1.58,0.44],[15,4,1.54,0.40],
              [16,5,1.56,0.42],[17,4,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.NOCLOCK.sc ? 'ONE EYE'
  : T<BEAT.EYE.sc     ? 'THE CLOCKS IT LACKS'
  : T<BEAT.FLIP.sc    ? 'THE MIDDLE, SEALED'
  : T<BEAT.READ.sc    ? 'HANDEDNESS, COUNTED'
  : T<BEAT.RATE.sc    ? 'WHAT THE EYES SAID'
  : T<BEAT.ERROR.sc   ? 'THE RATE WAS BORROWED'
  : T<BEAT.TEMP.sc    ? 'THE WIDTH OF THE BAR'
  : T<BEAT.END.sc     ? 'COLDER, AND SLOWER'
  :                     'A BAND, NOT A NUMBER';
const WINNAME='whale';
const MUSIC=[64,[87.31,110.00,130.81,87.31,98.00,130.81,146.83,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<3;i++) add(VO[1].t[3]+i*0.95,'knock');
  add(w(1,11),'crack');
  add(w(2,2),'crack');
  for(let i=0;i<6;i++) add(VO[2].t[6]+i*0.52,'crumble');
  for(let i=0;i<3;i++) add(VO[3].t[5]+i*0.70,'snap');
  for(let i=0;i<6;i++) add(VO[4].t[4]+i*0.62,'blip',i%4);
  for(let i=0;i<7;i++) add(VO[5].t[5]+i*0.58,'note',i%3);
  for(let i=0;i<6;i++) add(VO[6].t[3]+i*0.50,'click');
  for(let i=0;i<8;i++) add(VO[7].t[2]+i*0.34,'tag',i%3);
  add(w(8,4),'zap',0);
  add(w(9,4),'draw');
  add(w(9,9),'sub');
  for(let i=0;i<2;i++) add(VO[10].t[3]+i*1.30,'open');
  add(w(11,6),'bass');
  for(let i=0;i<5;i++) add(VO[12].t[4]+i*0.60,'draw');
  add(w(13,8),'crack');
  add(w(14,6),'buzz');
  add(w(14,11),'buzz');
  for(let i=0;i<3;i++) add(VO[15].t[4]+i*0.72,'mos');
  add(w(16,5),'bass');
  add(w(17,6),'moo');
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
    const HEAD=(s)=>px(SAY(s),216,IT+4,16,dim(0.16),'center','"Silkscreen"');
    const MID=H.rgba(H.mix(P.bone,P.ink,0.40));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.58));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.16));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.20));
    const NOTE=(s,y)=>px(SAY(s),376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    const CARD=(x,y,w,h)=>{ rect(x,y,w,h,H.rgba(H.mix(P.ink,P.bone,0.04),0.97));
      linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.66),1); };

    /* ============ NOCLOCK -- the three clocks it does not have ===== */
    if(T>=BEAT.NOCLOCK.sc&&T<BEAT.EYE.sc){
      HEAD('THREE CLOCKS, REMOVED');
      const a=H.clamp(mp(VO[1].a,VO[1].z));
      const b=H.clamp(mp(VO[2].a,VO[2].z));
      eyeSect(124,302,66,-0.35+M*0.14,1,{});
      const SX=[212,284,348], SY=248;
      /* tooth: in, struck, carried out */
      const t1=H.clamp((a-0.10)*3.2);
      const tStrike=H.clamp((a-0.62)*4.0);
      const tGone=H.clamp((a-0.84)*7.0);
      if(t1>0.03&&tGone<0.98){
        const dy=Math.round(-34*(1-t1)+tGone*-96);
        tooth(SX[0],SY+dy,t1*(1-tGone),tStrike);
        if(tGone<0.4) px('TOOTH',SX[0]-6,SY+66,14,FAINT,null,'"Silkscreen"'); }
      /* earplug: in during row 1, struck and out during row 2 */
      const e1=H.clamp((a-0.34)*3.2);
      const eStrike=H.clamp((b-0.06)*4.0);
      const eGone=H.clamp((b-0.26)*5.0);
      if(e1>0.03&&eGone<0.98){
        const dy=Math.round(-34*(1-e1)+eGone*-96);
        earplug(SX[1],SY+dy,e1*(1-eGone),0,eStrike);
        if(eGone<0.4) px('EARPLUG',SX[1]-26,SY+66,14,FAINT,null,'"Silkscreen"'); }
      /* baleen: in during row 1, erodes continuously through row 2 */
      const g1=H.clamp((a-0.58)*3.2);
      if(g1>0.03){
        const wear=H.clamp((b-0.30)/0.62);
        const dy=Math.round(-34*(1-g1));
        baleen(SX[2],SY+dy,g1,wear);
        px('BALEEN',SX[2]-16,SY+66,14,wear>0.9?RED:FAINT,null,'"Silkscreen"');
        if(b>0.30){
          const yr=Math.min(BALEEN_YR,Math.round(wear*BALEEN_YR));
          px(''+yr,310,SY+94,32,yr>=BALEEN_YR?RED:GOLD,null,'"Silkscreen"');
          px('YR',356,SY+106,14,FAINT,null,'"Silkscreen"'); } }
      if(a>0.30&&b<0.02) px('A TOOTH LAYS DOWN LAYERS',56,470,14,MID,null,'"Silkscreen"');
      if(a>0.58&&b<0.02) px('SO DOES A WAXY PLUG',56,492,14,MID,null,'"Silkscreen"');
      if(a>0.80&&b<0.02) px('THIS ONE HAS NEITHER',56,514,14,FAINT,null,'"Silkscreen"');
      if(b>0.08) px('THE PLATE WEARS FROM ITS TIP',56,470,14,MID,null,'"Silkscreen"');
      if(b>0.46) px('AND STOPS GIVING LAYERS',56,492,14,RED,null,'"Silkscreen"');
      NOTE(SRC04,560);
    }

    /* ============ EYE -- the middle of it, and nothing moving ====== */
    if(T>=BEAT.EYE.sc&&T<BEAT.FLIP.sc){
      HEAD('WHAT IS LEFT IN THERE');
      const a=H.clamp(mp(VO[3].a,VO[3].z));
      const b=H.clamp(mp(VO[4].a,VO[4].z));
      const rot=-0.30;
      const L=eyeSect(216,300,96,rot,1,{peel:H.clamp((a-0.20)*1.5),core:a>0.62});
      /* row 4: the rest of the body as material cycling past, while the
         core takes nothing in and lets nothing out.                   */
      if(b>0.02){
        const n=34;
        for(let i=0;i<n;i++){
          const ph=((M*0.42)+i/n)%1;
          const ang=ph*Math.PI*2+i*0.7;
          const rr=146+((i*53)%52);
          const xx=Math.round(216+Math.cos(ang)*rr*0.86);
          const yy=Math.round(300+Math.sin(ang)*rr*0.52);
          if(xx<58||xx>400||yy<150||yy>446) continue;
          const al=H.clamp(b*3)*(0.40+0.52*Math.abs(Math.sin(ph*Math.PI)));
          rect(xx,yy,4,4,H.rgba(H.mix(P.bone,P.ink,0.62),al)); }
        /* a sealed boundary round the core */
        ring(L[0],L[1],Math.round(L[2]+10),H.rgba(H.mix(P.gold,P.ink,0.16),b*0.8),1); }
      if(a>0.34&&b<0.02) px('SHELL AFTER SHELL COMES OFF',56,470,14,MID,null,'"Silkscreen"');
      if(a>0.70&&b<0.02) px('AND THE MIDDLE IS OLDER',56,492,14,GOLD,null,'"Silkscreen"');
      if(b>0.06) px('EVERYTHING ROUND IT TURNS OVER',56,470,14,MID,null,'"Silkscreen"');
      if(b>0.40) px('THE MIDDLE TAKES NOTHING IN',56,492,14,GOLD,null,'"Silkscreen"');
      if(b>0.70) px('AND GIVES NOTHING BACK',56,514,14,FAINT,null,'"Silkscreen"');
      NOTE('A TISSUE THAT NEVER TURNS OVER',560);
    }

    /* ============ FLIP -- handedness, and the count =============== */
    if(T>=BEAT.FLIP.sc&&T<BEAT.READ.sc){
      HEAD('INSIDE THAT MIDDLE');
      const z=H.clamp(mp(BEAT.FLIP.sc,VO[5].t[4]));      /* the zoom   */
      const a=H.clamp(mp(VO[5].t[4],VO[5].z));
      const b=H.clamp(mp(VO[6].a,VO[6].z));
      const COLS=8, ROWS=7, NC=COLS*ROWS, NFLIP=18;
      const ORD=(()=>{ const o=[]; let s=7;
        for(let i=0;i<NC;i++) o.push(i);
        for(let i=NC-1;i>0;i--){ s=(s*16807)%2147483647;
          const j=s%(i+1); const tmp=o[i]; o[i]=o[j]; o[j]=tmp; }
        return o.slice(0,NFLIP); })();
      const sp=Math.round(8+z*22);
      const w=(COLS-1)*sp, h=(ROWS-1)*sp;
      const ox=216-Math.round(w/2), oy=272-Math.round(h/2);
      if(z<0.98){ const k=1-z;
        ring(216,272,Math.round(90*(1-z)+14),H.rgba(H.mix(P.gold,P.ink,0.16),k),1); }
      const nf=Math.round(H.clamp(a*1.08)*12);
      const nc=Math.round(H.clamp(b*1.12)*NFLIP);
      for(let c=0;c<NC;c++){
        const cx=ox+(c%COLS)*sp, cy=oy+Math.floor(c/COLS)*sp;
        const f=ORD.indexOf(c);
        const flipped=f>=0&&f<Math.max(nf,nc);
        if(flipped&&f<nc) continue;                      /* counted off */
        const jig=flipped?0:Math.round(Math.sin(M*2.1+c)*1);
        mol(cx,cy+jig,flipped,
            H.rgba(H.mix(flipped?P.gold:P.bone,P.ink,flipped?0.16:0.54),
                   0.35+0.65*z));
        if(flipped&&f===Math.max(nf,nc)-1)
          ring(cx,cy+3,9,H.rgba(H.mix(P.gold,P.ink,0.16),0.7),1); }
      if(b>0.02){
        const H2=Math.min(nc,NFLIP)*9;
        rect(352,418-H2,16,H2,H.rgba(H.mix(P.gold,P.ink,0.16),0.9));
        linePix([[350,418],[370,418]],dim(0.74),1);
        px(''+nc,340,382-H2,32,GOLD,null,'"Silkscreen"'); }
      if(a>0.06&&b<0.02) px('EACH ONE HAS A HANDEDNESS',56,470,14,MID,null,'"Silkscreen"');
      if(a>0.40&&b<0.02) px('ONE BY ONE THEY GO OVER',56,492,14,GOLD,null,'"Silkscreen"');
      if(a>0.72&&b<0.02) px('AND THEY DO NOT COME BACK',56,514,14,FAINT,null,'"Silkscreen"');
      if(b>0.06) px('THE TALLY IS THE AGE',56,470,14,GOLD,null,'"Silkscreen"');
      if(b>0.48) px('STARTED BEFORE IT WAS ALIVE',56,492,14,MID,null,'"Silkscreen"');
      NOTE('ASPARTIC ACID, L FORM TO D FORM',560);
    }

    /* ============ READ -- what the eyes came back with ============= */
    if(T>=BEAT.READ.sc&&T<BEAT.RATE.sc){
      HEAD('WHAT THE EYES CAME BACK WITH');
      const a=H.clamp(mp(VO[7].a,VO[7].z));
      const b=H.clamp(mp(VO[8].a,VO[8].z));
      fieldFrame(1,{});
      px('AGE',FX0-10,FY0-22,14,FAINT,'right','"Silkscreen"');
      const nt=Math.round(H.clamp(a*1.25)*N_UNDER);
      for(let i=0;i<nt;i++) rect(FX0+6+Math.round(i*3.3),FY1+4,2,7,
        H.rgba(H.mix(P.bone,P.ink,0.50),0.95));
      if(a>0.46){ const u=H.clamp((a-0.46)*2.6);
        for(let i=0;i<2;i++){ const x=OPENX[i];
          for(let y=ay(100);y>FY0+18;y-=8) rect(x,y,1,4,H.rgba(H.mix(P.bone,P.ink,0.62),u));
          linePix([[x-5,FY0+16],[x,FY0+10],[x+5,FY0+16]],H.rgba(H.mix(P.bone,P.ink,0.62),u),1); } }
      if(a>0.62) pin(PINX[0],PINS[0][0],0,H.clamp((a-0.62)*4),false);
      if(a>0.78) pin(PINX[1],PINS[1][0],0,H.clamp((a-0.78)*4),false);
      if(b>0.02){
        const e=H.clamp(b*1.25), ease=e*e*(3-2*e);
        pin(PINX[2],100+(AGE_HI-100)*ease,0,1,true); }
      if(a>0.16&&b<0.02) px(N_UNDER+' OF '+N_IND+' SIT UNDER THE LINE',56,486,14,MID,null,'"Silkscreen"');
      if(a>0.70&&b<0.02) px(N_OVER+' OF THEM DO NOT',56,508,14,GOLD,null,'"Silkscreen"');
      if(b>0.08) px('AND ONE KEPT GOING',56,486,14,GOLD,null,'"Silkscreen"');
      if(b>0.56) px(AGE_HI+' YEARS, FROM ONE LENS',56,508,14,RED,null,'"Silkscreen"');
      NOTE(SRC04+', TABLE 1',560);
    }

    /* ============ RATE -- the rate was carried in =================== */
    if(T>=BEAT.RATE.sc&&T<BEAT.ERROR.sc){
      HEAD('WHERE THE RATE CAME FROM');
      const a=H.clamp(mp(VO[9].a,VO[9].z));
      const b=H.clamp(mp(VO[10].a,VO[10].z));
      const c=H.clamp(mp(VO[11].a,VO[11].z));
      const sag=1-H.clamp((a-0.34)*1.9)*(1-H.clamp((b-0.46)*2.0));
      const fade=1-c*0.78;
      fieldFrame(fade,{});
      for(let i=0;i<3;i++) pin(PINX[i],PINS[i][0]*sag,0,fade,i===2);
      for(let i=0;i<N_UNDER;i++) rect(FX0+6+Math.round(i*3.3),FY1+4,2,7,
        H.rgba(H.mix(P.bone,P.ink,0.50),0.9*fade));
      /* the rate card, pulled out, then carried back in from two sides */
      if(c<0.30){
        const out=H.clamp((a-0.34)*1.9);
        const ret=H.clamp((b-0.50)*2.6);
        const ca=Math.max(H.clamp(1-out*1.30),ret);
        const cx=216-Math.round(136*(1-ret)*(ret>0?1:out));
        if(ca>0.05){
          rect(cx-58,418,116,34,H.rgba(H.mix(P.ink,P.bone,0.04),0.97*ca));
          linePix([[cx-58,418],[cx+58,418],[cx+58,452],[cx-58,452],[cx-58,418]],
                  H.rgba(H.mix(P.bone,P.ink,0.66),ca),1);
          px('RATE',cx-46,426,20,H.rgba(H.mix(P.gold,P.ink,0.16),ca),null,'"Silkscreen"'); }
        const u=H.clamp((b-0.08)*2.4)*(1-H.clamp((b-0.62)*3.2));
        if(u>0.04){
          const tr=H.clamp((b-0.08)/0.46);
          eyeSect(Math.round(64+104*tr),424,18,0.25,u,{optic:false});
          earplug(Math.round(370-108*tr)-9,412,u,0,0,0.55); }
      }
      /* row 11: the layers counted onto one pan, nothing on the other */
      if(c>0.02){
        const u=H.clamp(c*1.5);
        const sw=H.clamp((c-0.34)/0.26)*-0.42;
        const pxv=216, pyv=250;
        linePix([[pxv,pyv],[pxv-10,pyv+34],[pxv+10,pyv+34],[pxv,pyv]],dim(0.70),1);
        const dxl=Math.round(Math.cos(sw)*78), dyl=Math.round(Math.sin(sw)*78);
        linePix([[pxv-dxl,pyv-dyl],[pxv+dxl,pyv+dyl]],H.rgba(H.mix(P.bone,P.ink,0.46),u),2);
        const LX=pxv-dxl, LY=pyv-dyl+10, RX=pxv+dxl, RY=pyv+dyl+10;
        linePix([[LX-18,LY+16],[LX,LY],[LX+18,LY+16]],H.rgba(H.mix(P.bone,P.ink,0.60),u),1);
        linePix([[RX-18,RY+16],[RX,RY],[RX+18,RY+16]],H.rgba(H.mix(P.bone,P.ink,0.60),u),1);
        earplug(LX-14,LY-52,u,H.clamp((c-0.12)*2.4),0);
        px('COUNTED',LX-24,LY+24,14,GOLD,null,'"Silkscreen"');
        px('NOTHING',RX-24,RY+24,14,RED,null,'"Silkscreen"'); }
      if(a>0.30&&b<0.02) px('THE RATE IS NOT IN THE EYE',56,486,14,MID,null,'"Silkscreen"');
      if(a>0.66&&b<0.02) px('IT IS PUT IN BY HAND',56,508,14,RED,null,'"Silkscreen"');
      if(b>0.08&&c<0.02) px('ONE PART FROM HUMAN LENSES',56,486,14,MID,null,'"Silkscreen"');
      if(b>0.44&&c<0.02) px('ONE PART FROM ANOTHER SPECIES',56,508,14,MID,null,'"Silkscreen"');
      if(b>0.74&&c<0.02) px('WHOSE OWN AGE WAS A LAYER COUNT',56,530,14,GOLD,null,'"Silkscreen"');
      if(c>0.10) px('NO KNOWN AGE ON THE OTHER SIDE',56,486,14,RED,null,'"Silkscreen"');
      if(c>0.56) px('NOT ONE, UNTIL '+VALID_YEAR,56,508,14,GOLD,null,'"Silkscreen"');
      NOTE(c>0.30?SRC24:SRC04,560);
    }

    /* ============ ERROR -- the bar, and the bar cut off ============ */
    if(T>=BEAT.ERROR.sc&&T<BEAT.TEMP.sc){
      HEAD('THE WIDTH THAT COMES WITH IT');
      const a=H.clamp(mp(VO[12].a,VO[12].z));
      const b=H.clamp(mp(VO[13].a,VO[13].z));
      const c=H.clamp(mp(VO[14].a,VO[14].z));
      fieldFrame(1,{});
      for(let i=0;i<N_UNDER;i++) rect(FX0+6+Math.round(i*3.3),FY1+4,2,7,
        H.rgba(H.mix(P.bone,P.ink,0.50),0.9));
      const sweep=FX0+Math.round(H.clamp(a*1.12)*(FX1-FX0));
      if(a<0.96&&c<0.02) linePix([[sweep,FY0],[sweep,FY1]],H.rgba(H.mix(P.cyan,P.ink,0.26),0.55),1);
      /* row 14 -- deleted, restored, deleted.  Twice, evenly spaced. */
      const cut=c<0.12?1:c<0.34?0:c<0.56?1:0;
      const show=c>0.02?cut:1;
      for(let i=0;i<3;i++){
        const grown=sweep>=PINX[i]||b>0.02;
        let bar=grown?PINS[i][1]:0;
        if(i===2&&b>0.02) bar=PINS[2][1]*H.clamp(b*1.6);
        if(c>0.02&&i===2) bar=PINS[2][1]*show;
        if(c>0.02&&i!==2) bar=PINS[i][1];
        pin(PINX[i],PINS[i][0],bar,1,i===2); }
      if(b>0.55){
        const yl=ay(AGE_HI-SE_HI);
        for(let xx=FX0+4;xx<PINX[2];xx+=8) rect(xx,yl,4,1,H.rgba(H.mix(P.cyan,P.ink,0.26),0.6)); }
      if(a>0.26&&b<0.02) px('THE RATE CARRIES ABOUT ONE PART',56,486,14,MID,null,'"Silkscreen"');
      if(a>0.54&&b<0.02) px('IN SIX OF ITS OWN WIDTH',56,508,14,MID,null,'"Silkscreen"');
      if(a>0.82&&b<0.02) px('SO DOES EVERY AGE UNDER IT',56,530,14,GOLD,null,'"Silkscreen"');
      if(b>0.08&&c<0.02) px('STANDARD ERROR '+SE_HI,56,486,20,CYAN,null,'"Silkscreen"');
      if(b>0.52&&c<0.02) px('ITS LOW END LANDS ON THE NEXT ONE',56,516,14,MID,null,'"Silkscreen"');
      if(c>0.06) px(show?'THE WIDTH IS BACK':'ONLY THE MIDDLE IS LEFT',56,486,14,show?CYAN:RED,null,'"Silkscreen"');
      if(c>0.48) px('THIS IS WHAT GETS QUOTED',56,508,14,RED,null,'"Silkscreen"');
      NOTE(SRC04+', TABLE 1',560);
    }

    /* ============ TEMP -- colder, and slower ======================= */
    if(T>=BEAT.TEMP.sc&&T<BEAT.END.sc){
      HEAD('MEASURED ON THIS ONE AT LAST');
      const a=H.clamp(mp(VO[15].a,VO[15].z));
      const slide=H.clamp((a-0.50)*2.2);
      const ghost=Math.round(Math.sin(M*2.4)*6*slide);
      fieldFrame(1,{});
      for(let i=0;i<N_UNDER;i++) rect(FX0+6+Math.round(i*3.3),FY1+4,2,7,
        H.rgba(H.mix(P.bone,P.ink,0.50),0.9));
      for(let i=0;i<3;i++){
        if(slide>0.02){
          pin(PINX[i],PINS[i][0]+ghost,PINS[i][1],0.30,false);
          pin(PINX[i],PINS[i][0]-ghost,PINS[i][1],0.30,false); }
        pin(PINX[i],PINS[i][0],PINS[i][1],1-slide*0.45,i===2); }
      const NM=['HUMAN','ANOTHER SPECIES','THIS ANIMAL'], TV=[T_HUM,T_FIN,T_BOW];
      for(let i=0;i<3;i++){ const u=H.clamp((a-0.06-i*0.13)*5.0); if(u<0.03) continue;
        const y=492+i*22, len=Math.round((TV[i]-33)*40*u);
        px(NM[i],56,y,14,i===2?GOLD:FAINT,null,'"Silkscreen"');
        rect(212,y+4,len,7,H.rgba(H.mix(i===2?P.cyan:P.bone,P.ink,i===2?0.26:0.60),1));
        if(u>0.9) px(TV[i].toFixed(1),218+len,y,14,i===2?CYAN:FAINT,null,'"Silkscreen"'); }
      if(a>0.62) px('THE CLOCK RUNS SLOWER DOWN HERE',56,560,14,GOLD,null,'"Silkscreen"');
      NOTE(SRC13,582);
    }

    /* ============ END -- a band, not a number ====================== */
    if(T>=BEAT.END.sc){
      HEAD('WHAT CAN HONESTLY BE SAID');
      const a=H.clamp(mp(VO[16].a,VO[16].z));
      const b=H.clamp(mp(VO[17].t[3],VO[17].z));
      const fade=1-H.clamp(a*1.5);
      fieldFrame(1,{band:false});
      const yl=ay(100);
      for(let xx=FX0+2;xx<FX1;xx+=7) rect(xx,yl,3,1,H.rgba(H.mix(P.gold,P.ink,0.16),0.8));
      /* the three bars, slid together into one column, open at the top */
      for(let i=0;i<3;i++){
        const x=216+(i-1)*20;
        const yh=ay(PINS[i][0]+PINS[i][1]), ylw=ay(PINS[i][0]-PINS[i][1]);
        rect(x-7,yh,15,ylw-yh,H.rgba(H.mix(P.cyan,P.ink,0.26),0.34));
        linePix([[x,yh],[x,ylw]],H.rgba(H.mix(P.cyan,P.ink,0.26),0.9),2);
        rect(x-7,ylw,15,1,H.rgba(H.mix(P.cyan,P.ink,0.26),0.9));
        if(fade>0.02) rect(x-3,ay(PINS[i][0])-3,7,7,
          H.rgba(H.mix(i===2?P.gold:P.bone,P.ink,i===2?0.16:0.46),fade)); }
      /* the top edge is never closed */
      for(let xx=190;xx<246;xx+=6) rect(xx,ay(AGE_HI+SE_HI)-1,3,1,H.rgba(H.mix(P.cyan,P.ink,0.26),0.35));
      px('OPEN',250,ay(AGE_HI+SE_HI)-7,14,FAINT,null,'"Silkscreen"');
      if(a>0.32) px('BOWHEAD WHALE, EYE LENS CORE',56,486,14,MID,null,'"Silkscreen"');
      if(a>0.58) px('A RANGE, NOT A FIGURE',56,508,20,GOLD,null,'"Silkscreen"');
      if(b>0.20) px('THE FLOOR IS FIRM',56,536,14,MID,null,'"Silkscreen"');
      if(b>0.52) px('THE CEILING IS A GUESS WITH A RATE',56,558,14,CYAN,null,'"Silkscreen"');
      NOTE('ROSA ET AL. 2004 AND 2013',580);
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
