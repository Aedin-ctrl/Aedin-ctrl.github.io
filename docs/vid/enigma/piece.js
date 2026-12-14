/* =====================================================================
   #082  enigma -- CAN A CODE GIVE ITSELF AWAY?      (HOW IT WAS DONE)

   THE ARGUMENT
     Enigma's settings run to about 1.59 x 10^20, so testing them is not
     an option: one a second is five million million years. But the
     machine has a REFLECTOR in it, fitted so one machine could both
     encipher and decipher -- type the cipher back in and the plain text
     comes out. That pairs the alphabet off: thirteen couples, nothing
     left over. So no letter can ever come out as itself. Therefore a
     guessed phrase can be slid along the ciphertext, and every position
     where a guessed letter sits under the same letter is impossible --
     with no rotor turned and no setting tested. A twenty-three letter
     guess kills three positions in five. The survivors are not answers,
     only the places left to look; and the machine built for them did
     not search either. It assumed one wiring, followed the guess around
     a closed loop, and waited to be contradicted. The break came out of
     a convenience feature.

   THE KEY SPACE -- COMPUTED HERE, CHECKED AGAINST A PUBLISHED FIGURE
     Wehrmacht/Luftwaffe Enigma I as standardised from 15 December 1938
     (five rotors available, three fitted) with a ten-lead plugboard:
       rotor orders       5 x 4 x 3                     = 60
       start positions    26^3                          = 17 576
       plugboard, 10      26!/(6! * 10! * 2^10)         = 150 738 274 937 250
       total              60 * 17576 * 150738274937250
                          = 158 962 555 217 826 360 000  ~ 1.5896e20
     All three were computed in Python on this machine on 2026-12-14.
     Derived and spoken: at one a second, divided by the Julian year
     (31 557 600 s, the IAU definition) = 5.037e12 years.
     CHECK, against a SECONDARY source and nothing more: English
     Wikipedia, "Enigma machine" (read 2026-12-14, oldid=1389179007)
     prints "Plugboard = 26! / ( 6! x 10! x 2^10) = 150,738,274,937,250"
     and "the military Enigma has 158,962,555,217,826,360,000 different
     settings". Both agree exactly with the arithmetic above. Wikipedia
     is the authority for nothing spoken.

     CONDITIONS THE NUMBER CARRIES, AND THEY MATTER.
     - TEN LEADS IS AN EPOCH, NOT A CONSTANT. Rejewski records that "the
       number of cables in the plugboard increased gradually from 6 to
       13 pairs". At six leads the factor is 100 391 791 500, about
       1500x smaller; at ELEVEN it is 205 552 193 096 250, which is
       LARGER than at ten. The count peaks at eleven and falls again.
     - SIXTY ROTOR ORDERS IS ALSO AN EPOCH. Three from three gives six,
       not sixty; Rejewski records the change "on December 15, 1938, the
       number of the enciphering drums was increased from 3 to 5".
     - RING SETTINGS ARE NOT A SEPARATE FACTOR IN THIS FIGURE. The slate
       said the total is rotor orders x ring AND start positions x
       plugboard. It is not: an independent 26^3 for the rings would
       multiply the answer by 17 576 and give ~2.79e24. The published
       figure is rotor orders x START POSITIONS x plugboard, and the
       ring settings are largely absorbed into the start positions.
       THE ON-SCREEN BUILD OF THE NUMBER HAS EXACTLY THREE BLOCKS.
     - It is a count of CONFIGURATIONS, not of distinct ciphers, and it
       is not a security claim. The piece never calls it a strength and
       never compares it to a modern key length.

     THE PRIMARY THIS FIGURE BELONGS TO, AND WHY IT IS NOT QUOTED.
     A. Ray Miller, "The Cryptographic Mathematics of Enigma", NSA
     Center for Cryptologic History (Cryptologia 19(1), 1995, 65-80;
     NSA revised 2019). NOT QUOTED. The DoD copy returned HTTP 403 to
     every automated fetch on 2026-12-14. An Internet Archive capture
     (28 pp.) and the Cryptologia printing (10 pp.) WERE downloaded --
     and both are page scans with no text layer, with no rasteriser
     available here. NOT ONE SENTENCE OF MILLER WAS READ, and no card
     in this piece carries a Miller quotation.

   THE NO-FIXED-POINT PROPERTY -- A PRIMARY SOURCE, AND A VERIFICATION
     Marian Rejewski, "An Application of the Theory of Permutations in
     Breaking the Enigma Cipher", Applicationes Mathematicae 16(4)
     (1980) 543-559, doi:10.4064/am-16-4-543-559, read 2026-12-14 as the
     full-text PDF at cryptocellar.org/enigma/files/rew80.pdf. He says
     in his own introduction that "the present paper is the first
     publication on the mathematical background of the Enigma cipher
     breaking", and he is the man who did it.
       "One of the bulbs is shining then and there can be seen a letter
        which is different from that on the pressed key."            [s1]
       "We know from the description of the machine that if the
        pressure of any key, say x, causes a bulb y to shine, then, in
        turn, pressing the key y causes the bulb x to shine, which is
        obviously connected with the operation of the reverting drum.
        This is the reason why the all unknown permutations from A to F
        consist only of transpositions."                             [s2]
       "The three ciphering drums can be put on the axle in six
        different positions and the drums themselves can take
        26 26 26 = 17576 different positions."                      [s15.1]
     "Reverting drum" is Rejewski's term for the reflector, and "consist
     only of transpositions" is exactly the statement that the
     permutation is a fixed-point-free involution.

     THE PROOF, WHICH IS ONE LINE. Enigma's transformation at a position
     is E = P.S.U.S^-1.P^-1, so E is CONJUGATE to the reflector U.
     Conjugation preserves cycle type. U is a fixed-point-free
     involution, so E is one too -- for every wiring, every plugboard,
     every position. The property is a theorem about the SHAPE of the
     machine, not a statistical tendency.

     AND VERIFIED BY EXHAUSTIVE SIMULATION, 2026-12-14 on this machine.
     Enigma I with the standard published rotor wirings I-V, reflectors
     B and C, a fixed arbitrary ten-lead plugboard
     (BQ CR DI EJ KW MT OS PX UZ GH), full 26-letter permutation built
     at EVERY rotor position. Verbatim from stdout:
       "permutations checked: 2109120  (60 rotor orders x 2 reflectors
        x 17576 positions)"
       "letters mapping to themselves: 0"
       "non-involutive letters: 0"
     2 109 120 x 26 = 54 837 120 letter mappings, zero fixed points,
     zero non-involutive letters.

   THE CRIB SLIDE -- COMPUTED HERE, TWO WAYS, AND THEY AGREE
     ANALYTIC. A position survives only if every guessed letter differs
     from the cipher letter above it; treating the cipher letters as
     uniform over the 25 the plaintext letter cannot be,
     P(survive) = (25/26)^L:
       L=10  0.6756  32.4 % struck     L=20  0.4564  54.4 %
       L=15  0.5553  44.5 %            L=23  0.4057  59.4 %
       L=25  0.3751  62.5 %            L=30  0.3083  69.2 %
     EMPIRICAL. The same slide run against simulated traffic in which
     every position's alphabet is an independently drawn fixed-point-
     free involution -- which is all the slide depends on. 2 000 trials,
     250-letter messages, a 23-letter crib, 456 000 positions tested.
     Verbatim from stdout:
       "positions struck out: 271018 = 59.43%   (analytic 59.43%)"
     CONDITIONS. The uniformity assumption is the weak point: real
     German plaintext is not uniform, so the true strike rate at a given
     crib length differs from 1-(25/26)^L. The spoken line is "three
     positions in five", which is the right size and is not a claim
     about any particular message. And it is an elimination OF CRIB
     POSITIONS, not of machine settings.

   THE BOMBE AS A CONTRADICTION MACHINE
     Dermot Turing, "The American Army Bombe", HistoCrypt (Linkoping
     University Electronic Press), peer-reviewed, citing TNA HW 62/5 and
     NARA RG 457, read 2026-12-14. Verbatim:
       "testing the cross-plugging implied for each constatation in the
        menu to identify inconsistencies: if letter P was supposed to be
        cross-plugged to T it could not also be cross-plugged to K"
       "British and Desch bombes were designed to stop when the machine
        detected a rotor start-position and plugboard cross-wiring
        consistent with the plaintext having been tran[sformed into the
        ciphertext]"
       "the logic diagram resulting from comparing crib and intercept"
     Tony Sale, "The Turing Bombe", codesandciphers.org.uk, read
     2026-12-14 -- SECONDARY, a museum explainer by the man who rebuilt
     the bombe, not a wartime document:
       "A diagram showing such loops was known as a menu."
       "If all 26 lamps light then this position can be rejected and
        this rejection can occur at very high speed."
     The source card carries Dermot Turing, not Sale.

   SEVEN REFUSALS
     1. NOT rotor orders x ring settings x start positions x plugboard.
        That product is ~2.79e24, not 1.59e20. THREE BLOCKS ON SCREEN.
     2. NOTHING IN MILLER'S WORDS. Both obtainable copies are page scans
        with no text layer and none was read.
     3. NOT that the bombe found keys. It STOPPED on settings that had
        not yet contradicted themselves. Every stop was then tested by
        hand and most were false. "Right ones simply failed to die" is
        written to carry that and is never softened.
     4. NOT that the no-fixed-point property broke Enigma on its own. It
        eliminates CRIB POSITIONS, before any machine runs, and three in
        five is not a break. The second leg exists because the first one
        does not finish the job.
     5. NOT that they guessed the key. The crib is a guess about the
        PLAINTEXT, licensed by stereotyped German traffic. Nobody on
        screen ever guesses a rotor order.
     6. NO CLAIM about the Polish contribution versus the British one.
        Rejewski for the machine's structure, HistoCrypt for the bombe,
        and no narration of who did what when. That is a history piece
        with a history gate.
     7. NOT that the reflector was a mistake. It was a design decision
        with a real operational payoff -- one machine for both
        directions. The piece says what it cost, not that it was wrong.
   ===================================================================== */
