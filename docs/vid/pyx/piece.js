/* =====================================================================
   #099  pyx  --  "how do you check that a country's money is real?"
   HOW IT WAS DONE.  Myth: not a ceremony.

   THE SUBJECT IS ONE BALANCE AND THE BAND DRAWN AROUND ITS ZERO.
   No hall, no gowns, no mace, no map, no portrait.  The trial is
   operated on screen, not toured.

   THE DOCUMENTS, all read 2026-12-14 on legislation.gov.uk.

   TRIAL OF THE PYX ORDER 1998, S.I. 1998/1764, article 3(1):
     "one coin out of every 2,000 gold coins of each type ready for
      issue"
   article 3(2):
     "...shall be kept separately in such number of packets as may be
      convenient, and the said packets shall be sealed up at the Mint
      before being taken to the trial."
   article 7:
     "shall weigh in bulk the coins taken out so as to ascertain
      whether they are ON THE WHOLE within the permitted variation
      from the standard weight"
   article 4(6): "a jury of not less than six competent freemen of the
   Goldsmiths' Company".
   article 7(d): after the bulk weighing the jury "shall take out of
   the residue as many coins as they think fit and weigh and assay
   them separately".

   COINAGE ACT 1971 s.1(2): "in the making of the coins a remedy (that
   is, a variation from the standard weight and fineness so specified)
   shall be allowed".  Schedule 1 Part I, as enacted, gold:
     sovereign      7.98805 g   remedy 0.01296 g
     two pound     15.97611 g   remedy 0.02592 g
     five pound    39.94028 g   remedy 0.06479 g
     half sovereign 3.99402 g   remedy 0.00972 g
   0.01296 / 7.98805 = one part in 616.4, so the narration says
   "about one part in six hundred" and nothing tighter.  THE HALF
   SOVEREIGN DOES NOT SHARE THAT RATIO -- 0.00972/3.99402 is one part
   in 410.9 -- so no line may generalise it to "a gold coin".
   (The four remedies are 1, 0.4, 0.2 and 0.15 grains exactly on the
   1959 grain of 64.79891 mg: the Schedule is a metric transcription.
   That check is in the self-check and is never spoken.)

   THE ARITHMETIC ERROR, in its source's own words.  Stephen M.
   Stigler, "Statistics and the Question of Standards", J. Res. NIST
   101(6) (1996), 779-789, p.782, read as the NIST PDF (a page scan;
   OCR'd locally 2026-12-14):
     "Essentially, they specified the allowance for a single coin,
      then extrapolated it by multiplication to get an allowance for
      the aggregate.  In modern parlance, they multiplied by n, not
      by square root of n.  They did not know the sqrt-n rule, which
      was only known after De Moivre found it to hold for the
      binomial in 1731.  This left the way open for exploitation, and
      a limited amount of evidence suggests that there was, indeed,
      gradual exploitation..."
   HIS HEDGE IS CARRIED.  No Master is named, no amount gained is
   claimed, and his aside about the French is not repeated.
   Stigler also says the bulk weighing itself was right -- "from the
   point of view of experimental design, this was admirable" -- so
   nothing on screen may suggest that averaging was the mistake.

   THE MODERN TRIAL.  The Goldsmiths' Company, "Chancellor receives
   positive Verdict at Mansion House", 7 May 2026: 7,838 coins, a
   sample of all coins struck in 2025; jurors counted and weighed
   them; the London Assay Office tested them over three months; the
   Chancellor of the Exchequer, as Master of the Royal Mint, is held
   responsible.  The Royal Mint's own page gives the packets of 50.

   ONE SPOKEN LINE WAS CHANGED BEFORE SYNTHESIS, AND WHY.
   The paired script's row 14 read "shave every coin by the whole
   allowance and the heap lands DEAD CENTRE".  That is arithmetically
   wrong on the piece's own figures: the heap allowance is n times R,
   so shaving every coin by R lands the heap exactly ON the limit, not
   in the middle of it.  The line now reads "...by NEARLY the whole
   allowance and the heap still lands inside", which is true, and is
   what makes row 15 true as well: the margin to the edge grows in
   step with the coins while the honest scatter grows only as the
   square root, so the bigger the trial the safer the shave.  The
   build draws the pointer inside the edge, never in the middle.

   CUT -- claims that did not survive
   -----------------------------------------------------------------
     * ANY YEAR FOR THE FIRST TRIAL.  The slate said 1282.  Nothing
       read here supports it: the Goldsmiths say 1248, Stigler quotes
       a document of 1280 and a system "as early as the year 1150".
       The piece says "more than seven hundred years" and a live
       guard (SAY) shouts if 1282 ever reaches the screen.
     * "PARLIAMENT FIXED IT."  The Coinage (Measurement) Act 2011
       struck out the average-of-a-sample wording of s.1(6), but the
       explanatory notes say it was done because a London 2012 coin
       weighed a kilogram or more, not because of De Moivre.  The
       only honest sentence about 2011 would change the subject, so
       2011 is absent.
     * THE 1848 VERDICT.  The 10,000-sovereign trial of 1848 is used
       only as a size.  Its result is in Stigler 1999 and an 1849
       House Document, neither of which was opened.
     * ANY PER-COIN WEIGHT SCATTER.  No source read here gives one,
       so every statement about the wobble is about HOW IT GROWS and
       never about how big it is.
     * THE KILOGRAM CAP APPLIED TO GOLD.  Articles 9, 11 and 12 write
       the 980 g to 1 kg lot for silver other than Maundy, cupro-
       nickel and nickel-brass.  GOLD HAS NO STATED CAP: what gold
       gets is article 7(d), a separate weighing and assay of coins
       taken from the residue.  The end card draws both and claims
       neither of the other's job.
   ===================================================================== */
