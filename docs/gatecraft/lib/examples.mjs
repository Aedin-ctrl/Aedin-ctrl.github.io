// Worked examples. These live here rather than inside the page so the tests can check they
// actually compute what they claim — a wrong example is worse than no example, because someone
// learning from it has no way to know.
//
// Each is written as compact tuples: parts are [type, x, y, label?] and wires are
// [fromPartIndex, fromPin, toPartIndex, toPin].

export const EXAMPLES = {
  'Half adder': {
    why: 'Adds two bits: sum and carry',
    parts: [['in', 40, 70, 'A'], ['in', 40, 170, 'B'], ['xor', 190, 60], ['and', 190, 170],
            ['out', 330, 72, 'Sum'], ['out', 330, 180, 'Carry']],
    wires: [[0, 0, 2, 0], [1, 0, 2, 1], [0, 0, 3, 0], [1, 0, 3, 1], [2, 0, 4, 0], [3, 0, 5, 0]],
  },

  'Full adder': {
    why: 'Adds three bits — chain these to add real numbers',
    parts: [
      ['in', 30, 60, 'A'], ['in', 30, 150, 'B'], ['in', 30, 260, 'Carry in'],
      ['xor', 180, 70], ['xor', 330, 150], ['and', 330, 260], ['and', 180, 180], ['or', 470, 270],
      ['out', 470, 162, 'Sum'], ['out', 610, 282, 'Carry out'],
    ],
    wires: [
      [0, 0, 3, 0], [1, 0, 3, 1],          // A xor B
      [3, 0, 4, 0], [2, 0, 4, 1],          // sum = that xor carry-in
      [3, 0, 5, 0], [2, 0, 5, 1],          // one carry path
      [0, 0, 6, 0], [1, 0, 6, 1],          // the other carry path
      [5, 0, 7, 0], [6, 0, 7, 1],          // carry out = either
      [4, 0, 8, 0], [7, 0, 9, 0],
    ],
  },

  'Latch (remembers)': {
    why: 'Press Set, let go — it stays on',
    parts: [['in', 40, 70, 'Set'], ['in', 40, 190, 'Reset'], ['nor', 200, 160], ['nor', 200, 60], ['out', 350, 70, 'Q']],
    wires: [[1, 0, 3, 0], [2, 0, 3, 1], [0, 0, 2, 0], [3, 0, 2, 1], [3, 0, 4, 0]],
  },

  'Flip-flop + clock': {
    why: 'Halves the clock — the start of counting',
    parts: [['clock', 40, 110], ['dff', 200, 90], ['out', 360, 100, 'Q']],
    wires: [[0, 0, 1, 1], [1, 1, 1, 0], [1, 0, 2, 0]],
  },

  'Two-bit counter': {
    why: 'Counts 0,1,2,3 and round again — watch the lamps',
    parts: [['clock', 30, 120], ['dff', 170, 100], ['dff', 350, 100], ['out', 530, 80, 'Bit 1'], ['out', 530, 170, 'Bit 2']],
    wires: [
      [0, 0, 1, 1],        // clock drives the first flip-flop
      [1, 1, 1, 0],        // its inverted output back to its own input: it toggles
      [1, 1, 2, 1],        // the first one's INVERTED output clocks the second — clocking from Q
                           // instead counts DOWN (0,3,2,1), which is what this example used to do
                           // while its caption promised 0,1,2,3
      [2, 1, 2, 0],        // which toggles too, so it counts at half the rate
      [1, 0, 3, 0], [2, 0, 4, 0],
    ],
  },

  // Shows what chips are for: the same full adder as above, but built from two half-adder chips
  // instead of seven loose gates. Opening this is the quickest way to understand the feature.
  'Full adder, from chips': {
    why: 'The same thing again — but out of two reusable chips',
    usesChip: 'Half adder',
    parts: [
      ['in', 40, 60, 'A'], ['in', 40, 150, 'B'], ['in', 40, 250, 'Carry in'],
      ['chip:Half adder', 200, 60], ['chip:Half adder', 380, 150], ['or', 560, 240],
      ['out', 560, 150, 'Sum'], ['out', 700, 252, 'Carry out'],
    ],
    wires: [
      [0, 0, 3, 0], [1, 0, 3, 1],        // A and B into the first chip
      [3, 0, 4, 0], [2, 0, 4, 1],        // its sum, plus the carry in, into the second
      [4, 0, 6, 0],                       // the second chip's sum is the answer
      [4, 1, 5, 0], [3, 1, 5, 1],        // either chip carrying means we carry
      [5, 0, 7, 0],
    ],
  },

  // The payoff for the readout: four flip-flops counting, shown as a number instead of four lamps
  // you have to decode. Watching it run 0 to F is the clearest explanation of binary there is.
  'Counting to fifteen': {
    why: 'Four flip-flops counting 0 to F — watch the number',
    parts: [['clock', 30, 170], ['dff', 150, 140], ['dff', 290, 140], ['dff', 430, 140], ['dff', 570, 140],
            ['num', 720, 125]],
    wires: [
      [0, 0, 1, 1],                                  // the clock drives the first flip-flop
      [1, 1, 1, 0], [2, 1, 2, 0], [3, 1, 3, 0], [4, 1, 4, 0],   // each one toggles itself
      [1, 1, 2, 1], [2, 1, 3, 1], [3, 1, 4, 1],      // the INVERTED output clocks the next stage,
                                                     // so each halves the rate and it counts UP
      [1, 0, 5, 0], [2, 0, 5, 1], [3, 0, 5, 2], [4, 0, 5, 3],   // all four bits into the readout
    ],
  },

  'Majority vote': {
    why: 'On when at least two of three are on',
    parts: [['in', 30, 50, 'A'], ['in', 30, 140, 'B'], ['in', 30, 230, 'C'],
            ['and', 170, 50], ['and', 170, 140], ['and', 170, 230], ['or', 310, 90], ['or', 430, 150],
            ['out', 560, 160, 'Most']],
    wires: [[0, 0, 3, 0], [1, 0, 3, 1], [1, 0, 4, 0], [2, 0, 4, 1], [0, 0, 5, 0], [2, 0, 5, 1],
            [3, 0, 6, 0], [4, 0, 6, 1], [6, 0, 7, 0], [5, 0, 7, 1], [7, 0, 8, 0]],
  },

  // ---- the storage elements, as they come up in a digital logic exam ----
  //
  // The dff part on the palette is a finished flip-flop; these build the same ideas out of gates so
  // you can see why each one behaves the way it does. The difference that matters: a LATCH is
  // level-sensitive (it follows its input the whole time it is enabled) and a FLIP-FLOP is
  // edge-triggered (it looks at its input only at the instant the clock rises).

  'D latch (enable)': {
    why: 'Enable on: Q follows D. Enable off: it freezes',
    // The Q-bar gate is listed before the Q gate on purpose: a cross-coupled pair settles into
    // whichever of the two is worked out first, so this is what makes it come up with Q off.
    parts: [['in', 40, 60, 'D'], ['in', 40, 200, 'Enable'], ['not', 150, 55],
            ['and', 260, 40], ['and', 260, 170], ['nor', 420, 190], ['nor', 420, 60],
            ['out', 560, 68, 'Q']],
    wires: [
      [0, 0, 2, 0],                      // D inverted
      [0, 0, 3, 0], [1, 0, 3, 1],        // Set   = D  AND Enable
      [2, 0, 4, 0], [1, 0, 4, 1],        // Reset = D' AND Enable
      [3, 0, 5, 0], [6, 0, 5, 1],        // the same cross-coupled NOR pair as the latch above
      [4, 0, 6, 0], [5, 0, 6, 1],
      [6, 0, 7, 0],
    ],
  },

  'D flip-flop, inside': {
    why: 'Two D latches back to back — this is what the dff part is',
    parts: [
      ['in', 20, 50, 'D'], ['clock', 20, 250], ['not', 110, 245], ['not', 110, 50],
      ['and', 200, 25], ['and', 200, 130], ['nor', 310, 145], ['nor', 310, 35],
      ['and', 420, 25], ['and', 420, 130], ['nor', 530, 145], ['nor', 530, 35],
      ['out', 650, 45, 'Q'],
    ],
    wires: [
      [1, 0, 2, 0], [0, 0, 3, 0],
      [0, 0, 4, 0], [2, 0, 4, 1],        // master is open while the clock is LOW, so it follows D
      [3, 0, 5, 0], [2, 0, 5, 1],
      [4, 0, 6, 0], [7, 0, 6, 1],        // master latch (its Q-bar gate first, so it comes up off)
      [5, 0, 7, 0], [6, 0, 7, 1],
      [7, 0, 8, 0], [1, 0, 8, 1],        // slave is open while the clock is HIGH
      [6, 0, 9, 0], [1, 0, 9, 1],        // so the value that lands on Q is the one D had at the rise
      [8, 0, 10, 0], [11, 0, 10, 1],
      [9, 0, 11, 0], [10, 0, 11, 1],
      [11, 0, 12, 0],
    ],
  },

  'T flip-flop': {
    why: 'T off holds, T on toggles every tick',
    parts: [['in', 40, 70, 'T'], ['clock', 40, 200], ['xor', 170, 60], ['dff', 300, 60],
            ['out', 460, 70, 'Q']],
    wires: [[0, 0, 2, 0], [3, 0, 2, 1], [2, 0, 3, 0], [1, 0, 3, 1], [3, 0, 4, 0]],
  },

  'JK flip-flop': {
    why: 'Set, reset, hold — and both on toggles',
    parts: [['in', 30, 40, 'J'], ['in', 30, 160, 'K'], ['clock', 30, 280],
            ['and', 170, 30], ['not', 150, 160], ['and', 270, 150], ['or', 390, 70],
            ['dff', 510, 70], ['out', 660, 80, 'Q']],
    wires: [
      [0, 0, 3, 0], [7, 1, 3, 1],        // J AND Q'  — set when J is on and it is off
      [1, 0, 4, 0], [4, 0, 5, 0], [7, 0, 5, 1],   // K' AND Q — stay on unless K says otherwise
      [3, 0, 6, 0], [5, 0, 6, 1],
      [6, 0, 7, 0], [2, 0, 7, 1], [7, 0, 8, 0],
    ],
  },

  'Shift register': {
    why: 'One bit moves along per tick — 4 ticks to load 4 bits',
    parts: [['in', 30, 60, 'Data'], ['clock', 30, 230],
            ['dff', 160, 40], ['dff', 300, 40], ['dff', 440, 40], ['dff', 580, 40],
            ['out', 175, 170, 'Q1'], ['out', 315, 170, 'Q2'], ['out', 455, 170, 'Q3'], ['out', 595, 170, 'Q4']],
    wires: [
      [0, 0, 2, 0], [2, 0, 3, 0], [3, 0, 4, 0], [4, 0, 5, 0],     // each stage feeds the next
      [1, 0, 2, 1], [1, 0, 3, 1], [1, 0, 4, 1], [1, 0, 5, 1],     // all four share one clock
      [2, 0, 6, 0], [3, 0, 7, 0], [4, 0, 8, 0], [5, 0, 9, 0],
    ],
  },

  'Register with load': {
    why: 'Load on: it takes the inputs. Load off: it keeps what it has',
    parts: [
      ['in', 20, 30, 'Load'], ['in', 20, 110, 'In 1'], ['in', 20, 250, 'In 2'], ['clock', 20, 330],
      ['not', 110, 30],
      ['and', 200, 70], ['and', 200, 150], ['or', 310, 105], ['dff', 410, 95], ['out', 550, 105, 'Bit 1'],
      ['and', 200, 215], ['and', 200, 295], ['or', 310, 250], ['dff', 410, 240], ['out', 550, 250, 'Bit 2'],
    ],
    wires: [
      [0, 0, 4, 0],
      // each bit is a flip-flop in front of a chooser: D = Load·In + Load'·Q
      [0, 0, 5, 0], [1, 0, 5, 1], [4, 0, 6, 0], [8, 0, 6, 1],
      [5, 0, 7, 0], [6, 0, 7, 1], [7, 0, 8, 0], [3, 0, 8, 1], [8, 0, 9, 0],
      [0, 0, 10, 0], [2, 0, 10, 1], [4, 0, 11, 0], [13, 0, 11, 1],
      [10, 0, 12, 0], [11, 0, 12, 1], [12, 0, 13, 0], [3, 0, 13, 1], [13, 0, 14, 0],
    ],
  },

  // ---- the two ways to build a detector, side by side ----
  //
  // Same job: light up on two 1s in a row. The Mealy one reads the input as well as the state, so
  // it answers in the same instant; the Moore one reads only the state, so its answer is steady but
  // arrives a tick later. That trade — fast and twitchy against late and clean — is the whole point.

  'Mealy: two 1s in a row': {
    why: 'Output reads the state AND the input, so it answers at once',
    parts: [['in', 40, 60, 'x'], ['clock', 40, 200], ['dff', 180, 60], ['and', 350, 120],
            ['out', 500, 130, 'y']],
    wires: [[0, 0, 2, 0], [1, 0, 2, 1], [2, 0, 3, 0], [0, 0, 3, 1], [3, 0, 4, 0]],
  },

  'Moore: two 1s in a row': {
    why: 'Output reads the state only, so it lands one tick later',
    parts: [['in', 20, 50, 'x'], ['clock', 20, 300], ['and', 150, 150], ['and', 290, 90],
            ['or', 150, 250], ['and', 290, 230], ['dff', 430, 70], ['dff', 430, 220],
            ['out', 590, 230, 'y']],
    wires: [
      [7, 1, 2, 0], [6, 1, 2, 1],        // Q1' AND Q0'  — the "nothing seen yet" state
      [2, 0, 3, 0], [0, 0, 3, 1],        // D0 = Q1'Q0'x
      [7, 0, 4, 0], [6, 0, 4, 1],
      [0, 0, 5, 0], [4, 0, 5, 1],        // D1 = x(Q1 + Q0)
      [3, 0, 6, 0], [1, 0, 6, 1],
      [5, 0, 7, 0], [1, 0, 7, 1],
      [7, 0, 8, 0],                       // y = Q1, the state itself
    ],
  },

  'Counter with enable': {
    why: 'Counts only while Enable is on: D0 = Q0 xor x, D1 = Q1 xor Q0x',
    parts: [['in', 20, 60, 'Enable'], ['clock', 20, 300], ['xor', 160, 50], ['and', 160, 180],
            ['xor', 300, 190], ['dff', 440, 40], ['dff', 440, 180],
            ['and', 600, 270], ['out', 600, 50, 'Bit 1'], ['out', 600, 160, 'Bit 2'],
            ['out', 730, 280, 'y']],
    wires: [
      [5, 0, 2, 0], [0, 0, 2, 1],        // the low bit flips whenever we are counting
      [5, 0, 3, 0], [0, 0, 3, 1],        // the high bit flips only when the low one is about to wrap
      [6, 0, 4, 0], [3, 0, 4, 1],
      [2, 0, 5, 0], [1, 0, 5, 1], [4, 0, 6, 0], [1, 0, 6, 1],
      [6, 0, 7, 0], [5, 0, 7, 1],        // y = both bits on, i.e. the count is 3
      [5, 0, 8, 0], [6, 0, 9, 0], [7, 0, 10, 0],
    ],
  },
};

// Turn one of the compact definitions above into a circuit the engine can run.
export function buildExample(name) {
  const ex = EXAMPLES[name];
  if (!ex) throw new Error(`no example called ${name}`);
  const built = {
    name,
    parts: ex.parts.map(([type, x, y, label], i) => ({ id: 'e' + i, type, x, y, ...(label ? { label } : {}) })),
    wires: ex.wires.map(([a, ao, b, bi]) => ({ from: ['e' + a, ao], to: ['e' + b, bi] })),
  };
  // an example that is built from a chip brings that chip's definition with it
  if (ex.usesChip) {
    const inner = buildExample(ex.usesChip);
    built.chips = { [ex.usesChip]: { parts: inner.parts, wires: inner.wires } };
  }
  return built;
}
