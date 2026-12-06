# Chapter 4, lesson 3: Simple and Systematic Random Samples

Source: pages/chapter-04/lesson-03/text.md and page_0011-0017.png (slides 11-17). All seven PNGs exist; opened as pictures: 11 (list of five with icons), 14 (five-digit random number table, 10 x 10), 16 (systematic steps), 17 (figure: 12 people, every 3rd). Slides 12, 13, 15 are text only (read from text.md). Slide 14 is a figure.

## Concepts

1. **Probability (random) sampling has five methods: simple random, systematic ("systemic" on the slide), stratified, cluster, multistage** (p11). Stated. This lesson teaches the first two; lesson four the other three.
2. **Random sampling gives each element an equal probability of getting into the sample** (p12). Stated. True of simple random sampling; see Errata.
3. **It is the recommended method; generalization can be made to the parent population** (p12). Stated.
4. **Simple random sample, step 1: prepare a sampling frame (a list showing all the units)** (p13). Stated.
5. **Step 2: decide the size of the sample** (p13). Stated.
6. **Step 3: select using random number tables or number-generating computer programs** (p13). Stated.
7. **A table of random numbers, five-digit** (p14, figure): 10 x 10 cells of five digits. The slide does not say how to read it; this lesson reads the last two digits across row 1.
8. **Two types: SRSWR (with replacement: the element is returned and can be selected again) and SRSWOR (without replacement: cannot be chosen again)** (p15). Stated.
9. **Systematic: a predetermined system instead of selecting randomly: list of all units (frame), a sampling interval (k), a random start, then every kth item (every 5th, 10th ...)** (p16). Stated.
10. **Systematic is often easier than simple random** (p16). Stated.
11. **Slide 17: population N = 12, sample every 3rd: persons 2, 5, 8, 11** (figure). k = 12/4 = 3 is derived (brief row: k = N/n).

## Vocabulary

- **Probability (random) sampling**: chance, not the researcher, decides who is selected (p11-12).
- **Sampling frame**: a list showing all the units (p13, p16).
- **Random number table**: a table of random digits used to select units (p13-14).
- **SRSWR / SRSWOR**: simple random sampling with / without replacement (p15). Voice says the words, screen shows the letters.
- **Systematic random sample**: random start, then every kth unit (p16).
- **Sampling interval (k)**: the gap between selected units; k = N / n (p16; formula from the brief).
- **Random start**: a random number from 1 to k (p16).
- **N and n**: population size and sample size (p17 shows N = 12).
- **Parent population**: the population the results generalize to (p12).

## Figures

1. **p11, the list of five**: five pill rows with number discs and icons (dice, numbered list, group of people, linked circles, stacked layers). Underlines and highlights are the student's marks.
2. **p14, random number table (five-digit)**: header 1 to 10 across, rows 1 to 10. Row 1: 48291 17036 59372 01864 27653 90421 36187 72504 60938 15427. Row 2: 93015 46728 80273 51906 24871 63590 17204 98631 51426 37095. The kit/page reads all 100 cells; they are in code (see Numbers). Row 3 starts 68824 27109 04657 39281 76043 11536 82907 50463 91728 26391.
3. **p17**: population (N = 12) twelve person tokens numbered 1 to 12 in colours; arrows from 2, 5, 8, 11 down to a sample strip; label "Sample (every 3rd)".

## Numbers

Computed in code (scratch `n.py`); full table is the slide's 10 x 10 grid, transcribed in the page from slide 14 (the kit worker must copy it exactly: 100 five-digit strings, row by row as listed in Figures and below).

Rows 4-10 (verbatim): R4 07584 63819 41926 80215 34670 29185 05744 71062 93608 18475; R5 52860 91734 20658 86379 47921 01697 73504 62815 39072 84526; R6 19348 60725 98401 17263 45039 78126 03698 59240 86417 25903; R7 71402 38671 02956 80314 62159 94730 16827 40596 78251 31608; R8 09537 54028 76319 28176 90465 13702 62584 39016 85724 69143; R9 62475 80239 41607 95820 37068 28491 10635 74927 50318 92746; R10 38901 67254 14893 50761 93627 21054 68439 72598 06241 47930.