const PIECE={ no:99, slug:'pyx', tags:['MONEY','HISTORY'],
  strand:'HOW IT WAS DONE',
  verbatim:[0],
  myth:"not a ceremony",
  title:"how do you check that a country's money is real",
  blurb:"One gold coin in every two thousand comes off the Royal Mint's line at random, is sealed in a packet of fifty, and is not looked at again until a jury that does not work for the Mint breaks the seal a year later. That is a real sampling scheme with a tolerance written into an Act of Parliament -- and the tolerance for a heap was built by multiplying the tolerance for one coin, so the band grew with the coins while the thing it was there to absorb grew only as the square root." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=98.1, VOHASH="aa0a972e5355";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.954,w:["How", "do", "you", "check", "that", "a", "country's", "money", "is", "real?"],t:[0.82, 0.97, 1.08, 1.29, 1.57, 1.77, 1.82, 2.33, 2.61, 2.73]},
  {b:'TRUST',a:4.804,z:8.772,w:["A", "mint", "weighs", "its", "own", "coins.", "Nobody", "outside", "has", "to", "believe", "it."],t:[4.804, 4.904, 5.294, 5.884, 6.174, 6.974, 7.004, 7.384, 7.844, 8.034, 8.164, 8.614]},
  {b:'DRAW',a:10.622,z:14.61,w:["So", "one", "gold", "coin", "in", "every", "two", "thousand", "comes", "off", "the", "line", "at", "random."],t:[10.672, 10.822, 11.122, 11.532, 11.962, 12.222, 12.589, 12.955, 13.322, 13.542, 13.772, 13.902, 14.162, 14.272]},
  {b:'DRAW',a:15.36,z:18.86,w:["Fifty", "to", "a", "packet,", "sealed.", "The", "mint", "does", "not", "open", "them", "again."],t:[15.36, 15.97, 16.09, 16.2, 16.73, 17.58, 17.73, 17.92, 18.11, 18.26, 18.47, 18.61]},
  {b:'JURY',a:20.71,z:24.758,w:["A", "year", "later", "a", "jury", "from", "outside", "the", "mint", "breaks", "the", "seals", "and", "counts."],t:[20.71, 20.77, 21.04, 21.51, 21.59, 21.84, 22.11, 22.63, 22.83, 23.14, 23.51, 23.67, 24.11, 24.26]},
  {b:'JURY',a:25.508,z:29.032,w:["This", "year,", "seven", "thousand", "eight", "hundred", "and", "thirty", "eight", "coins."],t:[25.508, 26.298, 26.569, 26.841, 27.112, 27.383, 27.654, 27.925, 28.197, 28.468]},
  {b:'HEAP',a:30.882,z:34.18,w:["Nobody", "weighs", "them", "one", "at", "a", "time.", "They", "go", "on", "the", "scale", "in", "a", "heap."],t:[30.882, 31.302, 31.722, 32.002, 32.202, 32.352, 32.422, 32.922, 33.152, 33.262, 33.342, 33.422, 33.652, 33.882, 33.932]},
  {b:'HEAP',a:34.93,z:38.394,w:["A", "heap", "needs", "an", "allowance,", "and", "the", "law", "writes", "one.", "The", "remedy."],t:[34.93, 35.0, 35.29, 35.66, 35.8, 36.49, 36.635, 36.78, 37.085, 37.39, 37.91, 38.11]},
  {b:'REMEDY',a:40.244,z:43.183,w:["On", "a", "sovereign,", "about", "one", "part", "in", "six", "hundred."],t:[40.244, 40.404, 40.484, 41.424, 41.814, 42.044, 42.354, 42.678, 43.003]},
  {b:'MULTIPLY',a:45.033,z:48.627,w:["For", "the", "heap", "they", "took", "that", "allowance", "and", "multiplied", "it", "by", "the", "coins."],t:[45.053, 45.213, 45.563, 45.753, 45.993, 46.233, 46.473, 47.033, 47.223, 47.903, 47.993, 48.153, 48.303]},
  {b:'MULTIPLY',a:49.377,z:51.845,w:["Which", "sounds", "fair.", "It", "is", "what", "broke", "the", "test."],t:[49.377, 49.777, 50.647, 50.712, 50.777, 50.897, 51.137, 51.427, 51.617]},
  {b:'ROOT',a:53.695,z:58.029,w:["Honest", "wobble", "does", "not", "grow", "with", "the", "coins.", "It", "grows", "with", "the", "square", "root."],t:[53.695, 54.175, 54.655, 54.975, 55.215, 55.515, 55.865, 56.495, 56.515, 56.635, 56.945, 57.185, 57.405, 57.765]},
  {b:'ROOT',a:58.779,z:63.835,w:["Ten", "thousand", "coins.", "A", "band", "ten", "thousand", "wide,", "around", "a", "wobble", "of", "a", "hundred."],t:[58.779, 59.549, 60.319, 60.469, 60.529, 60.949, 61.369, 61.789, 62.599, 62.819, 62.889, 63.339, 63.497, 63.655]},
  {b:'SHAVE',a:65.685,z:70.625,w:["So", "shave", "every", "coin", "by", "nearly", "the", "whole", "allowance", "and", "the", "heap", "still", "lands", "inside."],t:[65.725, 65.845, 66.235, 66.625, 66.945, 67.105, 67.575, 67.815, 68.205, 68.965, 69.155, 69.345, 69.765, 69.915, 70.235]},
  {b:'SHAVE',a:71.375,z:76.651,w:["One", "free", "sovereign", "in", "every", "six", "hundred,", "and", "a", "bigger", "test", "makes", "it", "safer."],t:[71.385, 71.655, 72.035, 72.885, 73.075, 73.522, 73.968, 74.415, 74.495, 74.745, 75.315, 75.815, 76.155, 76.295]},
  {b:'SHAVE',a:77.401,z:81.766,w:["Nobody", "built", "it", "to", "be", "beaten.", "They", "built", "it", "imagining", "one", "careless", "coin."],t:[77.401, 77.931, 78.211, 78.371, 78.521, 78.671, 79.361, 79.631, 79.971, 80.121, 80.731, 81.301, 81.471]},
  {b:'NOW',a:83.616,z:87.971,w:["The", "trial", "still", "runs.", "The", "jury", "still", "asks", "whether", "the", "coins", "are", "right", "on", "the", "whole."],t:[83.616, 83.876, 84.316, 84.756, 85.396, 85.576, 85.816, 86.106, 86.346, 86.936, 87.126, 87.256, 87.376, 87.576, 87.706, 87.776]},
  {b:'END',a:89.821,z:93.467,w:["What", "holds", "it", "now", "is", "a", "cap.", "The", "heap", "is", "never", "allowed", "to", "grow."],t:[89.821, 90.211, 90.821, 90.901, 91.191, 91.491, 91.781, 91.821, 92.001, 92.241, 92.361, 92.821, 93.091, 93.211]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.954},
  TRUST:{sc:4.4,a:4.804,z:8.772},
  DRAW:{sc:10.22,a:10.622,z:18.86},
  JURY:{sc:20.31,a:20.71,z:29.032},
  HEAP:{sc:30.48,a:30.882,z:38.394},
  REMEDY:{sc:39.84,a:40.244,z:43.183},
  MULTIPLY:{sc:44.63,a:45.033,z:51.845},
  ROOT:{sc:53.3,a:53.695,z:63.835},
  SHAVE:{sc:65.28,a:65.685,z:81.766},
  NOW:{sc:83.22,a:83.616,z:87.971},
  END:{sc:89.42,a:89.821,z:93.467},
};
const SENT={
  HOOK:[0],
  TRUST:[1],
  DRAW:[2,3],
  JURY:[4,5],
  HEAP:[6,7],
  REMEDY:[8],
  MULTIPLY:[9,10],
  ROOT:[11,12],
  SHAVE:[13,14,15],
  NOW:[16],
  END:[17],
};
/* ===== every number, and where it came from =========================
   Trial of the Pyx Order 1998 (S.I. 1998/1764); Coinage Act 1971 c.24
   s.1(2) and Schedule 1 Part I as enacted; Stigler, J. Res. NIST
   101(6) (1996) 779-789; The Goldsmiths' Company, 7 May 2026; The
   Royal Mint, "Trial of the Pyx by the numbers".  All 2026-12-14.  */