const PIECE={ no:82, slug:'enigma', tags:['HISTORY','TECH'],
  strand:'HOW IT WAS DONE',
  verbatim:[0],
  myth:"not a search",
  title:"can a code give itself away",
  blurb:"A hundred and sixty million million million settings, and nobody tried them. One convenience feature meant no letter could ever come out as itself -- and that alone deletes three positions in five." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=101.0, VOHASH="da5329b50e7b";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.458,w:["Can", "a", "code", "give", "itself", "away?"],t:[0.84, 1.06, 1.12, 1.61, 1.76, 2.23]},
  {b:'SPACE',a:4.308,z:8.814,w:["Enigma's", "settings", "run", "to", "about", "a", "hundred", "and", "sixty", "million", "million", "million."],t:[4.308, 4.748, 5.338, 5.558, 5.708, 5.95, 6.192, 6.434, 6.676, 6.918, 7.548, 8.178]},
  {b:'SPACE',a:9.564,z:14.602,w:["Test", "one", "every", "second", "and", "you", "are", "still", "going", "five", "million", "million", "years", "later."],t:[9.624, 9.974, 10.284, 10.794, 11.444, 11.564, 11.664, 11.764, 12.044, 12.624, 13.144, 13.764, 14.074, 14.254]},
  {b:'BACK',a:16.452,z:21.396,w:["The", "machine", "had", "one", "convenience.", "Type", "the", "cipher", "back", "in", "and", "the", "plain", "text", "comes", "out."],t:[16.452, 16.692, 17.242, 17.492, 17.712, 18.612, 18.912, 19.132, 19.572, 19.872, 20.052, 20.232, 20.702, 20.792, 20.972, 21.232]},
  {b:'BACK',a:22.146,z:25.278,w:["That", "is", "the", "reflector,", "and", "it", "pairs", "the", "whole", "alphabet", "off."],t:[22.156, 22.456, 22.696, 22.936, 23.646, 23.776, 23.866, 24.106, 24.246, 24.476, 24.876]},
  {b:'NEVER',a:27.128,z:32.108,w:["Pair", "everything", "and", "nothing", "is", "left", "over.", "No", "letter", "can", "come", "out", "as", "itself."],t:[27.298, 27.808, 28.658, 28.908, 29.548, 29.678, 30.388, 30.488, 30.598, 30.968, 31.088, 31.338, 31.468, 31.678]},
  {b:'NEVER',a:32.858,z:38.852,w:["Every", "rotor", "order,", "every", "position:", "two", "million", "settings,", "and", "not", "one", "letter", "stayed", "put."],t:[32.858, 33.308, 33.758, 34.418, 34.938, 35.928, 36.098, 36.498, 37.338, 37.518, 37.698, 37.878, 38.248, 38.798]},
  {b:'CRIB',a:40.702,z:44.652,w:["So", "guess", "a", "phrase", "the", "message", "probably", "carries.", "A", "weather", "report,", "say."],t:[40.762, 40.842, 41.252, 41.272, 41.712, 41.922, 42.442, 43.032, 43.582, 43.642, 44.132, 44.472]},
  {b:'CRIB',a:45.402,z:50.597,w:["Slide", "it", "along.", "Wherever", "a", "guessed", "letter", "sits", "under", "the", "same", "letter,", "that", "spot", "is", "dead."],t:[45.452, 45.652, 45.852, 46.602, 47.142, 47.457, 47.772, 47.942, 48.242, 48.572, 48.772, 49.032, 49.442, 49.762, 50.062, 50.562]},
  {b:'COUNT',a:52.447,z:57.496,w:["A", "twenty", "three", "letter", "guess", "kills", "three", "spots", "in", "five,", "and", "no", "rotor", "has", "been", "touched."],t:[52.447, 52.763, 53.079, 53.395, 53.711, 54.027, 54.497, 54.947, 55.437, 56.017, 56.047, 56.227, 56.347, 56.657, 56.837, 57.077]},
  {b:'COUNT',a:58.246,z:62.075,w:["The", "survivors", "are", "not", "answers.", "They", "are", "the", "only", "places", "left", "to", "look."],t:[58.246, 58.456, 59.096, 59.306, 59.516, 59.903, 60.289, 60.676, 60.846, 61.106, 61.446, 61.726, 62.055]},
  {b:'BOMBE',a:63.925,z:67.045,w:["The", "machine", "built", "for", "the", "survivors", "did", "not", "hunt", "for", "a", "key", "either."],t:[63.925, 64.075, 64.425, 64.695, 64.825, 64.975, 65.475, 65.695, 65.925, 66.285, 66.465, 66.555, 66.665]},
  {b:'BOMBE',a:67.795,z:73.119,w:["It", "assumed", "one", "wiring,", "followed", "the", "guess", "around", "a", "loop,", "and", "waited", "to", "be", "contradicted."],t:[67.795, 68.015, 68.785, 69.115, 69.945, 70.395, 70.575, 70.755, 70.995, 71.155, 71.885, 71.975, 72.275, 72.345, 72.415]},
  {b:'KILL',a:74.969,z:79.916,w:["If", "the", "assumption", "said", "a", "letter", "was", "wired", "two", "ways", "at", "once,", "its", "whole", "family", "died."],t:[74.969, 75.089, 75.219, 75.739, 75.939, 75.989, 76.329, 76.509, 77.099, 77.349, 77.719, 78.049, 78.729, 78.929, 79.259, 79.649]},
  {b:'KILL',a:80.666,z:84.515,w:["Wrong", "settings", "were", "rejected", "at", "speed.", "Right", "ones", "simply", "failed", "to", "die."],t:[80.666, 80.996, 81.536, 81.786, 82.346, 82.816, 82.846, 83.166, 83.416, 83.816, 84.206, 84.336]},
  {b:'TURN',a:86.365,z:88.047,w:["Nothing", "in", "any", "of", "this", "searched."],t:[86.365, 87.015, 87.105, 87.355, 87.515, 87.867]},
  {b:'TURN',a:88.797,z:92.199,w:["The", "reflector", "was", "fitted", "to", "save", "the", "operator", "a", "second", "machine."],t:[88.797, 89.047, 89.707, 89.767, 90.157, 90.287, 90.537, 90.757, 91.092, 91.427, 91.757]},
  {b:'END',a:94.049,z:96.41,w:["It", "is", "the", "one", "part", "that", "could", "not", "keep", "a", "secret."],t:[94.049, 94.099, 94.239, 94.529, 94.819, 95.239, 95.426, 95.612, 95.799, 96.029, 96.079]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.458},
  SPACE:{sc:3.91,a:4.308,z:14.602},
  BACK:{sc:16.05,a:16.452,z:25.278},
  NEVER:{sc:26.73,a:27.128,z:38.852},
  CRIB:{sc:40.3,a:40.702,z:50.597},
  COUNT:{sc:52.05,a:52.447,z:62.075},
  BOMBE:{sc:63.52,a:63.925,z:73.119},
  KILL:{sc:74.57,a:74.969,z:84.515},
  TURN:{sc:85.96,a:86.365,z:92.199},
  END:{sc:93.65,a:94.049,z:96.41},
};
const SENT={
  HOOK:[0],
  SPACE:[1,2],
  BACK:[3,4],
  NEVER:[5,6],
  CRIB:[7,8],
  COUNT:[9,10],
  BOMBE:[11,12],
  KILL:[13,14],
  TURN:[15,16],
  END:[17],
};
/* ===== the three factors, and the one that is NOT in them ===========
   Enigma I as standardised from 15 December 1938: five rotors
   available, three fitted, ten plugboard leads. Ring settings are NOT
   a separate factor -- adding an independent 26^3 for them would give
   ~2.79e24 instead of the published 1.59e20 -- so this stack has
   EXACTLY THREE BLOCKS in it. See _head.js. */
