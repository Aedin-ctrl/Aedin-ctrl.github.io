/* =====================================================================
   #093  vasa  --  "she was tested.  why did she sail?"
   WHAT WENT WRONG.  Myth: a king's vanity and a crew too afraid to speak.

   THE LOAD-BEARING SOURCE, read 2026-12-14
   -----------------------------------------------------------------
   THE INQUEST OF 5 SEPTEMBER 1628.  Riksarkivet M1754, Handlingar
   rorande flottan A:1 vol G1, Fartygsbyggnader 1530-1725,
   translated by Fred Hocker and published as a PDF by Vasamuseet
   via its help centre.  Read in full.  The translator's own note is
   on its first line: punctuation regularised, beginning missing.

   THE DECK TEST, verbatim, from Joran Matsson, Vasa's master:
     "when they lay by the crane at the castle, with ballast, they
      had, in Admiral Flemings presence, allowed 30 men to run back
      and forth across the ship.  The first time it heeled one
      plank, the second time two planks, the third time three
      planks, and Admiral Flemingh told them to stop, for if they
      had continued it would have capsized."
   CONDITIONS THE BUILD KEEPS: alongside, at the crane, ballast
   already aboard, not under sail, weather unknown, guns unknown.
   "One plank" is a STRAKE of her own planking.  IT IS NEVER
   CONVERTED TO DEGREES ON SCREEN, because no witness gave a degree
   and a number invented here would destroy the subject.

   THE BALLAST TRAP, verbatim.  Matsson:
     "he had stowed as much ballast as would fit ... he went below
      with a light and jostled and stowed the most he could"
   Captain Sofring Hansson:
     "If more ballast had come into the ship, then the scuppers
      would have been under the water and the ports as well, which
      could not happen if the guns were to be used."
   Fleming to Matsson on the quay:
     "You are loading too much ballast, so that the gunports will
      come too close to the water"
   THE CORRECTION AND THE DISEASE WERE THE SAME MOVE.

   THE SILL HEIGHT -- TWO WITNESSES, TWO ANSWERS, AND THE SCRIPT
   SAYS SO.  Erich Jonsson: "the gunports lay only 3 1/2 feet from
   the water".  Petter Gierdsson: "about 4 or 4 1/2 feet".  The
   script speaks "about four feet" and in the same breath that the
   witnesses did not agree.  The translator's metric conversions
   (1.04 m, 1.19-1.34 m) are NEVER spoken.

   THE SAILS.  Gierdsson: "they had no more up than both topsails,
   the fore course and the mizzen" -- four.  Agrees with the
   museum's narrative page: four of ten raised.  Two independent
   statements, same number.

   THE BUILDERS' ANSWER -- the beat the piece turns on:
     "Then the prosecutor answered that if it was built
      unpunishably, what is the reason it capsized?  They answered
      that they did not know, God must know."
   Eight further opinions follow under "The discourse and opinions
   of those called outside of the inquest": narrow in the bottom,
   no belly, hold too small, timbering too heavy, ballast too high
   on the riders, two feet more draught.  EIGHT MEN, EIGHT
   PHRASINGS, NOT ONE NUMBER BETWEEN THEM.

   THE DAY-AFTER HEARING, 11 August 1628.  Vasamuseet's own clean
   transcription of Sofring Hansson's hearing:
     "Feelet inthet annat an ranckhet"  -- the fault nothing other
     than crankness.

   THE MUSEUM'S NARRATIVE PAGES, read 2026-12-14: 10 August 1628;
   four of ten sails raised; gunports open and a salute fired;
   around thirty died; 120 metres to shore; 32 metres of water;
   120 tons of stone ballast.

   THE ONE NUMBER NOT FROM THE RECORD.  "About thirteen hundred
   metres" is the museum's BrickWrecks exhibition text.  No
   measurement behind it in anything read here, and English
   Wikipedia's "roughly 1,300 m" carries no citation at all.  It is
   spoken once and flagged here as the weakest figure in the piece.

   THE LAST LINE, COMPUTED.  1628 to 1746 is 118 years.  The
   arithmetic a heel needs -- a metacentre, a righting moment -- is
   first set out in Bouguer, "Traite du navire", Jombert, 1746
   (verified from the BnF catalogue; the book was NOT opened), with
   Euler's "Scientia navalis" in 1749.  THE SCRIPT SAYS "MORE THAN
   A CENTURY LATER" AND NOT A DATE.

   CUT -- claims that did not survive
   -----------------------------------------------------------------
     * "The hull is asymmetric because two systems of feet were in
       use."  The museum's own object page says only that both
       rule types are found aboard and no two are the same length.
       The step from that to the port-heavy hull appears only in
       news coverage.  CUT ENTIRELY, not hedged.
     * "Roughly double the ballast was needed."  Not in any source
       read here.  CUT.  The record says the hold was full, that
       Fleming thought there was already too much, and that more
       would have drowned the ports.
     * A heel angle in degrees.  CUT.  See above.
     * Any verdict on blame.  No one was punished and this piece
       does not supply the punishment the record withheld.

   WHAT THIS PIECE IS NOT
   -----------------------------------------------------------------
     1. NOT that nobody spoke.  Sofring told Fleming she was crank;
        Fleming watched the test himself and stopped it; Matsson
        argued with Fleming on the quay; Sofring told the inquest he
        was afraid to sail her sister ship.
     2. NOT that the test was ignored.  Fleming acted on it.  The
        claim is narrower: the result could not be compared with
        anything, so there was no threshold to fail.
     3. NOT a dynamics piece.  The hull heels ONCE and holds.  No
        oscillation, no resonance -- that register belongs to #054.
     4. NOT that she was under-ballasted.  That is the folk answer
        the piece refutes.
   ===================================================================== */
