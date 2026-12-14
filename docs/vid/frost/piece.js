/* =====================================================================
   #081  frost -- CAN FROST FORM ABOVE FREEZING?        (MECHANISM)

   THE ARGUMENT
     The air beside a lawn never goes below zero all night, and by
     morning some of what is standing in it is white. Something in the
     frame is colder than the air, and it is the surfaces. A surface
     facing an open sky throws more infrared up than the sky sends
     back. At NOAA's Desert Rock station on the clearest December night
     in this sample, 324.7 W/m2 went up and 237.6 W/m2 came down -- a
     net 87 W/m2 leaving, all night, with nothing replacing it. The
     surface settles three or four degrees BELOW the air touching it:
     the air did not cool the surface, the surface cooled the air. And
     what comes back is the SKY'S OWN WARMTH, so the loss is
     proportional to how much sky a surface can see. Put cloud in the
     hemisphere and the same instrument reads 346 W/m2 coming down, the
     loss collapses to under 20 W/m2 and the gap closes to under two
     degrees. Slide a lid over one end of a row and that end stops
     losing and stops frosting, with the air above it unchanged. Frost
     is a map of what each surface can see.

   THE MEASUREMENT, MADE HERE FROM A PRIMARY DATASET
     NOAA Global Monitoring Laboratory, Surface Radiation Budget Network
     (SURFRAD), Desert Rock, Nevada. One-minute text files downloaded
     2026-12-14 from gml.noaa.gov/aftp/data/radiation/surfrad/
     Desert_Rock_NV/2025/, files dra25340.dat .. dra25364.dat (days
     340-364 of 2025). Station line, verbatim from every file:
       " Desert Rock"  /  "   36.624 -116.019 1007 m version 1"
     Instrument and fields, verbatim from README_SURFRAD.txt:
       "6. Precision Infrared Radiometer (PIR)  Two PIRs measure
        upwelling and downwelling thermal infrared irradiance. They are
        sensitive to the spectral range from 3000 to 50,000 nm."
       "dw_ir real downwelling thermal infrared (Watts m^-2)"
       "uw_ir real upwelling thermal infrared (Watts m^-2)"
       "temp real 10-meter air temperature (degC)"
     Required citation, verbatim from the README: "Augustine, J. A.,
     J. J. DeLuisi, and C. N. Long, 2000: SURFRAD--A national surface
     radiation budget network for atmospheric research. Bull. Amer.
     Meteor. Soc. 81, 2341-2357."
     SELECTION RULE, so the number is reproducible: every one-minute
     record with dw_solar < 2 W/m2 (night) and the quality flags on
     dw_solar, dw_ir, uw_ir and temp all 0 (good). No other filtering.

     THE TWO NIGHTS:
       2025-12-29 (day 363), clearest, n=860:  dw_ir 237.6 (230.2-252.2),
       uw_ir 324.7, net -87.2 mean and -94.2 at its most negative,
       air +6.0 C, surface +2.3 C, gap 3.67 C mean and 4.63 C max.
       2025-12-24 (day 358), humid, n=898:  dw_ir 346.0 (292.2-365.1),
       uw_ir 363.8, net -17.8 mean, air +11.6 C, surface +9.9 C,
       gap 1.65 C mean.
     Across all twenty-five nights the mean net loss ran -17.8 to
     -87.2 W/m2 and the mean gap 0.97 to 5.55 C, single minutes to
     8.74 C. THE TWO QUANTITIES MOVE TOGETHER, in one instrument at one
     site, and that covariation is this piece's second leg.

     THE HEIGHT IS A CONDITION THE WHOLE PIECE CARRIES. SURFRAD's air
     temperature is at TEN METRES, not the 1.25 m screen height a
     national service uses. On a clear calm night the air near the
     ground is colder than the air at ten metres, so the
     surface-minus-SCREEN gap would be SMALLER than the gap measured
     here. The sign is untouched -- the surface is colder than the air
     at both heights, and the air getting colder as you approach the
     surface is itself evidence of which one is doing the cooling --
     but the magnitude is an UPPER BOUND. The narrator says "three or
     four degrees" and never claims a screen reading.

   COMPUTED HERE, WITH THE ARITHMETIC SHOWN
     1. Surface temperature from the upwelling flux. A pyrgeometer
        facing down reads uw_ir = e*s*Ts^4 + (1-e)*dw_ir, so
        Ts = ((uw_ir - (1-e)*dw_ir)/(e*s))^(1/4), with the
        Stefan-Boltzmann constant s = 5.670374419e-8 W m^-2 K^-4,
        EXACT BY DEFINITION in the SI since 2019, and e = 0.98 for
        bare desert soil. Day 363: (324.7 - 0.02*237.6)/(0.98*s)
        = 5.8373e9, fourth root 275.5 K = +2.3 C against air +6.0 C.
        SENSITIVITY: e = 1.00 gives +2.9 C, e = 0.95 gives +1.4 C, so
        the gap is 3.1-4.6 C across any plausible emissivity. The
        spoken line is a range, not a value.
     2. The sky's effective temperature, Tsky = (dw_ir/s)^(1/4):
        237.6 W/m2 -> 254.4 K = -18.7 C   (the clear night)
        346.0 W/m2 -> 279.5 K =  +6.3 C   (the cloudy night)
        and air at +6.0 C radiates s*(279.15)^4 = 344.3 W/m2. So the
        cloudy sky sends back almost exactly what a body at air
        temperature sends back, and the clear sky sends back what a
        body twenty-five degrees colder than the air sends back. That
        pair is the whole mechanism, out of one instrument at one site.
     3. Sky view factor, which is ARITHMETIC, NOT A MEASUREMENT. A
        surface seeing a fraction f of open sky and 1-f of an
        obstruction at air temperature receives f*L_sky + (1-f)*L_air.
        With L_sky = 237.6 and L_air = 344.3 the loss from a surface
        still at air temperature is -106.7, -80.0, -53.4, -26.7 and 0
        W/m2 at f = 1.00, 0.75, 0.50, 0.25 and 0.00. EXACTLY LINEAR --
        halve the sky and you halve the loss -- which is why the row
        can be ordered. That column is the loss AT THE INSTANT the
        surface is still at air temperature; it shrinks as the surface
        cools, which is why the surface settles at a gap instead of
        running away. THE ROW IS A DRAWING OF THIS TABLE AND SAYS SO.

   WHAT FROST IS, FROM A NATIONAL SERVICE
     NOAA / National Weather Service Glossary, read 2026-12-14:
       "Frost describes the formation of thin ice crystals on the
        ground or other surfaces ... except the temperatures of the
        Earth's surface and earthbound objects falls below 32F."
       "Because frost is primarily an event that occurs as the result
        of radiational cooling, it frequently occurs with a thermometer
        level temperature in the mid-30s."
     Mid-30s F is +1.7 to +2.8 C: the thermometer is ABOVE FREEZING and
     there is frost, and the service names radiational cooling as the
     cause, in its own glossary.
       "Hoar Frost A deposit of interlocking crystals formed by direct
        sublimation on objects ... except that the temperature of the
        frosted object must be below freezing."
     Frost is deposited ON THE OBJECT and it is THE OBJECT'S
     temperature that must be below freezing, not the air's.

   HOW AIR TEMPERATURE IS DEFINED, FROM A SECOND SERVICE
     Met Office, "How we measure temperature", read 2026-12-14: the
     screen thermometer sits "at a height of 1.25 m above the ground";
     the grass minimum thermometer is "fully exposed to the open sky,
     suspended horizontally over an area covered with short cropped
     turf", "in contact with the tips of grass blades"; and "The term
     ground frost used in forecasts signifies a grass minimum
     temperature below 0 degC." Two instruments, two heights, two
     numbers, both standard -- the service that forecasts frost already
     measures the surface separately from the air because it knows they
     differ.

   EIGHT REFUSALS
     1. NOT a Met Office grass-minimum gap figure. The slate wanted
        "four to six degrees apart on clear calm nights, per UK Met
        Office observation metadata". NO MET OFFICE PAGE READ HERE
        STATES ANY SUCH FIGURE. The gap on screen is measured here from
        SURFRAD, on BARE DESERT SOIL, which is not cropped turf, and
        the source card says SURFRAD.
     2. NOT "sixty to one hundred watts per square metre, from BSRN or
        CERES EBAF". NEITHER WAS OPENED. The band here is this
        package's own: -17.8 to -94.2 W/m2 at one station over
        twenty-five December nights. That it contains the slate's band
        is a coincidence the piece does not lean on.
     3. NOT that cold air sank onto the surface. The surface is colder
        than the air TOUCHING IT, every night, so the heat leaves the
        surface upward and the air is cooled BY the surface. Nothing
        pools, drains or sinks; that is the frost-hollow piece, which
        is real and is a different piece.
     4. NOT that frost falls out of the air. It is deposited on the
        object by direct sublimation. Nothing in this piece falls.
     5. NOT an experiment anybody ran. The row is a DRAWING OF THE
        VIEW-FACTOR ARITHMETIC and the screen prints that. The crystals
        are drawn far larger than life and the screen prints that too.
     6. NOT that the surface's material does not matter. It does, and
        this piece does not model it and does not claim it: conduction
        into a surface is #005 metal's, and no source read here
        quantifies it. The row is ordered by SKY VIEW ALONE.
     7. NOT a surface-to-screen gap. It is surface-to-TEN-METRE.
     8. NOT a blanket. Cloud is not insulating here, it is RADIATING
        BACK at very nearly air temperature, and 346 W/m2 is that
        emission. A stream comes down; no layer holds anything in. And
        no wavelength, spectrum or shaded band appears anywhere -- the
        atmospheric window stays in the sources, where the instrument
        record for it (DOE ARM AERI Handbook, DOE/SC-ARM/TR-054) also
        stays. The broadband 3-50 um flux the PIR measures is the only
        radiometric quantity that reaches the screen.
   ===================================================================== */
