# Daily Krillion routine

Instructions for the agent that finds each day's best answers for the Krillion
tab on aedinlai.com (docs/krillion/). It runs at 12:05 AM Boston time from
Aedin's Mac (scripts/krillion-daily.sh, a launchd job), five minutes after the
dive resets at midnight ET. Edit this file to change what it does.

## What this is

krillion.io gives you 7 prompts a day and scores each answer by how rare it is:
Plankton 10, Schooler 30, Rare 60, Deep Cut 85, One in a Krillion 100. The
grader at `POST /api/submit` scores a single word and keeps no state about the
attempt, so we can ask it what a word is worth without playing a run. We only
read the grader. We never submit a score, never present a receipt, and never
touch a real run.

## 1. Is today already done?

    TODAY=$(TZ=America/New_York date +%F)
    test -f docs/krillion/days/$TODAY.json && echo "already done"

If today's file already exists, stop without changing anything. The runner
handles that case itself without you: a later slot re-grades the published word
(`krillion.mjs reprobe`) and republishes only if it moved.

**The grader is not a fixed oracle.** On 2026-11-28 krillion.io tightened its
spelling repair some time between 00:14 and 05:32 ET. The word published that
morning was worth 465 points when it was measured and 215 by breakfast; the
player who typed it got 305. Everything below was re-measured after that change.
A number measured hours before anyone plays has to be re-measured, not trusted.

## 2. Get today's prompts

    node scripts/krillion.mjs today

Seven prompts, each with an `id` (`p1`..`p7`) and a `text`.

## 3. The one word

**The day's answer is one input word, not seven.** The grader repairs a
near-miss silently and scores it at the repaired answer's full value, and the
repair runs against *each prompt's own answer set* -- so a single string lands
on a different real answer in all seven. That is the game.

**It has to be a real or near-real word now.** Nonsense stems are finished.
`bonos`, `ronos`, `monos`, `menos` and nine of their cousins covered six of
seven on 2026-11-27 and scored **0/7 each** on 2026-11-28 after the repair
tightened. What works is five letters of ordinary English ending in -es or -os,
or one edit from one: 2026-11-28's best was `toses` (390, all seven), found by
scavenging the edit neighbourhood of `roses`.

**The bar: 350 points. Coverage is not the goal.** Set by the player on
2026-11-30. A 4/7 worth 355 clears; a 7/7 worth 345 does not. Stop hunting at
350 -- every extra minute costs tier, because the board decays while you search.

**If no single word reaches 350, use a PAIR.** The player may type one word on
some prompts and a second word on the others, but only if the split is never
ambiguous: **on every prompt at most ONE of the two words may score.** A pair
where both land -- say `tile` a Deep Cut and `races` a Schooler on the same
prompt -- is the failure case, because the player has to guess which to type
and guessing wrong spends the Deep Cut. Build one like this:

    node scripts/krillion.mjs hunt --words cands.txt --gate-named --gate 7 --budget 500 > graded.txt
    node scripts/krillion-lab.mjs pairs graded.txt --min 350

`--gate 7` matters: `pairs` reads a prompt missing from a row as a zero, and a
gated run abandons candidates early, so its blanks are untested, not zero.
Pairing is free -- it is arithmetic on grades you already paid for.

---

## A closed-category prompt is an island -- 2026-11-30

"Name a country ending in -ia" was answered by country names and by nothing
else. Across 151 graded words, every single p1 hit came from a country word,
and almost every country word hit p1 *and nothing else*: `latvia`, `croatia`,
`estonia`, `somalia`, `georgia`, `cambodia`, `tanzania`, `ethiopia` and
`slovenia` all scored 1/7. The alias list for a closed category contains only
members of that category, so no amount of edit budget bridges into it.

**This is what pairs are for.** A prompt whose aliases share no letters with
the rest of the day cannot be reached by a universal word, so stop trying:
give it a specialist and spend the other word on the remaining six. On
2026-11-30 the whole search came down to which specialist, because the board
offered `gambia` and `tunisia` at 85 on p1 and 60 everywhere else.