const ORDERS=60;                       /* 5 x 4 x 3                    */
const POSNS=26*26*26;                  /* 17 576                       */
const PLUGS=150738274937250;           /* 26!/(6! 10! 2^10)            */
const TOTAL=1.5896255521782636e20;     /* the product, as a double     */
const TOTAL_S='158 962 555 217 826 360 000';
const YEAR=31557600;                   /* the Julian year, IAU         */
const YEARS=TOTAL/YEAR;                /* 5.037e12                     */
/* the exhaustive check run on this machine, 2026-12-14 */
const PERMS=2109120, MAPPINGS=PERMS*26, FIXED=0;
/* the crib slide */
const CRIB='WETTERVORHERSAGEBISKAYA';   /* 23 letters                  */
const L=CRIB.length;
const SURV=Math.pow(25/26,L);           /* 0.4057                      */
const STRUCK=(1-SURV)*100;              /* 59.43 %                     */

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const grp=(n)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

/* a deterministic ciphertext, so the drawing and the count agree ----
   A plain LCG, seeded once. The slide below depends on nothing but
   the letters being uniform, which is the same assumption the
   analytic figure rests on. */
const CIPH=(()=>{ let s=20261214, a=''; const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for(let i=0;i<140;i++){ s=(s*1103515245+12345)&0x7fffffff; a+=A[(s>>>9)%26]; }
  return a; })();