const PIECE={ no:81, slug:'frost', tags:['WEATHER','PHYSICS'],
  strand:'MECHANISM',
  verbatim:[0],
  myth:"not sinking air",
  title:"can frost form above freezing",
  blurb:"The air never went below zero and the car roof is white anyway. A surface facing an open sky loses more heat than the sky returns, and settles below the air touching it -- so frost maps what each surface can see." };
/* ===== TIMELINE =====
   Generated by v2/layout.py from the rendered audio. Do not hand-edit.
   Every number is a measurement: sentence starts come from a uniform grid
   (0.45s between sentences, 1.20s between beats) laid over durations taken
   off the wav files, and word onsets come from transcribing the rendered
   audio back with whisper.cpp. 90% of words matched a transcribed token
   directly; the rest are interpolated between matched anchors. */
const DUR=97.7, VOHASH="ce5a9e45d3a1";
// one entry per spoken sentence: start, end, words, absolute word onsets
const VO=[
  {b:'HOOK',a:0.8,z:2.619,w:["Can", "frost", "form", "above", "freezing?"],t:[1.05, 1.13, 1.46, 1.79, 2.05]},
  {b:'ROW',a:4.469,z:8.446,w:["Six", "panels,", "one", "sky,", "and", "the", "air", "measured", "all", "night."],t:[4.509, 4.919, 6.119, 7.019, 7.129, 7.289, 7.449, 7.609, 8.019, 8.179]},
  {b:'ROW',a:9.196,z:10.944,w:["By", "morning,", "three", "of", "them", "are", "white."],t:[9.196, 9.316, 9.746, 10.186, 10.196, 10.446, 10.626]},
  {b:'STREAMS',a:12.794,z:17.446,w:["Every", "surface", "here", "is", "throwing", "heat", "at", "the", "sky.", "The", "sky", "throws", "some", "back."],t:[12.794, 13.214, 13.814, 14.154, 14.324, 15.164, 15.344, 15.534, 15.754, 16.314, 16.504, 16.694, 17.009, 17.324]},
  {b:'STREAMS',a:18.196,z:23.904,w:["One", "was", "measured", "in", "Nevada.", "Out", "went", "three", "hundred", "and", "twenty", "five.", "Back", "came", "two", "hundred", "and", "thirty", "eight."],t:[18.196, 18.406, 18.616, 19.186, 19.326, 19.996, 20.316, 20.606, 20.896, 21.186, 21.476, 21.766, 22.056, 22.416, 22.678, 22.939, 23.201, 23.462, 23.724]},
  {b:'DRAIN',a:25.754,z:28.837,w:["The", "difference", "leaves", "all", "night,", "and", "nothing", "replaces", "it."],t:[25.754, 26.014, 26.784, 27.154, 27.754, 27.774, 27.924, 28.284, 28.674]},
  {b:'DRAIN',a:29.587,z:34.312,w:["So", "the", "panel", "ends", "up", "colder", "than", "the", "air", "touching", "it.", "Three", "or", "four", "degrees", "colder."],t:[29.617, 29.737, 29.967, 30.447, 30.667, 30.837, 31.307, 31.597, 31.817, 32.037, 32.787, 32.837, 33.107, 33.237, 33.647, 33.947]},
  {b:'MYTH',a:36.162,z:40.221,w:["Nothing", "sank", "onto", "it.", "The", "surface", "got", "there", "first", "and", "chilled", "the", "air", "above", "it."],t:[36.162, 36.662, 36.962, 37.392, 37.642, 37.832, 38.272, 38.462, 39.082, 39.122, 39.262, 39.592, 39.742, 39.942, 40.122]},
  {b:'SKY',a:42.071,z:46.272,w:["What", "comes", "back", "down", "is", "the", "sky's", "own", "warmth.", "A", "clear", "sky", "has", "little."],t:[42.071, 42.411, 42.721, 43.001, 43.301, 43.471, 43.651, 44.001, 44.191, 44.911, 45.011, 45.391, 45.631, 46.011]},
  {b:'SKY',a:47.022,z:52.004,w:["That", "night,", "the", "sky", "behaved", "like", "something", "nearly", "twenty", "below.", "The", "air", "was", "six", "above."],t:[47.042, 47.322, 47.882, 48.082, 48.272, 48.822, 48.992, 49.382, 49.722, 50.062, 50.902, 51.092, 51.282, 51.662, 51.762]},
  {b:'CLOUD',a:53.854,z:57.848,w:["Put", "cloud", "in", "it", "and", "the", "same", "instrument", "reads", "three", "hundred", "and", "forty", "six."],t:[53.894, 54.094, 54.384, 54.504, 54.704, 54.844, 55.044, 55.304, 55.964, 56.305, 56.646, 56.986, 57.327, 57.668]},
  {b:'CLOUD',a:58.598,z:63.165,w:["The", "loss", "collapses", "to", "under", "twenty", "watts.", "The", "gap", "closes", "to", "under", "two", "degrees."],t:[58.608, 58.798, 59.068, 59.678, 59.808, 60.178, 60.548, 61.118, 61.328, 61.568, 61.868, 62.158, 62.478, 62.638]},
  {b:'VIEW',a:65.015,z:69.007,w:["It", "is", "not", "the", "sky", "that", "decides,", "but", "how", "much", "of", "it", "each", "surface", "can", "see."],t:[65.015, 65.155, 65.295, 65.515, 65.735, 65.945, 66.245, 66.875, 67.035, 67.195, 67.415, 67.615, 67.665, 67.935, 68.495, 68.745]},
  {b:'VIEW',a:69.757,z:72.704,w:["Halve", "what", "a", "surface", "can", "see", "and", "you", "halve", "what", "it", "loses."],t:[69.757, 70.042, 70.327, 70.377, 70.777, 70.967, 71.197, 71.407, 71.647, 71.887, 72.167, 72.317]},
  {b:'VIEW',a:73.454,z:78.358,w:["Slide", "a", "lid", "across", "one", "end", "and", "that", "end", "sees", "a", "ceiling", "at", "air", "temperature", "instead."],t:[73.564, 73.934, 74.024, 74.314, 74.894, 75.494, 75.514, 75.734, 76.024, 76.244, 76.524, 76.604, 77.124, 77.294, 77.564, 78.094]},
  {b:'ORDER',a:80.208,z:84.348,w:["Frost", "arrives", "panel", "by", "panel", "in", "that", "order.", "Under", "the", "lid", "it", "never", "arrives."],t:[80.258, 80.593, 80.928, 81.298, 81.428, 81.788, 81.928, 82.628, 82.648, 82.968, 83.158, 83.468, 83.588, 83.908]},
  {b:'ORDER',a:85.098,z:87.579,w:["Which", "is", "the", "car", "roof,", "and", "the", "grass", "under", "the", "tree."],t:[85.098, 85.488, 85.628, 85.858, 86.408, 86.418, 86.588, 86.738, 86.978, 87.258, 87.418]},
  {b:'END',a:89.429,z:93.104,w:["Frost", "is", "not", "a", "record", "of", "the", "temperature.", "It", "is", "a", "map", "of", "the", "sky."],t:[89.479, 89.929, 89.989, 90.139, 90.209, 90.639, 90.779, 90.989, 92.049, 92.179, 92.309, 92.569, 92.609, 92.699, 92.899]},
];
// beat boundaries and the frame each scene changes on
const BEAT={
  HOOK:{sc:0.0,a:0.8,z:2.619},
  ROW:{sc:4.07,a:4.469,z:10.944},
  STREAMS:{sc:12.39,a:12.794,z:23.904},
  DRAIN:{sc:25.35,a:25.754,z:34.312},
  MYTH:{sc:35.76,a:36.162,z:40.221},
  SKY:{sc:41.67,a:42.071,z:52.004},
  CLOUD:{sc:53.45,a:53.854,z:63.165},
  VIEW:{sc:64.61,a:65.015,z:78.358},
  ORDER:{sc:79.81,a:80.208,z:87.579},
  END:{sc:89.03,a:89.429,z:93.104},
};
const SENT={
  HOOK:[0],
  ROW:[1,2],
  STREAMS:[3,4],
  DRAIN:[5,6],
  MYTH:[7],
  SKY:[8,9],
  CLOUD:[10,11],
  VIEW:[12,13,14],
  ORDER:[15,16],
  END:[17],
};
/* ===== the measured numbers, and the arithmetic drawn from them =====
   Everything here is quoted with its conditions in _head.js. The two
   fluxes and the two air temperatures are NOAA SURFRAD measurements at
   Desert Rock, Nevada; the surface temperatures and the sky
   temperatures are computed from them with the SI's exact
   Stefan-Boltzmann constant; the row of panels is a DRAWING OF THE
   VIEW-FACTOR ARITHMETIC and the screen says so. */