The two exceptions are worth more than the rule. `serbia` reached p1 *and*
p5 (Laser skin resurfacing), and `gamba` reached **p1:85 (Gambia) and p6:85
(viola da gamba)** -- 200 points in one five-letter word. A country word that
is also an ordinary noun is the bridge; look for those first.

**A stray low hit is expensive in a pair.** `gamba` also scored p3:30, which
disqualified it from pairing with every good p3 word, because a prompt both
words answer is one the player can get wrong. 200 points in hand capped the
pair at 320. When choosing between two words of equal value, take the one
with fewer accidental hits.

**Ten times the vocabulary is what found them.** 1,773 aliases across seven
prompts (254 average, against 134-164 on 2026-11-29) is what put `gamba`,
`lasia`, `serpia` and `makar` in reach. The vocabulary is still the bottleneck
and it is still the cheapest thing to grow: it costs no requests at all.

---

**The old target: 420 points from the one input.** That is what `clearsBar` in the
day file means. It was set under the old, looser repair and **has not been
cleared since**: the best word found on 2026-11-28, after ~1,300 requests of
hunting, was 390 with all seven covered -- seven Rare answers. Under this
grader a Deep Cut repair is scarce and 60 is the common hit, so 420 is seven
Rare answers plus one upgrade. Treat it as a target, not a floor you failed.

Coverage and deep cuts are recorded beside the total because they tell you
*why* a word missed, but they do not decide the pick: a word is worth what it
scores.

So the candidate lists are built the other way round from how it looks. Write
`krillion-today.json` as one list per prompt id, and **put every universal
candidate into all seven lists, spelled identically**:

    {
      "p1": ["toses", "ioses", "panes", "holes", ..., "durian", "rambutan"],
      "p2": ["toses", "ioses", "panes", "holes", ..., "Arrival", "Moonlight"],
      ...
    }

A universal candidate that is missing from even one list is thrown away:
`krillion.mjs` only ranks a word that was graded on all seven prompts, because
a word tested on six says nothing about the seventh. Spell it the same way in
every list -- `toses` and `Toses` are one word to the grader but two to the
ranker, and the split halves both their totals.

### Where universal candidates come from

They are not random strings. A word only lands on a prompt if it is about one
letter from an answer in that prompt's set, so the pool is the edit
neighbourhood of answers you already know:

- **Yesterday's file.** `docs/krillion/days/` records the `input` for every
  attempt. Start from the inputs that covered the most prompts, and from the
  one-letter family around them (`roses` -> `toses`, `ioses`, `moses`,
  `noses`). Vowel-swapping a nonsense stem no longer works.
- **Short, vowel-heavy, 4-6 letters.** Those sit one edit from the most real
  words. A long exact answer is one edit from almost nothing.
- **`node scripts/krillion.mjs hunt --words scripts/krillion-seeds.txt
  --budget 300`** runs the standing seed family first -- the shapes that have
  scored before. Start every day here; it is the cheapest 420 you will find.
- **`node scripts/krillion.mjs hunt <seeds> --budget 150 --order <hard
  prompts first> --gate 2`** scavenges the edit neighbourhood of seeds and
  abandons a candidate that clears none of the gated prompts, which costs two
  requests instead of seven. Use it to discover, then put what it finds into
  all seven lists so the probe records it.

**Some prompts are closed, and you must stop paying for them.** A prompt whose
answers are a tight vocabulary cluster -- jobs, brands, a named category -- is
reachable only from its own words, and those words repair onto nothing in the
other six sets. Measured on 2026-11-27: p5 ("a job involving drawing") was hit
only by literal drawing nouns -- etcher 85, tracer 85, limner 85, engraver 60 --
each of which scored 0 to 230 across all seven. Two 700-request hunts over
~1,200 scavenged candidates from two different neighbourhoods produced **zero**
new words that reached it.

