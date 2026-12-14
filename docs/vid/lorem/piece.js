/* =====================================================================
   #078  lorem -- WHAT IS THE FAKE LATIN?            (MECHANISM)

   THE ARGUMENT
     The placeholder is not nonsense. One of its words, consectetur, is
     rare enough to be a fingerprint, and it leads to one book: Cicero,
     De finibus bonorum et malorum, Book I, sections 32-33. Forty-one of
     the block's sixty-nine words are in that passage unaltered; most of
     the rest are the same words with their ends filed off. The first
     word is the exception -- lorem is not a word in any language. It is
     dolorem with the front of it missing. And in the 1914 Loeb
     translation the Latin page ends, mid-word, on "qui do-", and the
     next Latin page opens "lorem ipsum quia dolor sit amet". Two
     letters lost in a gutter, reprinted ever since.

   THE SOURCES, all read 2026-12-13.

     THE LATIN. Cicero, De finibus bonorum et malorum, Liber Primus
     32-33, as the plain text served by The Latin Library
     (thelatinlibrary.com/cicero/fin1.shtml). That text is carried in
     full in the body of this piece and the counting is done against it
     here, at run time, rather than quoted from anyone.
     CONDITION: this is an edited classical text, not a manuscript, and
     two orthographic differences are load-bearing. The Latin Library
     prints "non numquam" and "eius modi" as two words each; the 1914
     Loeb prints "nonnumquam" and "eiusmodi". The placeholder's
     "eiusmod" is a clean truncation of the LOEB's one-word form, so
     the Loeb is the edition this piece follows for the cut and the
     Latin Library is the edition it follows for the sentence.

     THE TRANSLATION AND THE CUT. Cicero, De Finibus Bonorum et Malorum,
     with an English translation by H. Rackham, Loeb Classical Library,
     London: Heinemann / New York: Macmillan, MCMXIV. Read as the
     Google-digitised scan at archive.org/details/definibusbonoru02cicegoog,
     by way of its OCR transcription, not the page images. One Latin
     page ends, verbatim, "Neque porro quisquam est qui do-" and the
     next opens "lorem ipsum quia dolor sit amet, consectetur, adipisci
     velit, sed quia nonnumquam eiusmodi tempora incidunt ut labore et
     dolore magnam aliquam quaerat voluptatem."
     The facing English page breaks mid-sentence in the same place, so
     the break is this book's ordinary setting and not a freak. The page
     numbers usually quoted for it are NOT spoken and NOT drawn, because
     they were not read from the images.
     Rackham's sense, for the one argument the piece states: no one
     desires pain for its own sake, "but because occasionally
     circumstances occur in which toil and pain can procure him some
     great pleasure." His words are not quoted on screen, because the
     text most often reprinted as "the 1914 translation" is not what
     the 1914 book says.

     THE BLOCK. The sixty-nine-word string is byte-identical at
     Wikipedia's machine-readable copy (Module:Lorem_ipsum/data) and at
     lipsum.com. BOTH ARE SECONDARY, Wikipedia's own article tags its
     copy "citation needed", and lipsum.com cites nothing at all.
     There is no primary source for this string, so the piece treats it
     as the thing in front of the viewer -- which it demonstrably is --
     and never as a document with a provenance.

   COUNTED HERE, NOT QUOTED. Nobody publishes these figures.
     69 words and 445 characters in the block, 19/17/16/17 per sentence;
     41 of the 69 appear in De finibus 1.32-33 unaltered. The method is
     in the body: lowercase both, take every run of letters as a word,
     and test for membership. The arithmetic is asserted before anything
     is drawn.

   SIX REFUSALS
     1. NOT that the text is meaningless. That is the belief on the
        stamp and the reason the piece exists.
     2. NOT that Cicero is arguing it. Sections 29-33 are Torquatus
        making the Epicurean case, and Cicero spends Book II taking it
        apart. Most retellings say "Cicero proposes". The piece names
        Torquatus.
     3. NO date of first use. Not the 1500s, not 1966. The 1500s story
        was retracted by the man who told it; the 1966 date rests on a
        print-only note nobody here opened. THE ONLY YEAR ON SCREEN IS
        1914, which is printed on a book that was read.
     4. NOT that any particular party invented it. Three stories are
        lined up and each is asked for its artefact; none produces one.
     5. NOT the tidy ending. The close is the page break, which is
        evidence, not "and that is how it was born", which is a story.
     6. NOT a cipher and not a decipherment. Nothing here is decoded;
        a cut is undone.
   ===================================================================== */
