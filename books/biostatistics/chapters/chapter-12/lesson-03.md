# Chapter 12, lesson 3: Judging Associations: Hill's Criteria

Source: pages/chapter-12/lesson-03/text.md and page_0010..page_0019.png (slides 10-19; slide 20 is THANK YOU). PNGs opened (10, 13, 19 viewed in full; all slides are plain text, no figures, no handwriting seen). This is the book's last lesson. Neighbours: lesson 1 (bias kinds), lesson 2 (confounding and its control): not retaught here beyond one-line recalls.

## Concepts

1. **Statistical associations do not imply causal associations** (p10). Stated. Easy.
2. **Three types of association** (p10): (1) bogus or spurious (false): results of selection bias, information bias and chance; (2) indirect: stems from confounding; (3) real: a causal relationship. Stated. Medium.
3. **Hill's criteria for causation: a set of nine** used on a disease and its supposed causative agent (p11; the slide says "determine the strength of an association", see Errata). Stated.
4. **1 Temporal sequence**: did exposure precede outcome? The cause always precedes the outcome (p12).
5. **2 Strength of association**: how strong is the effect? The stronger, the more likely causal (p12).
6. **3 Consistency**: has the effect been seen by others? Replicated with different people, circumstances and measuring instruments (p12).
7. **4 Biological gradient (dose-response)**: does increased exposure give more outcome? e.g. lung cancer and years of cigarette smoking (p13).
8. **5 Specificity**: does exposure lead only to the outcome? "In the ideal situation, the effect has only one cause" (p13).
9. **6 Biological plausibility**: does the association make sense? Easier to accept as causal with a rational, theoretical basis (p13).
10. **7 Coherence with existing knowledge**: consistent with available evidence, theory, hypotheses; e.g. cigarette smoke on animal bronchial epithelium is coherent with increased cancer risk in humans (p14).
11. **8 Experimental evidence**: has a randomized controlled study been done? Experimental research makes a causal inference more plausible (p14).
12. **9 Analogy**: is the association similar to others? A commonly accepted phenomenon in one area can apply to another (p14).
13. **Quiz** (p15-19): four single-best-answer MCQs, key C, B, E, A. All four verified correct.

## Vocabulary

Spurious (bogus) association; indirect association; real (causal) association; Hill's criteria; temporal sequence; strength; consistency; biological gradient = dose-response; specificity; biological plausibility; coherence; experimental evidence (randomized controlled study); analogy; exposure (cause), outcome.

## Figures

None on slides 10-19 (all text, red headings, blue question lines, black explanations). Picture ideas are ours: the bias tree (thread), a dose-response bar chart, a nine-question checklist.

## Numbers

Slides give none. Our dose-response example is **illustrative, labelled "made-up numbers"**, computed in code (person-years not shown; 2,000 people per band, one-year rate per 1,000):

| smoking years | cases | people | rate per 1,000 | ratio to never-smokers |
|---|---|---|---|---|
| never | 2 | 2000 | 1.0 | 1.0 |
| 1-9 | 6 | 2000 | 3.0 | 3.0 |
| 10-19 | 14 | 2000 | 7.0 | 7.0 |
| 20-29 | 30 | 2000 | 15.0 | 15.0 |
| 30+ | 52 | 2000 | 26.0 | 26.0 |

The page computes rate = cases / people × 1000 from the cases and people it draws (bars of height rate). Narration says 1, 3, 7, 15, 26 (matches). Caption on screen: "Made-up numbers, cases of lung cancer per 1,000 people a year".

## Questions

(see the Plan for ids; full specs below under Practice)

## Possible problems

- p11: "Hill's criteria ... determine the strength of an association": loose. They are used to judge whether an association is causal (strength is only criterion 2).
- p12-14: the nine are presented as a list, but Hill himself said none (except temporality) is required and none proves causation. The slide implies an unweighted checklist. Loose.
- Specificity (p13) is a weak criterion: many causes have several effects (smoking) and effects several causes. The slide's "ideal situation" quote is true to Hill but rarely holds. Fine to teach as stated.
- Coherence vs plausibility (p13, p14) overlap in the slides; distinguishing: plausibility = a rational mechanism; coherence = fits other evidence (animal, lab, population).
- p14 "Experimental evidence ... Is a randomized controlled study been done": wording; teach as "has an experiment, ideally randomized, been done?".
- p10 "selection, information bias and chance" for spurious: lecture's own; confounding is the indirect type. Correct per lesson 1-2.
- Quiz answers verified: Q1 C (lack of comparability between groups; restriction and matching are controls, observer reporting and standardised instruments belong to information bias); Q2 B; Q3 E (recall bias is an information bias, the others control confounding; randomization does control it at design stage); Q4 A.