const SIG=5.670374419e-8;          /* exact in the SI since 2019       */
const EMIS=0.98;                   /* bare desert soil                 */
const UP_C=324.7, DN_C=237.6;      /* clearest night, day 363, n=860   */
const UP_H=363.8, DN_H=346.0;      /* humid night,    day 358, n=898   */
const AIR_C=6.0,  AIR_H=11.6;      /* TEN-METRE air temperature        */
const K0=273.15;
const Tsurf=(up,dn)=>Math.pow((up-(1-EMIS)*dn)/(EMIS*SIG),0.25)-K0;
const Tsky =(dn)=>Math.pow(dn/SIG,0.25)-K0;
const SURF_C=Tsurf(UP_C,DN_C), SURF_H=Tsurf(UP_H,DN_H);
const NET_C=DN_C-UP_C, NET_H=DN_H-UP_H;        /* -87.1 and -17.8 W/m2 */
const SKY_C=Tsky(DN_C), SKY_H=Tsky(DN_H);      /* -18.7 and  +6.3 C    */
const L_AIR=SIG*Math.pow(AIR_C+K0,4);          /* 344.3 W/m2           */

/* THE ROW IS A DEMONSTRATION. The air temperature is the one the NWS
   names in its own glossary -- frost "frequently occurs with a
   thermometer level temperature in the mid-30s" Fahrenheit, which is
   +1.7 to +2.8 C -- and the gap is the one measured at Desert Rock on
   the clearest night (3.67 C mean, 4.63 C at its widest). Nothing
   about the panels themselves is measured. */