const PIECE={ no:78, slug:'lorem', tags:['HISTORY','TECH'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not nonsense",
  title:"what is the fake latin",
  blurb:"One of its words is rare enough to be a fingerprint, and it leads to one book. Forty-one of the sixty-nine words are already in Cicero, untouched -- and the first word is not a word at all." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=90.4, VOHASH="6e744a3c37c1";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:1.773,w:["What", "is", "the", "fake", "latin?"],t:[0.8, 1.01, 1.22, 1.27, 1.41]},
  {b:'EVERYWHERE',a:3.623,z:6.93,w:["You", "have", "read", "the", "first", "three", "words", "of", "this", "more", "times", "than", "you", "could", "count."],t:[3.623, 3.773, 3.973, 4.173, 4.323, 4.573, 4.823, 5.073, 5.183, 5.383, 5.723, 6.263, 6.383, 6.483, 6.693]},
  {b:'RARE',a:8.78,z:13.248,w:["It", "is", "chosen", "to", "say", "nothing.", "But", "one", "of", "its", "words", "is", "too", "rare", "to", "hide", "in."],t:[8.78, 8.99, 9.1, 9.59, 9.75, 9.99, 10.58, 10.82, 11.06, 11.22, 11.46, 11.82, 12.26, 12.37, 12.58, 12.79, 13.06]},
  {b:'RARE',a:13.998,z:16.318,w:["Go", "looking", "for", "that", "word", "and", "you", "land", "on", "one", "book."],t:[14.018, 14.088, 14.398, 14.528, 14.708, 15.058, 15.198, 15.398, 15.658, 15.788, 15.968]},
  {b:'BOOK',a:18.168,z:21.815,w:["Cicero.", "On", "the", "ends", "of", "good", "and", "evil.", "Book", "one."],t:[18.198, 19.168, 19.348, 19.618, 19.998, 20.278, 20.548, 20.818, 21.428, 21.568]},
  {b:'BOOK',a:22.565,z:26.65,w:["Forty", "one", "of", "its", "sixty", "nine", "words", "are", "already", "there,", "untouched."],t:[22.565, 22.82, 23.075, 23.245, 23.498, 23.752, 24.005, 24.445, 24.705, 25.205, 25.915]},
  {b:'ENDINGS',a:28.5,z:30.994,w:["The", "rest", "are", "the", "same", "words", "with", "the", "ends", "filed", "off", "them."],t:[28.51, 28.67, 28.9, 29.07, 29.24, 29.47, 29.79, 30.0, 30.15, 30.35, 30.6, 30.84]},
  {b:'LOREM',a:32.844,z:36.177,w:["All", "but", "the", "first.", "That", "one", "is", "not", "a", "word", "in", "any", "language."],t:[32.844, 33.284, 33.384, 34.124, 34.144, 34.374, 34.544, 34.654, 34.844, 34.924, 35.264, 35.404, 35.614]},
  {b:'LOREM',a:36.927,z:38.979,w:["It", "is", "dolorem,", "with", "the", "front", "of", "it", "missing."],t:[36.927, 37.137, 37.672, 38.207, 38.357, 38.387, 38.547, 38.607, 38.657]},
  {b:'BREAK',a:40.829,z:46.562,w:["Something", "cut", "it.", "In", "a", "translation", "printed", "in", "nineteen", "fourteen,", "the", "latin", "page", "ends", "there."],t:[40.859, 41.779, 41.939, 41.949, 42.149, 42.199, 43.149, 43.739, 44.199, 44.659, 45.119, 45.309, 45.659, 46.089, 46.199]},
  {b:'BREAK',a:47.312,z:49.318,w:["And", "the", "next", "page", "begins", "with", "lorem", "ipsum."],t:[47.312, 47.482, 47.692, 47.882, 48.112, 48.472, 48.692, 48.972]},
  {b:'SENSE',a:51.168,z:53.145,w:["So", "what", "has", "it", "been", "saying,", "all", "this", "time."],t:[51.228, 51.278, 51.508, 51.678, 51.788, 52.018, 52.438, 52.598, 52.868]},
  {b:'SENSE',a:53.895,z:55.705,w:["Nobody", "wants", "pain", "for", "its", "own", "sake."],t:[53.895, 54.275, 54.595, 54.835, 55.035, 55.225, 55.415]},
  {b:'SENSE',a:56.455,z:60.095,w:["But", "a", "person", "will", "take", "on", "work", "that", "hurts,", "when", "what", "it", "buys", "is", "worth", "it."],t:[56.455, 56.665, 56.735, 57.165, 57.455, 57.775, 57.885, 58.175, 58.465, 58.855, 59.075, 59.295, 59.495, 59.645, 59.735, 60.005]},
  {b:'WHO',a:61.945,z:68.03,w:["It", "is", "not", "Cicero", "saying", "it.", "It", "is", "a", "man", "he", "invites", "in", "to", "argue,", "and", "then", "answers", "for", "a", "whole", "book."],t:[61.945, 62.105, 62.325, 62.525, 63.015, 63.465, 63.965, 64.155, 64.335, 64.435, 64.725, 64.915, 65.785, 65.965, 65.975, 66.505, 66.675, 66.905, 67.315, 67.495, 67.535, 67.825]},
  {b:'OPEN',a:69.88,z:73.003,w:["Who", "picked", "it", "up", "for", "printing,", "and", "when,", "nobody", "can", "show", "you."],t:[69.88, 70.07, 70.44, 70.57, 70.68, 70.87, 71.41, 71.6, 72.04, 72.39, 72.57, 72.81]},
  {b:'OPEN',a:73.753,z:78.449,w:["The", "man", "who", "found", "the", "Cicero", "said", "he", "could", "not", "find", "the", "type", "book", "he", "remembered", "it", "from."],t:[73.753, 74.003, 74.253, 74.503, 74.913, 75.163, 75.713, 76.073, 76.223, 76.393, 76.633, 76.793, 76.953, 77.263, 77.643, 77.673, 78.073, 78.183]},
  {b:'END',a:80.299,z:85.781,w:["What", "can", "be", "shown", "is", "the", "break.", "Two", "letters,", "lost", "in", "a", "gutter,", "reprinted", "ever", "since."],t:[80.299, 80.539, 80.719, 80.839, 81.149, 81.269, 81.439, 81.979, 82.239, 83.019, 83.469, 83.539, 83.609, 84.169, 84.949, 85.289]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:1.773},
  EVERYWHERE:{sc:3.22,a:3.623,z:6.93},
  RARE:{sc:8.38,a:8.78,z:16.318},
  BOOK:{sc:17.77,a:18.168,z:26.65},
  ENDINGS:{sc:28.1,a:28.5,z:30.994},
  LOREM:{sc:32.44,a:32.844,z:38.979},
  BREAK:{sc:40.43,a:40.829,z:49.318},
  SENSE:{sc:50.77,a:51.168,z:60.095},
  WHO:{sc:61.55,a:61.945,z:68.03},
  OPEN:{sc:69.48,a:69.88,z:78.449},
  END:{sc:79.9,a:80.299,z:85.781},
};
const SENT={
  HOOK:[0],
  EVERYWHERE:[1],
  RARE:[2,3],
  BOOK:[4,5],
  ENDINGS:[6],
  LOREM:[7,8],
  BREAK:[9,10],
  SENSE:[11,12,13],
  WHO:[14],
  OPEN:[15,16],
  END:[17],
};
/* ===== the two texts, and the counting done against them ============ */
/* The placeholder, byte-identical at Wikipedia's machine-readable copy
   and at lipsum.com, both secondary and both uncited. */