const PIECE={ no:93, slug:'vasa', tags:['HISTORY','PHYSICS'],
  strand:'WHAT WENT WRONG',
  verbatim:[0],
  myth:"nobody dared speak",
  title:"she was tested. why did she sail",
  blurb:"Thirty men ran her deck and she heeled one plank, then two, then three. It was a real measurement with nothing to compare it to -- and the only fix would have put her gunports under the water." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=93.2, VOHASH="1e790862b300";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.752,w:["She", "was", "tested.", "Why", "did", "she", "sail?"],t:[0.82, 1.0, 1.2, 1.8, 1.98, 2.16, 2.33]},
  {b:'SAIL',a:4.602,z:9.791,w:["Stockholm,", "the", "tenth", "of", "August,", "sixteen", "twenty", "eight.", "Four", "of", "her", "ten", "sails", "are", "up."],t:[4.612, 5.502, 5.942, 6.382, 6.762, 7.192, 7.622, 8.052, 8.482, 8.67, 8.858, 9.046, 9.235, 9.423, 9.611]},
  {b:'SAIL',a:10.541,z:12.583,w:["The", "lower", "gunports", "are", "open", "for", "the", "salute."],t:[10.541, 10.711, 11.076, 11.441, 11.651, 11.851, 12.021, 12.171]},
  {b:'SINK',a:14.433,z:19.697,w:["A", "gust", "puts", "her", "over,", "the", "water", "goes", "in,", "and", "she", "is", "gone", "in", "about", "thirteen", "hundred", "metres."],t:[14.433, 14.553, 14.933, 15.173, 15.423, 15.993, 16.273, 16.813, 17.473, 17.523, 17.64, 17.806, 17.973, 18.153, 18.283, 18.694, 19.106, 19.517]},
  {b:'SINK',a:20.447,z:23.71,w:["Around", "thirty", "people", "died,", "within", "sight", "of", "the", "shore."],t:[20.447, 20.987, 21.527, 22.437, 22.447, 22.827, 23.147, 23.267, 23.457]},
  {b:'TEST',a:25.56,z:29.394,w:["Weeks", "earlier,", "at", "the", "quay,", "the", "same", "ship", "had", "already", "been", "tested."],t:[25.56, 26.03, 26.88, 27.07, 27.54, 27.86, 28.02, 28.23, 28.46, 28.59, 28.91, 29.09]},
  {b:'TEST',a:30.144,z:33.343,w:["Men", "ran", "from", "one", "rail", "to", "the", "other", "to", "make", "her", "roll."],t:[30.144, 30.414, 30.754, 31.044, 31.314, 31.854, 31.894, 32.124, 32.664, 32.734, 32.954, 33.163]},
  {b:'PLANKS',a:35.193,z:38.297,w:["The", "first", "pass", "heeled", "her", "one", "plank.", "The", "second,", "two."],t:[35.193, 35.403, 35.743, 36.088, 36.433, 36.643, 36.833, 37.433, 37.593, 37.923]},
  {b:'PLANKS',a:39.047,z:43.134,w:["The", "third,", "three", "planks,", "and", "the", "admiral", "watching", "ordered", "it", "stopped."],t:[39.067, 39.367, 40.177, 40.657, 41.407, 41.527, 41.647, 41.947, 42.297, 42.607, 42.707]},
  {b:'FIX',a:44.984,z:47.953,w:["The", "fix", "is", "obvious.", "Put", "more", "stone", "in", "the", "bottom."],t:[44.984, 45.274, 45.564, 45.754, 46.744, 46.914, 47.044, 47.274, 47.344, 47.474]},
  {b:'FIX',a:48.703,z:52.305,w:["The", "master", "had.", "He", "testified", "he", "stowed", "as", "much", "as", "would", "fit."],t:[48.703, 48.953, 49.463, 49.983, 50.113, 50.663, 50.963, 51.223, 51.403, 51.613, 51.743, 52.073]},
  {b:'TRAP',a:54.155,z:57.884,w:["The", "captain", "testified", "that", "more", "would", "have", "put", "the", "gunports", "under", "water."],t:[54.155, 54.385, 54.925, 55.645, 55.875, 56.115, 56.255, 56.375, 56.495, 56.905, 57.315, 57.565]},
  {b:'TRAP',a:58.634,z:63.548,w:["They", "sat", "about", "four", "feet", "above", "it,", "and", "the", "witnesses", "did", "not", "agree", "on", "that", "either."],t:[58.634, 58.964, 59.294, 59.464, 59.774, 60.034, 60.624, 60.654, 60.884, 61.314, 61.794, 62.014, 62.634, 62.644, 62.784, 63.224]},
  {b:'ASK',a:65.398,z:68.07,w:["The", "inquiry", "asked", "the", "builders", "what", "the", "cause", "was."],t:[65.408, 65.588, 66.038, 66.358, 66.588, 67.068, 67.328, 67.518, 67.828]},
  {b:'ASK',a:68.82,z:71.228,w:["They", "answered", "that", "they", "did", "not", "know.", "God", "must", "know."],t:[68.82, 69.03, 69.46, 69.67, 69.87, 70.04, 70.41, 70.6, 70.78, 71.02]},
  {b:'GAP',a:73.078,z:77.359,w:["The", "test", "had", "worked.", "It", "gave", "a", "real", "answer", "and", "there", "was", "nothing", "to", "compare", "it", "to."],t:[73.078, 73.228, 73.438, 73.588, 74.078, 74.218, 74.448, 74.508, 74.718, 75.328, 75.448, 75.768, 75.958, 76.398, 76.748, 76.978, 77.098]},
  {b:'GAP',a:78.109,z:83.267,w:["The", "arithmetic", "that", "turns", "a", "heel", "into", "a", "number", "arrived", "more", "than", "a", "century", "later."],t:[78.119, 78.329, 79.089, 79.349, 79.719, 79.789, 80.109, 80.349, 80.429, 80.929, 81.849, 82.269, 82.349, 82.399, 82.809]},
  {b:'END',a:85.117,z:88.611,w:["A", "line", "of", "men,", "three", "passes,", "and", "no", "way", "to", "write", "it", "down."],t:[85.117, 85.207, 85.577, 85.757, 86.397, 86.737, 87.357, 87.537, 87.657, 87.837, 87.987, 88.237, 88.367]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.752},
  SAIL:{sc:4.2,a:4.602,z:12.583},
  SINK:{sc:14.03,a:14.433,z:23.71},
  TEST:{sc:25.16,a:25.56,z:33.343},
  PLANKS:{sc:34.79,a:35.193,z:43.134},
  FIX:{sc:44.58,a:44.984,z:52.305},
  TRAP:{sc:53.76,a:54.155,z:63.548},
  ASK:{sc:65.0,a:65.398,z:71.228},
  GAP:{sc:72.68,a:73.078,z:83.267},
  END:{sc:84.72,a:85.117,z:88.611},
};
const SENT={
  HOOK:[0],
  SAIL:[1,2],
  SINK:[3,4],
  TEST:[5,6],
  PLANKS:[7,8],
  FIX:[9,10],
  TRAP:[11,12],
  ASK:[13,14],
  GAP:[15,16],
  END:[17],
};
/* ===== every number, with where it came from ======================== */
const NMEN=30;                 /* "allowed 30 men to run back and forth" */
const PASSES=[1,2,3];          /* "one plank ... two planks ... three"   */
const SAILS_UP=4, SAILS_ALL=10;/* Gierdsson, and the museum's page       */
const DIST_M=1300;             /* museum exhibition text -- WEAKEST      */
const SHORE_M=120;             /* museum: "only 120 metres to shore"     */
const DEAD=30;                 /* museum: "around thirty died"           */
const BALLAST_T=120;           /* museum: "120 tons of stone"            */
const SILL_LO=3.5, SILL_HI=4.5;/* Jonsson 3 1/2 ft; Gierdsson 4 or 4 1/2 */
const YEAR_SANK=1628, YEAR_MATH=1746;   /* Bouguer, Traite du navire     */
const CENTURY=YEAR_MATH-YEAR_SANK;      /* 118 -- "more than a century"  */
/* eight opinions, "of those called outside of the inquest"              */
const OPINIONS=['NARROW IN THE BOTTOM','NO BELLY','THE HOLD TOO SMALL',
                'THE TIMBERING TOO HEAVY','BALLAST TOO HIGH',
                'TWO FEET MORE DRAUGHT','BUILT WITHOUT A MODEL',
                'TOO LITTLE BREADTH'];

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const seq=(n)=>Array.from({length:Math.max(0,Math.round(n))},(_,i)=>i);