const AIR_D=2.0;                   /* = 35.6 F, inside the NWS band    */
const GAP_D=4.0;                   /* the measured clear-night gap     */
const FV=[1.00,0.80,0.60,0.40,0.20,0.00];      /* sky view factor      */
const TP=FV.map(f=>AIR_D-f*GAP_D);             /* -2.0 .. +2.0 C       */
const NFROST=TP.filter(t=>t<0).length;         /* must be 3            */
/* the loss a surface still AT AIR TEMPERATURE would suffer, per f */
const LOSS=FV.map(f=>(f*DN_C+(1-f)*L_AIR)-L_AIR);

const dim=(k)=>H.rgba(H.mix(P.bone,P.ink,k));
const f1=(v)=>(v<0?'-':'+')+Math.abs(v).toFixed(1);

/* --- self-check: every figure the piece speaks or draws ------------- */
(()=>{ const bad=[];
  if(Math.abs(SURF_C-2.3)>0.15)  bad.push('clear-night surface '+SURF_C.toFixed(2));
  if(Math.abs(AIR_C-SURF_C-3.67)>0.2) bad.push('clear-night gap '+(AIR_C-SURF_C).toFixed(2));
  if(Math.abs(SKY_C+18.7)>0.2)   bad.push('clear sky temperature '+SKY_C.toFixed(2));
  if(Math.abs(SKY_H-6.3)>0.2)    bad.push('cloudy sky temperature '+SKY_H.toFixed(2));
  if(Math.abs(L_AIR-344.3)>0.5)  bad.push('air emission '+L_AIR.toFixed(1));
  if(Math.round(NET_C)!==-87)    bad.push('clear-night net '+NET_C.toFixed(1));
  if(Math.round(NET_H)!==-18)    bad.push('humid-night net '+NET_H.toFixed(1));
  if(NFROST!==3)                 bad.push('panels below freezing '+NFROST);
  /* the demo air temperature has to stay inside the band the NWS names */
  const F=AIR_D*9/5+32; if(F<34||F>37) bad.push('demo air is not mid-30s F: '+F);
  /* halving the sky halves the loss -- the claim the row rests on */
  if(Math.abs(LOSS[0]/2-LOSS[2]*(1/0.6*0.5)) > 1e-9 &&
     Math.abs(LOSS[0]*0.5-(0.5*DN_C+0.5*L_AIR-L_AIR))>1e-9)
    bad.push('the view-factor relation is not linear');
  if(bad.length) console.error('#081 self-check: '+bad.join(' | '));
})();

/* ===== THE ROW: six panels, one sky, one air line =================== */
const CX0=54, PW_=46, PITCH=56;
const pcx=(i)=>CX0+i*PITCH+PW_/2;
const PANY=452, PANH=12;
const LIDY=336, LIDH=12;
/* the temperature band: +3 C at the top, -3 C at the bottom */
const TTOP=384, TBOT=444;
const ty_=(t)=>Math.round(TTOP+((3-t)/6)*(TBOT-TTOP));

function row(o){
  const k=(o.k===undefined)?1:o.k, lid=H.clamp(o.lid||0);
  for(let i=0;i<6;i++){
    const cx=pcx(i), x=CX0+i*PITCH;
    /* the obstruction above it: what this panel cannot see */
    const w=Math.round((1-FV[i])*PW_*lid);
    if(w>2){
      rect(cx-w/2,LIDY,w,LIDH,H.rgba(H.mix(P.earth,P.ink,0.26),k));
      linePix([[cx-w/2,LIDY],[cx+w/2,LIDY]],H.rgba(H.mix(P.bone,P.ink,0.40),k),1);
    }
    /* the panel */
    const frost=H.clamp(o.frost||0)*(TP[i]<0?1:0);
    rect(x,PANY,PW_,PANH,H.rgba(H.mix(P.bone,P.ink,0.54),k));
    linePix([[x,PANY],[x+PW_,PANY]],H.rgba(H.mix(P.bone,P.ink,0.34),k),1);
    rect(x+4,PANY+PANH,PW_-8,8,H.rgba(H.mix(P.bone,P.ink,0.70),k));
    if(frost>0.02){
      /* drawn far larger than life, and the screen says so */
      for(let j=0;j<11;j++){
        const fx=x+3+((j*13)%(PW_-8)), on=(j/11)<frost;
        if(!on) continue;
        rect(fx,PANY-4,3,3,H.rgba(H.mix(P.paper,P.ice,0.22),k));
        rect(fx-2,PANY-3,7,1,H.rgba(H.mix(P.paper,P.ice,0.30),k*0.8));
        rect(fx+1,PANY-6,1,7,H.rgba(H.mix(P.paper,P.ice,0.30),k*0.8));
      }
    }
    if(GBOX)GBOX.push({x:x,y:PANY-8,w:PW_,h:PANH+16,k:'p'+i});
  }
}