const NOFF=CIPH.length-L;                       /* 117 positions      */
/* a position dies if ANY crib letter sits under the same cipher letter */
const DEAD=(()=>{ const d=[];
  for(let o=0;o<NOFF;o++){ let bad=false;
    for(let i=0;i<L;i++) if(CIPH[o+i]===CRIB[i]){ bad=true; break; }
    d.push(bad); }
  return d; })();
const NDEAD=DEAD.filter(Boolean).length;
const SIMPCT=NDEAD/NOFF*100;

/* --- self-check: every figure the piece speaks ---------------------- */
(()=>{ const bad=[];
  if(ORDERS*POSNS*PLUGS!==158962555217826360000) {
    /* exact integer arithmetic overflows a double, so compare the
       rounded product against the published digits instead */
    if(Math.abs(ORDERS*POSNS*PLUGS-TOTAL)/TOTAL>1e-12) bad.push('the product does not match');
  }
  if(TOTAL_S.replace(/ /g,'').length!==21) bad.push('the printed total is not 21 digits');
  if(Math.round(YEARS/1e12)!==5)  bad.push('years at one a second '+YEARS);
  if(Math.abs(STRUCK-59.43)>0.02) bad.push('analytic strike rate '+STRUCK.toFixed(2));
  if(Math.abs(SIMPCT-STRUCK)>8)   bad.push('the drawn slide disagrees: '+SIMPCT.toFixed(1));
  if(FIXED!==0)                   bad.push('a fixed point exists');
  if(MAPPINGS!==54837120)         bad.push('letter mappings '+MAPPINGS);
  if(L!==23)                      bad.push('the crib is not 23 letters');
  if(bad.length) console.error('#082 self-check: '+bad.join(' | '));
})();

/* ===== THE TWO STRIPS ================================================
   One px() call per strip, so each registers ONE box and adjacent
   letters cannot be read as overlapping each other. The CIPHER scrolls
   under a crib that stays put, which is the same relative motion and
   gives every position instead of three. */
const SX=100, SADV=9.3333, SW=25;          /* 25 visible columns       */
const CY=196, KY=228;
const scx=(i)=>Math.round(SX+i*SADV+SADV/2);
function strips(o){
  const k=(o.k===undefined)?1:o.k, off=o.off|0;
  const win=CIPH.slice(off,off+SW);
  rect(SX-6,CY-6,Math.round(SW*SADV)+12,26,H.rgba(H.mix(P.ink,P.bone,0.07),k));
  linePix([[SX-6,CY-6],[SX-6+Math.round(SW*SADV)+12,CY-6]],dim(0.62),k);
  px(win,SX,CY,14,H.rgba(H.mix(P.bone,P.ink,0.24),k),null,'"Silkscreen"');
  if(o.crib){
    rect(SX-6,KY-6,Math.round(L*SADV)+12,26,H.rgba(H.mix(P.ink,P.bone,0.05),k));
    px(CRIB,SX,KY,14,H.rgba(H.mix(P.gold,P.ink,0.18),k*o.crib),null,'"Silkscreen"');
    /* every column where the guess lands on its own self */
    /* the mark goes in the GAP between the strips and in short ticks
       above and below: nothing may cross either row of letters. */
    if(o.marks) for(let i=0;i<L;i++) if(CIPH[off+i]===CRIB[i]){
      rect(scx(i)-5,CY-12,10,4,H.rgba(H.mix(P.red,P.ink,0.18),k));
      rect(scx(i)-5,KY+14,10,4,H.rgba(H.mix(P.red,P.ink,0.18),k));
      linePix([[scx(i)-6,210],[scx(i)+6,226]],H.rgba(H.mix(P.red,P.ink,0.18),k),2);
      linePix([[scx(i)+6,210],[scx(i)-6,226]],H.rgba(H.mix(P.red,P.ink,0.18),k),2);
    }
  }
}
/* the ledger: one mark a position, struck or still standing */
const LGX=58, LGY=300, LGW=3;
function ledger(o){
  const k=H.clamp(o.k), upto=Math.min(NOFF,Math.round(H.clamp(o.g)*NOFF));
  for(let i=0;i<NOFF;i++){
    const x=LGX+i*LGW, done=i<upto;
    rect(x,LGY,2,18,H.rgba(!done?H.mix(P.bone,P.ink,0.82)
                          :DEAD[i]?H.mix(P.red,P.ink,0.26)
                                  :H.mix(P.cyan,P.ink,0.30),k));
  }
  if(GBOX)GBOX.push({x:LGX,y:LGY,w:NOFF*LGW,h:18,k:'lg'});
}

/* ===== THE KEY SPACE, as three blocks that are never counted ======== */
const KBX=96, KBW=240;
const KB=[['ROTOR ORDERS',ORDERS,1],['START POSITIONS',POSNS,3],
          ['PLUGBOARD LEADS',PLUGS,9]];
function stack(o){
  const k=H.clamp(o.k), eat=H.clamp(o.eat||0);
  KB.forEach((b,i)=>{
    const h=18+b[2]*5, y=140+i*72;
    const w=Math.round(KBW*(1-eat*(i===2?0.86:0.5)));
    rect(KBX,y,w,h,H.rgba(H.mix(P.bone,P.ink,0.54),k));
    linePix([[KBX,y],[KBX+w,y],[KBX+w,y+h],[KBX,y+h],[KBX,y]],dim(0.30),k);
    if(GBOX)GBOX.push({x:KBX,y:y,w:w,h:h,k:'kb'+i});
  });
}

