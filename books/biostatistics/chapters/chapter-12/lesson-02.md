# Chapter 12, lesson 2: Confounding and Its Control

Source: pages/chapter-12/lesson-02/text.md and page_0007.png, page_0008.png, page_0009.png (slides 7-9). All three PNGs opened. Slide 7 is the definition plus two diagrams (text-layer has the definition only). Slide 8 is two stock pictures (a "Confounding Variables" clip-art of people and arrows; a "Bias, Confounding and Interaction" balance scale and person network): decoration, not used. Slide 9 is text (four control methods). Voice: 279 s over 15 clips (11 narrated beats 261 s + 2 checks + final1 + finish).

## Concepts

1. **Confounding asks: is an extraneous factor blurring the effect?** (p7). Stated. Easy.
2. **A confounder is (a) associated with the exposure, (b) affects the outcome, (c) not an intermediate link in the chain of causation** (p7). Stated; the second and first underlined, the third in red italics. Medium: (c) is the usual slip.
3. **Example 1 (p7 diagram): oral contraceptive -> myocardial infarction (solid arrow); smoking sits below with a solid arrow up and a dashed arrow into the infarction box** = confounder. Stated.
4. **Example 2: IUD insertion -> salpingitis; STDs below, same pattern.** Stated.
5. **Control methods (p9): restriction (exclusion or specification: enrol with restricted criteria, e.g. non-smokers); matching (pair matching: for every smoking case a smoking control); stratification (after the study, stratify by levels of the confounder); statistical methods (logistic regression, proportional hazards regression, others).** Stated. Medium.
6. Design stage = restriction, matching (and randomisation, aside); analysis stage = stratification, statistical methods. Derived (the lecture says only that stratification is after the study).
7. Randomisation controls confounding at design stage (aside, not on the slides).

## Vocabulary

Confounding, confounder (confounding variable, extraneous factor), exposure, outcome, intermediate link (mediator), chain of causation, restriction, matching (pair matching), stratification, stratum, logistic regression, proportional hazards regression, crude vs stratum-specific, risk ratio, randomisation, oral contraceptive, myocardial infarction, intrauterine device (IUD), salpingitis, sexually transmitted diseases (STDs).

## Figures

- p7 diagram (redraw): top row grey box "Oral contraceptive" -> thick arrow -> cyan box "Myocardial infarction"; amber box "Smoking" below the arrow's middle with a solid arrow up and a dashed arrow bending into the infarction box. Bottom row: "IUD insertion" -> "Salpingitis", amber "STDs" below the same way.
- p8: two stock pictures, not used. The balance scale may be echoed by the bias tree thread only.

## Numbers (all computed in code, hypothetical illustration, say "suppose")

2,000 women: 1,000 pill users (600 smokers, 400 non-smokers), 1,000 non-users (200 smokers, 800 non-smokers). Risk of MI: smokers 10 %, non-smokers 2 %, whatever the pill (true effect none).
- Pill users: 600 x 0.10 + 400 x 0.02 = 60 + 8 = **68** (6.8 %). Non-users: 200 x 0.10 + 800 x 0.02 = 20 + 16 = **36** (3.6 %). Crude RR = 6.8 / 3.6 = **1.89 (1.9)**.
- Smokers: 60/600 = 10 % vs 20/200 = 10 %, RR **1.0**. Non-smokers: 8/400 = 2 % vs 16/800 = 2 %, RR **1.0**.
- Share of smokers: 60 % of pill users, 20 % of non-users. The builder recomputes all of these in the page with the same formulas (draw token counts from them).

## Questions

Quick checks (side cards):
- `q1` id `c-role`, `choice`: "A study links an IUD to salpingitis. Sexually transmitted disease is linked to both. What role does the disease play?" Right: confounder. Wrong: intermediate link (it is not between IUD and infection in the chain; it is a separate cause); the outcome (that is salpingitis); the exposure (that is the IUD). Picture: the p7 IUD diagram frozen.
- `q2` id `c-strat`, `choice`: "The study has ended. The team analyses smokers and non-smokers separately. Which control method?" Right: stratification. Wrong: restriction (done at enrolment); matching (done when picking controls); randomisation (assigns exposure before the study).