The rule: run the gated hunt on the missing prompt, and if ~100 gated requests
turn up no new word that reaches it, declare the prompt closed, stop, and bank
the best word you have for the other six. 485 from six prompts is a good day;
spending the rest of the budget on a closed prompt turns it into a bad one.

**Hunt the prompt you are missing, not the word you like.** Once a candidate
covers five or six, the only thing that matters is the blank one. Put the
missed prompt first in `--order` with `--gate 1`, and seed from the answers
that prompt has already accepted -- its own neighbourhood is the only place a
word that covers it can come from. A family that cannot reach it is finished;
switch seeds rather than testing more of its cousins.

Aim for **about 12 universal candidates**. At seven requests each that is
~84 of the day's budget -- the smaller share on purpose. The one word is the
headline, but it cannot be bought with the total out of 700, so the per-prompt
floor in step 4 keeps the larger half.

### How the repair actually works -- MEASURED, 2026-11-29

`POST /api/submit` carries a `previewCorrection` flag, and it changes the
meaning of the call:

- **off** (what `probe` and `try` send) -- a near-miss is repaired silently and
  scored at the repaired answer's full value. `kray` scores 85 as Krai.
- **on** (what the site's own page sends) -- the same near-miss comes back
  `{accepted:false, correction:"Krai"}`: no score, just the suggestion. **This
  is a free oracle**: it names the answer behind a near-miss without spending it.

The repair is a **Levenshtein match against a per-prompt alias list**, and the
edit budget comes from the length of **your input**, per whitespace token:

| your token's length | edits allowed |
|---|---|
| 1-4 | **0** |
| 5-7 | **1** |
| 8+ | **2** |

Measured with preview probes on p1, p5 and p7 on 2026-11-29. The evidence, each
line a request that was actually made:

- `bqa` reaches nothing; `boa` is exact. Three letters buy no repair.
- **Four letters buy no repair either.** `zara` scores and `naja` scores, but
  `tara`, `cara`, `sara`, `zarb`, `naya` and `najb` -- every one of them a single
  edit away -- reach nothing at all. Add a letter and the budget appears:
  `zaras` and `najas` both land.
- `gecqo` -> Gecko, `geqqo` -> nothing. `pythqn` -> Python, `pyyhqn` -> nothing.
  `tuataqa` -> Tuatara, `tuataqq` -> nothing. Five, six and seven letters all
  get exactly one edit.
- `maxamaxa` -> Matamata, `crocoqilq` -> Crocodile, `rattlesnqkq` -> Rattlesnake.
  Eight or more gets two.
- `geckoqq` (7) reaches nothing but `pythonqq` (8) reaches Python, though both
  are two edits from a six-letter alias. **The budget is set by what you type,
  not by the answer.**
- The first letter is **not** privileged: `bdder` and `edder` reach Adder,
  `tecko` reaches Gecko, `akink` reaches Skink, `xatrix` reaches Grass snake.
- `antrix` reaches nothing: a transposition costs two edits, not one.
- `  GeCKo  ` and `géckò` are exact: case folds, diacritics fold, the ends are
  trimmed. `gec-ko` is a repair, so inner punctuation costs an edit.
- `blaqk sea` -> Black Sea but `blaqk seq` -> nothing: the budget is **per
  token**, and `seq` is three letters, so it gets none.

**The four-letter cliff is the one that will cost you.** A four-letter candidate
can only ever score by being an alias *exactly*. On 2026-11-29 eight four-letter
candidates were probed across all seven prompts: every single point they scored
came from an exact hit (`Mara` River, `Tara` River, `Kamisese Mara`) and not one
came from a repair. **Keep candidates at five letters or more.**

One unexplained exception, recorded rather than explained away: `azara` is five
letters and one insertion from `zara`, and it reaches nothing, while `zaras` --
the same length, the same single insertion -- lands. Everything else fits.

This retro-explains the old notes. `cry` and `oak` repaired to nothing because
they are three letters, not because the grader is strict. `folk` is two edits
from `fylke` at a one-edit length. **Nothing ever "tightened" on 2026-11-28.**

**The alias list is not the list of answers you see.** `matrix` -> *Natrix* ->
"Grass snake"; `zara` -> *Hypnale zara* -> "Lowland Hump-nosed Viper"; `boats`
-> *boab* -> "Australian baobab fruit". Scientific names, cultivar names and
foreign names are all aliases, and they are where the Deep Cuts live -- on
2026-11-27 a dozen nonsense `-os` stems landed on obscure peach cultivars
(UFV Deno, UFV Arano, BuenOs, Jones, Fords) and every one was a Deep Cut.

Two things follow, and the second is the one that pays:

1. **A rejected word that suggests something real has handed you a new answer.**
   `krei` was rejected, suggested Kreis, and Kreis scores 85.
2. **A hit is evidence about a region, not about a word.** If `h` scored on a
   prompt, an alias sits within `h`'s budget of `h`. Any word within your budget
   plus `h`'s budget of `h` may reach the same alias. That is what
   `krillion-lab.mjs`'s `bridge` ranking tests and what `climb` walks.

**Do not read this as "type longer words".** An eight-letter input gets twice the
radius, but a random long word sits in empty space: tested live on 2026-11-29,
18 random five-letter words averaged **0.28** coverage and 18 random eight-letter
words **0.11**. A bigger ball around nothing is still nothing. Length helps only
when you aim it at a known alias.

## 4. Fill the rest with per-prompt answers

The universal word can miss, and a prompt where every universal candidate was
rejected still needs something. After the universal block, append **about 25
real answers per prompt**, ordered common to obscure. This is what defends the
day's score:

- **Rarity is semantic, not spelling.** `durian` scores 10 -- the answer
  everyone blurts out. `rambutan` and `soursop` score 60, `cupuacu` 85. What
  moves you down a tier is a less familiar *thing*, not a weirder spelling of
  a familiar one. Do not pad with plurals or misspellings: the grader repairs
  them back to the same word and you have burned a request.
- **Obscure but real.** An answer the grader rejects scores 0, and a list of
  nothing but exotica can come back entirely rejected.
- **Mind the prompt's own fence.** Several prompts carry a qualifier --
  "live-action", "1,000+ IMDb votes", "released in the 2010s". An answer that
  breaks it is rejected however rare it is.

Together that is ~84 + ~175 = ~259 requests. If you have to cut, cut the
universal family first: a thin floor costs real points on every prompt, while a
thin universal family only costs you the chance of beating today's champion.

### Bank the best word before you keep looking

**Publish as soon as you have a word that beats what is live, then keep hunting.**
Probe is not the last step of the day, it is a save point you can repeat. On
2026-11-28 a word worth 400 with four Deep Cuts was in hand at 6 PM and the
dive reset at midnight with the morning's 390 and *zero* Deep Cuts still
published, because the whole evening went into looking for a better one. The
search is worth nothing that is not on the page when the day ends.

Re-probing is cheap next to losing the day: write the file, let it publish, and
spend what is left of the budget on top of a day that is already banked.

### A prompt that looks capped is usually a weak list

Before you call a prompt hard, spend one request per word on it. `try PROMPT
w1 w2 ...` grades a word against a single prompt, so forty candidates cost
forty requests instead of 280, and the answer comes back in under a minute.

On 2026-11-28 p1 ("a green fruit or vegetable") had seventeen accepted answers
and not one above Rare, which read exactly like a ceiling. It was not: `luffa`
scored **100**, and twenty-two more answers scored 85. The published day led
with Leek at 60. The prompt was never capped -- the list was thin. Same story
on p3, which went from no Deep Cut at all to thirteen.

Run this screen on any prompt whose best is still Rare before concluding
anything about it, and before deciding a prompt is closed.

### The tiers decay through the day, and that is the whole game

Rarity is scored against the players who have answered **so far today**. At the
reset almost nobody has, so almost everything is a Deep Cut; by evening the
common answers have been submitted thousands of times and have collapsed to
Plankton. The same word, the same prompt, the same day:

| 2026-11-28 | best universal |
| --- | --- |
| 00:14 | `canes` **465 pts, 7/7, five Deep Cuts** |
| 06:15 | `toses` 390, zero Deep Cuts |
| 18:08 | `panes` 235 |

| 2026-11-29 | |
| --- | --- |
| 00:10 | `races` 320 |
| 09:09 | `races` 235 |

Nothing about the grader changed. An earlier version of this file, and of
krillion-seeds.txt, explained the 11-28 collapse as the repair "tightening" and
told you to change the shape of your candidates. That was wrong and is
withdrawn: a fourteen-minute-old board gives five Deep Cuts to an ordinary word.

**So the search budget belongs in the 00:05 run and nowhere else.** A sweep that
starts in the afternoon is grading a board whose Deep Cuts are already gone --
11,700 requests were spent that way on 2026-11-28 and the word it was looking
for, `canes`, had been worth 465 at midnight and 85 by the time it was graded.

- **00:05 slot:** this is the only slot that can find a six-Deep-Cut word. Spend
  the universal budget here, immediately, before anything else.
- **Later slots:** re-grade and bank only. Do not hunt. A later slot cannot beat
  what midnight found, and the requests are better kept.
- **Per-prompt answers are the exception.** Genuinely obscure answers stay rare
  all day -- the 2026-11-29 floor was all seven prompts at Deep Cut probed at
  15:23. If you are running late, build the floor and skip the universal.

Judge a word by what it was worth when it was found, and re-grade before
publishing so the page tells a player what they would score now.

### The one ranking that works: the day's answer web

`scripts/krillion-lab.mjs` replays graded inputs offline and scores a ranking
rule against a random draw from the same pool. Twelve rules were tried. One
generalises, the `web` ensemble: a candidate scores by how many prompts hold an
accepted answer with a token it can reach -- short tokens and nicknames within
two edits, any token within two edits, and a length between four and six.

Mean coverage of its top twenty, against the control's 95th percentile:

| | 2026-11-27 | 2026-11-28 | 2026-11-29 |
| --- | --- | --- | --- |
| `web` | **4.13** | **1.68** | **1.40** |
| random control | 3.05 | 1.40 | 1.20 |

Then tested live and out of sample on 2026-11-29: twenty `web` picks against
twenty randomly drawn five-letter words, interleaved so the day's decay hit both
equally. Mean coverage **1.45 against 0.45**, eighteen of twenty covering at
least one prompt against eight of twenty, **permutation p = 0.00008**.

**Score coverage, not Deep Cuts.** Ranking on Deep Cuts fails on any day that is
not fresh, because Deep Cuts are coverage multiplied by how new the board is.
Coverage is the stable thing to hunt, and the reset converts it.

So the order of the night is:

1. **Probe the per-prompt lists first.** This banks the floor *and* builds the
   answer web that everything below is ranked against. There is no ranking
   before a probe.
2. **`node scripts/krillion-lab.mjs rank POOL.txt --top 60`**, where POOL is
   five-letter dictionary words plus CVCVs stems. Take what it gives you.
3. **Probe those as universals**, in all seven lists, spelled identically.
4. Publish, then re-grade later slots without hunting.

**Keep the pool five letters.** The bench validates a *ranking over a plausible
pool*, not a *generator over open string space*. Pointed at 38,765 arbitrary
strings it degenerated instantly -- 38,046 of them "reached the web", and the
top picks were three-letter fragments like `boa` and `aer`, which sit within two
edits of nearly any token. The corpus holds six three-letter words, so the bench
was blind to it. The edit budget is now a share of word length as well as an
absolute, and the fix cost `nicknameWeb`, `overlapWeb2` and `shortToken` their
individual generality -- only the ensemble survived re-validation. Re-run `eval`
after touching any of this, and read `picks seen` before believing a row.

### Walking uphill: `climb`

Ranking picks a starting point. It does not improve one. `climb` does:

```
node scripts/krillion.mjs climb WORD --budget 4000
```

It grades WORD on all seven, then tries one-edit neighbours, grading each
**only on the prompts WORD misses**. A neighbour that gains none of them cannot
beat WORD on coverage, so it costs two or three requests instead of seven. A
neighbour that gains one is then graded on all seven and adopted only if total
coverage went up (points break a tie). It stops at 7/7, at the budget, or when
no neighbour improves.

Why this is allowed to work, measured on the day files: **a one-edit move keeps
72% of a word's hits**, where two random words of the same day share 16-41% of
theirs, and the neighbour gains a prompt often enough to walk. The landscape is
smooth; nothing else in this routine walks it.

**An exact hit survives a move; a repaired hit does not.** This is the measured
reason the walk stalls. Climbing from `boden` (4/7) tried its whole
neighbourhood in 928 requests: thirteen neighbours gained a prompt and every
single one lost more. `p4:Boden` -- the one prompt where `boden` **is** the
alias, distance zero -- survived all thirteen moves. `Testicle`, `Lake
Constance` and `Robert Borden`, all reached by a one-edit repair, broke the
moment the word moved again, because a repair is already spending the whole
budget. A word whose hits are repairs sits on a peak one step wide.

**So climb only from a word that is EXACTLY an alias in several prompts**, which
is what the `(N exact)` column in `intersect --generate` reports. Otherwise the
walk cannot go anywhere and the requests are wasted.

**Climbing is the weakest tool here; spend the budget on breadth instead.** Two
climbs on 2026-11-29 cost 1,828 requests between them and improved nothing:
`burton` (3/7) found one neighbour in 900, and `boden` (4/7) exhausted its
neighbourhood for nothing. The same 1,828 requests would have screened about
600 generated candidates at a three-prompt gate. **Generate widely, screen
widely, and climb only when a word with several exact hits is already in hand.**

### `intersect` is the ranking that works -- validated live, 2026-11-29

Eighteen `intersect` picks were graded across all seven prompts and compared
with eighteen random five-letter words from the same pool:

| | mean coverage | reached at least one prompt |
|---|---|---|
| **`intersect` picks** | **2.06** | **17/18** |
| random five-letter words | 0.28 | 4/18 |

**Permutation p < 0.000005** over 200,000 shuffles. Coverage was the measure
because coverage does not decay, so the two arms are comparable although they
were graded hours apart. Dropping the one pick whose answer had already been
seen in the day file leaves the mean at 2.00.

It was graded on a **closed evening board** and still produced `curine` at
**100 -- One in a Krillion** (Urine), `boden` at 4/7 and 240 points, and
`mongo`, `borne` and `matrix` at 3/7.

This beats `web` (1.40 on the same day) and `bridge` (1.25) by a wide margin,
and unlike either of them it needs no probe first -- the vocabulary is the input.

**Write the vocabulary from OBSCURE names, not from answers a player would
give.** That is not a style note, it is the mechanism: a five-letter candidate
gets exactly one edit, so the only aliases it can reach are immediate
neighbours. Seed the list with obscure names and the common answers are simply
out of range, which is how one word lands on seven Deep Cuts instead of seven
Planktons.

### The night's order

1. **Probe the per-prompt lists.** Banks the floor, gets every prompt its own
   Deep Cut, and produces the hit sets everything below is ranked against.
   There is no ranking before a probe.
2. **Write `vocab.json`, then run `intersect` twice** -- once with `--generate`
   and once over `scripts/krillion-pool.txt`. 150+ obscure single-token aliases
   per prompt; this is where a word nothing has tested comes from, and it costs
   no requests. **The vocabulary is now the bottleneck: a prompt that comes back
   empty usually means you did not think of its aliases.**
3. **`node scripts/krillion-lab.mjs rank scripts/krillion-pool.txt --strategy bridge --top 20`**
   `krillion-pool.txt` is committed because the Pi has no `/usr/share/dict/words`.
   `bridge` asks which candidates could share an alias with a word already known
   to score, using the measured edit budget -- it is the only ranking built on
   the real mechanism rather than on a guess about it.
4. **Screen the candidates widely with `hunt --words --gate-named`**, not deeply,
   in the order `intersect` printed them -- most prompts reached first.

   **The real limit is the clock, not the request ceiling.** `krillion-daily.sh`
   kills the run at `MAX_SECONDS=3600` and the prober sleeps `GAP_MS=700`
   between requests, so the whole night is about **4,000 requests**, of which
   the per-prompt probe takes ~300. That leaves roughly **3,500 for screening,
   or about 1,100 candidates at a three-prompt gate** -- not the 11,000 the
   daily ceiling would allow. Budget against the hour.

   And every minute spent searching costs tier: the universal is graded at the
   moment you find it, and the board is decaying the whole time. A good word at
   00:30 beats a better one at 01:30.
5. **`climb` only if the best word has several `exact` hits**, and only with
   what is left. It is the weakest tool here -- see above.
6. **Publish, then re-grade later slots without hunting.**

**Every candidate from step 2 onward must be five letters or more.** Four letters
earn no edit, so a four-letter word can only score by being an alias exactly, and
it wastes seven requests proving it. The pool file still holds four-letter words
because they are useful *vocabulary* -- a five-letter candidate reaches them --
but never probe one as a universal.

**Budget the night, do not drain it.** The grader stops answering somewhere
around 11,000-12,000 requests in a day. Step 1 costs about 300, steps 4 and 5
are where the rest goes, and `climb` will spend whatever `--budget` you give it.
A climb from 3/7 is poor value: on 2026-11-29 it spent 900 requests on `burton`
and found one neighbour, which traded two prompts for one and was rejected.
Climb from the best start you have, not the first one.

### Check whether a bridge can exist before hunting one

Before spending anything on a universal, tokenise the Deep Cut answers you
already have and count the tokens appearing in more than one prompt's set. On
2026-11-29 exactly one did (`sea`), because the day's domains were reptiles,
film series, donatable organs, clothing shops, international waters, gadgets and
banknote people -- nothing is a species and a shop and a lake at once.

A day with no overlapping tokens cannot produce a six-prompt word no matter how
many candidates you grade. Say so and keep the budget.

### Do not trust a shape strategy that has not beaten a random control

`node scripts/krillion-lab.mjs eval` ranks every strategy against a random draw
from the same pool. On 2026-11-28 **every** shape rule -- CVCVs, -es, -os, five
letters -- came out no better than random, and so did the obvious smart one,
"near a known Deep Cut answer". The 11-27 numbers that looked like proof of a
shape were the grader being loose, not the shape being right.

The bench is also where the strategy bug was found: with 0/1 scores, hundreds of
words tie, and sorting a best-first corpus made every rule look like it beat the
control. Ties are broken at random now. Re-run `eval` before believing any new
rule, and read `picks seen` -- a rule judged on four words has not been tested.

### Sweep both shapes; the one that pays changes daily

Every universal that has ever scored is **CVCVs** -- consonant, vowel,
consonant, vowel, s. The second vowel is the part that moves:

- 2026-11-27: the `-os` family won. `bonos` 455, `sonos`, `ronos`, `donos`.
- 2026-11-28: the `-es` family won. `pikes` 400 with four Deep Cuts, `maces`
  385 at 7/7, `doces` 340. A 5,291-word `-os` sweep that day topped out at
  `babas` 375 -- it lost.

So do not read one day's winning family as the answer. Build the grid across
both and let the grader choose. `--gate-named` screens a list you wrote at two
requests for a word that reaches nothing, which is what makes a few thousand
candidates affordable at all.

## 5. Probe and publish

    node scripts/krillion.mjs probe krillion-today.json

It grades every candidate one at a time with a gap between them, records the
`input` alongside the repaired answer, picks the day's best universal word,
writes `docs/krillion/days/$TODAY.json` and rebuilds `docs/krillion/index.json`.
It stops without writing anything if krillion.io starts refusing requests --
that is not a failure to work around, so do not retry it in a loop or lower
the gap.

**There is a daily ceiling of roughly 11,000-12,000 requests.** Measured on
2026-11-28: the grader stopped answering 5,245 requests into a sweep that
followed a 6,434-request one. Spend the budget like it runs out, because it
does, and bank a publishable day well before you reach it.

Then check it:

    node scripts/krillion.mjs check

Do not run git. The runner commits and pushes.

## 6. Report

Lead with **the one word**: the `universal` block in the day file -- the input
to type, `covered` out of seven, `deepcuts`, the total, and what it repaired to
on each prompt. Then the per-prompt winners as the fallback.

Say what the word is worth **as measured in that run**, and nothing about what
it was worth yesterday: yesterday's grader may not be today's.

**Say in the first line whether `clearsBar` is true** -- that is, whether the
one word made 420. If it is false, say which prompt went blank and which
answers came back under Deep Cut; that is what the next day has to fix. Name the seeds you tried for the missing prompt so tomorrow does not
repeat them; tomorrow's prompts are different answer sets, so today's champion
means nothing then, but a seed family that could not reach a drawing-jobs
prompt probably cannot reach the next one either.

---

## Eight letters buy two edits, and the generator was not spending them -- 2026-12-01

`generateCandidates` built its candidates from one-edit balls and then scored
each one by how many of those balls contained it. That is the right budget for
a five-to-seven letter word and the wrong one for everything longer, so every
eight-letter candidate was undercounted. `ashkurak` is one edit from *Ashkurak*
(p2, Arabic thanks, 85) and **two** from *Ashura* (p7, 60); the old count filed
it as a p2 specialist worth 85. At its real budget it is a 145-point bridge,
and it is what took this day past 400.

The fix is in `generateCandidates` and guarded by two selfchecks: a candidate is
now scored with `editBudget(w)`, and the scan stays affordable because every
candidate is one edit from its anchor alias, so anything else it can reach lies
within 1 + 2 = 3 edits of that anchor. Build the near-set once, then the full
scan is a few seconds over 1,900 aliases.

## The anchor split: search for the GAP, not for a better word

The day's pool gave `famas` -- p3:85 Fame, p4:60 Fez, p5:30 Drying, p6:85 Faama,
260 points and four prompts. Three more hunts for "a better universal" would
have been wasted, because what 260 needs is **140 more points from p1, p2 or p7
and nothing anywhere else**. Run the hunt with the gap prompts first and a gate
on them:

    node scripts/krillion.mjs hunt --words pool.txt --gate-named --gate 3 \
      --order p1,p2,p7,p3,p4,p5,p6 --budget 900 > graded.txt
    node scripts/krillion-lab.mjs pairs graded.txt --min 350

`--order` puts the gaps first so a word that cannot help is abandoned after
three requests, and the survivors are still graded on all seven, which is what
`pairs` needs to prove the two words never collide. 108 words cost 564 requests
and produced six disjoint pairs over 350.

**A prompt can be open and still pay nothing.** p1 (a move or pose in
gymnastics, ballet or yoga) accepted everything -- Tendu, Jeté, Entrechat,
Cabriole, Tsukahara, Yurchenko, Garudasana, Crow pose, Plow pose, Easy pose,
Camel pose, Fish pose, Prayer hands -- and paid **60 for every single one**. The
only 85 on it all day was `manna`, which is an actual men's rings skill. A
prompt everybody can answer is a prompt where nobody is rare; do not spend the
budget climbing it, spend it on the prompt whose answers are foreign words.

**A scavenge around a strong seed used to print nothing.** `hunt` only reported
a word that beat the best coverage or points so far, so seeding with a 260-point
word hid every 140-point partner in its family -- the exact thing the pair
needed. It now prints every word that scores. If you read a hunt log from before
2026-12-01 and it looks empty after the seed, that is why.