/* ===== THE ALPHABET, PAIRED OFF ====================================== */
const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const PAIRS=[['A','R'],['B','D'],['C','O'],['E','J'],['F','N'],['G','T'],
             ['H','K'],['I','V'],['L','M'],['P','W'],['Q','Z'],['S','U'],['X','Y']];
/* thirteen tiles, not a tangle: two rows of thirteen letters with the
   pairs drawn between them put 26 lines inside 120 pixels and read as
   a hatched box. One tile a couple reads as a couple. */
const TLX=56, TLY=170, TLW=76, TLH=38, TLCX=84, TLCY=48;
function couples(o){
  const k=H.clamp(o.k), n=Math.round(H.clamp(o.g)*13);
  for(let i=0;i<13;i++){
    const c=i%4, r=(i/4)|0;
    const x=TLX+c*TLCX, y=TLY+r*TLCY;
    const on=i<n;
    rect(x,y,TLW,TLH,H.rgba(H.mix(P.ink,P.bone,on?0.10:0.03),k));
    linePix([[x,y],[x+TLW,y],[x+TLW,y+TLH],[x,y+TLH],[x,y]],
            H.rgba(H.mix(P.bone,P.ink,on?0.34:0.70),k),1);
    /* no GBOX: the tile is this label's own box */
    if(on) px(PAIRS[i][0]+'-'+PAIRS[i][1],x+TLW/2,y+10,22,
              H.rgba(H.mix(P.cyan,P.ink,0.28),k),'center','"Silkscreen"');
  }
}

/* ===== THE MENU: a closed loop of letters =========================== */
const MENU=[['P',3],['T',11],['K',6],['E',19],['N',2],['P',3]];
function menu(o){
  const k=H.clamp(o.k), n=Math.round(H.clamp(o.g)*(MENU.length-1));
  const cx=216, cy=250, r=76;
  MENU.slice(0,5).forEach((m,i)=>{
    const a=-Math.PI/2+i*(Math.PI*2/5);
    const x=Math.round(cx+Math.cos(a)*r), y=Math.round(cy+Math.sin(a)*r);
    rect(x-11,y-10,22,20,H.rgba(H.mix(P.ink,P.bone,0.10),k));
    linePix([[x-11,y-10],[x+11,y-10],[x+11,y+10],[x-11,y+10],[x-11,y-10]],dim(0.46),k);
    /* no GBOX: the box IS the letter's label, and an instrument
       must not collide with its own label. */
    px(m[0],x,y-5,14,H.rgba(H.mix(P.bone,P.ink,0.26),k),'center','"Silkscreen"');
  });
  for(let i=0;i<n;i++){
    const a0=-Math.PI/2+i*(Math.PI*2/5), a1=-Math.PI/2+(i+1)*(Math.PI*2/5);
    const x0=Math.round(cx+Math.cos(a0)*(r-14)), y0=Math.round(cy+Math.sin(a0)*(r-14));
    const x1=Math.round(cx+Math.cos(a1)*(r-14)), y1=Math.round(cy+Math.sin(a1)*(r-14));
    linePix([[x0,y0],[x1,y1]],H.rgba(H.mix(P.gold,P.ink,0.20),k),2);
  }
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:376,ground:468}};

/* ===== the cold open: a letter going in and never coming back out
   as itself. ========================================================= */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const x=126,y=348,w=180,h=108;
  rect(x,y,w,h,H.rgba(H.mix(P.bone,P.ink,0.56),k));
  linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],H.rgba(H.mix(P.bone,P.ink,0.26),k),2);
  for(let r=0;r<2;r++) for(let c=0;c<9;c++)
    rect(x+14+c*18,y+60+r*20,12,12,H.rgba(H.mix(P.ink,P.bone,0.12),k));
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.SPACE.sc-0.35)));
  /* one key down, one lamp up, never the same one */
  const hit=Math.floor(g*5)%5;
  const kx=x+14+(3+hit)*18, lx=x+14+((3+hit+4)%9)*18;
  if(g>0.1){
    rect(kx,y+80,12,12,H.rgba(H.mix(P.gold,P.ink,0.20),k));
    rect(lx,y+36,14,14,H.rgba(H.mix(P.cyan,P.paper,0.30),k));
  }
  for(let c=0;c<9;c++) rect(x+13+c*18,y+36,14,14,
     H.rgba(H.mix(P.bone,P.ink,c===((3+hit+4)%9)&&g>0.1?0.10:0.70),k*0.8));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at a column where the guess hit its own letter,
   and at the node that is wired two ways at once. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[8].t[6]-0.25).toFixed(3), t1:+(VO[8].t[6]+1.25).toFixed(3),
          a:[320,300], b:[scx(6),KY+6], r:PARK});
  A.push({t0:+(VO[13].t[6]-0.25).toFixed(3), t1:+(VO[13].t[6]+1.25).toFixed(3),
          a:[300,360], b:[216,174], r:PARK});
  return A; })();

const CAPS=[['TOO MANY TO TRY.',1,6],
            ['LONGER THAN THE EARTH.',2,8],
            ['ONE BOX, BOTH WAYS.',3,6],
            ['IT PAIRS THE ALPHABET.',4,5],
            ['NOTHING IS LEFT OVER.',5,4],
            ['TWO MILLION CHECKED, NONE.',6,8],
            ['GUESS THE WORDS, NOT THE KEY.',7,2],
            ['A HIT MEANS IMPOSSIBLE.',8,6],
            ['THREE IN FIVE, DELETED.',9,6],
            ['WHAT IS LEFT TO LOOK AT.',10,5],
            ['IT DID NOT HUNT.',11,6],
            ['IT WAITED TO BE WRONG.',12,10],
            ['ONE CLASH KILLS A FAMILY.',13,8],
            ['SURVIVING IS NOT WINNING.',14,6],
            ['NO SETTING WAS EVER TRIED.',15,2],
            ['IT SAVED A SECOND BOX.',16,6],
            ['AND GAVE THE REST AWAY.',17,6]];