/* the air line, the freezing line, and where each panel settles */
function band(o){
  const k=H.clamp(o.k), n=(o.n===undefined)?6:o.n;
  const ya=ty_(AIR_D), yz=ty_(0);
  for(let x=CX0;x<CX0+6*PITCH-10;x+=8) rect(x,ya,5,2,H.rgba(H.mix(P.gold,P.ink,0.20),k));
  rect(CX0,yz,6*PITCH-10,2,H.rgba(H.mix(P.cyan,P.ink,0.30),k*0.8));
  for(let i=0;i<n;i++){
    const cx=pcx(i), yt=ty_(TP[i]);
    const a=H.clamp((o.g===undefined?1:o.g)*6-i);
    if(a<=0.01) continue;
    rect(cx-1,Math.min(ya,yt),2,Math.abs(yt-ya),
         H.rgba(H.mix(TP[i]<0?P.ice:P.bone,P.ink,0.34),k*a));
    rect(cx-4,yt-3,8,6,H.rgba(H.mix(TP[i]<0?P.ice:P.gold,P.ink,0.20),k*a));
  }
  if(GBOX)GBOX.push({x:CX0,y:TTOP-6,w:6*PITCH-10,h:(TBOT-TTOP)+14,k:'bnd'});
}

/* ===== THE SKY, and the two streams ================================= */
/* the sky is the whole space above the row, not a strip with a hole
   under it: at 84px tall it left 150px of nothing between the stars
   and the panels, and the scene stopped reading as "under one sky". */
const SKYY=104, SKYH=224;
function skyband(o){
  const k=H.clamp(o.k), cl=H.clamp(o.cloud||0);
  rect(CX0,SKYY,6*PITCH-10,SKYH,H.rgba(H.mix(P.ink,P.bone,0.04),k));
  for(let i=0;i<90;i++){
    const x=CX0+((i*61)%(6*PITCH-14)), y=SKYY+4+((i*79)%(SKYH-8));
    rect(x,y,1,1,H.rgba(H.mix(P.bone,P.ink,0.40),k*0.7*(1-cl)));
  }
  if(cl>0.02){
    for(let i=0;i<54;i++){
      const x=CX0+((i*47+((i*i)%37))%(6*PITCH-30));
      const y=SKYY+10+((i*67+((i*i*3)%53))%(SKYH-28));
      rect(x,y,22+((i*5)%16),9+((i*3)%5),H.rgba(H.mix(P.bone,P.ink,0.46),k*cl*0.8));
    }
  }
  linePix([[CX0,SKYY+SKYH],[CX0+6*PITCH-10,SKYY+SKYH]],
          H.rgba(H.mix(P.bone,P.ink,0.46),k),1);
}
/* up from the surfaces, down from the sky; lengths are the two fluxes */
function streams(o){
  const k=H.clamp(o.k), ph=o.ph||0;
  const y0=SKYY+18, y1=LIDY-14;
  const up=H.clamp(o.up), dn=H.clamp(o.dn);
  for(let i=0;i<6;i++){
    const cx=pcx(i);
    if(up>0.01){
      const t=((ph*34+i*19)%(y1-y0));
      const yy=y1-t;
      rect(cx-9,yy,3,10,H.rgba(H.mix(P.red,P.ink,0.20),k*up));
      linePix([[cx-13,yy+5],[cx-8,yy-1],[cx-3,yy+5]],
              H.rgba(H.mix(P.red,P.ink,0.20),k*up),2);
    }
    if(dn>0.01){
      const t=((ph*30+i*23)%(y1-y0));
      const yy=y0+t;
      rect(cx+6,yy,3,10,H.rgba(H.mix(P.ice,P.ink,0.22),k*dn));
      linePix([[cx+2,yy+5],[cx+7,yy+11],[cx+12,yy+5]],
              H.rgba(H.mix(P.ice,P.ink,0.22),k*dn),2);
    }
  }
}
/* the two fluxes as bars, so "more out than back" is a length */
const FBX=72, FBW=272, FBMAX=400;
function fluxbars(o){
  const k=H.clamp(o.k), y=o.y;
  const w1=Math.round(o.up/FBMAX*FBW), w2=Math.round(o.dn/FBMAX*FBW);
  rect(FBX,y,w1,14,H.rgba(H.mix(P.red,P.ink,0.26),k));
  rect(FBX,y+22,w2,14,H.rgba(H.mix(P.ice,P.ink,0.26),k));
  rect(FBX,y+40,6*PITCH-10>FBW?FBW:FBW,1,H.rgba(H.mix(P.bone,P.ink,0.62),k*0.5));
  if(GBOX)GBOX.push({x:FBX,y:y,w:Math.max(w1,w2),h:36,k:'fb'});
}

/* the cold open's own place, which the house template reads */
const Q={open:{cx:216,cy:382,ground:470}};

/* ===== the cold open: one roof going white under a thermometer that
   never crosses freezing. ============================================ */
function COLDOPEN(UU,gag){
  const k=H.clamp(UU.mp(0.30,VO[0].z+0.10));
  const x=138,y=392,w=156;
  rect(x,y,w,14,H.rgba(H.mix(P.bone,P.ink,0.54),k));
  rect(x+10,y+14,w-20,42,H.rgba(H.mix(P.bone,P.ink,0.70),k));
  linePix([[x,y],[x+w,y]],H.rgba(H.mix(P.bone,P.ink,0.34),k),2);
  const g=Math.max(H.clamp(gag),H.clamp(UU.mp(VO[0].z+0.12,BEAT.ROW.sc-0.35)));
  for(let j=0;j<14;j++){
    if((j/14)>g) continue;
    const fx=x+6+j*11;
    rect(fx,y-4,3,3,H.rgba(H.mix(P.paper,P.ice,0.22),k));
    rect(fx-2,y-3,7,1,H.rgba(H.mix(P.paper,P.ice,0.30),k*0.8));
  }
  /* the thermometer, holding still, above zero */
  rect(x-26,y-46,10,62,H.rgba(H.mix(P.bone,P.ink,0.46),k));
  rect(x-24,y-10,6,24,H.rgba(H.mix(P.red,P.ink,0.20),k));
  for(let i=0;i<5;i++) rect(x-14,y-40+i*12,6,2,H.rgba(H.mix(P.bone,P.ink,0.46),k*0.7));
}

/* ===== the piece's declarations ====================================== */
const PARK=[376,598];
const SPOTS=(()=>{ const S=[{n:0, x:DLG[0]+54, y:DLG[1]+18, s:16, r:[216,560]}];
  for(let i=1;i<VO.length;i++) S.push({n:i, x:PX+26, y:CAPY, s:CAPSZ, r:PARK});
  return S; })();