const LOREM='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do '+
'eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad '+
'minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip '+
'ex ea commodo consequat. Duis aute irure dolor in reprehenderit in '+
'voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur '+
'sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt '+
'mollit anim id est laborum.';
/* De finibus bonorum et malorum 1.32-33, as The Latin Library prints it. */
const CICERO='Sed ut perspiciatis, unde omnis iste natus error sit voluptatem '+
'accusantium doloremque laudantium, totam rem aperiam eaque ipsa, quae ab '+
'illo inventore veritatis et quasi architecto beatae vitae dicta sunt, '+
'explicabo. nemo enim ipsam voluptatem, quia voluptas sit, aspernatur aut '+
'odit aut fugit, sed quia consequuntur magni dolores eos, qui ratione '+
'voluptatem sequi nesciunt, neque porro quisquam est, qui dolorem ipsum, '+
'quia dolor sit, amet, consectetur, adipisci velit, sed quia non numquam '+
'eius modi tempora incidunt, ut labore et dolore magnam aliquam quaerat '+
'voluptatem. ut enim ad minima veniam, quis nostrum exercitationem ullam '+
'corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? '+
'quis autem vel eum iure reprehenderit, qui in ea voluptate velit esse, '+
'quam nihil molestiae consequatur, vel illum, qui dolorem eum fugiat, quo '+
'voluptas nulla pariatur? At vero eos et accusamus et iusto odio '+
'dignissimos ducimus, qui blanditiis praesentium voluptatum deleniti atque '+
'corrupti, quos dolores et quas molestias excepturi sint, obcaecati '+
'cupiditate non provident, similique sunt in culpa, qui officia deserunt '+
'mollitia animi, id est laborum et dolorum fuga.';

/* the method, stated as code: lowercase, every run of letters is a word */
const WORDSOF=(s)=>(s.toLowerCase().match(/[a-z]+/g)||[]);
const WORDS=LOREM.split(/\s+/);                 /* kept with punctuation */
const CICSET=(()=>{ const m=new Map();
  WORDSOF(CICERO).forEach(w=>m.set(w,1)); return m; })();
const INCIC=WORDSOF(LOREM).filter(w=>CICSET.has(w)).length;
const NWORD=WORDS.length, NCHAR=LOREM.length;
const PERSENT=LOREM.split('. ').map(s=>s.split(/\s+/).length);