- **Frame N = 100, n = 10 patients, last two digits, 00 = patient 100, skip repeats, read row 1 across then row 2**: the first five cells give 91, 36, 72, 64, 53 (cells 48291, 17036, 59372, 01864, 27653). No repeats among them. Continuing (code): cell 6 90421 -> 21, 7 36187 -> 87, 8 72504 -> 4, 9 60938 -> 38, 10 15427 -> 27. First ten: **91, 36, 72, 64, 53, 21, 87, 4, 38, 27** (no repeats). The lesson shows five in the voice, ten on screen.
- **With / without replacement demo, five patients A-E = 1-5, last digit of each cell, ignore 0 and 6-9**: digits from row 1 across: 1, (6 skip), 2, 4, 3, 1 -> draws 1, 2, 4, 3, 1: with replacement patient 1 comes up twice (five draws, four different patients); without replacement the second 1 is skipped and the next valid digit is taken (cell 7 36187 -> 7 skip, 8 72504 -> 4 already, 9 60938 -> 8 skip, 10 15427 -> 7 skip, row 2: 93015 -> 5): without replacement 1, 2, 4, 3, 5.
- **Systematic, N = 100, n = 10: k = 100 / 10 = 10, random start 7: 7, 17, 27, 37, 47, 57, 67, 77, 87, 97.**
- **Slide 17: N = 12, n = 4, k = 12 / 4 = 3, random start 2: 2, 5, 8, 11.**
- **Q2: N = 200, n = 20: k = 10.**
- **Practice blanks: N = 600, n = 50: k = 12.**

## Questions

The lecture has no question slides in this section; the questions below are our own, from the slides' content.

## Possible problems

- **"Systemic" random sample** (p11, p16 text): the slide-17 title and the method's name are "systematic". The text layer's "Systemic" is a typo.
- **"Gives each element an equal probability"** (p12): exactly true for simple random sampling; in systematic sampling each element's chance is 1/k, but not every group of n elements is possible. Loose, not wrong.
- **"Instead of selecting randomly, a predetermined system may be used"** (p16): the start is random; only after that is the rule fixed.
- **Slide 14's table** is given with no instruction for reading it; the slide's source of the digits is not stated. Taken as the lecture's table of random numbers.
- **Systematic sampling and periodic lists** are not on the slides (our aside).
- Slide 15's "4-" continues the numbering of the three steps on slide 13: it is the fourth point, a list of two types.

## Errata