/* THE POINTER, twice: at the gap between the two bars, and at the panel
   under the lid that never frosts. */
const ACTS=(()=>{ const A=[];
  A.push({t0:+(VO[5].t[1]-0.25).toFixed(3), t1:+(VO[5].t[1]+1.25).toFixed(3),
          a:[320,300], b:[FBX+200,330], r:PARK});
  A.push({t0:+(VO[15].t[9]-0.25).toFixed(3), t1:+(VO[15].t[9]+1.25).toFixed(3),
          a:[300,360], b:[pcx(5),PANY-6], r:PARK});
  return A; })();

const CAPS=[['SIX SURFACES, ONE NIGHT.',1,3],
            ['ONLY SOME GO WHITE.',2,5],
            ['EVERY SURFACE RADIATES UP.',3,4],
            ['MORE LEAVES THAN RETURNS.',4,8],
            ['NOTHING PUTS IT BACK.',5,4],
            ['IT ENDS UP COLDER.',6,6],
            ['THE SURFACE WENT FIRST.',7,4],
            ['THE RETURN IS THE SKY.',8,5],
            ['A CLEAR SKY IS COLD.',9,6],
            ['CLOUD SENDS IT BACK.',10,4],
            ['THE LOSS COLLAPSES.',11,4],
            ['HOW MUCH IT CAN SEE.',12,6],
            ['HALF THE VIEW, HALF THE LOSS.',13,4],
            ['A CEILING IS NOT A SKY.',14,6],
            ['IN THAT ORDER, EVERY TIME.',15,4],
            ['A ROOF, AND A LAWN.',16,4],
            ['A MAP, NOT A READING.',17,8]];
const BOOSTS=[[1,3,1.56,0.42],[2,5,1.52,0.38],[3,4,1.58,0.44],
              [4,8,1.60,0.46],[5,4,1.54,0.40],[6,6,1.56,0.42],
              [7,4,1.60,0.46],[8,5,1.52,0.38],[9,6,1.58,0.44],
              [10,4,1.54,0.40],[11,4,1.60,0.46],[12,6,1.56,0.42],
              [13,4,1.58,0.44],[14,6,1.52,0.38],[15,4,1.54,0.40],
              [16,4,1.56,0.42],[17,8,1.60,0.46]];
const BEATLABEL=(T)=>
    T<BEAT.ROW.sc     ? 'WHITE ON A MILD DAWN'
  : T<BEAT.STREAMS.sc ? 'SIX, UNDER ONE DOME'
  : T<BEAT.DRAIN.sc   ? 'OUT MORE THAN BACK'
  : T<BEAT.MYTH.sc    ? 'A DRAIN WITH NO TAP'
  : T<BEAT.SKY.sc     ? 'WHICH ONE COOLED WHICH'
  : T<BEAT.CLOUD.sc   ? 'A COLD CEILING'
  : T<BEAT.VIEW.sc    ? 'A WARM ONE INSTEAD'
  : T<BEAT.ORDER.sc   ? 'HOW MUCH DOME IS LEFT'
  : T<BEAT.END.sc     ? 'DOWN THE ROW, IN ORDER'
  :                     'A MAP, NOT A READING';