const BOOSTS=[[1,6,1.56,0.42],[2,8,1.52,0.38],[3,6,1.58,0.44],
              [4,5,1.60,0.46],[5,4,1.54,0.40],[6,8,1.56,0.42],
              [7,2,1.52,0.38],[8,6,1.60,0.46],[9,6,1.58,0.44],
              [10,5,1.54,0.40],[11,6,1.56,0.42],[12,10,1.52,0.38],
              [13,8,1.60,0.46],[14,6,1.58,0.44],[15,2,1.54,0.40],
              [16,6,1.56,0.42],[17,6,1.52,0.38]];
const BEATLABEL=(T)=>
    T<BEAT.SPACE.sc  ? 'A WALL OF SETTINGS'
  : T<BEAT.BACK.sc   ? 'TOO MANY TO COUNT'
  : T<BEAT.NEVER.sc  ? 'ONE BOX, BOTH WAYS'
  : T<BEAT.CRIB.sc   ? 'THIRTEEN COUPLES'
  : T<BEAT.COUNT.sc  ? 'LAY A GUESS ON IT'
  : T<BEAT.BOMBE.sc  ? 'DELETED, NOT TESTED'
  : T<BEAT.KILL.sc   ? 'A LOOP, NOT A LIST'
  : T<BEAT.TURN.sc   ? 'ONE CLASH, ONE FAMILY'
  : T<BEAT.END.sc    ? 'FITTED FOR THE OPERATOR'
  :                    'THE ONE LEAKY PART';
