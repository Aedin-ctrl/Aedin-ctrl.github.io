#!/usr/bin/env node
// Offline bench for Krillion candidate-picking strategies. No network: it
// replays inputs already graded in docs/krillion/days/ and asks which way of
// ranking candidates puts the deep cuts on top.
//
//   node scripts/krillion-lab.mjs eval [--logs DIR]      score every strategy against a random control
//   node scripts/krillion-lab.mjs mechanism [--logs DIR] exact-token hits vs repaired hits
//   node scripts/krillion-lab.mjs rank FILE [--top N] [--strategy S]  rank candidates by the day's answer web
//   node scripts/krillion-lab.mjs selfcheck           fixtures, no files read
//
// What this can and cannot settle. It only scores words the grader has already
// graded, so a strategy is measured on the slice of its picks that happen to be
// in the corpus -- it ranks known words, it cannot prove an unseen word is good.
// Read `picks seen` on every row: a strategy judged on four words has not been
// tested. The random control is drawn from the same pool so both carry the same
// bias, and `nearDeepCut` is scored leave-one-out, with the scored word's own
// results removed from the vocabulary first, or it would be reading its answer.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DAYS = join(ROOT, 'docs/krillion/days');
const DEEPCUT = 85;

function die(m){ console.error('error: ' + m); process.exit(1); }