const WINNAME='frost';
const MUSIC=[88,[98.00,123.47,146.83,174.61,146.83,130.81,116.54,98.00]];
function SCORE_EVENTS(add,w){
  for(let i=0;i<6;i++) add(VO[1].t[0]+i*0.34,'knock');          // six panels
  for(let i=0;i<3;i++) add(VO[2].t[2]+i*0.40,'crack');          // three white
  for(let i=0;i<8;i++) add(VO[3].t[4]+i*0.30,'sub',i%3);        // streams up
  add(w(4,5),'tag',1); add(w(4,12),'tag',0);                     // the two bars
  for(let i=0;i<6;i++) add(VO[5].t[1]+i*0.28,'blip',i%4);       // the drain
  add(w(6,5),'mos');                                             // it settles
  add(w(7,0),'buzz',0);                                          // nothing sank
  add(w(9,6),'draw');                                            // the sky value
  for(let i=0;i<5;i++) add(VO[10].t[1]+i*0.34,'splash',i%3);    // cloud in
  add(w(11,4),'crumble');                                        // loss collapses
  for(let i=0;i<6;i++) add(VO[12].t[6]+i*0.26,'blip',i%4);      // the lids
  add(w(14,2),'snap');                                           // the lid slides
  for(let i=0;i<3;i++) add(VO[15].t[1]+i*0.46,'crack');         // frost, in order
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
    const CYAN=H.rgba(H.mix(P.cyan,P.ink,0.26));
    const ICE=H.rgba(H.mix(P.ice,P.ink,0.22));
    const RED=H.rgba(H.mix(P.red,P.ink,0.20));
    /* a label over the sky has arrows passing through it, and nothing
       may cross a label. Every reading that sits in the sky gets an
       opaque card under it. */
    const CARD=(x,y,w,h)=>{ rect(x,y,w,h,H.rgba(H.mix(P.ink,P.bone,0.04),0.97));
      linePix([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],dim(0.66),1); };
    const NOTE=(s,y)=>px(s,376,y,14,H.rgba(H.mix(P.bone,P.ink,0.64)),'right','"Silkscreen"');

    /* ============ HOOK -- handled by COLDOPEN ======================== */

    /* ============ ROW -- six surfaces, one sky, one air line ========= */
    if(T>=BEAT.ROW.sc&&T<BEAT.STREAMS.sc){
      HEAD('SIX SURFACES, ONE SKY');
      skyband({k:H.clamp(mp(VO[1].t[2],VO[1].t[5]))});
      row({frost:H.clamp(mp(VO[2].t[2],VO[2].z)),lid:0});
      band({k:H.clamp(mp(VO[1].t[6],VO[1].z)),g:1});
      px('AIR '+f1(AIR_D),CX0,486,14,GOLD,null,'"Silkscreen"');
      px('0',CX0+6*PITCH-14,486,14,CYAN,'right','"Silkscreen"');
      if(after(2,2)) NOTE('CRYSTALS NOT TO SCALE',510);
      NOTE('A DRAWING OF THE ARITHMETIC',582);
    }

    /* ============ STREAMS -- out more than back ====================== */
    if(T>=BEAT.STREAMS.sc&&T<BEAT.DRAIN.sc){
      HEAD('THE BUDGET AT ONE SITE');
      skyband({k:1});
      row({frost:0,lid:0});
      band({k:0.40,g:1});
      streams({k:1,ph:M,up:H.clamp(mp(VO[3].t[1],VO[3].t[6])),
                        dn:H.clamp(mp(VO[3].t[9],VO[3].t[13]))});
      const b=H.clamp(mp(VO[4].t[4],VO[4].t[10]));
      if(b>0.02){
        CARD(62,200,302,120);
        fluxbars({k:b,y:230,up:UP_C,dn:DN_C});
        px('OUT   '+UP_C,FBX,276,14,RED,null,'"Silkscreen"');
        px('BACK  '+DN_C,FBX+150,276,14,ICE,null,'"Silkscreen"');
        px('WATTS PER SQUARE METRE',FBX,300,14,FAINT,null,'"Silkscreen"');
      }
      NOTE('SURFRAD, DESERT ROCK NV',582);
    }

    /* ============ DRAIN -- a drain with no tap ======================= */
    if(T>=BEAT.DRAIN.sc&&T<BEAT.MYTH.sc){
      HEAD('IT SETTLES BELOW THE AIR');
      skyband({k:0.5});
      row({frost:0,lid:0});
      streams({k:0.6,ph:M,up:1,dn:1});
      const d=H.clamp(mp(VO[5].t[0],VO[5].t[6]));
      if(d>0.02){
        CARD(62,196,302,88);
        rect(FBX,236,Math.round(Math.abs(NET_C)/FBMAX*FBW),16,
             H.rgba(H.mix(P.red,P.ink,0.26),d));
        px(Math.round(NET_C)+' W/M2',FBX,206,22,
           H.rgba(H.mix(P.red,P.ink,0.20),d),null,'"Silkscreen"');
        px('EVERY MINUTE, ALL NIGHT',FBX,262,14,
           H.rgba(H.mix(P.bone,P.ink,0.52),d),null,'"Silkscreen"');
      }
      band({k:1,g:H.clamp(mp(VO[6].t[2],VO[6].z))});
      px('AIR '+f1(AIR_D),CX0,486,14,GOLD,null,'"Silkscreen"');
      const s=H.clamp(mp(VO[6].t[8],VO[6].z));
      if(s>0.02){
        px('MEASURED GAP '+(AIR_C-SURF_C).toFixed(1),CX0,510,14,
           H.rgba(H.mix(P.ice,P.ink,0.22),s),null,'"Silkscreen"');
        px('AIR '+f1(AIR_C)+'   SURFACE '+f1(SURF_C),CX0,534,14,
           H.rgba(H.mix(P.bone,P.ink,0.44),s),null,'"Silkscreen"');
      }
      NOTE('AIR READ AT TEN METRES',582);
    }

    /* ============ MYTH -- which one cooled which ===================== */
    if(T>=BEAT.MYTH.sc&&T<BEAT.SKY.sc){
      HEAD('WHICH ONE COOLED WHICH');
      skyband({k:0.5});
      row({frost:0,lid:0});
      band({k:0.5,g:1});
      /* the belief: cold air arriving from above, struck out */
      const a=H.clamp(mp(VO[7].t[0],VO[7].t[3]));
      for(let i=0;i<5;i++){
        const x=96+i*50, y=206+((M*20+i*13)%46);
        rect(x,y,3,12,H.rgba(H.mix(P.bone,P.ink,0.56),a*0.6));
        linePix([[x-4,y+7],[x+1,y+14],[x+6,y+7]],
                H.rgba(H.mix(P.bone,P.ink,0.56),a*0.6),2);
      }
      CARD(88,174,136,22);
      px('SINKING AIR',96,180,14,H.rgba(H.mix(P.bone,P.ink,0.56),a),null,'"Silkscreen"');
      /* the X goes over the ARROWS, not over the words: the claim is
         being refused, and a refused claim still has to be readable. */
      if(a>0.4){
        linePix([[88,204],[312,254]],H.rgba(H.mix(P.red,P.ink,0.20),H.clamp(a*2-0.8)),3);
        linePix([[88,254],[312,204]],H.rgba(H.mix(P.red,P.ink,0.20),H.clamp(a*2-0.8)),3);
      }
      /* what happened instead */
      const b=H.clamp(mp(VO[7].t[4],VO[7].t[12]));
      if(b>0.02){
        for(let i=0;i<5;i++){
          const x=96+i*50, y=316-((M*22+i*11)%46);
          rect(x+20,y,3,12,H.rgba(H.mix(P.red,P.ink,0.20),b));
          linePix([[x+16,y+5],[x+21,y-1],[x+26,y+5]],
                  H.rgba(H.mix(P.red,P.ink,0.20),b),2);
        }
        CARD(88,276,186,22);
        px('HEAT LEAVES UPWARD',96,282,14,
           H.rgba(H.mix(P.red,P.ink,0.20),b),null,'"Silkscreen"');
        px('AIR COOLED FROM BELOW',CX0,486,14,
           H.rgba(H.mix(P.bone,P.ink,0.40),b),null,'"Silkscreen"');
      }
    }

    /* ============ SKY -- the return is the sky's own warmth ========== */
    if(T>=BEAT.SKY.sc&&T<BEAT.CLOUD.sc){
      HEAD('A COLD CEILING');
      skyband({k:1});
      row({frost:0,lid:0});
      band({k:0.40,g:1});
      streams({k:1,ph:M,up:0.4,dn:1});
      const a=H.clamp(mp(VO[8].t[0],VO[8].t[6]));
      CARD(CX0+2,106,72,22);
      px('SKY',CX0+8,112,14,H.rgba(H.mix(P.bone,P.ink,0.40),a),null,'"Silkscreen"');
      const b=H.clamp(mp(VO[9].t[4],VO[9].t[10]));
      if(b>0.02) CARD(262,104,114,30);
      if(b>0.02)
        px(f1(SKY_C)+' C',376,112,22,
           H.rgba(H.mix(P.ice,P.ink,0.22),b),'right','"Silkscreen"');
      if(b>0.3){
        CARD(62,222,302,86);
        px('BACK FROM THE SKY   '+DN_C,FBX,232,14,ICE,null,'"Silkscreen"');
        px('FROM AIR ITSELF     '+L_AIR.toFixed(1),FBX,256,14,GOLD,null,'"Silkscreen"');
        rect(FBX,278,Math.round(DN_C/FBMAX*FBW),10,H.rgba(H.mix(P.ice,P.ink,0.26),b));
        rect(FBX,292,Math.round(L_AIR/FBMAX*FBW),10,H.rgba(H.mix(P.gold,P.ink,0.26),b));
      }
      const c=H.clamp(mp(VO[9].t[11],VO[9].z));
      if(c>0.02) px('AIR '+f1(AIR_C),CX0,486,14,
                    H.rgba(H.mix(P.gold,P.ink,0.18),c),null,'"Silkscreen"');
      NOTE('ONE INSTRUMENT, ONE SITE',582);
    }

    /* ============ CLOUD -- a warm one instead ======================== */
    if(T>=BEAT.CLOUD.sc&&T<BEAT.VIEW.sc){
      HEAD('A WARM CEILING INSTEAD');
      const c=H.ease.inOut(H.clamp(mp(VO[10].t[1],VO[10].t[6])));
      skyband({k:1,cloud:c});
      row({frost:0,lid:0});
      band({k:0.40,g:1});
      streams({k:1,ph:M,up:0.5,dn:1});
      CARD(CX0+2,106,86,22);
      px('CLOUD',CX0+8,112,14,H.rgba(H.mix(P.bone,P.ink,0.34),c),null,'"Silkscreen"');
      CARD(268,104,108,30);
      px(f1(SKY_H)+' C',376,112,22,
         H.rgba(H.mix(P.gold,P.ink,0.18),c),'right','"Silkscreen"');
      const d=H.clamp(mp(VO[10].t[8],VO[10].z));
      if(d>0.02){
        CARD(62,222,302,96);
        px('BACK  '+DN_H,FBX,232,14,ICE,null,'"Silkscreen"');
        rect(FBX,254,Math.round(DN_H/FBMAX*FBW),12,H.rgba(H.mix(P.ice,P.ink,0.26),d));
      }
      const e=H.clamp(mp(VO[11].t[0],VO[11].t[6]));
      if(e>0.02){
        px(Math.round(NET_H)+' W/M2',FBX,284,22,
           H.rgba(H.mix(P.grass,P.ink,0.30),e),null,'"Silkscreen"');
        px('WAS '+Math.round(NET_C),FBX+160,290,14,
           H.rgba(H.mix(P.bone,P.ink,0.56),e),null,'"Silkscreen"');
      }
      const f=H.clamp(mp(VO[11].t[7],VO[11].z));
      if(f>0.02)
        px('GAP '+(AIR_H-SURF_H).toFixed(1)+'   WAS '+(AIR_C-SURF_C).toFixed(1),
           CX0,486,14,H.rgba(H.mix(P.bone,P.ink,0.40),f),null,'"Silkscreen"');
      NOTE('SAME INSTRUMENT, FIVE NIGHTS APART',582);
    }

    /* ============ VIEW -- how much dome is left ====================== */
    if(T>=BEAT.VIEW.sc&&T<BEAT.ORDER.sc){
      HEAD('HOW MUCH DOME IS LEFT');
      skyband({k:0.8});
      const lid=H.ease.inOut(H.clamp(mp(VO[12].t[8],VO[13].t[9])));
      row({frost:0,lid:lid});
      band({k:0.5,g:1});
      /* the loss against sky view: a drawing of the table, labelled */
      const g=H.clamp(mp(VO[13].t[0],VO[13].z));
      if(g>0.02){
        for(let i=0;i<6;i++){
          const cx=pcx(i), h=Math.round(Math.abs(LOSS[i])/120*96*g);
          rect(cx-14,300-h,28,h,H.rgba(H.mix(P.red,P.ink,0.26),g));
        }
        rect(CX0,300,6*PITCH-10,2,H.rgba(H.mix(P.bone,P.ink,0.46),g));
        CARD(CX0-2,180,330,22);
        px('LOSS',CX0,186,14,RED,null,'"Silkscreen"');
        px('SKY VIEW  100 %  TO  0 %',376,186,14,FAINT,'right','"Silkscreen"');
      }
      if(lid>0.6) px('COVERED',pcx(5),486,14,
                     H.rgba(H.mix(P.bone,P.ink,0.40),H.clamp(lid*3-1.8)),
                     'center','"Silkscreen"');
      NOTE('A DRAWING OF THE ARITHMETIC',582);
    }

    /* ============ ORDER -- down the row, in that order =============== */
    if(T>=BEAT.ORDER.sc&&T<BEAT.END.sc){
      HEAD('DOWN THE ROW, IN ORDER');
      skyband({k:0.8});
      const g=H.clamp(mp(VO[15].t[0],VO[15].t[7]));
      /* the loss has not stopped just because the beat changed */
      streams({k:0.45,ph:M,up:1,dn:0.6});
      row({frost:g,lid:1});
      band({k:0.5,g:1});
      for(let i=0;i<3;i++){
        const a=H.clamp(g*3-i*0.9);
        if(a<=0.02) continue;
        px(String(i+1),pcx(i),486,14,ICE,'center','"Silkscreen"');
      }
      if(after(15,9)) px('NEVER',pcx(5),486,14,
                         H.rgba(H.mix(P.bone,P.ink,0.46)),'center','"Silkscreen"');
      if(after(16,3)){
        px('ROOF',pcx(0),510,14,GOLD,'center','"Silkscreen"');
        px('SHELTER',pcx(5),510,14,
           H.rgba(H.mix(P.grass,P.ink,0.30)),'center','"Silkscreen"');
      }
      NOTE('CRYSTALS NOT TO SCALE',582);
    }

    /* ============ END -- a map, not a reading ======================== */
    if(T>=BEAT.END.sc){
      HEAD('WHAT IT COULD SEE');
      skyband({k:0.7});
      streams({k:0.45,ph:M,up:1,dn:0.6});
      row({frost:1,lid:1});
      band({k:0.6,g:1});
      px('WHAT EACH SURFACE COULD SEE',216,486,14,MID,'center','"Silkscreen"');
      px('AIR '+f1(AIR_D)+' ALL NIGHT',216,520,14,GOLD,'center','"Silkscreen"');
      px('NOTHING CROSSED ZERO BUT THE PANELS',216,552,14,
         FAINT,'center','"Silkscreen"');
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