const WINNAME='enigma';
const MUSIC=[94,[110.00,146.83,164.81,174.61,164.81,146.83,130.81,110.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<3;i++) add(VO[1].t[3]+i*0.52,'knock');          // the blocks
  add(w(2,8),'buzz',0);                                          // the years
  add(w(3,6),'click'); add(w(3,12),'click');                     // in and out
  for(let i=0;i<13;i++) add(VO[4].t[5]+i*0.17,'tag',i%4);       // the couples
  add(w(5,6),'mos');                                             // nothing left
  for(let i=0;i<6;i++) add(VO[6].t[4]+i*0.30,'blip',i%4);       // the check
  add(w(7,2),'draw');                                            // the guess
  for(let i=0;i<10;i++) add(VO[8].t[2]+i*0.24,'sub',i%3);       // the slide
  for(let i=0;i<8;i++) add(VO[9].t[2]+i*0.26,'zap',i%2);        // strikes
  for(let i=0;i<5;i++) add(VO[12].t[2]+i*0.34,'tag',i%3);       // the loop
  add(w(13,8),'crack'); add(w(13,12),'crumble');                 // the clash
  add(w(16,4),'snap');                                           // lifted out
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
    const MID=H.rgba(H.mix(P.bone,P.ink,0.40));
    const FAINT=H.rgba(H.mix(P.bone,P.ink,0.58));
    const GOLD=H.rgba(H.mix(P.gold,P.ink,0.18));
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.28));
    const RED=H.rgba(H.mix(P.red,P.ink,0.20));
    const NOTE=(s,y)=>px(s,376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');
    /* the machine, drawn once and reused: reflector, three rotors, the
       two ends. Bare rects only -- it registers nothing. */
    const machine=(y,k,hl)=>{
      rect(72,y,288,96,H.rgba(H.mix(P.ink,P.bone,0.07),k));
      linePix([[72,y],[360,y],[360,y+96],[72,y+96],[72,y]],dim(0.56),k);
      rect(84,y+16,30,64,H.rgba(H.mix(hl?P.gold:P.bone,P.ink,hl?0.20:0.50),k));
      for(let i=0;i<3;i++) rect(130+i*46,y+16,34,64,H.rgba(H.mix(P.bone,P.ink,0.58),k));
      for(let i=0;i<3;i++) for(let j=0;j<4;j++)
        rect(134+i*46,y+22+j*14,26,8,H.rgba(H.mix(P.ink,P.bone,0.12),k));
      rect(286,y+16,62,28,H.rgba(H.mix(P.ink,P.bone,0.10),k));
      rect(286,y+52,62,28,H.rgba(H.mix(P.ink,P.bone,0.10),k));
    };

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ SPACE -- a wall nobody could count through ========= */
    if(T>=BEAT.SPACE.sc&&T<BEAT.BACK.sc){
      HEAD('WHAT THERE IS TO TRY');
      stack({k:H.clamp(mp(VO[1].t[0],VO[1].t[5]))});
      const a=H.clamp(mp(VO[1].t[2],VO[1].t[7]));
      px('ROTOR ORDERS',96,167,14,MID,null,'"Silkscreen"');
      px(String(ORDERS),376,167,14,GOLD,'right','"Silkscreen"');
      if(a>0.3){ px('START POSITIONS',96,249,14,MID,null,'"Silkscreen"');
                 px(grp(POSNS),376,249,14,GOLD,'right','"Silkscreen"'); }
      /* the plugboard figure is 19 characters, so it gets its own row
         rather than sitting 3px inside its own label. */
      if(a>0.6){ px('PLUGBOARD',96,355,14,MID,null,'"Silkscreen"');
                 px(grp(PLUGS),376,377,14,GOLD,'right','"Silkscreen"'); }
      const b=H.clamp(mp(VO[1].t[6],VO[1].z));
      if(b>0.02){
        rect(96,400,240,2,H.rgba(H.mix(P.bone,P.ink,0.46),b));
        px(TOTAL_S,216,414,14,H.rgba(H.mix(P.bone,P.ink,0.22),b),'center','"Silkscreen"');
        px('CONFIGURATIONS',216,438,14,H.rgba(H.mix(P.bone,P.ink,0.56),b),
           'center','"Silkscreen"');
      }
      const c=H.clamp(mp(VO[2].t[0],VO[2].t[10]));
      if(c>0.02){
        px('ONE EVERY SECOND',216,484,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),c),'center','"Silkscreen"');
        px('OVER '+grp(Math.round(YEARS/1e9)*1e9)+' YEARS',216,516,14,
           H.rgba(H.mix(P.red,P.ink,0.20),c),'center','"Silkscreen"');
      }
      NOTE('1938 ONWARD, TEN LEADS',582);
    }

    /* ============ BACK -- one box, both directions =================== */
    if(T>=BEAT.BACK.sc&&T<BEAT.NEVER.sc){
      HEAD('ONE BOX, BOTH DIRECTIONS');
      machine(170,1,after(4,2));
      const a=H.clamp(mp(VO[3].t[5],VO[3].t[10]));
      const b=H.clamp(mp(VO[3].t[11],VO[3].z));
      if(a>0.02){
        px('WETTER',88,300,14,H.rgba(H.mix(P.cyan,P.ink,0.28),a),null,'"Silkscreen"');
        linePix([[160,306],[220,306]],H.rgba(H.mix(P.cyan,P.ink,0.28),a),2);
        linePix([[214,301],[220,306],[214,311]],H.rgba(H.mix(P.cyan,P.ink,0.28),a),2);
        px('QFZKLB',242,300,14,H.rgba(H.mix(P.gold,P.ink,0.18),a),null,'"Silkscreen"');
      }
      if(b>0.02){
        px('QFZKLB',88,338,14,H.rgba(H.mix(P.gold,P.ink,0.18),b),null,'"Silkscreen"');
        linePix([[160,344],[220,344]],H.rgba(H.mix(P.gold,P.ink,0.18),b),2);
        linePix([[214,339],[220,344],[214,349]],H.rgba(H.mix(P.gold,P.ink,0.18),b),2);
        px('WETTER',242,338,14,H.rgba(H.mix(P.cyan,P.ink,0.28),b),null,'"Silkscreen"');
      }
      const c=H.clamp(mp(VO[4].t[2],VO[4].z));
      if(c>0.02){
        px('THE REFLECTOR',96,400,14,
           H.rgba(H.mix(P.gold,P.ink,0.18),c),null,'"Silkscreen"');
        linePix([[99,220],[99,392]],H.rgba(H.mix(P.gold,P.ink,0.18),c),1);
        px('IT SENDS EVERY PATH BACK',96,434,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),c),null,'"Silkscreen"');
        px('LETTERS FOR SHOW, NOT A CAPTURE',96,470,14,
           H.rgba(H.mix(P.bone,P.ink,0.64),c),null,'"Silkscreen"');
      }
      NOTE('REJEWSKI 1980',582);
    }

    /* ============ NEVER -- thirteen couples, nothing left over ======= */
    if(T>=BEAT.NEVER.sc&&T<BEAT.CRIB.sc){
      HEAD('THIRTEEN COUPLES');
      couples({k:1,g:H.clamp(mp(VO[5].t[0],VO[5].t[6]))});
      const a=H.clamp(mp(VO[5].t[7],VO[5].z));
      if(a>0.02)
        px('NO LETTER IS ITS OWN PARTNER',216,374,14,
           H.rgba(H.mix(P.cyan,P.ink,0.28),a),'center','"Silkscreen"');
      const b=H.clamp(mp(VO[6].t[4],VO[6].t[10]));
      if(b>0.02){
        px(grp(PERMS),96,400,22,H.rgba(H.mix(P.bone,P.ink,0.22),b),null,'"Silkscreen"');
        px('WIRINGS CHECKED HERE',96,438,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),b),null,'"Silkscreen"');
        px(grp(MAPPINGS),96,470,22,H.rgba(H.mix(P.bone,P.ink,0.22),b),null,'"Silkscreen"');
        px('LETTER MAPPINGS',96,508,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),b),null,'"Silkscreen"');
      }
      const c=H.clamp(mp(VO[6].t[11],VO[6].z));
      if(c>0.02){
        px(String(FIXED),376,470,22,
           H.rgba(H.mix(P.red,P.ink,0.20),c),'right','"Silkscreen"');
        px('STAYED PUT',376,508,14,
           H.rgba(H.mix(P.red,P.ink,0.20),c),'right','"Silkscreen"');
      }
      NOTE('EVERY ORDER, EVERY POSITION',582);
    }

    /* ============ CRIB -- lay a guess on it ========================== */
    if(T>=BEAT.CRIB.sc&&T<BEAT.COUNT.sc){
      HEAD('LAY A GUESS ON IT');
      const c=H.clamp(mp(VO[7].t[2],VO[7].t[9]));
      const sl=H.clamp(mp(VO[8].t[1],VO[8].z));
      strips({off:Math.floor(sl*14),crib:c,marks:sl>0.08});
      px('INTERCEPT',SX-6,168,14,MID,null,'"Silkscreen"');
      if(c>0.3) px('GUESS',SX-6,254,14,GOLD,null,'"Silkscreen"');
      ledger({k:0.55,g:0});
      if(sl>0.2){
        px('A HIT MEANS THIS SPOT IS DEAD',216,340,14,RED,'center','"Silkscreen"');
        px('NO ROTOR HAS MOVED',216,372,14,FAINT,'center','"Silkscreen"');
      }
      NOTE('A WEATHER REPORT, 23 LETTERS',582);
    }

    /* ============ COUNT -- deleted, not tested ======================= */
    if(T>=BEAT.COUNT.sc&&T<BEAT.BOMBE.sc){
      HEAD('DELETED, NOT TESTED');
      const g=H.clamp(mp(VO[9].t[0],VO[9].t[10]));
      strips({off:Math.floor(g*(NOFF-1)),crib:1,marks:true});
      ledger({k:1,g:g});
      px('EVERY POSITION, ONE MARK',LGX,276,14,FAINT,null,'"Silkscreen"');
      const n=Math.round(g*NOFF);
      const d=DEAD.slice(0,n).filter(Boolean).length;
      px(String(d),LGX,352,22,RED,null,'"Silkscreen"');
      px('STRUCK OUT',LGX+60,358,14,RED,null,'"Silkscreen"');
      px(String(n-d),LGX,392,22,CYAN,null,'"Silkscreen"');
      px('STILL STANDING',LGX+60,398,14,CYAN,null,'"Silkscreen"');
      /* the percentage shown is the one the marks on screen add up to,
         not the analytic figure -- two different numbers side by side
         would have been one of them quietly standing in for the other. */
      const b=H.clamp(mp(VO[9].t[6],VO[9].z));
      if(b>0.02&&n>0) px((d/n*100).toFixed(1)+' %',376,352,22,
                    H.rgba(H.mix(P.red,P.ink,0.20),b),'right','"Silkscreen"');
      const c=H.clamp(mp(VO[10].t[0],VO[10].z));
      if(c>0.02)
        px('NOT ANSWERS, ONLY WHERE TO LOOK',216,452,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),c),'center','"Silkscreen"');
      NOTE('EXPECTED '+STRUCK.toFixed(1)+' %, UNIFORM LETTERS',582);
    }

    /* ============ BOMBE -- a loop, not a list ======================== */
    if(T>=BEAT.BOMBE.sc&&T<BEAT.KILL.sc){
      HEAD('A LOOP, NOT A LIST');
      menu({k:1,g:H.clamp(mp(VO[12].t[0],VO[12].t[9]))});
      px('THE MENU',96,150,14,MID,null,'"Silkscreen"');
      const a=H.clamp(mp(VO[11].t[4],VO[11].z));
      if(a>0.02)
        px('IT NEVER LOOKED FOR A KEY',216,364,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),a),'center','"Silkscreen"');
      const b=H.clamp(mp(VO[12].t[1],VO[12].t[6]));
      if(b>0.02){
        px('ASSUME ONE WIRING',96,422,14,
           H.rgba(H.mix(P.gold,P.ink,0.18),b),null,'"Silkscreen"');
        px('FOLLOW THE GUESS ROUND',96,450,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),b),null,'"Silkscreen"');
      }
      const c=H.clamp(mp(VO[12].t[10],VO[12].z));
      if(c>0.02)
        px('WAIT TO BE CONTRADICTED',96,478,14,
           H.rgba(H.mix(P.cyan,P.ink,0.28),c),null,'"Silkscreen"');
      NOTE('D. TURING, HISTOCRYPT',582);
    }

    /* ============ KILL -- one clash, one family ====================== */
    if(T>=BEAT.KILL.sc&&T<BEAT.TURN.sc){
      HEAD('ONE CLASH, ONE FAMILY');
      menu({k:0.7,g:1});
      const a=H.clamp(mp(VO[13].t[3],VO[13].t[10]));
      if(a>0.02){
        px('P TO T',96,150,14,GOLD,null,'"Silkscreen"');
        px('P TO K',96,178,14,GOLD,null,'"Silkscreen"');
        if(a>0.5){
          const bl=(M*5)%1<0.5;
          px('BOTH AT ONCE',376,150,14,
             H.rgba(H.mix(P.red,P.ink,bl?0.08:0.30)),'right','"Silkscreen"');
          linePix([[92,172],[196,172]],RED,2);
        }
      }
      const b=H.clamp(mp(VO[13].t[11],VO[13].z));
      if(b>0.02){
        /* the family, going out together rather than one at a time */
        for(let i=0;i<40;i++)
          rect(60+i*8,374,6,16,H.rgba(i<Math.round(b*40)
            ?H.mix(P.bone,P.ink,0.86):H.mix(P.gold,P.ink,0.26)));
        px('A WHOLE FAMILY GOES',216,400,14,
           H.rgba(H.mix(P.red,P.ink,0.20),b),'center','"Silkscreen"');
      }
      const c=H.clamp(mp(VO[14].t[0],VO[14].z));
      if(c>0.02){
        px('WRONG ONES ARE REJECTED',96,440,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),c),null,'"Silkscreen"');
        px('RIGHT ONES ONLY FAIL TO DIE',96,472,14,
           H.rgba(H.mix(P.cyan,P.ink,0.28),c),null,'"Silkscreen"');
        px('EVERY STOP STILL TESTED BY HAND',96,510,14,
           H.rgba(H.mix(P.bone,P.ink,0.58),c),null,'"Silkscreen"');
      }
    }

    /* ============ TURN -- nothing searched =========================== */
    if(T>=BEAT.TURN.sc&&T<BEAT.END.sc){
      HEAD('NOBODY COUNTED THROUGH IT');
      stack({k:1,eat:0});
      px(TOTAL_S,216,400,14,H.rgba(H.mix(P.bone,P.ink,0.40)),'center','"Silkscreen"');
      const a=H.clamp(mp(VO[15].t[0],VO[15].z));
      if(a>0.02)
        px('NONE OF IT WAS TRIED',216,428,14,
           H.rgba(H.mix(P.red,P.ink,0.20),a),'center','"Silkscreen"');
      const b=H.clamp(mp(VO[16].t[0],VO[16].z));
      if(b>0.02){
        px('THE PART THAT DID IT',216,452,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),b),'center','"Silkscreen"');
        px('WAS FITTED TO SAVE A SECOND BOX',216,484,14,
           H.rgba(H.mix(P.gold,P.ink,0.18),b),'center','"Silkscreen"');
      }
    }

    /* ============ END -- the one leaky part ========================== */
    if(T>=BEAT.END.sc){
      HEAD('THE ONE LEAKY PART');
      const lift=H.ease.inOut(H.clamp(mp(VO[17].t[0],VO[17].t[6])));
      machine(230,1,false);
      /* the reflector, lifted out of the slot it was fitted into */
      const ry=Math.round(H.lerp(246,140,lift));
      rect(84,ry,30,64,H.rgba(H.mix(P.gold,P.ink,0.20)));
      linePix([[84,ry],[114,ry],[114,ry+64],[84,ry+64],[84,ry]],dim(0.30),1);
      for(let i=0;i<6;i++)
        linePix([[114,ry+8+i*10],[132,ry+56-i*10]],
                H.rgba(H.mix(P.cyan,P.ink,0.30),0.8),1);
      if(lift>0.5) px('ONE CONVENIENCE',152,ry+20,14,
                      H.rgba(H.mix(P.gold,P.ink,0.18),H.clamp(lift*2-1)),
                      null,'"Silkscreen"');
      px('NO LETTER AS ITSELF',216,396,14,CYAN,'center','"Silkscreen"');
      px('THREE SPOTS IN FIVE, GONE',216,428,14,MID,'center','"Silkscreen"');
      px('BEFORE ANYTHING RAN',216,460,14,FAINT,'center','"Silkscreen"');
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