/* --- self-check -------------------------------------------------- */
(()=>{ const bad=[];
  if(PASSES.length!==3)              bad.push('the test was three passes');
  if(PASSES.some((p,i)=>p!==i+1))    bad.push('the planks do not go one, two, three');
  if(!(SAILS_UP<SAILS_ALL))          bad.push('more sails were up than she had');
  if(SAILS_ALL-SAILS_UP!==6)         bad.push('six sails were not furled');
  if(!(SHORE_M<DIST_M))              bad.push('she sank further from shore than she sailed');
  if(!(SILL_LO<SILL_HI))             bad.push('the two witnesses do not bracket');
  if(Math.round((SILL_LO+SILL_HI)/2)!==4) bad.push('the two answers do not average to about four feet');
  if(CENTURY<100)                    bad.push('the arithmetic did not arrive more than a century later');
  if(OPINIONS.length!==8)            bad.push('there were eight opinions');
  if(new Set(OPINIONS).size!==8)     bad.push('two opinions are the same phrasing');
  if(bad.length) console.error('#093 self-check: '+bad.join(' | '));
})();

/* ===== the one instrument: a hull in section, with a waterline =====
   Drawn once in the cold open and never replaced.  Local coordinates
   put the ORIGIN ON THE WATERLINE at rest, x across, y UP.          */