## Errata

1. "Hill's criteria determine the strength of an association" (p11): said "help us judge whether it is causal"; criterion 2 is strength. Voice in `hill`; screen title "Is the link causal? Nine questions".
2. Checklist reading: voice says guides, not a scorecard; "only the first one is a must" (Hill's own point: temporality). Screen: criterion 1 drawn with a heavier "must" frame.
3. Specificity: taught as printed, voice adds that missing specificity does not rule out a cause.
4. Plausibility vs coherence: kept separate as the slides do, with the slide's own examples (the animal bronchial example is coherence).
5. Experiment wording smoothed to "Has a randomized controlled study been done?".
6. Dose-response numbers are ours and labelled made-up.

## Plan

Taught, in order: (1) clinic filing cabinet backdrop, smokers and cancer, the bias tree from lessons 1-2 as thread, question "is it real?"; (2) the warning and three types (spurious, indirect, causal) as three branches growing under the tree, with what each stems from; check q1; (3) Hill intro: nine questions, guides not a scorecard; (4) criteria 1-3 on a smoking-and-lung-cancer timeline (time arrow, strength bar, replication across several study panels); (5) criteria 4-6: dose-response bars (computed), specificity (one arrow, many arrows), plausibility (a cell mechanism sketch); check q2; (6) criteria 7-9: coherence (animal bronchial lining beside human cancer), experiment (a trial: randomised tokens in two arms), analogy (two similar chains); (7) using the nine on a new finding (drug and rash), the judgement note; (8) wrap: tree plus nine as a 3x3 board, the book's close; practice.
Dropped: Hill's history; causal-inference formalism (neighbours/none). Added for length: the made-up dose-response data, the drug-rash walk-through, the closing recap.
Pacing: 288 s of voice in 8 narrated beats plus 32 s of checks, practice and finish clips (measured total 320 s); 2 checks and 7 practice.
Order: intro, types, q1, hill, g1, g2, q2, g3, use, wrap, final1, finish.
Thread (chapter 12 bias tree): opens on the tree (bias: selection, information, confounding) lit, then grows the association types branch; wrap shows the whole tree with the nine criteria as leaves under "real".

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
|---|---|---|---|---|
| `intro` (27.8 s) | Backdrop: a clinic filing cabinet with drawer labels; at right the bias tree dimmed (bias root; selection, information, confounding). | `clinic`: cabinet slides in, a few files pop out, two chips beside them: smoker tokens and "lung cancer" tag, linked by a faint line. `tree`: camera pushes to the bias tree, the three branches light one after another. `ask`: a big pulsing "?" on the line between smoker and cancer. | cabinet, tree, "?" | cabinet backdrop (page-local), `biasTree` (kit thread) |
| `types` (44.7 s) | Tree stays at left, shrunk; centre: a line "association" between two data dots; slide's warning in a banner. | `rule`: banner "Statistical association is not causation" writes in. `three`: three branches grow from "association": spurious (grey dashed link), indirect (amber, third node), real (green solid arrow). `spur`: the spurious branch lights, labels "selection bias", "information bias", "chance" fly in from the tree. `ind`: the indirect branch lights; a third amber node (confounder) appears above and links to both ends. `real`: real branch lights, arrow turns solid with "exposure -> outcome". `how`: the three branches dim, a "Hill's criteria" badge appears. | each branch in turn | `assocTypes` three-branch diagram (kit) |
| `q1` | Side-card check over the frozen three-branch picture. | none | card | none |
| `hill` (24.9 s) | Nine empty rounded slots in a 3x3 grid, title "Is the link causal? Nine questions". | `hill`: grid draws on, the title writes in. `guide`: a "guide, not a scorecard" tag; slot 1 gets a heavier "must" frame. `nine`: the grid splits into three rows with a tint each; row 1 pulses. | grid | `criteriaGrid` nine-slot board (kit) |
| `g1` (39.7 s) | Slots fill in as they are taught. Stage is a smoking-and-cancer strip: a time arrow with "smoking starts" then "cancer", and beside it a bar. | `temp`: slot 1 fills "Temporal sequence: cause first"; on the arrow the smoking dot is left of the cancer dot; a swapped version flashes with a red cross. `str`: slot 2 fills "Strength"; a long bar versus a short bar (ratio) with a small "bias or confounder" blob that can explain away the short one but not the long one. `con`: slot 3 fills "Consistency"; four small study panels (different token colours, different instrument icons) each showing the same up arrow. `g1done`: three filled slots pulse. | arrow, bar, four panels | time arrow, ratio bars, study-panel row (page-local) |
| `g2` (55.8 s) | Slots 4-6. Stage: dose-response bar chart; then specificity diagram; then plausibility. | `grad`: slot 4 fills "Biological gradient (dose-response)"; axes appear, x "years of smoking", y "cases per 1,000 a year". `bars`: five bars grow one at a time in the order spoken: never 1, 1-9 years 3, 10-19 years 7, 20-29 years 15, 30+ years 26 (computed from cases and people); each value label appears with its bar; a rising dashed trend line. Caption: made-up numbers. `spec`: slot 5 fills; chart fades; one arrow "exposure -> outcome" (ideal), then the same exposure with several arrows to several outcomes and several arrows into one outcome, caption "rarely this tidy". `plaus`: slot 6 fills; a simple cell sketch (smoke particles, a cell, a mutation spark) "a rational mechanism". | bars growing, then diagrams | `doseBars` (kit), specificity and mechanism sketches (page-local) |
| `q2` | Side-card check over the frozen bar chart. | none | card | none |
| `g3` (37.1 s) | Slots 7-9. | `coh`: slot 7 fills; left an animal lung bronchial lining sketch with damaged cilia, right a human lung with a tumour dot, "fits" joining sign. `exp`: slot 8 fills; tokens split into two arms by a coin (randomised), one arm stops exposure, outcome counts differ; "randomized controlled study". `ana`: slot 9 fills; two similar chains side by side ("known" and "new") with a matching arrow. | each panel | `trialArms` (kit or page-local), `analogyPair` (page-local) |
| `use` (27.9 s) | The nine-slot board with a "new finding" card: "New drug -> rash". | `sort`: card slides in. `ask1`: slots 1, 2, 3, 4 each get a tick one at a time as questions are spoken. `ask2`: slots 6, 7, 8 tick one at a time. `judge`: a scale/balance with ticks as weights and the words "a judgement, not a calculation". | the ticks filling | tick animation on `criteriaGrid` |
| `wrap` (30.0 s) | The bias tree full-screen, then the whole board. | `w1`: title "Chapter 12, closed", tree appears. `w2`: bias branches (selection, information, confounding, chance) lead to "spurious" and "indirect" (grey, amber). `w3`: the third branch "real, causal" lights and the nine slots hang under it as leaves. `w4`: nine words flash in order, then "association is where the question starts". | tree to board | final thread frame |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Practice |
| `finish` | Score card, "end of the Biostatistics book". | none | score | none |

Camera: cabinet wide, push to the tree, tree small at left while the types grow, push to the grid, stage per criterion row, pull back to the tree for the wrap.

## Storyboard

1. `clinic` mark: cabinet at left, three files out, smoker token and "lung cancer" tag joined by a thin line, tree ghosted at right.
2. `real` mark: three branches under "association"; spurious grey dashed with chips "selection / information / chance"; indirect amber with a node above; real green solid, lit.
3. `bars` mark mid-way: 3x3 board small at top, chart centred with three bars grown (1, 3, 7) and the next growing; the dashed trend line follows the tops.
4. `wrap` w3: tree top, "real, causal" lit, nine slot chips hanging beneath it in three rows of three.

## Quick checks

- `q1` id `c-indirect`, `choice`: "Coffee drinkers get more heart disease, but smoking explains it. Which type of association is that?" Options: Spurious (false); Indirect (confounding); Real (causal). Right: Indirect. Wrong lines: "spurious comes from bias or chance"; "the link is there, a third variable drives it" is right; causal: "smoking explains it, so coffee is not the cause". Hint: a third variable links to both. Picture: three-branch diagram.
- `q2` id `c-gradient`, `choice`: "The more years people smoke, the higher the lung cancer rate, step by step. Which criterion?" Options: Temporal sequence; Specificity; Biological gradient; Analogy. Right: Biological gradient (dose-response). Picture: the bar chart.

## Practice (`final1`, 7 questions)

Slides' quiz, verified, plus three of our own.
1. `p-sel` `choice`: "What is the primary cause of selection bias in research?" A observer's consistent reporting; B use of standardized instruments; C lack of comparability between study groups; D restriction of enrollment criteria; E matching participants based on smoking status. Right: C. Wrong lines: A and B are about measurement (information bias, or its control); D and E are controls. Picture: two groups of tokens, unlike, with a "not comparable" bracket.
2. `p-info` `choice`: "Which best defines information bias?" A bias due to the selection of participants; B a systematic error in measuring the exposure or outcome; C a distortion due to an unrelated variable; D incorrect use of matching techniques; E random chance affecting results. Right: B. Wrong: A is selection; C is confounding; D not a bias type; E is chance, not systematic. Picture: a ruler reading off target.
3. `p-notctl` `choice`: "Which of these is NOT a method to control confounding in a study?" A restriction; B matching; C stratification; D randomization; E recall bias. Right: E (recall bias is an information bias). Wrong: A-D all control confounding. Picture: four tool icons and one bias arrow.
4. `p-spur` `choice`: "Which type of association results from selection bias, information bias, or chance?" A spurious; B indirect; C causal; D dose-response; E biological. Right: A. Wrong: B comes from confounding; C is the real one; D and E are not types of association (D is a criterion). Picture: the three-branch diagram.
5. `p-types` `grid` (Spurious / Indirect / Causal, `multi: false`): "Name the type." Rows: "A recall problem in cases only makes the link appear" -> Spurious ("bias"); "A third variable drives both" -> Indirect ("confounding"); "Exposure truly produces the outcome" -> Causal ("real"). Why lines of a few words. Picture: three branches.
6. `p-crit` `grid` (Consistency / Gradient / Experiment, `multi: false`): "Which criterion?" Rows: "Other teams see it in other settings" -> Consistency ("replicated"); "More years, more cancer" -> Gradient ("dose-response"); "A randomized trial agrees" -> Experiment ("trial evidence"). Picture: panels, bars, arms.
7. `p-not9` `choice`: "Which is NOT one of Hill's nine criteria?" Options: temporal sequence; analogy; statistical significance (the p-value); specificity. Right: statistical significance. Wrong: the other three are among the nine. Picture: the nine-slot board with one stray card.

Answer key (builder fixes indices after shuffle): q1 indirect; q2 gradient; p-sel C; p-info B; p-notctl E; p-spur A; p-types S/I/C; p-crit C/G/E; p-not9 statistical significance.

## Kit requests

- `biasTree`: the chapter 12 thread: bias root with selection, information, confounding (and chance) branches, then association types; setters `.branch(name, lit)` and `.grow(p)`; must animate branches lighting and growing as pure functions of t.
- `assocTypes`: three-branch diagram (spurious dashed grey, indirect amber with a third node, real green solid arrow); `.lit(type)` and `.reveal(p)`.
- `criteriaGrid`: nine-slot 3x3 board, each slot a rounded card with number, name and question; `.fill(i, p)`, `.tick(i, p)`, `.must(i)`, `.pulseRow(r)`; fills as a pure function of p.
- `doseBars`: bar chart (axes, bars, value labels, dashed trend line) growing bar by bar from data given: `.set(t)`; takes {labels, values} and draws from the rounded values it caches on.
- `trialArms`: tokens randomised into two arms by a coin and outcomes counted: `.split(p)`, `.outcome(p)`.
- Optional (page-local if absent): ratio bars, study panels, analogyPair, specificity arrows.