Practice (`final1`, 7 questions, a picture each):
1. `p-def` `choice`: "Which describes a confounder?" Right: linked to the exposure and affects the outcome, and not an intermediate link. Wrong: lies on the causal path between exposure and outcome (that is an intermediate link); a measurement error in the outcome (information bias); a group chosen unlike the others (selection bias). Picture: the triangle.
2. `p-chain` `choice`: "Oral contraceptives raise blood pressure, and high blood pressure causes myocardial infarction. Is blood pressure a confounder?" Right: No, it is an intermediate link. Wrong: Yes, it affects the outcome (but it is on the causal path); Yes, it is linked to the exposure (same); only in smokers (irrelevant). Picture: exposure -> BP -> outcome.
3. `p-grid` `grid` (Design stage / Analysis stage, `multi: false`): "When is each method applied?" Rows: restriction (design), matching (design), stratification (analysis), logistic regression (analysis). Why lines: "at enrolment", "choose controls", "after the study", "adjusts". Picture: a timeline with design and analysis halves.
4. `p-match` `choice`: "For every case who smokes, the team finds a control who smokes. What is this?" Right: pair matching. Wrong: restriction (it would exclude smokers); stratification (it splits results); a simple random sample (chance, not rule). Picture: paired tokens.
5. `p-rest` `choice`: "Enrolling only non-smokers to remove smoking's blur is called?" Right: restriction. Wrong: matching; stratification; logistic regression. Picture: a gate letting only non-smoker tokens through. (Cost: results apply only to non-smokers.)
6. `p-crude` `blanks` (number): "Pill users: 68 heart attacks in 1,000 women; non-users: 36 in 1,000. Crude risk ratio (one decimal)?" Answer 1.9 (computed). Picture: two bars 6.8 % and 3.6 %.
7. `p-ratio` `blanks` (number): "Now split by smoking. Among smokers the risk is 10 % in both groups. What is the risk ratio in this stratum?" Answer 1 (also accept 1.0). Picture: the smokers' stratum with equal bars. Why: the confounder explained all the difference.

Answer key (builder fixes after shuffling): q1 confounder, q2 stratification, p-def linked/not intermediate, p-chain no, p-grid D/D/A/A, p-match pair matching, p-rest restriction, p-crude 1.9, p-ratio 1.

## Possible problems

- Slide 9's heading "Methods of Confounding Control" and "A wise pair matching" are typos for pair matching ("pairwise"). Cosmetic.
- Slide 7 does not say the confounder must be a cause of the outcome independent of the exposure; "affects the outcome" is taught as the lecture says. The dashed arrow shows this.
- Slide 7's solid arrows from smoking up are drawn into the exposure-outcome arrow, unclear what they link. Redrawn as the triangle (smoking linked to the exposure, affecting the outcome).
- The slides' IUD-STDs example is textbook but the direction (STDs -> IUD insertion) is loose; taught as "linked to".
- Slide 8 stock pictures: decoration, not source. Slide 9 stratification "used after completion of the study": true; restriction and matching are design-stage: derived by us. Matching in cohort studies is less common; not needed.
- Interaction (p8 stock picture title "Bias, Confounding and Interaction") is not taught on any slide: not covered.
- No question slides in this lecture's rows (slides 15-19 belong to lesson 3).

## Errata

1. Pair matching typo: voice says "pair matching".
2. "Exclusion or specification" under restriction: voice says "enrol only people who are the same on the confounder" and gives the lecture's non-smokers example; screen keeps the slide's wording as a small caption.
3. Randomisation: spoken and drawn as "not on the slide" aside (dashed chip), stated as design-stage control.
4. Design vs analysis grouping: derived, shown as two bracket groups, not attributed to the slide.
5. The worked numbers are hypothetical and labelled "suppose" / "illustration" on screen; they are not the lecture's.
6. The unclear p7 arrows redrawn as the chapter-3 triangle plus the slide's two examples.

## Plan