/* --- self-check: the counts the piece says out loud ------------------ */
(()=>{ const bad=[];
  if(NWORD!==69) bad.push('words '+NWORD);
  if(NCHAR!==445) bad.push('characters '+NCHAR);
  if(INCIC!==41) bad.push('in Cicero '+INCIC);
  if(PERSENT.join('/')!=='19/17/16/17') bad.push('per sentence '+PERSENT.join('/'));
  if(!CICSET.has('consectetur')) bad.push('the fingerprint word is not in Cicero');
  if(CICSET.has('lorem')) bad.push('lorem is in Cicero and should not be');
  if(!CICSET.has('dolorem')) bad.push('dolorem is not in Cicero');
  if(bad.length) console.error('#078 self-check: '+bad.join(' | '));
})();

/* ===== THE ONE INSTRUMENT: the block, set once ======================
   The sixty-nine words are laid out here, ONCE, and every beat draws
   the same boxes. Nothing is re-flowed, so a word that is dimmed in
   row 3 and lit in row 5 is in the same place both times. ========== */
const TY={x:46,y:110,w:340,size:14,adv:9.34,lh:19,sp:13};
/* The advance is 2/3 of the size, but a glyph box is a little wider than
   its advance, so three pairs sat 2-6px inside each other with every
   other check green. The layout pays for that margin here, once. */
const WW=(s)=>Math.ceil(s.length*TY.adv)+3;
const LAY=(()=>{ const a=[]; let x=TY.x,y=TY.y,line=0;
  WORDS.forEach((w,i)=>{ const ww=WW(w);
    if(x+ww>TY.x+TY.w){ x=TY.x; y+=TY.lh; line++; }
    a.push({w:w,c:w.toLowerCase().replace(/[^a-z]/g,''),
            x:x,y:y,ww:ww,i:i,line:line, inc:CICSET.has(w.toLowerCase().replace(/[^a-z]/g,''))});
    x+=ww+TY.sp; });
  return a; })();
const RAREI=(()=>{ for(let i=0;i<LAY.length;i++) if(LAY[i].c==='consectetur') return i;
  console.error('#078: the fingerprint word is not in the block'); return -1; })();
const BLOCKB=(()=>{ let y1=TY.y; LAY.forEach(g=>{ if(g.y>y1)y1=g.y; });
  return {x:TY.x-4,y:TY.y-4,w:TY.w+8,h:(y1+TY.size+4)-(TY.y-4)}; })();
const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));

/* col(g,i) returns a colour or null (not drawn); txt(g,i) returns the
   string to set, so a word can be filed down in place. */
function block(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const n=o.n==null?LAY.length:o.n;
  for(let i=0;i<LAY.length&&i<n;i++){
    const g=LAY[i];
    const c=o.col?o.col(g,i):H.rgba(H.mix(P.bone,P.ink,0.34),k);
    if(c==null) continue;
    const s=o.txt?o.txt(g,i):g.w;
    if(!s) continue;
    px(s,g.x,g.y,TY.size,c,null,'"Silkscreen"');
  }
}

/* --- EVERYWHERE: the same block, behind itself, in open windows ----- */
function windows(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const W=[[48,414,160,84],[218,414,166,84],[48,506,104,80],
           [162,506,104,80],[276,506,108,80]];
  W.forEach((r,i)=>{
    const a=H.clamp(k*W.length*0.9-i*0.7); if(a<=0.01) return;
    rect(r[0],r[1],r[2],r[3],H.rgba(H.mix(P.ink,P.bone,0.10),a));
    linePix([[r[0],r[1]],[r[0]+r[2],r[1]],[r[0]+r[2],r[1]+r[3]],
             [r[0],r[1]+r[3]],[r[0],r[1]]],dim(0.56),1);
    rect(r[0],r[1],r[2],8,H.rgba(H.mix(P.ice,P.ink,0.44),a));
    for(let j=0;j<4;j++){
      const ww=Math.round((r[2]-16)*(j===3?0.5:0.92));
      rect(r[0]+8,r[1]+18+j*13,ww,5,
           H.rgba(H.mix(P.bone,P.ink,j<1?0.46:0.74),a));
    }
  });
}

/* --- BOOK: the printed page the block is being laid back into ------- */
function page(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const x=o.x,y=o.y,w=o.w,h=o.h;
  rect(x,y,w,h,H.rgba(H.mix(P.paper,P.ink,0.30),k));
  linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.50),1);
  const n=o.lines==null?12:o.lines, top=o.top==null?16:o.top;
  const sp=(h-top-12)/n;
  for(let j=0;j<n;j++){
    const ww=Math.round((w-24)*(j===n-1?(o.lastw==null?0.56:o.lastw):0.94));
    rect(x+12,Math.round(y+top+j*sp),ww,4,H.rgba(H.mix(P.ink,P.paper,0.22),k));
  }
  if(GBOX&&!o.quiet)GBOX.push({x:x,y:y,w:w,h:h,k:o.key||'page'});
}