1. "Systemic" -> **systematic**: written systematic everywhere; the closing line `w4` says the lecture's list spells it "systemic" but the method is systematic.
2. "Each element equal probability" is said for **simple** random sampling only (`equal` beat says "in a simple random sample"); systematic is not claimed to be equal-probability in this lesson.
3. "Instead of selecting randomly" is not repeated; the voice says "a predetermined system" (the slide's words) and the random start is shown as the one random step (`sysex`: "we needed only one random choice").
4. How to read the table (last two digits, across row 1, skip repeats, 00 = 100) is our illustration; the voice says "we read the last two digits".
5. k = N/n is from the brief, shown as the way to find k.
6. "In medical studies we nearly always sample without replacement" is an aside (standard practice), not on the slide.
7. The pattern caution (every tenth patient always a Monday admission) is our aside, introduced with "A caution beyond the slide".

## Plan

Taught, in order: (1) backdrop, a hospital register of one hundred patient files in a cabinet, pushing in to the population field (chapter-4 thread), the sampling tree with the probability branch lit; (2) the five probability methods (two lit: simple, systematic), random sampling gives every element an equal chance and allows generalizing; (3) simple random: frame, size, random numbers; (4) the random number table: last two digits, row 1 across, 91, 36, 72, 64, 53 fly to sampled tokens; (5) with / without replacement (SRSWR / SRSWOR) with a five-file draw; q1; (6) systematic: frame, k = N/n, random start, every kth on a 100-file strip, 7, 17 ... 97; (7) slide 17's twelve people, every 3rd: 2, 5, 8, 11; (8) easier than simple random, one random number, the price, periodicity caution; q2; (9) wrap with both procedures side by side; 7 practice questions.
Added for length: the table walk-through, the replacement demo, the 100-file strip, the caution. Dropped (neighbours cover): stratified, cluster, multistage (lesson four); the non-probability branch (lesson two).
Thread (chapter 4, the population field and the sampling tree): opens on the field of 100 faint tokens with the sampling tree beside it; the probability branch lights with simple and systematic marked; sampled tokens go gold with a soft glow; the sampling frame is a dashed cream list.
Pacing: 291.8 s total clip time (23.8 + 34.4 + 25.5 + 36.0 + 31.4 + 34.7 + 20.7 + 31.9 + 26.3 voice in 9 narrated beats = 264.7 s; plus q1 9.0, q2 8.7, final1 5.4, finish 3.9) plus 2 checks and 7 practice questions.
Order: intro, five, srs, table, wr, q1, sys, sysex, easy, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (23.8 s) | Backdrop: a clinic filing cabinet with a register of 100 patient files; title card top right. | `ward`: cabinet and register slide in. `field`: camera pushes in to the population field of 100 faint person tokens in a 10 x 10 grid. `tree`: the sampling tree appears at the right, non-probability branch dimmed, probability branch lights. | cabinet, field, tree | filing-cabinet backdrop (page-local); field and tree (kit) |
| `five` (34.4 s) | The tree's probability branch fans into five leaves: simple, systematic, stratified, cluster, multistage, with the slide's icons (dice, numbered list, group, linked circles, stack). | `list`: five leaves appear in order. `two`: simple and systematic stay lit, the other three dim. `equal`: on the field, a hand-free "draw" lights 100 tokens at the same brightness, label "equal chance"; one token pulses. `gen`: a few gold tokens move to a small sample box, an arrow from the box back to the whole field, label "generalize". | leaves, then the field | five-leaf branch; equal-chance glow; sample-to-population arrow |
| `srs` (25.5 s) | A dashed cream list (the sampling frame) of 100 numbered files beside the field; three step cards 1-2-3 at the right. | `frame`: dashed frame list appears (numbers 1 to 100 as a thin column or grid), step 1 lit. `size`: "n = 10" badge, step 2 lit. `pick`: step 3 lit, a small dice icon and a table icon appear; a gold ring wanders over the frame and settles on nothing in particular (no picks yet). | the three steps | frame list; step cards |
| `table` (36.0 s) | The slide's random number table (10 x 10 cells of five digits) fills the stage left; the frame grid at right (1 to 100). | `tbl`: table fades in. `digits`: in each cell the last two digits are drawn bold gold. `read`: a gold reading arrow starts at cell (1,1) and runs across row 1. `m1` to `m5`: cells 1 to 5 each pulse in turn; their last two digits (91, 36, 72, 64, 53) fly to the frame and the same-numbered file/token goes gold. `five`: the five gold tokens pulse with a "5 sampled" label. `skip`: a cell ending 00 shows "= 100" and a cell with a repeat shows a cross, "skip"; the reading arrow continues and a counter shows the sample filling to 10 (91, 36, 72, 64, 53, 21, 87, 4, 38, 27). | the reading arrow and the flying numbers | random number table (kit); reading arrow; fly-to-frame |
| `wr` (31.4 s) | Five patient tokens A-E (numbered 1 to 5) in a jar on the left; a sample strip with five empty slots; two labelled variants side by side. | `jar`: jar and five tokens appear. `wr`: left variant titled "SRSWR, with replacement": a token is drawn, goes to the strip, comes back to the jar. `wor`: right variant "SRSWOR, without replacement": a token is drawn and stays out, the jar shrinks. `demo`: five draws 1, 2, 4, 3, 1: left strip shows 1, 2, 4, 3, 1 with patient 1 twice (red ring on the repeat); right strip shows 1, 2, 4, 3, 5 with no repeat. `real`: a tick on the right variant, "usual in medicine". | the two strips | jar of tokens; two strips; repeat ring |
| `q1` | Side-card quick check over the left variant, frozen after `demo`. | none | card | none |
| `sys` (34.7 s) | A strip of 100 file tokens in ten rows of ten (or one long strip); three step cards 1-2-3. | `sys`: strip appears, title "predetermined system". `s1`: frame lit, step 1. `s2`: "k = N / n = 100 / 10 = 10", step 2, a bracket marks ten tokens. `s3`: "random start" dice lands on 7 (the 7th token glows), then a gold hop every 10: 7, 17 ... 97, ten gold tokens; the final count "n = 10" shows. | the hops | 100-token strip with hopping gold marker |
| `sysex` (20.7 s) | The slide 17 picture, redrawn: twelve person tokens numbered 1 to 12 in a row (kit colours), a sample strip underneath. | `pop`: twelve tokens appear, label "Population (N = 12)". `k`: "12 / 4 = 3" and three-token brackets over the row. `start`: token 2 pulses, "random start". `hop`: arrows drop from 2, 5, 8, 11 to the sample strip one by one. `done`: sample strip labelled "Sample (every 3rd)", four gold tokens, "one random choice". | arrows, then the sample strip | twelve-person row with arrows (page-local or kit) |
| `easy` (31.9 s) | Side by side: simple random (a table icon, many numbers) and systematic (one number, then hops). Then a list strip with a red repeating pattern. | `easy`: two panels, the left busy, the right sparse, a tick "easier". `cmp`: the start token (2) glows, all gold hops lock to it, label "one start fixes the sample". `watch`: a list with a Monday icon every tenth token (red); the gold hops with k = 10 all land on Mondays; label "pattern + k = bias" (a caution, not on the slide). `both`: both panels get a frame badge and a chance badge, an arrow to "generalize". | the two panels, then the red pattern | caution strip with Monday icons |
| `q2` | Side-card quick check over a 200-file frame and a "k = ?" placeholder. | none | card | none |
| `wrap` (26.3 s) | The sampling tree again, the two methods lit, with their cards beside it. | `w1`: both leaves lit, "chance" and "generalize" tags. `w2`: simple random card: frame, size, random numbers, with / without replacement. `w3`: systematic card: frame, k = N / n, random start, every kth. `w4`: the leaf label "systemic" is struck through and corrected to "systematic". | the cards | none |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: cabinet (wide) -> field; stays on the field and tree for `five`; push to frame and table; jar; strip; twelve-person row; back to the tree.

## Storyboard

1. `intro` mid: the clinic cabinet, left; a hundred faint tokens in a grid right; a title card above. Probability branch of the tree glows teal.
2. `table` at `m3`: table left with three cells gold (91, 36, 72 in their last two digits), the arrow on cell 4; right grid shows tokens 91, 36, 72 gold.
3. `wr` at `demo`: two strips, left 1 2 4 3 1 with a red ring on the second 1, right 1 2 4 3 5.
4. `sysex` at `done`: twelve tokens, 2 5 8 11 gold with arrows down to the sample strip labelled "Sample (every 3rd)".

## Questions

Quick checks (side cards):
- `q1` id `c-wr`, `choice`: "A researcher draws a file by random number, records it, puts it back, and draws again. Which method is this?" Right: simple random sampling with replacement. Wrong: simple random sampling without replacement (the file is returned); systematic sampling (no interval k is used); a census (not all files are studied). Hint: was the file returned?
- `q2` id `c-k`, `choice`: "A frame lists 200 patients; the researcher wants 20 by systematic sampling. What is k?" Options: 5, 10, 20, 180. Right: 10 (200 / 20). Wrong: 20 is the sample size; 5 is not 200 / 20; 180 is 200 minus 20. Hint: divide N by n.

Practice (`final1`, 7 questions):
1. `p-prob` `choice`: "Which of these is NOT a probability (random) sampling method?" Options: simple random, systematic, snowball, cluster. Right: snowball (non-probability). Wrong: the others are on the lecture's list of five. Picture: the sampling tree with the four options highlighted.
2. `p-equal` `choice`: "In a simple random sample, each element of the population has ..." Options: an equal chance of selection; a chance that depends on the researcher's judgement; a chance only if it volunteers; no chance if it is far from the researcher. Right: an equal chance. Picture: the field with every token equally lit.
3. `p-steps` `grid` (Simple random / Systematic, `multi: false`): "Which method?" Rows: random number table (simple), sampling interval k (systematic), random start then every kth (systematic), computer-generated random numbers (simple). Why lines: "numbers pick", "N over n", "one start", "no interval". Picture: the two cards side by side.
4. `p-wor` `choice`: "Each chosen file is set aside and cannot be chosen again. Which type?" Right: simple random sampling without replacement (SRSWOR). Wrong: with replacement (the file would go back); systematic (rule, not draw); a census. Picture: the jar with tokens set aside.
5. `p-k` `blanks` (numbers only): "A frame has 600 patients and the sample is 50. The sampling interval k is ..." Answer 12 (600 / 50). Picture: a 600-file strip with brackets.
6. `p-seq` `choice`: "N = 12, n = 4, so k = 3. The random start is 1. Which patients are in the systematic sample?" Options: 1, 4, 7, 10; 1, 2, 3, 4; 3, 6, 9, 12; 1, 5, 9, 13. Right: 1, 4, 7, 10. Wrong: 1, 2, 3, 4 (the first four, not an interval); 3, 6, 9, 12 (that is start 3); 1, 5, 9, 13 (interval 4 and a patient that does not exist). Picture: twelve tokens in a row.
7. `p-why` `choice`: "Why is random sampling the recommended method?" Right: results can be generalized to the parent population. Wrong: it needs no sampling frame (it does); it makes the sample identical to the population (it does not); it is always the cheapest (not the reason). Picture: sample box with an arrow to the whole field.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 with replacement, q2 10, p-prob snowball, p-equal equal chance, p-steps S/Sys/Sys/S, p-wor without replacement, p-k 12, p-seq 1 4 7 10, p-why generalized.
Practice grids kept at 4 short rows; why lines are two or three words.

## Kit requests

Shared (`stats.js`):
- `populationField({n, cols, x, y})`: grid of faceless person tokens (the chapter-4 thread), states faint / lit / sampled (gold with glow), `.sample(indices)`, `.lit(i, b)` as a pure function of the index set.
- `samplingTree`: probability (simple, systematic, stratified, cluster, multistage) / non-probability (judgement, quota, convenience, snowball) tree; `.lit(name, state)`, `.strike(name)`.
- `randomTable(rows)`: the 10 x 10 five-digit table (cell strings supplied), `.digits(p)` (last two digits bold), `.cell(r, c, state)`, `.reader(t)` a reading arrow along row 1; pure of t.
- `sampleStrip({slots})`: strip of slots that tokens fly into; `.fill(list, p)`.
- `stepCards(steps)`: numbered 1-2-3 cards with `.lit(i)`.
- `jarOfTokens({n, labels})` with `.draw(i, replace, p)`.
- `hopStrip({n, k, start})`: a strip of N tokens with a gold hop marker, `.hop(p)`.
- `frameList({n})`: dashed cream sampling frame list/grid.

Page-local: clinic filing cabinet, the Monday-pattern caution strip, the twelve-person slide 17 row if not in the kit.