Taught, in order: (1) backdrop ward with a clipboard, push to the bias tree (chapter 12 thread) with selection and information branches dimmed and done, confounding lit; (2) definition: question headline, three feature chips (linked to exposure, affects outcome, NOT on the path) tied to the triangle; (3) the slide's two examples redrawn (pill, MI, smoking; IUD, salpingitis, STDs) with the dashed leak; (4) mediator vs confounder (blood pressure on the road); quick check q1; (5) worked demo: 2,000 person tokens, smokers marked, crude bars 6.8 % and 3.6 %, RR 1.9, "false signal"; (6) the four methods on a design | analysis timeline; restriction (gate); matching (pairs); stratification (split the demo, both strata RR 1, the blur disappears); statistical methods and the randomisation aside; quick check q2; (7) wrap, with the thread filled; 7 practice questions.
Added for length: the mediator contrast, the worked demo with numbers, the gate and pair pictures, the stratification replay of the demo. Dropped (neighbours): Hill's criteria and causal types (lesson three), bias types (lesson one), interaction.
Opening backdrop and camera: wide ward with a clipboard, push to the bias tree; push into the triangle for `def`; slide-7 diagram for `ex`; push into the person-token field for `demo`; pull back to a timeline for `ctrl`.
Thread (chapter 12, the bias tree): opens with the tree, confounding lit, selection and information filled (ticks); the wrap fills confounding with its four methods, and the three association types (spurious, indirect, real) stay dim for lesson three. Indirect (confounding) branch hint is not shown.
Pacing: 279 s of voice (15 clips) plus 2 checks and 7 practice questions.
Order: intro, def, ex, mid, q1, demo, ctrl, rest, match, strat, stat, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (22 s) | Backdrop: hospital ward, beds, a clipboard on a stand with a pill bottle icon and a heart-attack tick chart. Title card. | `ward`: ward slides in, the clipboard pulses. `tree`: camera pushes to the bias tree (bias -> selection / information / confounding); selection and information show ticks, dimmed. `branch`: the confounding branch lights amber and pulses. | clipboard, tree | ward backdrop (page-local); bias tree (kit) |
| `def` (27 s) | The triangle empty: indigo "Exposure" and pink "Outcome" at the base with a solid arrow; amber "Confounder" on top, nothing connected. Headline text above. | `ask`: headline "Is an extraneous factor blurring the effect?" writes in; a blur halo hovers over the arrow. `three`: confounder links to exposure (chip 1 "linked to the exposure") then to outcome (chip 2 "affects the outcome"). `not`: chip 3 "NOT an intermediate link" in red italics, a small cross over a mid-arrow position. `tri`: the triangle complete and pulsing, caption "chapter 3's triangle". | the confounder and its two links | triangle (kit); three feature chips |
| `ex` (32 s) | The p7 diagram redrawn in two rows, empty. | `oc`: top row: grey "Oral contraceptive" -> cyan "Myocardial infarction" thick arrow. `smoke`: amber "Smoking" box below with solid arrow up and dashed arrow into the outcome; the dashed arrow pulses. `iud`: bottom row builds the same way with IUD, salpingitis, STDs. `both`: the thick arrow labelled "what we test", the dashed "the leak"; both rows pulse. | the dashed arrows | diagram rows (page-local) |
| `mid` (21 s) | Bottom row replaced by exposure -> BP -> outcome road; a confounder box stands off the road. | `chain`: exposure "pill", a middle box "blood pressure", outcome "MI", arrows in a line. `bp`: the middle box glows green with a label "intermediate link, not a confounder". `keep`: the amber confounder box appears outside the road, linked up to the exposure and across to the outcome. | the middle box, then the outside box | mediator road (page-local) |
| `q1` | Side-card quick check over the IUD diagram. | none | card | none |
| `demo` (39 s) | Field of 2,000 person tokens (1,000 pill, 1,000 no pill), smokers marked amber ring; two columns of 1,000 (scaled grid, 50 x 40 blocks fine). Bars area at the right. | `crowd`: two columns appear, pill left, no pill right, counts 1,000 each. `mix`: smokers marked: 600 left, 200 right, shares 60 % and 20 %. `risk`: labels "smokers 10 %", "non-smokers 2 %" and "pill effect: none". `crude`: heart-attack tokens flash red: 68 left, 36 right; bars rise to 6.8 % and 3.6 %; "crude RR 1.9" badge. `fake`: red caption "false signal: more smokers in the pill group", amber rings pulse. | the smoker rings, then the bars | tokens field; two bars; RR badge |
| `ctrl` (13 s) | Timeline: "design stage" | "analysis stage" as two brackets, four empty slots. | `four`: four method chips appear in order (restriction, matching, stratification, statistical methods). `when`: restriction and matching slide under the design bracket, the others under analysis. | the two brackets | timeline (page-local) |
| `rest` (14 s) | A gate across the token field; smoker tokens bounce away, only non-smokers pass. | `res`: smokers stopped at the gate, only non-smokers enter. Slide's caption "restricted selection criteria". `cost`: a small caption "results apply to non-smokers only". | the gate | gate (page-local) |
| `match` (15 s) | Pairs of tokens connected by a line: each smoking case (red) beside a smoking control (grey); non-smoker pairs below. | `match`: pairs draw in one by one, 4 smoker pairs. `bal`: two scales show equal smoker shares, "pair matching". | the pairs | paired tokens |
| `strat` (25 s) | The demo field splits into two panels. | `split`: demo tokens regroup into "smokers" (600 + 200) and "non-smokers" (400 + 800) panels. `sm`: bars in smokers panel both 10 %. `ns`: bars in non-smokers both 2 %. `one`: "RR 1.0" in each panel, the crude 1.9 badge fades out and a green "no effect" appears. | the equal bars | stratified bars (reuses demo) |
| `stat` (24 s) | A model box "logistic regression, proportional hazards" taking exposure plus several confounder chips and producing an "adjusted" result. A dashed "randomisation" chip with "not on the slide". | `stat`: confounder chips feed into the box, result "adjusted for all". `rand`: dashed chip; tokens assigned by a coin, smokers spread evenly on both sides. | the box, then the coin | model box (page-local) |
| `q2` | Side-card quick check over the split panels. | none | card | none |
| `wrap` (20 s) | The bias tree, confounding branch opened into the definition and the four methods. | `w1`: three-feature chips. `w2`: restriction and matching lit under design. `w3`: stratification and statistics lit under analysis. `w4`: dashed randomisation chip at design; the blur halo clears. | the filled branch | bias tree filled |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward (wide), push to the tree, into the triangle, diagram, token field, back to timeline, tree again.