/* --- SENSE: one argument, weighed against itself -------------------- */
function balance(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const cx=216, cy=o.y==null?470:o.y, arm=116;
  const t=(o.tilt||0)*16;
  linePix([[cx,cy+10],[cx,cy+54]],dim(0.58),3);
  rect(cx-26,cy+54,52,6,H.rgba(H.mix(P.bone,P.ink,0.50),k));
  linePix([[cx-arm,cy-t],[cx+arm,cy+t]],
          H.rgba(H.mix(P.bone,P.ink,0.34),k),3);
  [[-1,-t],[1,t]].forEach((s)=>{
    const px0=cx+s[0]*arm, py0=cy+s[1];
    linePix([[px0,py0],[px0-18,py0+26],[px0+18,py0+26],[px0,py0]],
            dim(0.56),2);
  });
  if(GBOX)GBOX.push({x:cx-arm-22,y:cy-Math.abs(t)-6,
                     w:2*arm+44,h:Math.abs(t)*2+40,k:'bal'});
}

/* --- OPEN: three stories, each asked for its object ----------------- */
function claims(o){
  o=o||{}; const k=H.clamp(o.k==null?1:o.k); if(k<=0.01) return;
  const y0=o.y==null?416:o.y;
  for(let i=0;i<3;i++){
    const a=H.clamp(k*3-i*0.8); if(a<=0.01) return;
    const y=y0+i*46;
    linePix([[52,y+30],[380,y+30]],dim(0.70),1);
    rect(306,y+2,54,26,H.rgba(H.mix(P.ink,P.bone,0.06),a));
    linePix([[306,y+2],[360,y+2],[360,y+28],[306,y+28],[306,y+2]],
            dim(0.56),1);
    linePix([[312,y+24],[354,y+6]],H.rgba(H.mix(P.red,P.ink,0.26),a),2);
    if(GBOX)GBOX.push({x:304,y:y,w:58,h:30,k:'cl'+i});
  }
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:372,ground:470}};

/* ===== the cold open: the block setting itself ====================== */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const n=Math.round(H.clamp(gag)*18);
  const x0=86, y0=Q.open.cy-40;
  for(let i=0;i<18;i++){
    const r=(i/6)|0, c=i%6;
    const x=x0+c*44, y=y0+r*26;
    const on=(i<n)?1:0.18;
    rect(x,y,36,16,H.rgba(H.mix(P.bone,P.ink,on>0.5?0.40:0.84),k));
  }
  linePix([[x0-8,y0-10],[x0+6*44-2,y0-10]],dim(0.62),1);
  linePix([[x0-8,y0+3*26+2],[x0+6*44-2,y0+3*26+2]],dim(0.62),1);
}

/* ===== the piece's declarations ====================================== */
const PARK=[372,590];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the one word that is not ordinary, and at the
   empty box where the first story's artefact would be. */
const ACTS=(()=>{ const A=[];
  const g=LAY[RAREI>=0?RAREI:0];
  A.push({t0:+(VO[2].t[8]-0.25).toFixed(3), t1:+(VO[2].t[8]+1.25).toFixed(3),
          a:[300,340], b:[g.x+(g.ww>>1),g.y+6], r:PARK});
  A.push({t0:+(VO[16].t[6]-0.25).toFixed(3), t1:+(VO[16].t[6]+1.25).toFixed(3),
          a:[300,360], b:[332,418], r:PARK});
  return A; })();

const CAPS=[['EVERY BLANK PAGE STARTS HERE.',1,6],
            ['ONE WORD IS TOO RARE.',2,10],
            ['IT LEADS TO ONE BOOK.',3,8],
            ['ONE BOOK, ONE PASSAGE.',4,6],
            ['41 OF 69 ALREADY THERE.',5,8],
            ['THE ENDS FILED OFF.',6,8],
            ['NOT A WORD ANYWHERE.',7,8],
            ['THE FRONT IS MISSING.',8,4],
            ['THE PAGE ENDS MID-WORD.',9,10],
            ['TWO LETTERS, LOST.',10,5],
            ['HERE IS WHAT IT SAYS.',11,4],
            ['NOT PAIN FOR ITS OWN SAKE.',12,2],
            ['WORK THAT BUYS SOMETHING.',13,6],
            ['A MAN HE INVITED IN.',14,8],
            ['NOBODY CAN SHOW YOU.',15,8],
            ['NO ARTEFACT, EITHER.',16,10],
            ['TWO LETTERS, BACK ON.',17,6]];