const HX=216, HY=318;                    /* the waterline, on screen  */
const DECK=74, BILGE=-64, KEEL=-118;     /* local heights             */
const HBD=138, HBW=128, HBB=106, HBK=28; /* half-breadths at each     */
const STRAKE=10;                         /* one plank                 */
const SILL_Y=22, SILL_W=24, SILL_H=16;   /* the lower gunports        */

const hb=(y)=> y>=0    ? HBW+(HBD-HBW)*(y/DECK)
             : y>=BILGE? HBB+(HBW-HBB)*((y-BILGE)/(0-BILGE))
             :           HBK+(HBB-HBK)*((y-KEEL)/(BILGE-KEEL));

function rot(x,y,th,dy){
  const c=Math.cos(th), s=Math.sin(th);
  return [HX+(x*c-y*s), HY-(x*s+y*c)+(dy||0)];
}

function hull(o){
  const k=o.k===undefined?1:o.k, th=o.heel||0, dy=o.dy||0;
  const YS=[DECK,0,BILGE,KEEL];
  const out=[];
  for(const y of YS) out.push(rot(-hb(y),y,th,dy));
  for(let i=YS.length-1;i>=0;i--) out.push(rot(hb(YS[i]),YS[i],th,dy));
  out.push(out[0]);
  /* the sea inside her, if she is taking it */
  const fl=H.clamp(o.flood||0);
  if(fl>0.02){
    const top=KEEL+(DECK-KEEL)*fl;
    const wl=HY+dy;                 /* water inside her is still LEVEL */
    for(let y=KEEL+4;y<top;y+=6){
      let a=rot(-hb(y)+5,y,th,dy), b=rot(hb(y)-5,y,th,dy);
      if(a[1]<wl&&b[1]<wl) continue;              /* wholly above the sea */
      if(a[1]<wl||b[1]<wl){                       /* trim at the surface  */
        const hi=a[1]<b[1]?a:b, lo=a[1]<b[1]?b:a;
        const t=(wl-hi[1])/(lo[1]-hi[1]);
        const c=[hi[0]+(lo[0]-hi[0])*t,wl];
        a=c; b=lo;
      }
      linePix([a,b],H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.42),3);
    }
  }
  /* the stone in the bottom */
  const st=H.clamp(o.stone||0);
  if(st>0.02){
    const top=KEEL+(0-KEEL)*st;
    let s=16281;
    for(let y=KEEL+5;y<top;y+=9){
      const w=hb(y)-8;
      for(let x=-w;x<w;x+=16){
        s=(s*16807)%2147483647;
        const j=(s/2147483647-0.5)*4;
        const p=rot(x+j,y,th,dy);
        rect(Math.round(p[0]),Math.round(p[1])-3,11,6,dim(0.60));
      }
    }
  }
  /* her planking.  THE HEEL IS MEASURED IN THESE AND NEVER IN DEGREES */
  const nm=Math.round(o.marks||0);
  for(let i=0;;i++){
    const y=DECK-i*STRAKE; if(y<BILGE) break;
    const a=rot(-hb(y),y,th,dy), b=rot(hb(y),y,th,dy);
    /* a plank only counts if it was ABOVE the water at rest and the
       heel has put it under -- that is what "one plank" means        */
    const low=a[1]>b[1]?a:b, hi=a[1]>b[1]?b:a;
    const isMark=(y>0)&&(low[1]>HY+dy);
    linePix([a,b],dim(0.74),1);
    if(isMark){                       /* only the part that went under */
      const wl=HY+dy, t=(wl-hi[1])/(low[1]-hi[1]);
      const cx=hi[0]+(low[0]-hi[0])*t;
      linePix([[cx,wl],low],H.rgba(H.mix(P.red,P.ink,0.20),k*0.95),2);
    }
  }
  /* the hull itself */
  linePix(out,dim(0.42),2);
  /* the gunports: one each side, hinged at the top */
  const op=H.clamp(o.ports||0);
  for(const sd of [-1,1]){
    const x=sd*hb(SILL_Y), p=rot(x,SILL_Y,th,dy), q=rot(x,SILL_Y-SILL_H,th,dy);
    linePix([p,q],H.rgba(H.mix(P.gold,P.ink,0.16),k*0.9),2);
    if(op>0.02){
      const ang=th+sd*op*0.9;
      const lx=p[0]+Math.cos(ang)*SILL_W*sd, ly=p[1]-Math.sin(ang)*SILL_W*sd;
      linePix([p,[lx,ly]],H.rgba(H.mix(P.gold,P.ink,0.16),k*0.8),2);
    }
  }
  return {th:th,dy:dy,marks:nm};
}