## Storyboard

1. `intro`: wide ward, navy board, a clipboard with a pill icon in the centre; the camera glides in and the clipboard becomes the bias tree with an amber confounding leaf.
2. `ex`: two rows; grey exposure boxes left, cyan outcome boxes right, amber confounder boxes below with a dashed arrow leaking into the outcome.
3. `demo`: two blocks of tokens, amber rings on 600 left and 200 right; two bars 6.8 % and 3.6 % with a red RR 1.9 badge and the caption "false signal".
4. `strat`: the field splits in two; four bars, equal in each panel; "RR 1.0" green; the 1.9 fades away.

## Kit requests

Shared (`stats.js`):
- `biasTree`: the chapter-12 thread piece (bias -> selection / information / confounding, then spurious / indirect / causal): `.branch(name, state)` with hidden, dim, lit, done (tick); `.fill(name, chip)`.
- `triangle3({exposure, outcome, confounder})`: the study triangle (indigo, pink, amber) with `.link(name, p)` drawing each arrow and `.pulse()`; same piece as chapter 3.
- `personField({n, cols, w, h})`: a grid of faceless person tokens with setters `.mark(indices, color)` and `.ring(indices)`, as pure function of its arguments.
- `riskBars({values, labels, colors})`: animated bars with percent labels and `.ratio(a, b)` badge.
- `hospitalWard`, `pillBottle`, `clipboard` backdrop shapes (page-local if not built).
Page-local: p7 diagram rows, mediator road, gate, paired tokens, design/analysis timeline, model box.