const BOOSTS=[[1,6,1.56,0.42],[2,10,1.54,0.40],[3,8,1.52,0.38],
              [4,6,1.58,0.44],[5,8,1.60,0.46],[6,8,1.54,0.40],
              [7,8,1.56,0.42],[8,4,1.52,0.38],[9,10,1.58,0.44],
              [10,5,1.60,0.46],[11,4,1.56,0.42],[12,2,1.54,0.40],
              [13,6,1.52,0.38],[14,8,1.56,0.42],[15,8,1.58,0.44],
              [16,10,1.54,0.40],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.EVERYWHERE.sc ? 'SIXTY NINE WORDS'
  : T<BEAT.RARE.sc       ? 'YOU HAVE READ IT ALL'
  : T<BEAT.BOOK.sc       ? 'ONE WORD GIVES IT AWAY'
  : T<BEAT.ENDINGS.sc    ? 'ALREADY IN THE TEXT'
  : T<BEAT.LOREM.sc      ? 'SHORTER, NOT DIFFERENT'
  : T<BEAT.BREAK.sc      ? 'TWO LETTERS SHORT'
  : T<BEAT.SENSE.sc      ? 'ONE PAGE, THEN THE NEXT'
  : T<BEAT.WHO.sc        ? 'AN ARGUMENT, NOT NOISE'
  : T<BEAT.OPEN.sc       ? 'THE OTHER SPEAKER'
  : T<BEAT.END.sc        ? 'NOBODY HAS THE OBJECT'
  :                        'THE BREAK IS THE PROOF';
const WINNAME='lorem';
const MUSIC=[90,[110.00,138.59,164.81,185.00,164.81,138.59,130.81,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<6;i++) add(VO[1].t[2]+i*0.26,'click');        // windows open
  for(let i=0;i<8;i++) add(VO[2].t[6]+i*0.22,'sub',i%2);      // dimming away
  add(w(3,7),'mos');                                           // one result
  for(let i=0;i<9;i++) add(VO[5].t[2]+i*0.24,'tag',i%3);      // ticking off
  for(let i=0;i<4;i++) add(VO[6].t[4]+i*0.40,'knock');        // filed off
  add(w(7,4),'buzz',0);                                        // not a word
  add(w(8,2),'draw');                                          // DO arrives
  add(w(9,9),'zap',1);                                         // the cut
  add(w(10,4),'snap');                                         // the next page
  for(let i=0;i<5;i++) add(VO[12].t[1]+i*0.30,'blip',i%4);     // the balance
  add(w(13,10),'mos');                                         // worth it
  add(w(14,6),'draw');                                         // the second man
  for(let i=0;i<3;i++) add(VO[16].t[3]+i*0.60,'buzz',i%2);     // no artefact
  add(BEAT.END.sc+0.3,'open');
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
    const LIT=H.rgba(H.mix(P.bone,P.ink,0.22));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.84));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.14));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const RED=H.rgba(H.mix(P.red,P.ink,0.18));
    /* the four clean truncations, Cicero's form on the left and the
       block's on the right. Every pair is checked against both texts. */
    const FILED=[['eiusmodi','eiusmod'],['minima','minim'],
                 ['magnam','magna'],['aliquam','aliqua']];

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ EVERYWHERE -- the same block, behind itself ======== */
    if(T>=BEAT.EVERYWHERE.sc&&T<BEAT.RARE.sc){
      HEAD('THE SAME SIXTY NINE WORDS');
      const lit=H.clamp(mp(VO[1].t[3],VO[1].t[7]));
      block({col:(g,i)=>(i<3&&lit>0.2)?GOLD:H.rgba(H.mix(P.bone,P.ink,0.40))});
      windows({k:H.clamp(mp(VO[1].t[1],VO[1].z))});
    }

    /* ============ RARE -- every ordinary word dimmed away, down to the
       one that is rare enough to be a fingerprint. =================== */
    if(T>=BEAT.RARE.sc&&T<BEAT.BOOK.sc){
      HEAD(after(3,0)?'IT LANDS ON ONE BOOK':'ONE WORD IS NOT ORDINARY');
      const d=H.clamp(mp(VO[2].t[6],VO[2].t[15]));
      block({col:(g,i)=>{
        if(i===RAREI) return H.rgba(H.mix(P.gold,P.ink,0.14-0.0*d));
        return H.rgba(H.mix(P.bone,P.ink,H.lerp(0.40,0.90,d))); }});
      /* the search, which is the only way anyone ever finds this */
      const fy=420;
      rect(76,fy,280,30,H.rgba(H.mix(P.ink,P.bone,0.08)));
      linePix([[76,fy],[356,fy],[356,fy+30],[76,fy+30],[76,fy]],dim(0.56),1);
      if(d>0.25) px('CONSECTETUR',86,fy+10,14,GOLD,null,'"Silkscreen"');
      if(after(3,0)){
        const r=H.clamp(mp(VO[3].t[0],VO[3].t[7]));
        linePix([[216,fy+30],[216,fy+54]],dim(0.56),1);
        rect(76,fy+54,280,34,H.rgba(H.mix(P.ink,P.bone,0.05),r));
        linePix([[76,fy+54],[356,fy+54],[356,fy+88],[76,fy+88],[76,fy+54]],
                dim(0.56),r);
        if(r>0.5) px('ONE RESULT',86,fy+66,14,CYAN,null,'"Silkscreen"');
      }
    }

    /* ============ BOOK -- the words that are already there, lighting up
       inside the block they were taken from. ========================= */
    if(T>=BEAT.BOOK.sc&&T<BEAT.ENDINGS.sc){
      HEAD(after(5,0)?'ALREADY THERE, UNTOUCHED':'CICERO, BOOK ONE');
      const tick=H.clamp(mp(VO[5].t[1],VO[5].z));
      let seen=0;
      block({col:(g)=>{ if(!g.inc) return FAINT;
        seen++; return (seen<=Math.round(tick*INCIC))?CYAN:FAINT; }});
      page({x:56,y:414,w:124,h:170,lines:9,lastw:0.4,
            k:H.clamp(mp(VO[4].t[0],VO[4].t[4]))});
      const a=H.clamp(mp(VO[4].t[0],VO[4].z));
      px('CICERO',200,418,16,LIT,null,'"Silkscreen"');
      px('DE FINIBUS',200,444,14,dim(0.40),null,'"Silkscreen"');
      px('BONORUM ET MALORUM',200,464,14,dim(0.40),null,'"Silkscreen"');
      px('BOOK ONE, 32-33',200,490,14,H.rgba(H.mix(P.bone,P.ink,0.40),a),
         null,'"Silkscreen"');
      if(tick>0.05)
        px(Math.round(tick*INCIC)+' OF '+NWORD,200,524,16,GOLD,
           null,'"Silkscreen"');
    }

    /* ============ ENDINGS -- the rest are the same words with their
       ends filed off. Four pairs, each checked against both texts. == */
    if(T>=BEAT.ENDINGS.sc&&T<BEAT.LOREM.sc){
      HEAD('THE SAME WORDS, SHORTER');
      block({col:(g)=>g.inc?FAINT:H.rgba(H.mix(P.bone,P.ink,0.34))});
      FILED.forEach((pr,i)=>{
        const a=H.clamp(mp(VO[6].t[3]+i*0.42,VO[6].t[6]+i*0.42));
        if(a<=0.01) return;
        const y=416+i*40;
        px(pr[0].toUpperCase(),76,y,16,
           H.rgba(H.mix(P.bone,P.ink,0.44),a),null,'"Silkscreen"');
        linePix([[214,y+7],[246,y+7]],H.rgba(H.mix(P.bone,P.ink,0.56),a),2);
        linePix([[240,y+2],[246,y+7],[240,y+12]],
                H.rgba(H.mix(P.bone,P.ink,0.56),a),2);
        px(pr[1].toUpperCase(),262,y,16,H.rgba(H.mix(P.cyan,P.ink,0.26),a),
           null,'"Silkscreen"');
        const lost=pr[0].length-pr[1].length;
        rect(Math.round(262+pr[1].length*10.67),y-2,Math.round(lost*10.67),18,
             H.rgba(H.mix(P.red,P.ink,0.40),a*0.5));
      });
    }

    /* ============ LOREM -- the one word that is not a word, and the
       front of it arriving back. ===================================== */
    if(T>=BEAT.LOREM.sc&&T<BEAT.BREAK.sc){
      HEAD(after(8,0)?'IT IS DOLOREM':'ALL BUT THE FIRST');
      block({col:(g,i)=>i===0?GOLD:FAINT});
      const bx=165, by=452;
      const u=after(8,0)?H.ease.inOut(H.clamp(mp(VO[8].t[1],VO[8].t[5]))):0;
      if(u>0.95){
        /* one word, in one call: two boxes set flush are two boxes */
        px('DOLOREM',bx,by,22,CYAN,null,'"Silkscreen"');
        linePix([[bx,by+26],[bx+103,by+26]],CYAN,2);
      } else {
        px('LOREM',bx+30,by,22,GOLD,null,'"Silkscreen"');
        linePix([[bx+30,by+26],[bx+103,by+26]],GOLD,2);
        if(u>0.01) px('DO',Math.round(H.lerp(62,bx,u))-6,by,22,
           H.rgba(H.mix(P.cyan,P.ink,0.22),H.clamp(u*4)),null,'"Silkscreen"');
        else px('NO LANGUAGE HAS IT',216,506,14,dim(0.42),
                'center','"Silkscreen"');
      }
    }

    /* ============ BREAK -- the two pages, and the cut between them.
       This is the strongest evidence in the piece and it is drawn
       rather than asserted. ========================================== */
    if(T>=BEAT.BREAK.sc&&T<BEAT.SENSE.sc){
      HEAD(after(10,0)?'AND THE NEXT ONE OPENS':'THE LATIN PAGE ENDS');
      block({col:()=>FAINT});
      const a=H.clamp(mp(VO[9].t[2],VO[9].t[8]));
      page({x:52,y:414,w:156,h:170,lines:6,lastw:0.46,k:a,quiet:true});
      px('EST QUI DO-',60,558,14,RED,null,'"Silkscreen"');
      px('1914',380,392,14,dim(0.42),'right','"Silkscreen"');
      if(after(10,0)){
        const b=H.clamp(mp(VO[10].t[0],VO[10].t[5]));
        page({x:224,y:414,w:156,h:170,lines:6,top:52,lastw:0.9,k:b,quiet:true});
        px('LOREM IPSUM',232,426,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),b),null,'"Silkscreen"');
        px('QUIA DOLOR SIT',232,446,14,
           H.rgba(H.mix(P.bone,P.ink,0.34),b),null,'"Silkscreen"');
      }
      /* the gutter: the only place two letters can go missing */
      for(let y=418;y<580;y+=8)
        rect(214,y,4,4,H.rgba(H.mix(P.ink,P.bone,0.14),a));
    }

    /* ============ SENSE -- what it has been saying, weighed ========== */
    if(T>=BEAT.SENSE.sc&&T<BEAT.WHO.sc){
      HEAD(after(13,0)?'UNLESS IT BUYS SOMETHING':'IT IS AN ARGUMENT');
      block({col:()=>FAINT});
      const t=H.clamp(mp(VO[12].t[1],VO[12].z))
             -H.clamp(mp(VO[13].t[4],VO[13].t[12]))*2;
      balance({y:470,tilt:H.clamp(t,-1,1)});
      px('PAIN ALONE',100,524,14,
         H.rgba(H.mix(P.red,P.ink,0.22)),'center','"Silkscreen"');
      if(after(13,0))
        px('WORTH THE HURT',332,524,14,
           H.rgba(H.mix(P.cyan,P.ink,0.26),H.clamp(mp(VO[13].t[0],VO[13].t[6]))),
           'center','"Silkscreen"');
    }

    /* ============ WHO -- it is not Cicero arguing it ================= */
    if(T>=BEAT.WHO.sc&&T<BEAT.OPEN.sc){
      HEAD('ONE MAN, THEN THE OTHER');
      block({col:()=>FAINT});
      page({x:72,y:414,w:130,h:140,lines:7,lastw:0.7,k:1});
      const b=H.clamp(mp(VO[14].t[10],VO[14].t[18]));
      page({x:230,y:414,w:130,h:140,lines:7,lastw:0.7,k:b,key:'p2'});
      px('TORQUATUS SPEAKS',137,566,14,GOLD,'center','"Silkscreen"');
      if(b>0.4) px('CICERO ANSWERS',295,566,14,
         H.rgba(H.mix(P.cyan,P.ink,0.26),H.clamp(b*2-0.8)),
         'center','"Silkscreen"');
      if(b>0.2){
        linePix([[206,484],[226,484]],H.rgba(H.mix(P.bone,P.ink,0.46),b),2);
        linePix([[220,478],[226,484],[220,490]],
                H.rgba(H.mix(P.bone,P.ink,0.46),b),2);
      }
    }

    /* ============ OPEN -- three stories, each asked for its object,
       and none of them produces one. ================================= */
    if(T>=BEAT.OPEN.sc&&T<BEAT.END.sc){
      HEAD('EACH ONE, ASKED FOR THE OBJECT');
      block({col:()=>FAINT});
      claims({y:416,k:H.clamp(mp(VO[15].t[2],VO[16].t[6]))});
      [['A RENAISSANCE PRINTER',0],['A LOST SPECIMEN BOOK',1],
       ['A TRANSFER SHEET',2]].forEach((p)=>{
        const a=H.clamp(mp(VO[15].t[2]+p[1]*0.8,VO[15].t[6]+p[1]*0.8));
        if(a<=0.01) return;
        px(p[0],56,426+p[1]*46,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),a),null,'"Silkscreen"');
      });
      px('NO ARTEFACT',380,392,14,RED,'right','"Silkscreen"');
    }

    /* ============ END -- the break is what can be shown ============== */
    if(T>=BEAT.END.sc){
      HEAD('TWO LETTERS, IN A GUTTER');
      block({col:(g,i)=>i===0?GOLD:FAINT});
      page({x:52,y:414,w:156,h:170,lines:6,lastw:0.46,k:1,quiet:true});
      page({x:224,y:414,w:156,h:170,lines:6,top:52,lastw:0.9,k:1,quiet:true});
      px('EST QUI DO-',60,558,14,RED,null,'"Silkscreen"');
      px('LOREM IPSUM',232,426,14,CYAN,null,'"Silkscreen"');
      const b=0.5+0.5*Math.sin(M*1.6);
      for(let y=418;y<580;y+=8)
        rect(214,y,4,4,H.rgba(H.mix(P.red,P.ink,0.26),0.3+0.5*b));
      px('REPRINTED EVER SINCE',380,392,14,dim(0.42),'right','"Silkscreen"');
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