const RATE_GOLD=2000;            /* art. 3(1)(a), gold               */
const PACKET=50;                 /* Royal Mint, "bags of 50"         */
const COINS_YR=7838;             /* Goldsmiths, trial of 2025 coinage*/
const JURY_MIN=6;                /* art. 4(6), "not less than six"   */
const SOV_W=7.98805, SOV_R=0.01296;        /* Sch.1 Pt I, sovereign  */
const TWO_W=15.97611, TWO_R=0.02592;
const FIVE_W=39.94028, FIVE_R=0.06479;
const HALF_W=3.99402, HALF_R=0.00972;      /* the exception          */
const GRAIN99=0.06479891;          /* 1959 grain, exactly              */
const N_1848=10000;              /* the 1848 trial, as a SIZE only   */
const CAP_G=1000;                /* arts. 9/11/12: lots of 980 g to
                                    1 kg -- SILVER AND BASE METAL.
                                    Gold has no stated cap.          */
const SHAVE_F=0.93;              /* "nearly the whole allowance"     */

/* 1282 is the slate's date and no source read here supports it; and
   the script's old "dead centre" was arithmetically false.  Both are
   guarded at the point of drawing.                                  */
const SAY=(s)=>{ if(/\b1282\b|DEAD CENTRE/.test(s))
    console.error('#099: an unsupported claim on screen: '+s); return s; };

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* --- self-check ---------------------------------------------------- */
(()=>{ const bad=[];
  const r=SOV_R/SOV_W;
  if(!(r>1/650&&r<1/580)) bad.push('the sovereign remedy is not about one part in six hundred');
  if(Math.abs(TWO_R/TWO_W-r)>1e-5) bad.push('the two pound does not share the ratio');
  if(Math.abs(FIVE_R/FIVE_W-r)>1e-5) bad.push('the five pound does not share the ratio');
  if(!(HALF_R/HALF_W>r*1.3)) bad.push('the half sovereign exception has gone');
  /* the Schedule is a metric transcription of round grains */
  const g=[[FIVE_R,1],[TWO_R,0.4],[SOV_R,0.2],[HALF_R,0.15]];
  for(const q of g) if(Math.abs(q[0]/GRAIN99-q[1])>0.002)
    bad.push('a remedy is not a round number of grains');
  /* n against root n: the whole turn */
  if(Math.sqrt(N_1848)!==100) bad.push('ten thousand coins is not a hundred roots');
  const marg=(n)=>(1-SHAVE_F)*n, wob=(n)=>Math.sqrt(n);
  if(!(marg(N_1848)/wob(N_1848) > marg(100)/wob(100)))
    bad.push('a bigger trial does not make the shave safer, which is row 15');
  if(!(SHAVE_F<1)) bad.push('the shave is not inside the written allowance');
  if(!(SHAVE_F>0.85)) bad.push('the shave is no longer NEARLY the whole allowance');
  if(PACKET!==50||RATE_GOLD!==2000||JURY_MIN!==6) bad.push('a quoted figure moved');
  if(COINS_YR!==7838) bad.push('the trial count moved');
  for(const s of ['ONE IN '+RATE_GOLD,PACKET+' TO A PACKET',''+COINS_YR,
                  'NOT LESS THAN '+JURY_MIN])
    if(/\b1282\b/.test(s)) bad.push('a drawn line carries the unsupported date');
  if(bad.length) console.error('#099 self-check: '+bad.join(' | '));
})();

/* ===== primitives =================================================== */
function disc(cx,cy,r,col){ cx=Math.round(cx); cy=Math.round(cy);
  for(let dy=-r;dy<=r;dy++){ const hw=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy)));
    if(hw>0) rect(cx-hw,cy+dy,hw*2,1,col); } }
function ring(cx,cy,r,col,w){ const n=Math.max(14,Math.round(r*2.4)), p=[];
  for(let i=0;i<=n;i++){ const a=i/n*Math.PI*2;
    p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); }
  linePix(p,col,w||1); }
/* one coin, seen edge-on-ish: a filled disc with a rim.  cut>0 takes a
   sliver off its right side and is the remedy made visible.          */