/* the sea, drawn across the whole frame at one height */
function sea(o){
  const k=o.k===undefined?1:o.k, y=HY+(o.dy||0);
  linePix([[40,y],[392,y]],H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.8),2);
  for(let x=46;x<392;x+=26)
    linePix([[x,y+6],[x+12,y+6]],H.rgba(H.mix(P.cyan,P.ink,0.26),k*0.35),1);
}

/* ===== the ten sails, four of them up ============================== */
const SLX=76, SLY=152, SLW=22, SLP=30, SLH=44;
function sails(o){
  const k=o.k===undefined?1:o.k, up=H.clamp(o.up||0);
  for(let i=0;i<SAILS_ALL;i++){
    const x=SLX+i*SLP, isup=i<SAILS_UP;
    const u=isup?H.clamp(up*SAILS_UP-i):0;
    const h=8+(SLH-8)*u;
    linePix([[x+SLW/2,SLY],[x+SLW/2,SLY+SLH]],dim(0.74),1);
    rect(x,SLY+SLH-h,SLW,h,
         isup?H.rgba(H.mix(P.bone,P.ink,0.46),k):H.rgba(H.mix(P.bone,P.ink,0.80),k));
  }
  return SAILS_UP;
}

/* ===== the thirty men, counted on and then run across ============== */
const MNY=246;
function men(o){
  const k=o.k===undefined?1:o.k, n=Math.round(H.clamp(o.n||0)*NMEN);
  const u=o.u||0, th=o.heel||0, dy=o.dy||0;
  for(let i=0;i<n;i++){
    const span=hb(DECK)-26;
    const base=-span+ (i%15)*(2*span/15);
    const x=base*(1-u*0.0)+u*(span*1.1)*0 + (u*2-1)*span*0.55 + (i%15)*(2*span/15)*0;
    const lx=-span+(i%15)*(2*span/14.5), row=Math.floor(i/15);
    const px2=lx*(1-u)+(-lx)*u;
    const p=rot(px2,DECK+8+row*9,th,dy);
    rect(Math.round(p[0])-2,Math.round(p[1])-7,5,8,H.rgba(H.mix(P.cyan,P.ink,0.26),k));
  }
  return n;
}

/* ===== the empty column: where a comparison would go =============== */
const COLX=292, COLY=360, COLW=72, COLH=150;
function compare(o){
  const k=o.k===undefined?1:o.k, fill=H.clamp(o.fill||0);
  const CY=COLY+(o.dy||0);
  linePix([[COLX,CY],[COLX,CY+COLH],[COLX+COLW,CY+COLH],[COLX+COLW,CY]],
          dim(0.60),1);
  if(fill>0.02){
    const n=Math.round(fill*8);
    for(let i=0;i<n;i++){
      const u=i/7, x=COLX+4+u*(COLW-8);
      const y=CY+COLH-6-Math.round(Math.pow(u,1.7)*(COLH-18));
      rect(x,y,5,5,H.rgba(H.mix(P.gold,P.ink,0.16),k));
    }
  }
}

/* ===== the three heel marks, kept ================================== */
const TKX=56, TKY=520, TKP=28;
function tally(o){
  const k=o.k===undefined?1:o.k, n=Math.round(o.n||0), ty=TKY+(o.dy||0);
  for(let i=0;i<n;i++){
    for(let j=0;j<=i;j++)
      rect(TKX+i*TKP,ty-j*12,22,7,H.rgba(H.mix(P.red,P.ink,0.20),k));
  }
  return n;
}

/* ===== the cold open: the hull at the quay, one lid opening ======== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.20,0.90));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.SAIL.sc-0.35)));
  /* drawn low, clear of the dialog band */
  sea({k:k,dy:150});
  hull({k:k,dy:150,ports:g});
}

/* ===== the piece's declarations ==================================== */
const Q={open:{cx:216,cy:450,ground:520}};
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[2].t[2]-0.25).toFixed(3), t1:+(VO[2].t[2]+1.30).toFixed(3),
          a:[320,470], b:[HX+HBW-10,HY-SILL_Y], r:PARK});
  A.push({t0:+(VO[8].t[2]-0.25).toFixed(3), t1:+(VO[8].t[2]+1.30).toFixed(3),
          a:[320,470], b:[HX+HBW-20,HY+18], r:PARK});
  return A; })();

const CAPS=[['FOUR OF HER TEN SAILS.',1,6],
            ['THE LOWER GUNPORTS ARE OPEN.',2,7],
            ['A GUST PUTS HER OVER.',3,6],
            ['THIRTY DIED, IN SIGHT OF SHORE.',4,8],
            ['SHE HAD ALREADY BEEN TESTED.',5,7],
            ['MEN RAN FROM RAIL TO RAIL.',6,7],
            ['ONE PLANK. THEN TWO.',7,5],
            ['THREE, AND HE STOPPED IT.',8,6],
            ['PUT MORE STONE IN THE BOTTOM.',9,7],
            ['AS MUCH AS WOULD FIT.',10,6],
            ['MORE WOULD DROWN THE PORTS.',11,7],
            ['ABOUT FOUR FEET. THEY DISAGREED.',12,8],
            ['THE INQUIRY ASKED THE BUILDERS.',13,8],
            ['THEY SAID GOD MUST KNOW.',14,6],
            ['NOTHING TO COMPARE IT TO.',15,6],
            ['THE ARITHMETIC CAME LATER.',16,7],
            ['NO WAY TO WRITE IT DOWN.',17,6]];