export function editDistance(a, b){
  if(a === b) return 0;
  let prev = Array.from({length: b.length + 1}, (_, i) => i);
  for(let i = 1; i <= a.length; i++){
    const cur = [i];
    for(let j = 1; j <= b.length; j++){
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i-1] === b[j-1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

// "Lin (Shantaram)" -> ["lin","shantaram"]. Answers are mostly proper nouns and
// the repair matches a token, not the whole string: "lanes" reached "Gordon Lane".
export function tokens(answer){
  return String(answer || '').toLowerCase().split(/[^a-z]+/).filter(t => t.length >= 3);
}

// One row per (day, input): what it scored on each prompt it was graded on.
export function loadCorpus(logsDir, logsDay){
  const rows = new Map();
  const key = (d, w) => d + '\u0000' + w;
  if(!existsSync(DAYS)) die(`no day files at ${DAYS}`);
  const days = [];
  for(const f of readdirSync(DAYS).filter(f => f.endsWith('.json'))){
    const day = JSON.parse(readFileSync(join(DAYS, f), 'utf8'));
    days.push(day);
    for(const p of day.prompts || []){
      for(const t of p.tried || []){
        if(!t.input) continue;                     // files written before inputs were kept
        const k = key(day.date, t.input);
        if(!rows.has(k)) rows.set(k, { day: day.date, word: t.input, scores: {}, answers: {} });
        rows.get(k).scores[p.id] = t.accepted ? (t.score || 0) : 0;
        rows.get(k).answers[p.id] = t.accepted ? t.answer : null;
      }
    }
  }
  if(logsDir && existsSync(logsDir)){
    // A hunt log carries no date. Guessing "the newest day file" silently
    // relabels an old log the moment a new day lands, which is exactly how a
    // selection-biased sample got reported as a mechanism. Make the caller say.
    if(!logsDay) die('--logs needs --logs-day DATE: a hunt log has no date of its own');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(logsDay)) die(`--logs-day must be YYYY-MM-DD, got ${logsDay}`);
    for(const f of readdirSync(logsDir).filter(f => f.endsWith('.log'))){
      for(const line of readFileSync(join(logsDir, f), 'utf8').split('\n')){
        const m = line.match(/^(\d)\/7\s+(\d+)pts\s+(\S+)\s+(.*)$/);
        if(!m) continue;
        const day = logsDay;
        const k = key(day, m[3]);
        if(!rows.has(k)) rows.set(k, { day, word: m[3], scores: {}, answers: {} });
        for(const h of m[4].matchAll(/(p\d):(\d+)\(([^)]*)\)/g)){
          rows.get(k).scores[h[1]] = Number(h[2]);
          rows.get(k).answers[h[1]] = h[3];
        }
      }
    }
  }
  return [...rows.values()].map(r => ({
    ...r,
    deepcuts: Object.values(r.scores).filter(s => s >= DEEPCUT).length,
    covered: Object.values(r.scores).filter(s => s > 0).length,
  }));
}

// The deep-cut vocabulary of a day: prompt id -> set of tokens of its 85+ answers.
// `exclude` drops one word's own contributions so a word cannot be ranked by
// the very answers it produced.
export function deepCutVocab(rows, day, exclude){
  const vocab = {};
  for(const r of rows){
    if(r.day !== day) continue;
    if(exclude !== undefined && r.word === exclude) continue;
    for(const [pid, s] of Object.entries(r.scores)){
      if(s < DEEPCUT) continue;
      (vocab[pid] ??= new Set());
      for(const t of tokens(r.answers[pid])) vocab[pid].add(t);
    }
  }
  return vocab;
}

// Every token of every ACCEPTED answer, deep cut or not. The web a candidate has
// to land in: nicknames, short forms and the plain words the grader will repair to.
export function answerWeb(rows, day, exclude){
  const web = {};
  for(const r of rows){
    if(r.day !== day) continue;
    if(exclude !== undefined && r.word === exclude) continue;
    for(const [pid, s] of Object.entries(r.scores)){
      if(!s) continue;
      (web[pid] ??= new Set());
      for(const t of tokens(r.answers[pid])) web[pid].add(t);
    }
  }
  return web;
}

// A short string is within two edits of almost everything, so an absolute edit
// budget lets "boa" claim to reach every prompt. Require the difference to be a
// small SHARE of the word too: three letters then get one edit, not two.
export function reaches(w, t, maxEdits){
  const d = editDistance(w, t);
  if(d > maxEdits) return false;
  return d / Math.max(w.length, t.length) <= 0.34;
}

// The grader's repair rule, MEASURED not guessed (2026-11-29, previewCorrection
// probes on p1, p5 and p7). Levenshtein against a per-prompt alias list, with a
// by the length of YOUR INPUT, per whitespace token: 0 edits at FOUR characters
// or fewer, 1 at 5-7, 2 at 8 or more. Transpositions cost 2, the first letter is
// not privileged, case and diacritics are folded. The alias list is not the list
// of answers shown: "matrix" repairs via Natrix onto "Grass snake". Transpositions cost 2, the first letter
// is not privileged, case and diacritics are folded. The alias list is not the
// list of answers shown: "matrix" repairs via Natrix onto "Grass snake".
export function editBudget(word){
  return word.trim().split(/\s+/).reduce((n, t) => n + (t.length < 5 ? 0 : t.length < 8 ? 1 : 2), 0);
}

// Inputs KNOWN to have scored on a prompt. Unlike an answer's display text, a
// hitting input is exact evidence: some alias lies within its own budget of it.
// So two inputs that reach the same alias are at most the sum of their budgets
// apart -- the only test available without the alias list itself.
export function hitSets(rows, day, exclude){
  const sets = {};
  for(const r of rows){
    if(r.day !== day || r.word === exclude) continue;
    for(const [pid, s] of Object.entries(r.scores)) if(s > 0) (sets[pid] ??= new Set()).add(r.word);
  }
  return sets;
}

let DICT = null;
function dict(){
  if(DICT) return DICT;
  DICT = new Set();
  for(const f of ['/usr/share/dict/words', '/usr/dict/words']){
    if(!existsSync(f)) continue;
    for(const w of readFileSync(f, 'utf8').split('\n')) if(w) DICT.add(w.trim().toLowerCase());
    break;
  }
  return DICT;
}

const VOWELS = new Set([...'aeiou']);
const isCVCVs = w => /^[bcdfghjklmnpqrstvwxyz][aeiou][bcdfghjklmnpqrstvwxyz][aeiou]s$/.test(w);

export const STRATEGIES = {
  // The control. Everything below has to beat this to have earned any budget.
  random: () => () => Math.random(),
  cvcvs: () => w => (isCVCVs(w) ? 1 : 0),
  endsEs: () => w => (w.endsWith('es') ? 1 : 0),
  endsOs: () => w => (w.endsWith('os') ? 1 : 0),
  fiveLetters: () => w => (w.length === 5 ? 1 : 0),
  // The proposal: a word is worth testing when it is one edit from a token of a
  // KNOWN deep-cut answer in many prompts at once, and that is the only thing
  // that can put it on a deep cut rather than a common answer.
  nearDeepCut: (rows, day) => w => {
    const vocab = deepCutVocab(rows, day, w);
    let n = 0;
    for(const set of Object.values(vocab)){
      for(const t of set){ if(reaches(w, t, 1)){ n++; break; } }
    }
    return n;
  },
  // Same idea at distance 2, to see whether the repair reaches further than a letter.
  nearDeepCut2: (rows, day) => w => {
    const vocab = deepCutVocab(rows, day, w);
    let n = 0;
    for(const set of Object.values(vocab)){
      for(const t of set){ if(reaches(w, t, 2)){ n++; break; } }
    }
    return n;
  },
  // The web: prompts holding ANY accepted answer within one edit, deep cut or
  // not. Coverage is what you want at the reset, and a common answer still counts.
  overlapWeb: (rows, day) => w => {
    const web = answerWeb(rows, day, w);
    let n = 0;
    for(const set of Object.values(web)){
      for(const t of set){ if(reaches(w, t, 1)){ n++; break; } }
    }
    return n;
  },
  overlapWeb2: (rows, day) => w => {
    const web = answerWeb(rows, day, w);
    let n = 0;
    for(const set of Object.values(web)){
      for(const t of set){ if(reaches(w, t, 2)){ n++; break; } }
    }
    return n;
  },
  // Nicknames and short forms: the stubby tokens an answer gets shortened to are
  // what a five-letter input can actually reach. Weighted to short web entries.
  nicknameWeb: (rows, day) => w => {
    const web = answerWeb(rows, day, w);
    let n = 0;
    for(const set of Object.values(web)){
      for(const t of set){ if(t.length <= 5 && reaches(w, t, 2)){ n++; break; } }
    }
    return n;
  },
  // An abstract everyday word, not a proper noun or a stem: it is in the
  // dictionary and it is short, so its misspellings are other real words.
  abstractWord: () => w => (dict().has(w.toLowerCase()) && w.length >= 4 && w.length <= 6 ? 1 : 0),
  // Vowel-heavy strings sit one edit from the most real words.
  vowelHeavy: () => w => {
    const v = [...w.toLowerCase()].filter(c => VOWELS.has(c)).length;
    return w.length ? v / w.length : 0;
  },
  shortToken: () => w => (w.length >= 4 && w.length <= 6 ? 1 : 0),
  // The three that generalised, added together. Each counts prompts, so the sum
  // is still "how many prompts can this word plausibly reach", weighted toward
  // words that reach them by more than one route.
  web: (rows, day) => {
    const a = STRATEGIES.nicknameWeb(rows, day), b = STRATEGIES.overlapWeb2(rows, day), c = STRATEGIES.shortToken();
    return w => a(w) + b(w) + c(w);
  },
  // Can this word share an alias with a word already known to score on the
  // prompt? The triangle inequality over the measured budget, which is the only
  // thing the repair rule licenses. Counts prompts, like every strategy here.
  bridge: (rows, day) => w => {
    const sets = hitSets(rows, day, w);
    const bw = editBudget(w);
    let n = 0;
    for(const set of Object.values(sets)){
      for(const h of set) if(editDistance(w, h) <= bw + editBudget(h)){ n++; break; }
    }
    return n;
  },
  // The bound above is loose: it allows the full sum of two budgets even though
  // most shared aliases sit much closer. This asks for an actual near-neighbour.
  bridgeTight: (rows, day) => w => {
    const sets = hitSets(rows, day, w);
    let n = 0;
    for(const set of Object.values(sets)){
      for(const h of set) if(editDistance(w, h) <= 2){ n++; break; }
    }
    return n;
  },
  // The same web, but restricted to everyday dictionary words -- the "abstract
  // word that applies to many deep cuts" idea, which failed on its own.
  abstractWeb: (rows, day) => {
    const a = STRATEGIES.nicknameWeb(rows, day), b = STRATEGIES.overlapWeb2(rows, day), d = STRATEGIES.abstractWord();
    return w => (d(w) ? a(w) + b(w) : 0);
  },
};

// Rank a pool against a VOCABULARY you wrote: for each prompt, the obscure
// single-token names you believe are in its alias list -- scientific names,
// cultivars, surnames, place names, nicknames, the foreign spelling. A candidate
// scores the number of prompts holding an alias inside the edit budget its own
// length earns.
//
// This is the only ranking that does not need the day's answers first, so it is
// the one that can propose a word nothing has tested. Its weakness is that it
// only knows the aliases you thought of: a miss is as likely to be a gap in the
// vocabulary as a real one.
//
// Whole aliases only. "radiated" reaches nothing although "Radiated tortoise"
// is an answer, so a token of a multi-word alias is not itself an alias;
// multi-word entries are kept for the record and skipped when matching.
export function intersectVocab(vocab, words){
  const single = {};
  for(const [pid, list] of Object.entries(vocab)) single[pid] = list.filter(a => !/\s/.test(a)).map(a => a.toLowerCase());
  const out = [];
  for(const w of words){
    const b = editBudget(w);
    const hits = [];
    for(const [pid, list] of Object.entries(single)){
      for(const a of list) if(editDistance(w, a) <= b){ hits.push(`${pid}:${a}`); break; }
    }
    if(hits.length) out.push({ w, n: hits.length, hits });
  }
  return out.sort((a, b) => (b.n - a.n) || a.w.localeCompare(b.w));
}

// Every string a FIVE-letter-or-longer candidate could use to reach this alias:
// the alias itself plus everything one edit from it. One edit is the whole
// interesting range -- five to seven letters buy exactly one, and an eight-letter
// candidate that is only one edit away is inside its budget of two anyway.
// Two-edit balls are not generated: around a 150-word vocabulary they run to
// millions of strings and the extra reach is not worth the memory.
export function oneEditBall(alias){
  const a = 'abcdefghijklmnopqrstuvwxyz';
  const out = new Set();
  if(alias.length >= 5) out.add(alias);
  for(let i = 0; i < alias.length; i++){
    const del = alias.slice(0, i) + alias.slice(i + 1);
    if(del.length >= 5) out.add(del);
    for(const c of a){
      const sub = alias.slice(0, i) + c + alias.slice(i + 1);
      if(sub !== alias && sub.length >= 5) out.add(sub);
    }
  }
  for(let i = 0; i <= alias.length; i++) for(const c of a){
    const ins = alias.slice(0, i) + c + alias.slice(i);
    if(ins.length >= 5) out.add(ins);
  }
  return out;
}

// Candidates BUILT from the vocabulary rather than looked up in a word list.
// The words that have won past days -- bonos, toses -- are in no dictionary, so
// a pool file cannot contain them and a ranking over one cannot propose them.
//
// A candidate is scored at its REAL budget, which is two edits from eight
// letters. Counting only the aliases whose one-edit ball contains it undercounts
// every long word: ashkurak is two edits from Ashura and one from Ashkurak, so
// the ball-only count called it a p2 specialist when it was the p2+p7 bridge
// that carried 2026-12-01 past 400. Every candidate is one edit from its anchor,
// so any alias it can also reach lies within 1 + 2 = 3 edits of that anchor --
// the near-set is what makes the full-budget scan affordable.
export function generateCandidates(vocab){
  const all = [];
  for(const [pid, list] of Object.entries(vocab))
    for(const alias of list){
      if(/\s/.test(alias)) continue;               // a token of a phrase is not an alias
      all.push({ pid, a: alias.toLowerCase() });
    }
  const near = all.map(() => []);
  for(let i = 0; i < all.length; i++){
    near[i].push(all[i]);
    for(let j = i + 1; j < all.length; j++){
      if(Math.abs(all[i].a.length - all[j].a.length) > 3) continue;
      if(editDistance(all[i].a, all[j].a) <= 3){ near[i].push(all[j]); near[j].push(all[i]); }
    }
  }
  const found = new Map();
  for(let i = 0; i < all.length; i++){
    for(const w of oneEditBall(all[i].a)){
      if(found.has(w)) continue;
      const b = editBudget(w), hit = new Map();
      for(const { pid, a } of near[i]){
        if(hit.has(pid) && a !== w) continue;    // first alias per prompt, unless this one is exact
        // Prefer recording the EXACT alias when one exists: measured on the
        // boden climb, a hit through an exact alias survived all 13 one-edit
        // moves while every hit through a repair broke. An exact hit is a
        // foothold; a repaired one is a ledge.
        if(editDistance(w, a) <= b) hit.set(pid, a);
      }
      if(hit.size) found.set(w, hit);
    }
  }
  return [...found]
    .map(([w, hit]) => ({
      w,
      n: hit.size,
      exact: [...hit.values()].filter(a => a === w).length,
      hits: [...hit].map(([p, a]) => `${p}:${a}${a === w ? '=' : ''}`),
    }))
    .sort((a, b) => (b.n - a.n) || (b.exact - a.exact) || a.w.localeCompare(b.w));
}
function intersect(vocabFile, poolFile, top, min, generate){
  const vocab = JSON.parse(readFileSync(vocabFile, 'utf8'));
  const sizes = Object.entries(vocab).map(([k, v]) => `${k}:${v.length}`).join(' ');
  let out, source;
  if(generate){
    out = generateCandidates(vocab).filter(x => x.n >= (min || 3));
    source = 'built from the vocabulary itself';
  } else {
    const words = readFileSync(poolFile, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
    out = intersectVocab(vocab, words).filter(x => x.n >= (min || 3));
    source = `${words.length} pool words`;
  }
  console.error(`vocabulary ${sizes}; ${source}; ${out.length} reach ${min || 3}+ prompts`);
  for(const x of out.slice(0, top || 40)) console.error(`  ${x.n}/7 ${x.exact ? `(${x.exact} exact)` : '         '} ${x.w.padEnd(9)} ${x.hits.join('  ')}`);
  for(const x of out.slice(0, top || 40)) console.log(x.w);
}

// Ties are broken at random and the whole measurement is averaged, because a
// 0/1 strategy leaves hundreds of words tied and the corpus is stored best-first:
// an order-stable sort would score the list's own ordering, not the strategy.
// Did the input match a token of the answer outright, or did the grader repair
// it onto something else? Plural either way: "lanes" IS the token in "Gordon Lane".
export function matchKind(word, answer){
  if(!answer) return null;
  const lw = String(word).toLowerCase(), bare = lw.replace(/s$/, '');
  return tokens(answer).some(t => t === lw || t === bare || t.replace(/s$/, '') === bare) ? 'exact' : 'repaired';
}

// The one comparison that explains which days the universal trick works on.
function mechanism(logsDir, logsDay){
  const rows = loadCorpus(logsDir, logsDay);
  if(logsDir) console.log('WARNING: gated hunt logs are a selected sample -- a word only reaches\n' +
                          'a later prompt by scoring on an earlier one. Read day files alone for a\n' +
                          'clean comparison.\n');
  console.log('of the scoring hits on each day, what share reached Deep Cut:\n');
  for(const day of [...new Set(rows.map(r => r.day))].sort()){
    const tally = { exact:{n:0,dc:0}, repaired:{n:0,dc:0} };
    for(const r of rows.filter(r => r.day === day)){
      for(const [pid, s] of Object.entries(r.scores)){
        if(!s) continue;
        const k = matchKind(r.word, r.answers[pid]);
        if(!k) continue;
        tally[k].n++; if(s >= DEEPCUT) tally[k].dc++;
      }
    }
    const pct = b => b.n ? (100 * b.dc / b.n).toFixed(0) + '%' : '  -';
    console.log(`  ${day}   exact-token ${String(tally.exact.n).padStart(4)} hits -> ${pct(tally.exact).padStart(4)} deep cut` +
                `    repaired ${String(tally.repaired.n).padStart(4)} hits -> ${pct(tally.repaired).padStart(4)} deep cut`);
  }
  console.log('\nA day where repaired beats exact is a loose-repair day and any stem will do.');
  console.log('A day where exact beats repaired badly is a tight day: only real tokens score.');
}

function meanTopK(rows, scoreFn, k, trials = 1, field = 'deepcuts'){
  let total = 0;
  // Score once per word: the function is deterministic, and nearDeepCut rebuilds
  // a vocabulary on every call, which is minutes of work if a trial repeats it.
  const cache = new Map();
  for(const r of rows) if(!cache.has(r.word)) cache.set(r.word, scoreFn(r.word));
  for(let t = 0; t < trials; t++){
    const scored = rows.map(r => ({ r, s: cache.get(r.word), j: Math.random() }));
    scored.sort((a, b) => (b.s - a.s) || (a.j - b.j));
    const top = scored.slice(0, k);
    total += top.reduce((acc, x) => acc + x.r[field], 0) / (top.length || 1);
  }
  return total / trials;
}

function evaluate(logsDir, logsDay, field = 'deepcuts'){
  const rows = loadCorpus(logsDir, logsDay);
  const days = [...new Set(rows.map(r => r.day))].sort();
  const K = 20, TRIALS = 400;
  console.log(`corpus ${rows.length} graded inputs over ${days.length} days; top-K = ${K}; objective = ${field}\n`);
  for(const day of days){
    const dayRows = rows.filter(r => r.day === day);
    if(dayRows.length < K) { console.log(`${day}: only ${dayRows.length} rows, skipped\n`); continue; }
    // Null: the same measurement under random ranking, so a strategy is read
    // against what the pool hands out for free rather than against zero.
    const nulls = Array.from({length: TRIALS}, () => meanTopK(dayRows, () => Math.random(), K, 1, field)).sort((a, b) => a - b);
    const nullMean = nulls.reduce((a, b) => a + b, 0) / TRIALS;
    const p95 = nulls[Math.floor(TRIALS * 0.95)];
    console.log(`${day}  (${dayRows.length} rows)   random control ${nullMean.toFixed(2)} ${field}, 95th pct ${p95.toFixed(2)}`);
    for(const [name, make] of Object.entries(STRATEGIES)){
      if(name === 'random') continue;
      const fn = make(rows, day);
      const scored = dayRows.map(r => ({ r, s: fn(r.word) }));
      const seen = scored.filter(x => x.s > 0).length;
      const m = meanTopK(dayRows, fn, K, TRIALS, field);
      const verdict = m > p95 ? 'BEATS control' : 'no better than random';
      console.log(`   ${name.padEnd(13)} ${m.toFixed(2)} in top ${K}   picks seen ${String(seen).padStart(4)}   ${verdict}`);
    }
    console.log('');
  }
}

// `web` is the only ranking that beat a random control on every day measured,
// so it is the default. Run this AFTER a probe has banked the day's answers:
// the ranking is built out of them.
function rank(file, day, logsDir, logsDay, strategy, top){
  const rows = loadCorpus(logsDir, logsDay);
  const d = day || [...new Set(rows.map(r => r.day))].sort().pop();
  const make = STRATEGIES[strategy || 'web'] || die(`no strategy "${strategy}"`);
  const fn = make(rows, d);
  const words = readFileSync(file, 'utf8').split('\n').map(s => s.trim())
    .filter(s => s && s.split(/\s+/).length <= 2 && !s.endsWith(':'));
  // Ties go to a FIXED shuffle, not to the shorter word. Breaking them by
  // length quietly ranked four-letter words above five-letter ones at the same
  // score, which is the tie bias that has faked a result here once already.
  let x = 0x51e3;
  const jitter = () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x; };
  const scored = words.map(w => ({ w, s: fn(w), j: jitter() })).filter(x => x.s > 0)
    .sort((a, b) => (b.s - a.s) || (a.j - b.j));
  console.error(`ranked ${words.length} candidates against ${d} by "${strategy || 'web'}"; ${scored.length} reach the web`);
  for(const x of scored.slice(0, top || 60)) console.log(x.w);
}

function selfcheck(){
  let n = 0;
  const ok = (cond, what) => { n++; if(!cond) die(`selfcheck failed: ${what}`); };

  ok(editDistance('lane', 'lanes') === 1, 'insert is one edit');
  ok(editDistance('lines', 'lins') === 1, 'delete is one edit');
  ok(editDistance('pike', 'poke') === 1, 'substitute is one edit');
  ok(editDistance('abc', 'abc') === 0, 'identity is zero');
  ok(editDistance('', 'abc') === 3, 'empty to three');
  ok(editDistance('ioses', 'io') === 3, 'far pairs are far');

  ok(JSON.stringify(tokens('Lin (Shantaram)')) === '["lin","shantaram"]', 'tokens split punctuation');
  ok(JSON.stringify(tokens('Gordon Lane')) === '["gordon","lane"]', 'tokens split spaces');
  ok(tokens('Io').length === 0, 'two-letter tokens dropped');
  ok(tokens(null).length === 0, 'null answer is no tokens');

  const rows = [
    { day:'d1', word:'alpha', scores:{p1:85}, answers:{p1:'Mongoose'}, deepcuts:1 },
    { day:'d1', word:'beta',  scores:{p1:85, p2:85}, answers:{p1:'Zebra', p2:'Quark'}, deepcuts:2 },
    { day:'d2', word:'gamma', scores:{p1:85}, answers:{p1:'Other'}, deepcuts:1 },
    { day:'d1', word:'delta', scores:{p3:60}, answers:{p3:'Sixtyish'}, deepcuts:0 },
  ];
  const v = deepCutVocab(rows, 'd1');
  ok(v.p1.has('mongoose') && v.p1.has('zebra'), 'vocab collects same-day deep cuts');
  ok(!v.p1.has('other'), 'vocab is per day');
  ok(v.p2.has('quark'), 'vocab keeps every prompt');
  // Pins the tier: Rare is not a deep cut, so a 60 answer must not enter the
  // vocabulary and must not count towards any strategy's score.
  ok(!v.p3, 'a 60 answer is not deep-cut vocabulary');
  ok(DEEPCUT === 85, 'deep cut is 85, not Rare');
  ok(STRATEGIES.nearDeepCut(rows, 'd1')('sixtyish') === 0, 'a word near a Rare answer scores nothing');
  const vx = deepCutVocab(rows, 'd1', 'beta');
  ok(!vx.p1.has('zebra') && !vx.p2, 'leave-one-out removes that word\'s own answers');
  ok(vx.p1.has('mongoose'), 'leave-one-out keeps the others');

  // A word scores only via OTHER words' answers: "zebrr" is one edit from Zebra,
  // which beta found, so it reads 1 -- but beta itself must not read its own.
  const near = STRATEGIES.nearDeepCut(rows, 'd1');
  ok(near('zebrr') === 1, 'near a known deep-cut token counts');
  ok(near('qqqqq') === 0, 'far from everything counts nothing');
  ok(near('beta') === 0, 'a word cannot score off its own answers');

  // Planted signal: the ranker must find it, and must not find one that is absent.
  const planted = [];
  for(let i = 0; i < 40; i++) planted.push({ day:'s', word:'junk' + i, scores:{p1:10}, answers:{p1:'Common'}, deepcuts:0 });
  planted.push({ day:'s', word:'sharp', scores:{p1:85,p2:85,p3:85}, answers:{p1:'Sharpe',p2:'Sharq',p3:'Shark'}, deepcuts:3 });
  planted.push({ day:'s', word:'shart', scores:{p1:85,p2:85}, answers:{p1:'Sharpe',p2:'Sharq'}, deepcuts:2 });
  const pf = STRATEGIES.nearDeepCut(planted, 's');
  ok(pf('shark') >= 2, 'planted multi-prompt signal is visible to the ranker');
  ok(pf('junk3') === 0, 'noise words score nothing');
  ok(meanTopK(planted, pf, 2, 200) > meanTopK(planted, () => 0, 2, 200), 'ranking beats a flat score on planted data');

  // The loader must refuse undated logs rather than guess a day for them.
  ok(loadCorpus.length === 2, 'loadCorpus takes an explicit logs day');

  ok(matchKind('lanes', 'Gordon Lane') === 'exact', 'plural input matches singular token');
  ok(matchKind('lane', 'Gordon Lanes') === 'exact', 'singular input matches plural token');
  ok(matchKind('toses', 'Soursop') === 'repaired', 'a leap is a repair, not a match');
  ok(matchKind('vega', 'La Vega') === 'exact', 'exact token inside a longer answer');
  ok(matchKind('x', null) === null, 'no answer is no verdict');

  // The web is every accepted answer, not just the deep cuts: a common answer
  // still gives coverage, which is what the objective is at the reset.
  const web = answerWeb(rows, 'd1');
  ok(web.p3 && web.p3.has('sixtyish'), 'web keeps Rare answers that vocab drops');
  ok(!deepCutVocab(rows, 'd1').p3, 'vocab still drops them');
  ok(!answerWeb(rows, 'd1', 'delta').p3, 'web honours leave-one-out');

  const ow = STRATEGIES.overlapWeb(rows, 'd1');
  ok(ow('sixtyis') === 1, 'overlapWeb reaches a Rare answer one edit away');
  ok(ow('zzzzzzz') === 0, 'overlapWeb ignores the unreachable');
  ok(STRATEGIES.overlapWeb2(rows, 'd1')('sixtyi') === 1, 'overlapWeb2 reaches two edits');

  const nw = STRATEGIES.nicknameWeb(rows, 'd1');
  ok(nw('zebra') === 1, 'nicknameWeb reaches a short token');
  ok(nw('sixtyish') === 0, 'nicknameWeb ignores long tokens');

  ok(STRATEGIES.shortToken()('pikes') === 1 && STRATEGIES.shortToken()('theodolite') === 0, 'shortToken');
  ok(STRATEGIES.shortToken()('boa') === 0, 'shortToken rejects three letters');
  ok(reaches('canes', 'cane', 1), 'a five-letter word reaches its four-letter token');
  ok(!reaches('boa', 'zebra', 2), 'a three-letter word does NOT reach a five-letter token');
  ok(!reaches('aer', 'water', 2), 'short fragments cannot claim long tokens');
  ok(reaches('zebrr', 'zebra', 1), 'one edit in five is still a reach');
  ok(STRATEGIES.vowelHeavy()('aeiou') === 1 && STRATEGIES.vowelHeavy()('bcdfg') === 0, 'vowelHeavy');
  const aw = STRATEGIES.abstractWord();
  ok(aw('water') === 1, 'abstractWord accepts a real short word');
  ok(aw('qqqqq') === 0, 'abstractWord rejects a non-word');
  ok(aw('extraordinary') === 0, 'abstractWord rejects a long word');

  ok(loadCorpus(null).every(r => r.covered >= r.deepcuts), 'covered counts at least the deep cuts');

  ok(STRATEGIES.web(rows, 'd1')('zebra') >= STRATEGIES.nicknameWeb(rows, 'd1')('zebra'), 'web sums its parts');
  ok(STRATEGIES.abstractWeb(rows, 'd1')('zzzzz') === 0, 'abstractWeb drops non-words');

  ok(isCVCVs('bonos') && isCVCVs('pikes') && isCVCVs('vega') === false, 'cvcvs shape test');
  ok(STRATEGIES.endsOs()('bonos') === 1 && STRATEGIES.endsOs()('pikes') === 0, 'endsOs');
  ok(STRATEGIES.fiveLetters()('pikes') === 1 && STRATEGIES.fiveLetters()('vega') === 0, 'fiveLetters');

  // The measured repair budget. These are live observations, not a model: each
  // was confirmed against krillion.io on 2026-11-29 with previewCorrection on.
  // If the grader ever changes, these are the checks that should fail first.
  ok(editBudget('boa') === 0, 'three characters earn no edit (bqa did not reach Boa)');
  ok(editBudget('zara') === 0 && editBudget('naja') === 0, 'FOUR characters earn no edit either: tara, cara, sara, naya and najb all reach nothing');
  ok(editBudget('gecko') === 1 && editBudget('tuatara') === 1, 'five to seven characters earn one edit (zaras and najas DO reach, where zarb does not)');
  ok(editBudget('matamata') === 2 && editBudget('crocodile') === 2, 'eight or more earn two (maxamaxa reached Matamata)');
  ok(editBudget('geckoqq') === 1, 'seven characters still earn only one (geckoqq did not reach Gecko)');
  ok(editBudget('pythonqq') === 2, 'the budget comes from the INPUT, not the alias (pythonqq reached Python)');
  ok(editBudget('black sea') === 1 + 0, 'budget is per token, so a three-letter token adds nothing');
  ok(editBudget('bone') === 0, 'a four-letter token adds nothing either');
  // Only ONE edit per token was ever observed inside a phrase (radixted
  // tortoixe scored); two-per-token in a phrase is the rule's prediction, untested.
  ok(editBudget('radiated tortoise') === 4, 'a phrase budget is the sum of its tokens');

  // bridge: a word that is a near neighbour of a known hit should outrank one
  // that is not, and must never be ranked by its own result.
  const brows = [
    { day:'d1', word:'canes', scores:{p1:85,p2:60}, answers:{p1:'Jane peach',p2:'Cafe'}, covered:2, deepcuts:1 },
    { day:'d1', word:'lanes', scores:{p3:60}, answers:{p3:'Lenj'}, covered:1, deepcuts:0 },
    { day:'d1', word:'zzzzz', scores:{p1:0}, answers:{p1:null}, covered:0, deepcuts:0 },
  ];
  ok(Object.keys(hitSets(brows, 'd1')).length === 3, 'hitSets keeps only prompts something scored on');
  ok(hitSets(brows, 'd1').p1.has('canes'), 'hitSets records the input that scored');
  ok(hitSets(brows, 'd1', 'canes').p1 === undefined, 'hitSets honours exclude, dropping a prompt only that word reached');
  ok(STRATEGIES.bridge(brows, 'd1')('canet') === 3, 'bridge: one edit from canes and lanes reaches all three prompts');
  ok(STRATEGIES.bridge(brows, 'd1')('qqqqqqqq') === 0, 'bridge: a far word bridges nothing');
  ok(STRATEGIES.bridge(brows, 'd1')('canes') === 1, 'bridge does not score a word on its own hits');
  ok(STRATEGIES.bridgeTight(brows, 'd1')('qqqqqqqq') === 0, 'bridgeTight: a far word bridges nothing');

  // intersect: whole aliases only, budget from the candidate's own length.
  const voc = { p1:['natrix','radiated tortoise'], p2:['coco'], p3:['bone'], p4:['zara'] };
  const got = intersectVocab(voc, ['natrux', 'radiated', 'zarb', 'bon', 'qqqqqqqqq', 'cocp', 'zara']);
  const by = Object.fromEntries(got.map(x => [x.w, x]));
  ok(by.natrux && by.natrux.n === 1, 'intersect: one edit at six letters reaches natrix');
  ok(!by.radiated, 'intersect: a token of a multi-word alias is NOT an alias (radiated reaches nothing)');
  ok(!by.zarb, 'intersect: four letters earn NO edit, so zarb does not reach zara');
  ok(!by.bon, 'intersect: three letters earn no edit, so bon does not reach bone');
  ok(!by.qqqqqqqqq, 'intersect: a far word reaches nothing even with two edits');
  ok(!by.cocp, 'intersect: cocp is four letters, so one edit does not reach coco');
  ok(by.zara && by.zara.n === 1, 'intersect: an exact four-letter alias still counts');
  ok(intersectVocab(voc, ['zara']).find(x => x.w === 'zara').n === 1, 'intersect: an exact alias counts');

  // pairs: a pair is only usable if the player never has to choose.
  const hunted = [
    '3/7  205pts  races        p1:85(Race)  p4:60(Racer)  p6:60(Brace)',
    '2/7  145pts  tile         p1:85(Tile)  p3:60(Tide)',
    '2/7  170pts  organ        p2:85(Organ)  p7:85(Orange)',
  ].join('\n');
  const prow = parseHunt(hunted);
  ok(prow.length === 3, 'parseHunt: reads every graded row');
  ok(prow[0].scores.p1 === 85 && prow[0].scores.p4 === 60, 'parseHunt: reads per-prompt scores');
  ok(prow[0].scores.p2 === undefined, 'parseHunt: a prompt with no hit is absent, and reads as zero');
  const pr = disjointPairs(prow, 0);
  ok(!pr.some(x => [x.a, x.b].sort().join() === 'races,tile'),
    'pairs: both landing on p1 is the ambiguous case the player can get wrong, so it is not a pair');
  ok(pr.some(x => [x.a, x.b].sort().join() === 'organ,races'), 'pairs: disjoint prompts pair');
  ok(disjointPairs(prow, 400).length === 0, 'pairs: the points floor is applied');
  ok(disjointPairs(prow, 0)[0].total === 375, 'pairs: the total is the sum of both words');

  // generate: candidates built from the vocabulary, not looked up in a list.
  const ball = oneEditBall('zara');
  ok(!ball.has('zara'), 'ball: a four-letter alias is not itself a candidate, it earns no edit');
  ok(ball.has('zaras') && ball.has('zarak'), 'ball: a five-letter insertion IS a candidate');
  ok([...ball].every(w => w.length >= 5), 'ball: nothing under five letters, which could never repair');
  ok(oneEditBall('natrix').has('natrix'), 'ball: a six-letter alias is its own candidate');
  ok(oneEditBall('natrix').has('matrix'), 'ball: one substitution is in the ball');
  const gen = generateCandidates({ p1:['natrix'], p2:['matrix'], p3:['radiated tortoise'] });
  const top = gen[0];
  ok(top.n === 2 && top.hits.length === 2, 'generate: natrix and matrix share candidates across two prompts');
  ok(gen.every(x => !x.hits.some(h => h.startsWith('p3'))), 'generate: a multi-word entry contributes no candidates');
  ok(gen.some(x => x.w === 'natrix') && gen.some(x => x.w === 'matrix'), 'generate: the aliases themselves are candidates');
  ok(gen.some(x => x.w === 'qatrix'), 'generate: proposes strings no dictionary holds');

  const gex = generateCandidates({ p1:['natrix'], p2:['matrix'], p3:['matrik'] });
  const mx = gex.find(x => x.w === 'matrix');
  ok(mx.n === 3, 'generate: matrix reaches all three');
  ok(mx.exact === 1, 'generate: matrix is EXACTLY the p2 alias, and a repair for the other two');
  ok(mx.hits.includes('p2:matrix='), 'generate: an exact hit is marked with =');
  ok(generateCandidates({ p1:['natrix'] }).find(x => x.w === 'qatrix').exact === 0, 'generate: a repair is not exact');
  // The ball-only count could not see this one: ashkurak is EIGHT letters, so
  // it buys two edits, and Ashura is exactly two away. Scored at one edit it
  // looked like a p2 specialist; at its real budget it is the p2+p7 bridge
  // that took 2026-12-01 past 400.
  const far = generateCandidates({ p2:['ashkurak'], p7:['ashura'] }).find(x => x.w === 'ashkurak');
  ok(far.n === 2, 'generate: an eight-letter candidate is scored at its full two-edit budget');
  ok(generateCandidates({ p2:['zarah'], p7:['zorab'] }).find(x => x.w === 'zarah').n === 1,
     'generate: five letters still buy one edit, so a two-edit alias stays out of reach');

  console.log(`lab selfcheck: ${n} checks ok`);
}

// --- Two words instead of one --------------------------------------------
// The player types ONE word per prompt, so a pair only helps if it is never
// ambiguous: on every prompt at most one of the two may score. A pair where
// both land -- one a Deep Cut, one a Schooler -- is the failure case, because
// the player has to guess which, and guessing wrong spends the Deep Cut. So a
// pair is disjoint or it is not a pair.
// parseHunt reads `krillion.mjs hunt` output. A prompt absent from a row is
// read as a zero, so the rows MUST come from a run that graded all seven
// (--gate 7); a gated run abandons early and its blanks are untested, not zero.
export function parseHunt(text){
  const rows = [];
  for(const line of String(text).split('\n')){
    const m = line.match(/^\s*(\d)\/7\s+(\d+)pts\s+(?:\d+DC\s+)?(\S+)\s*(.*)$/);
    if(!m) continue;
    const scores = {};
    for(const h of m[4].matchAll(/\b(p\d)\s*:\s*(\d+)/g)) scores[h[1]] = Number(h[2]);
    rows.push({ w: m[3], pts: Number(m[2]), scores });
  }
  return rows;
}

export function disjointPairs(rows, minTotal){
  const out = [];
  for(let i = 0; i < rows.length; i++) for(let j = i + 1; j < rows.length; j++){
    const a = rows[i], b = rows[j];
    if(Object.keys(a.scores).some(p => b.scores[p])) continue;
    const total = a.pts + b.pts;
    if(total < (minTotal || 0)) continue;
    out.push({
      a: a.w, b: b.w, total,
      cov: Object.keys(a.scores).length + Object.keys(b.scores).length,
      split: [...Object.entries(a.scores).map(([p, s]) => `${p}:${s}:${a.w}`),
              ...Object.entries(b.scores).map(([p, s]) => `${p}:${s}:${b.w}`)].sort(),
    });
  }
  return out.sort((x, y) => (y.total - x.total) || (y.cov - x.cov) || x.a.localeCompare(y.a));
}

const PIDS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'];

// --anchor is the cheap way in: pick the best word you have, see which prompts
// it leaves and what the partner still has to earn, then hunt only those. It
// costs a few requests per candidate instead of seven, and the partner cannot
// collide with the anchor because the prompts it is graded on are the ones the
// anchor already missed.
function pairs(file, top, min, anchor){
  const rows = parseHunt(readFileSync(file, 'utf8'));
  const floor = min == null ? 350 : min;
  let out = disjointPairs(rows, floor);
  if(anchor){
    const a = rows.find(r => r.w === anchor);
    if(!a) die(`ANCHOR ${anchor} is not graded in ${file}`);
    const gaps = PIDS.filter(p => !a.scores[p]);
    console.error(`anchor ${anchor}: ${a.pts}pts on ${PIDS.filter(p => a.scores[p]).join(' ')}`
      + `; a partner needs ${Math.max(0, floor - a.pts)} more, and may only score on ${gaps.join(' ') || '(nothing -- it already covers all seven)'}`);
    out = out.filter(x => x.a === anchor || x.b === anchor);
  }
  console.error(`${rows.length} graded words; ${out.length} disjoint pair(s) at ${floor}+ points`);
  for(const x of out.slice(0, top || 20))
    console.error(`  ${String(x.total).padStart(3)}pts ${x.cov}/7  ${x.a} + ${x.b}   ${x.split.join('  ')}`);
  for(const x of out.slice(0, top || 20)) console.log(`${x.a} ${x.b}`);
}

// Only run the CLI when this file IS the command; otherwise importing it to
// reuse loadCorpus() runs the parser and exits.
if(process.argv[1] && process.argv[1].endsWith('krillion-lab.mjs')){
  const [cmd, ...rest] = process.argv.slice(2);
  const logsFlag = (() => { const i = rest.indexOf('--logs'); return i < 0 ? null : rest[i + 1]; })();
  const dayFlag = (() => { const i = rest.indexOf('--day'); return i < 0 ? null : rest[i + 1]; })();
  const logsDayFlag = (() => { const i = rest.indexOf('--logs-day'); return i < 0 ? null : rest[i + 1]; })();
  if(cmd === 'eval') evaluate(logsFlag, logsDayFlag, rest.includes('--coverage') ? 'covered' : 'deepcuts');
  else if(cmd === 'mechanism') mechanism(logsFlag, logsDayFlag);
  else if(cmd === 'rank') rank(rest[0] || die('rank needs a FILE'), dayFlag, logsFlag, logsDayFlag,
    (() => { const i = rest.indexOf('--strategy'); return i < 0 ? null : rest[i + 1]; })(),
    (() => { const i = rest.indexOf('--top'); return i < 0 ? null : Number(rest[i + 1]); })());
  else if(cmd === 'intersect') intersect(rest[0] || die('intersect needs VOCAB.json'),
    rest.includes('--generate') ? null : (rest[1] || die('intersect needs a POOL file, or --generate')),
    (() => { const i = rest.indexOf('--top'); return i < 0 ? null : Number(rest[i + 1]); })(),
    (() => { const i = rest.indexOf('--min'); return i < 0 ? null : Number(rest[i + 1]); })(),
    rest.includes('--generate'));
  else if(cmd === 'pairs') pairs(rest[0] || die('pairs needs a graded hunt output file'),
    (() => { const i = rest.indexOf('--top'); return i < 0 ? null : Number(rest[i + 1]); })(),
    (() => { const i = rest.indexOf('--min'); return i < 0 ? null : Number(rest[i + 1]); })(),
    (() => { const i = rest.indexOf('--anchor'); return i < 0 ? null : rest[i + 1]; })());
  else if(cmd === 'selfcheck') selfcheck();
  else die('usage: krillion-lab.mjs eval [--logs DIR] | mechanism [--logs DIR] | rank FILE [--day D] [--logs DIR] | selfcheck');
}