function coin(cx,cy,r,k,hot,cut){
  const f=H.rgba(H.mix(hot?P.gold:P.bone,P.ink,hot?0.18:0.46),k);
  disc(cx,cy,r,f);
  ring(cx,cy,r,H.rgba(H.mix(P.bone,P.ink,0.76),k),1);
  if(r>=12){
    ring(cx,cy,Math.round(r*0.78),H.rgba(H.mix(P.bone,P.ink,0.70),k*0.8),1);
    const nt=Math.max(12,Math.round(r*0.7));
    for(let i=0;i<nt;i++){ const th=i/nt*Math.PI*2;
      rect(Math.round(cx+Math.cos(th)*(r-3)),Math.round(cy+Math.sin(th)*(r-3)),1,1,
           H.rgba(H.mix(P.bone,P.ink,0.72),k*0.9)); } }
  if(cut>0){ const w=Math.max(1,Math.round(r*2*cut));
    rect(cx+r-w,cy-r,w+1,r*2+1,H.rgba(H.mix(P.ink,P.bone,0.02),k)); }
}
/* the one diagram: a beam balance.  sw is the tilt in radians.       */
const BPX=216, BPY=248, BARM=100, BHANG=44, BBASE=336;
function bal(sw,k,o){
  o=o||{};
  const DY=o.dy||0, BPY2=BPY+DY, BB2=BBASE+DY;
  const c=H.rgba(H.mix(P.bone,P.ink,0.52),k), f=H.rgba(H.mix(P.bone,P.ink,0.70),k);
  rect(172,BB2,88,4,c);
  linePix([[188,BB2],[BPX,BPY2+6],[244,BB2]],f,1);
  rect(BPX-2,BPY2+4,4,BB2-BPY2-4,c);
  const co=Math.cos(sw), si=Math.sin(sw);
  const LX=BPX-BARM*co, LY=BPY2-BARM*si, RX=BPX+BARM*co, RY=BPY2+BARM*si;
  linePix([[LX,LY],[RX,RY]],c,3);
  disc(BPX,BPY2,4,H.rgba(H.mix(P.bone,P.ink,0.34),k));
  const pan=(x,y)=>{ linePix([[x,y],[x,y+BHANG]],f,1);
    linePix([[x-32,y+BHANG],[x+32,y+BHANG],[x+22,y+BHANG+10],[x-22,y+BHANG+10],[x-32,y+BHANG]],c,1);
    return [x,y+BHANG]; };
  const L=pan(Math.round(LX),Math.round(LY)), R=pan(Math.round(RX),Math.round(RY));
  if(o.needle!==false){
    const nx=BPX;
    linePix([[nx,BPY2],[nx-Math.round(si*34),BPY2+34]],H.rgba(H.mix(P.gold,P.ink,0.18),k*0.8),1); }
  return [L,R];
}
/* a heap of coins resting on a pan */
function heap(x,y,n,k,hot){
  const N=Math.min(60,n);
  for(let i=0;i<N;i++){
    const row=Math.floor(i/7), col=i%7;
    const w=7-row;
    if(col>=w) continue;
    const xx=x-(w-1)*5+col*10, yy=y-4-row*7;
    coin(xx,yy,5,k,hot&&i===0,0); }
}
/* a sealed packet */
function pack(x,y,k,sealed){
  rect(x,y,26,18,H.rgba(H.mix(P.bone,P.ink,0.62),k));
  linePix([[x,y],[x+26,y],[x+26,y+18],[x,y+18],[x,y]],dim(0.80),1);
  if(sealed>0.02) disc(x+13,y,4,H.rgba(H.mix(P.red,P.ink,0.22),k*H.clamp(sealed)));
}
/* a juror */
function fig(x,y,k){
  const c=H.rgba(H.mix(P.bone,P.ink,0.58),k);
  disc(x,y,4,c); rect(x-5,y+6,10,16,c);
}
/* the deviation scale, and the band around its zero =================== */
const SZ=216, SXL=58, SXR=374, BANDY=446, BANDH=14, AXY=462;
function scaleAxis(k){
  linePix([[SXL,AXY],[SXR,AXY]],H.rgba(H.mix(P.bone,P.ink,0.72),k),1);
  linePix([[SZ,AXY-6],[SZ,AXY+6]],H.rgba(H.mix(P.bone,P.ink,0.52),k),1);
}
function bandBar(half,col){
  const a=Math.max(SXL,SZ-half), b=Math.min(SXR,SZ+half);
  if(b>a) rect(Math.round(a),BANDY,Math.round(b-a),BANDH,col);
  if(SZ-half>=SXL) rect(Math.round(SZ-half),BANDY-3,1,BANDH+6,col);
  if(SZ+half<=SXR) rect(Math.round(SZ+half),BANDY-3,1,BANDH+6,col);
}
function ptr(x,k,hot){
  x=Math.round(Math.max(SXL,Math.min(SXR,x)));
  const c=H.rgba(H.mix(hot?P.gold:P.bone,P.ink,hot?0.18:0.40),k);
  linePix([[x-6,428],[x+6,428],[x,442],[x-6,428]],c,2);
}

/* ===== the cold open: the balance, one coin, nothing opposite ======= */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.10,BEAT.TRUST.sc-0.30)));
  const sw=Math.sin(UU.t*1.3)*0.035+g*0.06;
  const P2=bal(sw,k,{dy:150});
  coin(P2[0][0],P2[0][1]-6,7,k,true,0);
}

/* ===== the piece's declarations ===================================== */
const Q={open:{cx:216,cy:440,ground:492}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[4]-0.25).toFixed(3), t1:+(VO[2].t[4]+1.30).toFixed(3),
          a:[320,470], b:[216,300], r:PARK});
  A.push({t0:+(VO[9].t[4]-0.25).toFixed(3), t1:+(VO[9].t[4]+1.30).toFixed(3),
          a:[320,470], b:[216,450], r:PARK});
  return A; })();