const BOOSTS=[[1,6,1.56,0.42],[2,7,1.52,0.38],[3,6,1.58,0.44],
              [4,8,1.60,0.46],[5,7,1.54,0.40],[6,7,1.56,0.42],
              [7,5,1.52,0.38],[8,6,1.60,0.46],[9,7,1.58,0.44],
              [10,6,1.54,0.40],[11,7,1.56,0.42],[12,8,1.52,0.38],
              [13,8,1.60,0.46],[14,6,1.58,0.44],[15,6,1.54,0.40],
              [16,7,1.56,0.42],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.SAIL.sc   ? 'ONE HULL, IN SECTION'
  : T<BEAT.SINK.sc   ? '10 AUGUST 1628'
  : T<BEAT.TEST.sc   ? 'SHE IS GONE'
  : T<BEAT.PLANKS.sc ? 'WEEKS EARLIER, AT QUAY'
  : T<BEAT.FIX.sc    ? 'ONE PLANK, TWO, THREE'
  : T<BEAT.TRAP.sc   ? 'PUT MORE STONE IN'
  : T<BEAT.ASK.sc    ? 'THE PORTS GO UNDER'
  : T<BEAT.GAP.sc    ? 'WHAT WAS THE CAUSE?'
  : T<BEAT.END.sc    ? 'NOTHING TO COMPARE'
  :                    'NO WAY TO WRITE IT DOWN';
const WINNAME='vasa';
const MUSIC=[76,[87.31,103.83,130.81,155.56,130.81,116.54,103.83,87.31]];
function SCORE_EVENTS(add,w){
  add(w(1,3),'open');
  for(let i=0;i<SAILS_UP;i++) add(VO[1].t[4]+i*0.40,'draw');
  add(w(2,4),'open');
  add(w(3,3),'splash');
  for(let i=0;i<6;i++) add(VO[3].t[5]+i*0.22,'sub');
  add(w(4,3),'bass');
  add(w(5,4),'click');
  for(let i=0;i<10;i++) add(VO[6].t[2]+i*0.20,'tag',i%3);
  for(let i=0;i<3;i++) add(VO[7].t[2]+i*0.70,'knock');
  add(w(8,3),'crack');
  for(let i=0;i<8;i++) add(VO[9].t[3]+i*0.22,'crumble');
  add(w(10,4),'mos');
  add(w(11,4),'splash');
  for(let i=0;i<OPINIONS.length;i++) add(VO[13].t[2]+i*0.26,'blip',i%4);
  add(w(14,3),'zap',0);
  add(w(15,4),'note',0);
  add(BEAT.END.sc+0.3,'bass');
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

    /* ============ SAIL -- four of ten, and the ports open ========== */
    if(T>=BEAT.SAIL.sc&&T<BEAT.SINK.sc){
      HEAD('10 AUGUST 1628');
      const a=H.clamp(mp(VO[1].t[4],VO[1].z));
      const b=H.clamp(mp(VO[2].t[2],VO[2].z));
      sails({k:1,up:a});
      sea({k:1});
      hull({k:1,ports:b});
      if(a>0.3){
        px(SAILS_UP+' OF '+SAILS_ALL,SLX,SLY-26,14,CYAN,null,'"Silkscreen"');
        px('SAILS UP',SLX+96,SLY-26,14,FAINT,null,'"Silkscreen"');
      }
      if(b>0.4){
        px('THE LOWER GUNPORTS',56,470,14,GOLD,null,'"Silkscreen"');
        px('OPEN, FOR THE SALUTE',56,492,14,GOLD,null,'"Silkscreen"');
      }
      if(b>0.8) px('THE SILLS SIT ABOVE THE WATER',56,526,14,FAINT,null,'"Silkscreen"');
      NOTE('STOCKHOLM, AT THE QUAY',560);
    }

    /* ============ SINK -- one heel, and she is gone ================ */
    if(T>=BEAT.SINK.sc&&T<BEAT.TEST.sc){
      HEAD('SHE IS GONE');
      const a=H.clamp(mp(VO[3].t[2],VO[3].t[10]));   /* the heel        */
      const b=H.clamp(mp(VO[3].t[10],VO[3].z));      /* the water in    */
      const c=H.clamp(mp(VO[4].t[2],VO[4].z));       /* down she goes   */
      const th=a*0.46;
      sails({k:1-c*0.9,up:1});
      sea({k:1});
      hull({k:1,heel:th,ports:1,flood:b*0.72,dy:c*150,side:1});
      if(a>0.5&&c<0.1) px('THE LOWEST SILL CROSSES IT',56,470,14,RED,null,'"Silkscreen"');
      if(b>0.4&&c<0.1) px('THE WATER GOES IN',56,492,14,RED,null,'"Silkscreen"');
      if(c>0.15){
        linePix([[40,560],[392,560]],dim(0.70),1);
        px(DEAD+' DIED',56,420,32,RED,null,'"Silkscreen"');
        if(c>0.5){
          linePix([[56,470],[56+Math.round(300*SHORE_M/DIST_M),470]],CYAN,2);
          px('TO SHORE',56,478,14,CYAN,null,'"Silkscreen"');
          linePix([[56,510],[356,510]],H.rgba(H.mix(P.bone,P.ink,0.62),0.8),2);
          px('SHE SAILED THIS FAR',56,518,14,FAINT,null,'"Silkscreen"');
        }
      }
      NOTE('ABOUT '+DIST_M+' METRES, THE MUSEUM SAYS',584);
    }

    /* ============ TEST -- wound back, and the men counted on ======= */
    if(T>=BEAT.TEST.sc&&T<BEAT.PLANKS.sc){
      HEAD('WEEKS EARLIER, AT THE QUAY');
      const a=H.clamp(mp(VO[5].t[2],VO[5].z));       /* the wind-back   */
      const b=H.clamp(mp(VO[6].t[2],VO[6].t[6]));    /* counted on      */
      const c=H.clamp(mp(VO[6].t[6],VO[6].z));       /* run across      */
      sea({k:1});
      hull({k:1,dy:(1-a)*150,flood:(1-a)*0.5,stone:0.34});
      if(a>0.6) men({k:1,n:b,u:c,dy:0});
      if(b>0.3) px('A LINE OF MEN ON THE DECK',56,470,14,CYAN,null,'"Silkscreen"');
      if(c>0.3) px('RAIL TO RAIL, TO MAKE HER ROLL',56,492,14,CYAN,null,'"Silkscreen"');
      if(a>0.8) px('BALLAST ALREADY ABOARD',56,526,14,FAINT,null,'"Silkscreen"');
      NOTE('ALONGSIDE, NOT UNDER SAIL',560);
    }

    /* ============ PLANKS -- one, two, three, and he stopped it ===== */
    if(T>=BEAT.PLANKS.sc&&T<BEAT.FIX.sc){
      HEAD('ONE PLANK, TWO, THREE');
      const a=H.clamp(mp(VO[7].t[2],VO[7].z));
      const b=H.clamp(mp(VO[8].t[2],VO[8].z));
      const n=b>0.25?3:(a>0.55?2:(a>0.1?1:0));
      const th=-n*0.072;
      sea({k:1});
      hull({k:1,heel:th,stone:0.34});
      men({k:1,n:1,u:1,heel:th});
      if(n>0){
        tally({k:1,n:n});
        px('PLANKS UNDER THE WATER',56,466,14,RED,null,'"Silkscreen"');
      }
      if(b>0.55){
        px('THE ADMIRAL STOPPED IT',170,480,14,GOLD,null,'"Silkscreen"');
        px('IT WOULD HAVE CAPSIZED',170,502,14,GOLD,null,'"Silkscreen"');
      }
      if(b>0.85) px('HER OWN PLANKING. NO DEGREES.',56,546,14,FAINT,null,'"Silkscreen"');
      NOTE(NMEN+' MEN, THREE PASSES',584);
    }

    /* ============ FIX -- more stone, and the hold already full ===== */
    if(T>=BEAT.FIX.sc&&T<BEAT.TRAP.sc){
      HEAD('PUT MORE STONE IN');
      const a=H.clamp(mp(VO[9].t[3],VO[9].z));
      const b=H.clamp(mp(VO[10].t[2],VO[10].z));
      sea({k:1});
      hull({k:1,stone:0.34+a*0.52});
      /* stones that bounce off the top, because there is nowhere left */
      if(b>0.2){
        for(let i=0;i<6;i++){
          const u=H.clamp(b*6-i), x=HX-70+i*28;
          const y=200+Math.round(Math.sin(u*Math.PI)*-40)+Math.round(u*54);
          rect(x,y,11,6,dim(0.60));
        }
      }
      if(a>0.5) px('THE OBVIOUS FIX',56,470,14,FAINT,null,'"Silkscreen"');
      if(b>0.4) px('AS MUCH AS WOULD FIT',56,492,14,RED,null,'"Silkscreen"');
      if(b>0.7) px('HE WENT BELOW WITH A LIGHT',56,514,14,RED,null,'"Silkscreen"');
      NOTE(BALLAST_T+' TONS OF STONE ALREADY IN HER',584);
    }

    /* ============ TRAP -- the cure closes the gunports ============= */
    if(T>=BEAT.TRAP.sc&&T<BEAT.ASK.sc){
      HEAD('THE PORTS GO UNDER');
      const a=H.clamp(mp(VO[11].t[2],VO[11].z));
      const b=H.clamp(mp(VO[12].t[3],VO[12].z));
      sea({k:1,dy:-a*SILL_Y*1.25});
      hull({k:1,stone:0.86,ports:1-a});
      if(a>0.6) px('UPRIGHT, AND ALREADY UNDER',56,470,14,RED,null,'"Silkscreen"');
      if(a>0.8) px('THE CURE CLOSES THE GUNS',56,492,14,RED,null,'"Silkscreen"');
      if(b>0.15){
        /* the two witnesses, OUTSIDE her: the hull ends at x 354 */
        const wl=HY-Math.round(a*SILL_Y*1.25), SX=366, FT=18;
        const yl=wl-Math.round(SILL_LO*FT), yh=wl-Math.round(SILL_HI*FT);
        linePix([[SX,wl],[SX,wl-5*FT]],dim(0.46),1);
        for(let y=wl;y>wl-5*FT;y-=FT) linePix([[SX-4,y],[SX+4,y]],dim(0.40),1);
        linePix([[SX-9,yl],[SX+9,yl]],H.rgba(H.mix(P.gold,P.ink,0.16),0.95),2);
        linePix([[SX-9,yh],[SX+9,yh]],H.rgba(H.mix(P.cyan,P.ink,0.26),0.95),2);
        px(SILL_LO+'',SX+14,yl-7,14,GOLD,null,'"Silkscreen"');
        px(SILL_HI+'',SX+14,yh-7,14,CYAN,null,'"Silkscreen"');
        px('FEET',SX-10,wl-5*FT-22,14,FAINT,null,'"Silkscreen"');
        if(b>0.6) px('TWO WITNESSES. TWO ANSWERS.',56,526,14,FAINT,null,'"Silkscreen"');
      }
      NOTE('ABOUT FOUR FEET ABOVE THE WATER',560);
    }

    /* ============ ASK -- eight opinions, then nothing ============== */
    if(T>=BEAT.ASK.sc&&T<BEAT.GAP.sc){
      HEAD('WHAT WAS THE CAUSE?');
      const a=H.clamp(mp(VO[13].t[2],VO[13].z));
      const b=H.clamp(mp(VO[14].t[2],VO[14].z));
      /* she fades out before the list reaches her: the opinions own it */
      const gone=1-H.clamp(a*3);
      if(gone>0.02){ sea({k:0.5*gone}); hull({k:0.55*gone,heel:-3*0.072}); }
      for(let i=0;i<OPINIONS.length;i++){
        const on=H.clamp(a*OPINIONS.length-i)*(1-H.clamp(b*OPINIONS.length-(7-i)));
        if(on<0.03) continue;
        px('- '+OPINIONS[i],56,150+i*34,14,
           H.rgba(H.mix(P.bone,P.ink,0.46),on),null,'"Silkscreen"');
      }
      if(b>0.55){
        px('THEY DID NOT KNOW.',56,470,20,RED,null,'"Silkscreen"');
        px('GOD MUST KNOW.',56,500,20,RED,null,'"Silkscreen"');
      }
      if(a>0.85&&b<0.3) px('EIGHT MEN. NOT ONE NUMBER.',56,470,14,GOLD,null,'"Silkscreen"');
      NOTE('THE HEEL IS STILL THREE PLANKS',584);
    }

    /* ============ GAP -- three marks, and an empty column ========== */
    if(T>=BEAT.GAP.sc&&T<BEAT.END.sc){
      HEAD('NOTHING TO COMPARE');
      const a=H.clamp(mp(VO[15].t[3],VO[15].z));
      const b=H.clamp(mp(VO[16].t[4],VO[16].z));
      const UP=-190;                 /* fill the frame from the top    */
      tally({k:1,n:3,dy:UP});
      px('THE TEST GAVE AN ANSWER',56,276,14,RED,null,'"Silkscreen"');
      compare({k:1,fill:b,dy:UP+30});
      if(a>0.3) px('AGAINST WHAT?',COLX+COLW,COLY+UP+6,14,GOLD,'right','"Silkscreen"');
      if(a>0.7) px('THE COLUMN IS EMPTY',56,370,14,FAINT,null,'"Silkscreen"');
      if(b>0.2){
        px(CENTURY+' YEARS',56,440,32,GOLD,null,'"Silkscreen"');
        px('BEFORE A HEEL BECAME A NUMBER',56,482,14,GOLD,null,'"Silkscreen"');
      }
      NOTE('A REAL MEASUREMENT, NO SCALE',560);
    }

    /* ============ END ============================================== */
    if(T>=BEAT.END.sc){
      tally({k:1,n:3});
      px('ONE PLANK, TWO, THREE',56,466,14,RED,null,'"Silkscreen"');
      compare({k:1,fill:0});
      px('STILL EMPTY',COLX+COLW,COLY-24,14,GOLD,'right','"Silkscreen"');
      CARD(56,120,316,128);
      const BL=['SHE WAS TESTED, AND SHE FAILED',
                'THE ONLY FIX DROWNED HER GUNS',
                'EIGHT MEN, NOT ONE NUMBER',
                'THE SCALE WAS A CENTURY AWAY'];
      BL.forEach((s,i)=>{ const kk=H.clamp(mp(BEAT.END.sc+0.5+i*0.8,BEAT.END.sc+1.1+i*0.8));
        if(kk>0.02) px('· '+s,66,130+i*26,14,H.rgba(H.mix(P.bone,P.ink,0.36),kk),null,'"Silkscreen"'); });
      NOTE('NO WAY TO WRITE IT DOWN',560);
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