const CAPS=[['THE MINT MARKS ITS OWN WORK.',1,5],
            ['ONE IN TWO THOUSAND, AT RANDOM.',2,5],
            ['FIFTY TO A PACKET, SEALED.',3,5],
            ['OUTSIDERS BREAK THE SEALS.',4,5],
            ['SEVEN THOUSAND ODD, COUNTED.',5,4],
            ['WEIGHED AS ONE PILE.',6,5],
            ['THE LAW WRITES AN ALLOWANCE.',7,5],
            ['ONE PART IN SIX HUNDRED.',8,4],
            ['MULTIPLIED BY THE COINS.',9,5],
            ['AND THAT IS THE HOLE.',10,4],
            ['CHANCE GROWS BY THE ROOT.',11,5],
            ['A HUNDRED FIT INSIDE IT.',12,5],
            ['SHAVE THEM ALL, STILL INSIDE.',13,5],
            ['A BIGGER TRIAL, A SAFER SHAVE.',14,5],
            ['BUILT FOR ONE CARELESS COIN.',15,5],
            ['THE VERDICT IS ON THE PILE.',16,5],
            ['WHAT HOLDS IT IS A LIMIT.',17,5]];
const BOOSTS=[[1,5,1.56,0.42],[2,5,1.52,0.38],[3,5,1.58,0.44],
              [4,5,1.60,0.46],[5,4,1.54,0.40],[6,5,1.56,0.42],
              [7,5,1.52,0.38],[8,4,1.60,0.46],[9,5,1.58,0.44],
              [10,4,1.54,0.40],[11,5,1.56,0.42],[12,5,1.52,0.38],
              [13,5,1.60,0.46],[14,5,1.58,0.44],[15,5,1.54,0.40],
              [16,5,1.56,0.42],[17,5,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.TRUST.sc    ? 'ONE BALANCE'
  : T<BEAT.DRAW.sc     ? 'MARKING ITS OWN WORK'
  : T<BEAT.JURY.sc     ? 'ONE IN TWO THOUSAND'
  : T<BEAT.HEAP.sc     ? 'SEALED, THEN OPENED'
  : T<BEAT.REMEDY.sc   ? 'WEIGHED IN BULK'
  : T<BEAT.MULTIPLY.sc ? 'THE WRITTEN ALLOWANCE'
  : T<BEAT.ROOT.sc     ? 'MULTIPLIED BY THE COINS'
  : T<BEAT.SHAVE.sc    ? 'CHANCE GROWS SLOWER'
  : T<BEAT.NOW.sc      ? 'WHAT FITS THROUGH IT'
  : T<BEAT.END.sc      ? 'STILL RUNNING'
  :                      'A LIMIT, NOT A FIX';
const WINNAME='pyx';
const MUSIC=[66,[110.00,146.83,164.81,110.00,123.47,164.81,196.00,146.83]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<4;i++) add(VO[1].t[2]+i*0.80,'click');
  add(w(1,7),'buzz');
  for(let i=0;i<6;i++) add(VO[2].t[4]+i*0.58,'blip',i%4);
  for(let i=0;i<5;i++) add(VO[3].t[2]+i*0.52,'knock');
  add(w(3,6),'snap');
  for(let i=0;i<6;i++) add(VO[4].t[4]+i*0.56,'crack');
  for(let i=0;i<6;i++) add(VO[5].t[2]+i*0.48,'tag',i%3);
  add(w(6,6),'sub');
  add(w(7,5),'draw');
  add(w(8,3),'snap');
  for(let i=0;i<8;i++) add(VO[9].t[4]+i*0.36,'blip',i%4);
  add(w(10,4),'zap',0);
  for(let i=0;i<5;i++) add(VO[11].t[5]+i*0.60,'note',i%3);
  for(let i=0;i<6;i++) add(VO[12].t[4]+i*0.54,'click');
  add(w(13,5),'crumble');
  add(w(13,12),'bass');
  for(let i=0;i<5;i++) add(VO[14].t[3]+i*0.62,'mos');
  add(w(15,6),'open');
  for(let i=0;i<3;i++) add(VO[16].t[5]+i*0.70,'knock');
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
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.18));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.22));
    const NOTE=(s,y)=>px(SAY(s),376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    const L1=(s,c)=>px(SAY(s),56,486,14,c||MID,null,'"Silkscreen"');
    const L2=(s,c)=>px(SAY(s),56,508,14,c||MID,null,'"Silkscreen"');
    const L3=(s,c)=>px(SAY(s),56,530,14,c||MID,null,'"Silkscreen"');

    /* ============ TRUST -- it marks its own work =================== */
    if(T>=BEAT.TRUST.sc&&T<BEAT.DRAW.sc){
      HEAD('WHO SAYS THEY ARE RIGHT');
      const a=H.clamp(mp(VO[1].a,VO[1].z));
      const PN=bal(Math.sin(M*2.0)*0.012,1,{});
      const n=Math.min(5,Math.floor(H.clamp(a*2.4)*5)+1);
      for(let i=0;i<n;i++) coin(PN[0][0]-22+i*11,PN[0][1]-6,5,1,i===0,0);
      if(a>0.22) px('PASSED',PN[0][0]-24,PN[0][1]+22,14,GOLD,null,'"Silkscreen"');
      if(a>0.48){ const u=H.clamp((a-0.48)*3);
        ring(PN[1][0],PN[1][1]-8,14,H.rgba(H.mix(P.red,P.ink,0.22),u*0.8),1);
        px('EMPTY',PN[1][0]-18,PN[1][1]+22,14,RED,null,'"Silkscreen"'); }
      if(a>0.12) L1('IT WEIGHS ITS OWN OUTPUT');
      if(a>0.50) L2('AGAINST ITS OWN STANDARD');
      if(a>0.76) L3('NOBODY ELSE HAS PUT ANYTHING THERE',RED);
      NOTE('ONE PARTY, BOTH ROLES',560);
    }

    /* ============ DRAW -- one in two thousand, sealed ============== */
    if(T>=BEAT.DRAW.sc&&T<BEAT.JURY.sc){
      HEAD('TAKEN OFF THE LINE');
      const a=H.clamp(mp(VO[2].a,VO[2].z));
      const b=H.clamp(mp(VO[3].a,VO[3].z));
      const SY2=170;
      linePix([[46,SY2+14],[386,SY2+14]],dim(0.78),1);
      for(let i=0;i<11;i++){
        const x=52+(((M*52)+i*34)%340);
        coin(x,SY2,6,0.9,false,0); }
      /* three draws, at uneven gaps, all on the right of the frame */
      const PK=[0.18,0.46,0.82];
      for(let i=0;i<3;i++){
        const u=H.clamp((a-PK[i])*3.0); if(u<0.02) continue;
        const x0=300+i*30;
        const x=Math.round(x0+u*(310-x0)), y=Math.round(SY2+u*(300-SY2));
        coin(x,y,6,1,true,0); }
      px('ONE IN '+RATE_GOLD,56,214,20,GOLD,null,'"Silkscreen"');
      px('AT RANDOM, WHILE IT RUNS',56,242,14,FAINT,null,'"Silkscreen"');
      /* row 3 -- the packet fills, seals, joins the row */
      if(b>0.02){
        const cnt=Math.min(PACKET,Math.round(H.clamp(b*2.0)*PACKET));
        heap(310,330,Math.round(cnt/2),1,false);
        px(''+cnt,56,286,32,cnt>=PACKET?GOLD:FAINT,null,'"Silkscreen"');
        px('IN THE PACKET',56,324,14,FAINT,null,'"Silkscreen"');
        if(b>0.54){ const u=H.clamp((b-0.54)*3);
          pack(296,344,1,u);
          for(let i=0;i<6;i++){ const v=H.clamp((b-0.60-i*0.05)*6); if(v<0.03) continue;
            pack(70+i*32,386,v,1); } } }
      if(a>0.26&&b<0.02) L1('THE DRAW IS NOT THE MINT’S CHOICE');
      if(a>0.60&&b<0.02) L2('AND IT HAPPENS MID PRODUCTION');
      if(b>0.20) L1('FIFTY GO IN AND IT IS CLOSED');
      if(b>0.58) L2('AND NOBODY INSIDE OPENS IT AGAIN',GOLD);
      NOTE('TRIAL OF THE PYX ORDER 1998, ART 3',560);
    }

    /* ============ JURY -- opened by people from outside ============ */
    if(T>=BEAT.JURY.sc&&T<BEAT.HEAP.sc){
      HEAD('OPENED SOMEWHERE ELSE');
      const a=H.clamp(mp(VO[4].a,VO[4].z));
      const b=H.clamp(mp(VO[5].a,VO[5].z));
      const tr=H.clamp(a*1.6);
      const ty=Math.round(300-tr*60);
      for(let i=0;i<6;i++){
        const seal=1-H.clamp((a-0.40-i*0.08)*5);
        pack(70+i*32,ty,1,seal); }
      if(a>0.22){ const u=H.clamp((a-0.22)*2.4);
        rect(56,282,304,3,H.rgba(H.mix(P.bone,P.ink,0.68),u));
        for(let i=0;i<JURY_MIN;i++){ const v=H.clamp((a-0.26-i*0.06)*6); if(v<0.03) continue;
          fig(74+i*48,296,v); } }
      if(b>0.02){
        const cnt=Math.round(H.clamp(b*1.25)*COINS_YR);
        rect(100,406,124,2,H.rgba(H.mix(P.bone,P.ink,0.70),1));
        heap(162,406,Math.round(cnt/160),1,false);
        px(''+cnt,268,362,32,cnt>=COINS_YR?GOLD:FAINT,null,'"Silkscreen"');
        px('ON THE TABLE',268,400,14,FAINT,null,'"Silkscreen"'); }
      if(a>0.24&&b<0.02) L1('NOT LESS THAN SIX OF THEM');
      if(a>0.58&&b<0.02) L2('AND NONE WORKS AT THE MINT',GOLD);
      if(b>0.06) L1('ONE YEAR OF STRIKING, SAMPLED');
      if(b>0.44) L2('COUNTED BEFORE ANYTHING IS WEIGHED');
      NOTE('GOLDSMITHS’ COMPANY, 2026 VERDICT',560);
    }

    /* ============ HEAP -- weighed as one, and the allowance ======== */
    if(T>=BEAT.HEAP.sc&&T<BEAT.REMEDY.sc){
      HEAD('WEIGHED ALL AT ONCE');
      const a=H.clamp(mp(VO[6].a,VO[6].z));
      const b=H.clamp(mp(VO[7].a,VO[7].z));
      const tip=-0.30*H.clamp((a-0.34)*1.8);
      const PN=bal(tip,1,{});
      coin(PN[1][0],PN[1][1]-6,7,1,true,0);
      if(a>0.30) heap(PN[0][0],PN[0][1],Math.round(H.clamp((a-0.30)*2.0)*50),1,false);
      if(b>0.02){
        scaleAxis(1);
        const half=Math.round(H.clamp(b*1.8)*60);
        bandBar(half,H.rgba(H.mix(P.cyan,P.ink,0.26),0.42));
        ptr(SZ,1,false);
        px('WRITTEN INTO THE ACT',56,410,14,CYAN,null,'"Silkscreen"'); }
      if(a>0.22&&b<0.02) L1('ONE READING FOR ALL OF THEM');
      if(a>0.58&&b<0.02) L2('WHICH IS THE RIGHT WAY ROUND',GOLD);
      if(a>0.84&&b<0.02) L3('ONE WEIGHING ERROR, NOT THOUSANDS');
      if(b>0.22) L1('A PILE IS ALLOWED TO VARY');
      if(b>0.62) L2('AND THE ACT SAYS BY HOW MUCH',GOLD);
      NOTE('COINAGE ACT 1971, S.1(2)',560);
    }

    /* ============ REMEDY -- the allowance on one coin ============== */
    if(T>=BEAT.REMEDY.sc&&T<BEAT.MULTIPLY.sc){
      HEAD('THE ALLOWANCE ON ONE');
      const a=H.clamp(mp(VO[8].a,VO[8].z));
      const cut=H.clamp((a-0.14)*2.2);
      coin(190,258,46,1,true,cut*0.055);
      if(cut>0.10){ const u=H.clamp((cut-0.10)*1.6);
        const sx=Math.round(238+u*52);
        rect(sx,258-46,5,92,H.rgba(H.mix(P.red,P.ink,0.22),u));
        px('THIS MUCH',300,250,14,RED,null,'"Silkscreen"');
        px('AND NO MORE',300,272,14,FAINT,null,'"Silkscreen"'); }
      scaleAxis(1);
      bandBar(60,H.rgba(H.mix(P.cyan,P.ink,0.26),0.42));
      ptr(SZ,1,false);
      if(a>0.20) L1(SOV_R+' G OFF '+SOV_W+' G');
      if(a>0.52) L2('ABOUT ONE PART IN SIX HUNDRED',GOLD);
      if(a>0.80) L3('THE HALF SOVEREIGN IS LOOSER STILL',FAINT);
      NOTE('COINAGE ACT 1971, SCH 1 PART I',560);
    }

    /* ============ MULTIPLY -- one allowance per coin =============== */
    if(T>=BEAT.MULTIPLY.sc&&T<BEAT.ROOT.sc){
      HEAD('ONE ALLOWANCE PER COIN');
      const a=H.clamp(mp(VO[9].a,VO[9].z));
      const b=H.clamp(mp(VO[10].a,VO[10].z));
      const n=Math.round(H.clamp(a*1.1)*400+H.clamp(b*1.1)*520);
      const half=Math.round(n*0.4);
      coin(96,330,28,1,true,0.055);
      heap(300,330,40,1,false);
      scaleAxis(1);
      bandBar(half,H.rgba(H.mix(P.cyan,P.ink,0.26),0.42));
      ptr(SZ,1,false);
      /* slivers flying out to both ends of the band */
      for(let i=0;i<10;i++){
        const u=((M*0.9)+i*0.1)%1;
        const x=Math.round(96+u*(SZ-96)), y=Math.round(330+u*(BANDY-330));
        rect(x,y,4,10,H.rgba(H.mix(P.red,P.ink,0.22),0.30+0.5*Math.sin(u*Math.PI))); }
      px(''+n,56,214,32,GOLD,null,'"Silkscreen"');
      px('COINS IN THE PILE',56,252,14,FAINT,null,'"Silkscreen"');
      if(half>160) px('OFF THE FRAME',240,410,14,RED,null,'"Silkscreen"');
      if(a>0.24&&b<0.02) L1('THE BAND GROWS WITH THE COUNT');
      if(a>0.62&&b<0.02) L2('ONE WIDTH ADDED FOR EACH ONE',GOLD);
      if(b>0.16) L1('IT SOUNDS LIKE FAIRNESS');
      if(b>0.52) L2('THE PILE HAS NOT CHANGED SIZE',RED);
      NOTE('STIGLER 1996, J RES NIST 101(6)',560);
    }

    /* ============ ROOT -- what chance actually does ================ */
    if(T>=BEAT.ROOT.sc&&T<BEAT.SHAVE.sc){
      HEAD('WHAT CHANCE ACTUALLY DOES');
      const a=H.clamp(mp(VO[11].a,VO[11].z));
      const b=H.clamp(mp(VO[12].a,VO[12].z));
      scaleAxis(1);
      coin(96,330,28,1,true,0.055);
      heap(300,330,40,1,false);
      if(b<0.02){
        const n=Math.round(H.clamp(a*1.15)*900)+1;
        bandBar(Math.round(n*0.4),H.rgba(H.mix(P.cyan,P.ink,0.26),0.32));
        rect(Math.round(SZ-Math.sqrt(n)*0.4),BANDY+3,
             Math.round(Math.sqrt(n)*0.8)+1,BANDH-6,H.rgba(H.mix(P.gold,P.ink,0.18),0.95));
        ptr(SZ,1,false);
        px(''+n,56,214,32,FAINT,null,'"Silkscreen"');
        px('COINS IN THE PILE',56,252,14,FAINT,null,'"Silkscreen"');
        if(a>0.20) L1('THE WIDE ONE IS THE WRITTEN BAND');
        if(a>0.54) L2('THE NARROW ONE IS REAL SCATTER',GOLD);
        if(a>0.84) L3('IT WIDENS, THEN SLOWS, AND SLOWS');
      } else {
        /* the measurement: step the narrow width along the wide one */
        bandBar(158,H.rgba(H.mix(P.cyan,P.ink,0.26),0.32));
        const steps=Math.min(100,Math.round(H.clamp((b-0.18)*1.9)*100));
        for(let i=0;i<steps;i++)
          rect(Math.round(SZ+i*1.58),BANDY+2,1,BANDH-4,H.rgba(H.mix(P.gold,P.ink,0.18),0.9));
        rect(SZ-2,BANDY,4,BANDH,H.rgba(H.mix(P.gold,P.ink,0.18),1));
        ptr(SZ,1,false);
        px(''+steps,56,214,32,steps>=100?GOLD:FAINT,null,'"Silkscreen"');
        px('FROM THE MIDDLE TO THE EDGE',56,252,14,FAINT,null,'"Silkscreen"');
        L1('TEN THOUSAND COINS IN THE PILE');
        if(b>0.42) L2('THE WRITTEN BAND IS TEN THOUSAND WIDE');
        if(b>0.74) L3('REAL SCATTER IS A HUNDRED',GOLD);
      }
      NOTE('BAND GROWS LIKE N, SCATTER LIKE ROOT N',560);
    }

    /* ============ SHAVE -- what fits through it ==================== */
    if(T>=BEAT.SHAVE.sc&&T<BEAT.NOW.sc){
      HEAD('WHAT FITS THROUGH IT');
      const a=H.clamp(mp(VO[13].a,VO[13].z));
      const b=H.clamp(mp(VO[14].a,VO[14].z));
      const c=H.clamp(mp(VO[15].a,VO[15].z));
      const HALF=150;
      const fade=1-H.clamp((c-0.26)*1.8);
      scaleAxis(1);
      if(c<0.80){
        bandBar(HALF,H.rgba(H.mix(P.cyan,P.ink,0.26),0.30*fade+0.02));
        const nd=b>0.02?Math.round(400+H.clamp(b*1.15)*9600):400;
        const wob=Math.max(1,Math.round(HALF/Math.sqrt(nd)));
        rect(SZ-wob,BANDY+3,wob*2+1,BANDH-6,H.rgba(H.mix(P.gold,P.ink,0.18),0.9*fade));
        const px0=SZ-Math.round(H.clamp(a*1.5)*SHAVE_F*HALF);
        ptr(px0,fade,true);
        if(a>0.40){
          const m=Math.max(2,Math.round((1-SHAVE_F)*HALF));
          rect(SZ-HALF,420,m,3,H.rgba(H.mix(P.red,P.ink,0.22),0.95*fade));
          linePix([[SZ-HALF+m,421],[110,410]],H.rgba(H.mix(P.red,P.ink,0.22),0.7*fade),1);
          px('MARGIN',114,396,14,RED,null,'"Silkscreen"'); }
        if(b>0.02){
          px(''+nd,56,236,32,GOLD,null,'"Silkscreen"');
          px('COINS, AND THE MARGIN IS',56,272,14,FAINT,null,'"Silkscreen"');
          px(Math.round((1-SHAVE_F)*HALF/wob)+' SCATTERS WIDE',56,294,14,GOLD,null,'"Silkscreen"'); }
      }
      if(c<0.02){
        const sl=H.clamp(a*1.4);
        if(a<0.98) for(let i=0;i<12;i++){
          const u=((M*0.8)+i/12)%1;
          rect(Math.round(300-u*180),Math.round(300+u*120),4,9,
               H.rgba(H.mix(P.red,P.ink,0.22),0.5*sl*Math.sin(u*Math.PI))); }
        heap(300,330,40,1,false); }
      if(c>0.26){ const u=H.clamp((c-0.26)*1.8);
        coin(216,268,42,u,true,0.055);
        bandBar(26,H.rgba(H.mix(P.cyan,P.ink,0.26),0.44*u));
        ptr(SZ,u,false); }
      if(a>0.20&&b<0.02) L1('TAKE NEARLY THE ALLOWANCE OFF EACH');
      if(a>0.56&&b<0.02) L2('AND THE PILE IS STILL WITHIN THE LINE',GOLD);
      if(b>0.16&&c<0.02) L1('ONE COIN IN SIX HUNDRED, FREE');
      if(b>0.54&&c<0.02) L2('AND A BIGGER TRIAL WIDENS THE MARGIN',RED);
      if(c>0.18) L1('NOBODY WROTE IT TO BE BEATEN');
      if(c>0.54) L2('THEY WROTE IT FOR ONE SLOPPY COIN',GOLD);
      NOTE('STIGLER 1996: EXPLOITATION, HEDGED',560);
    }

    /* ============ NOW -- it still runs ============================= */
    if(T>=BEAT.NOW.sc&&T<BEAT.END.sc){
      HEAD('AND IT STILL RUNS');
      const a=H.clamp(mp(VO[16].a,VO[16].z));
      const u=H.clamp(a*1.8);
      for(let i=0;i<6;i++) pack(70+i*32,246,u,1-H.clamp((a-0.14-i*0.05)*6));
      for(let i=0;i<JURY_MIN;i++) fig(74+i*48,288,u);
      if(a>0.18){ const v=H.clamp((a-0.18)*2.4);
        rect(140,358,152,2,H.rgba(H.mix(P.bone,P.ink,0.70),v));
        heap(216,358,30,v,false);
        scaleAxis(v);
        bandBar(120,H.rgba(H.mix(P.cyan,P.ink,0.26),0.34*v));
        ptr(SZ-30,v,true); }
      if(a>0.56){ const v=H.clamp((a-0.56)*3);
        px('ON THE WHOLE',248,406,20,GOLD,null,'"Silkscreen"');
        ring(196,338,11,H.rgba(H.mix(P.red,P.ink,0.22),v*0.8),1);
        linePix([[205,330],[256,310]],H.rgba(H.mix(P.red,P.ink,0.22),v*0.6),1);
        px('NOT THIS ONE',260,302,14,RED,null,'"Silkscreen"'); }
      if(a>0.16) L1('THE WORDS HAVE NOT CHANGED');
      if(a>0.52) L2('THE FINDING IS ABOUT THE PILE',GOLD);
      if(a>0.80) L3('AND NEVER ABOUT ANY ONE COIN',RED);
      NOTE('ORDER 1998, ARTS 7 AND 14',560);
    }

    /* ============ END -- a limit, not a correction ================= */
    if(T>=BEAT.END.sc){
      HEAD('WHAT HOLDS IT NOW');
      const a=H.clamp(mp(VO[17].a,VO[17].z));
      const b=H.clamp(mp(VO[17].t[6],VO[17].z));
      const PN=bal(-0.06,1,{});
      heap(PN[0][0],PN[0][1],28,1,false);
      const capY=PN[0][1]-36;
      linePix([[PN[0][0]-44,capY],[PN[0][0]+44,capY]],H.rgba(H.mix(P.red,P.ink,0.22),0.9),2);
      px('ONE KILO',PN[0][0]-44,capY-30,14,RED,null,'"Silkscreen"');
      /* and the other half of the answer: coins weighed one at a time */
      for(let i=0;i<3;i++){ const v=H.clamp((a-0.14-i*0.10)*4); if(v<0.03) continue;
        const x=100+i*84, y=392, d=Math.round(Math.sin(M*2.0+i*1.7)*3);
        const cc=H.rgba(H.mix(P.bone,P.ink,0.56),v);
        rect(x-24,y+18,48,2,cc);
        linePix([[x,y+18],[x,y]],H.rgba(H.mix(P.bone,P.ink,0.70),v),1);
        linePix([[x-20,y+d],[x+20,y-d]],cc,2);
        linePix([[x-20,y+d],[x-20,y+d+8]],cc,1);
        linePix([[x+20,y-d],[x+20,y-d+8]],cc,1);
        coin(x-20,y+d+13,5,v,false,0); }
      if(a>0.12) px('AND A FEW, ONE AT A TIME',56,424,14,FAINT,null,'"Silkscreen"');
      if(a>0.22) L1('THE LOTS ARE CAPPED BY WEIGHT');
      if(a>0.52) L2('SO THE BAND CANNOT KEEP OPENING',GOLD);
      if(b>0.20) L3('THE ARITHMETIC WAS NEVER CORRECTED',RED);
      NOTE('CAP: SILVER AND BASE METAL LOTS',560);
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
