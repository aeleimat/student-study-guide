# Chapter 12, lesson 1: Bias: Selection and Information Bias

Source: pages/chapter-12/lesson-01/text.md and page_0002..0006.png (slides 1-6). All PNGs opened. Slide 1 is the title. Slides 3 and 4 carry stock-style smiley-dot pictures (used only as ideas; redrawn as faceless tokens). Slides 2, 5, 6 are text.

## Concepts

1. **Bias = deviation from the truth: a systematic difference between a study's results and the truth** (p2). Stated. Easy.
2. **Three classes: selection bias, information bias, confounding** (p2). Stated. Confounding is lesson 2.
3. **Selection bias stems from absence of comparability between the groups studied; ask "Are the groups similar in all important respects?"** (p3). Stated.
4. **Information bias, also observation, classification or measurement bias; ask "Has the information been gathered in the same way?"** (p4).
5. **It results from incorrect determination of exposure or outcome or both** (p4). Slide figure: 2x2 exposed/not exposed by diseased/not diseased, "Nondifferential Misclassification of Exposure #2".
6. **Five sources** (p5): differences in information gathering (bedside for cases, telephone for controls); diagnostic suspicion bias (search for HIV in drug users); family history bias (information flows differently to affected and non-affected relatives, rheumatoid arthritis); recall bias (cases search their memories harder); observer bias (one observer consistently under- or over-reports a variable; watches the exposed more closely).
7. **Control of information bias** (p6): blind the observer and the data gatherer; standardised instruments; proper selection of subjects.

## Vocabulary

Bias; systematic error vs random error; selection bias; comparability; information (observation, classification, measurement) bias; exposure; outcome; misclassification (nondifferential: same error in both groups); diagnostic suspicion bias; family history bias; recall bias; observer bias; blinding; standardised instrument; case, control.

## Figures

- **p3**: a rectangle of coloured smiley dots (the entire population, mixed colours) with a small red-outlined box at bottom left holding 9 dots, mostly green (the patients selected). Message: the selected patients do not look like the population.
- **p4**: 2x2 grid, rows Exposed / Not exposed, columns Diseased (red) / Not diseased (green); some dots outlined black (misclassified). Caption "Nondifferential Misclassification of Exposure #2". Not counted dot by dot; the lesson draws its own 2x2 with computed counts.

## Numbers (computed in python, recorded)

- Selection picture (page-built): population 48 tokens (6 x 8), 12 gold = 25 %; sample of 9 taken from one corner, 7 gold = 7/9 = 77.8 % (said "seventy-eight percent").
- True 2x2 (own example): exposed diseased 30, exposed healthy 70, unexposed diseased 15, unexposed healthy 85. Risk 30 % vs 15 %, ratio 2.0.
- Recall bias: cases report all exposures, healthy forget 30 % of theirs (round(70 x 0.3) = 21 move to "unexposed"). Reported: exposed 30 diseased + 49 healthy = 79 (30/79 = 37.97 %, say 38 %); unexposed 15 diseased + 106 healthy = 121 (15/121 = 12.4 %). Ratio 3.06 ("about three").
- Nondifferential (20 % of exposed misreported as unexposed in both columns): cells 24, 56, 21, 99; risks 30 % vs 17.5 %; ratio 1.71 (pulled toward 1). Shown by the picture only briefly.
- The page must compute all of these from the cell counts in code.

## Questions

Quick checks:
- `q1` id `c-sel`, `choice`: "Cases come from a hospital ward, controls are mostly healthy student volunteers. Main problem?" Right: selection bias (groups not comparable). Wrong: recall bias (nobody is asked to remember); observer bias (no observer mentioned); random error (it is systematic). Picture: the two token groups, ages differ.
- `q2` id `c-recall`, `choice`: "Mothers of babies with a defect search their memories harder than mothers of healthy babies. Which bias?" Right: recall bias. Wrong: diagnostic suspicion; observer; selection.

Practice (`final1`, 7):
1. `p-def` `choice`: "Bias is..." Right: a systematic difference between study results and the truth. Wrong: scatter of results around the truth by chance; a small sample; the study's p-value. Picture: target, amber off-centre cluster.
2. `p-class` `choice`: "Which is NOT one of the lecture's three classes of bias?" Options: selection, information, confounding, random error. Right: random error. Picture: bias tree.
3. `p-sort` `grid` (Selection / Information, `multi: false`): rows: "Cases from a ward, controls from volunteers" (selection, "groups differ"); "Bedside for cases, phone for controls" (information, "asked differently"); "Observer watches exposed closer" (information, "measured unevenly"). Picture: two bins of the tree.
4. `p-diag` `choice`: "Doctors test only people who use drugs for HIV, then find more HIV in them. Which source?" Right: diagnostic suspicion bias. Wrong: recall; family history; observer? (observer is plausible: keep options recall, family history, differences in information gathering). Picture: magnifier over one group of tokens.
5. `p-fam` `choice`: "A relative of a patient with rheumatoid arthritis knows the diagnosis; a relative of a healthy person hears nothing. Which?" Right: family history bias. Wrong: recall bias, observer bias, selection bias. Picture: family tree tokens.
6. `p-ctl` `choice`: "Which lowers information bias?" Right: blinding the observer and the data gatherer. Wrong: a larger sample only (does not cure systematic error); asking only the cases; dropping the controls. Picture: masked observer eye.
7. `p-risk` `blanks` (one blank, tolerance 0): "Recall bias example: reported exposed group has 30 diseased of 79. What percent is diseased (nearest whole number)?" Answer 38 (compute 30/79*100 in code). Picture: the reported 2x2 with counts.

Answer key (after shuffle by builder): q1 selection; q2 recall; p-def systematic difference; p-class random error; p-sort S/I/I; p-diag diagnostic suspicion; p-fam family history; p-ctl blinding; p-risk 38.

## Possible problems

- "Search for HIV in drug addicts" (p5): stigmatising wording; the point is looking harder in a group. Say "people who use drugs".
- Slide 4's figure is captioned "Nondifferential misclassification", but the lecture's own five sources (recall, observer, diagnostic suspicion) are mostly differential; the slide never defines either term. Loose.
- p6 lists "Proper selection of the subjects" as control of information bias: normally the control of selection bias. Kept as the lecture's list; voice notes that who is chosen shapes what information is available.
- p2 places confounding among "biases": it is a mix of effects rather than a measurement or selection error; the lecture's grouping is kept (lesson 2).
- p5 grammar: "than the healthy people", "than the non-exposed". Cosmetic.
- Slide says bias is deviation "when there is systematic difference": says nothing about random error; the brief asks for the contrast.

## Errata

1. "Drug addicts": taught as "people who use drugs" (screen and voice).
2. Nondifferential/differential: added as a short spoken aside (`nondiff`) with the numbers above; flagged on screen as "added example, not on the slides".
3. "Proper selection" under information bias: kept as the lecture's third control, with a voice remark that the two biases meet.
4. Random error contrast added (scale example), not on the slides; marked as an addition in the notes only.
5. Bias is not cured by a bigger sample: an addition, true and short.

## Plan

Taught in order: (1) backdrop, a clinic weighing scale reading 2 kg heavy; target with an amber cluster off centre (bias) next to scatter around centre (random error); (2) the bias tree (thread): bias to selection, information, confounding (dim, "next lesson"); (3) selection: population field of 48 tokens, sample from a corner, 77.8 % vs 25 %, then two groups unlike in age; check q1; (4) information: the 2x2 grid with tokens swapping cells; (5) the five sources, two beats with an icon each; (6) the numbers: true 30 % vs 15 %, recall bias 38 % vs 12 %, about three times; nondifferential shrinks it; check q2; (7) three controls; (8) wrap on the tree; 7 practice questions.
Added for length: the scale and target, the age-unequal groups, the effect-on-numbers beat with the 2x2. Dropped (neighbours cover): confounding and its control (lesson 2), causation (lesson 3).
Thread (chapter 12, the bias tree): opens with root "bias" splitting into three leaves; selection and information light in turn (gold ring, filled with a small badge as taught), confounding dimmed with the tag "next lesson". The wrap shows the tree with the five source chips under information and three control chips.
Pacing: 303 s of voice in 13 clips (measured: includes q1, q2, final1 and finish), plus 2 checks and 7 practice questions.
Order: intro, tree, select, q1, info, src1, src2, effect, q2, control, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (26.7 s) | Backdrop: flat clinic weighing scale on a floor, a patient token standing on it, dial reads 2 kg too high (needle past a faint tick marked "true"). Title top right "Bias". | `scale`: scale and token slide in, dial needle overshoots the true tick by 2 kg, repeated for a queue of 5 tokens, all the same offset. `target`: camera pushes to the board; two targets side by side: left, amber arrow-cluster tight and off centre, label "bias: systematic"; right, cream scatter around the centre, label "random error"; a line "bigger sample: does not fix it" under the left. | scale, then left target | scale backdrop (page-local); `biasTarget` (kit) |
| `tree` (14.0 s) | The bias tree: root "Bias" (a node) with three branches. Camera centred on it. | `root`: root appears with the definition "systematic difference from the truth". `sel`: Selection leaf lights (pink). `info`: Information leaf lights (cyan). `conf`: Confounding leaf lights amber then dims with tag "next lesson". `today`: the first two pulse together. | the three leaves in turn | `biasTree` (kit) |
| `select` (43.8 s) | Tree shrinks to a corner; stage: a rectangle field of 6 x 8 person tokens, 12 gold, rest faint blue-grey, a legend "gold = x"; tray at the right. | `field`: a dashed cream box labelled "Are the groups similar in all important respects?" appears over the title row. `pick`: the 12 gold are counted aloud on screen "12 of 48 = 25 %"; a dashed box encloses 9 tokens in the bottom-left corner (the lecture's slide-3 picture). `skew`: 7 of the 9 pulse gold; counter "7 of 9 = 78 %" beside "25 %"; a red cross-bar between them. `pair`: field fades to two panels, "treated" (mostly young tokens, small) and "untreated" (mostly old tokens, bigger with white hair); a "?" over the gap. | the corner box, then the two percent counters | token field with sample box (kit `tokenField`); percent counter pair (page-local) |
| `q1` | Side-card quick check over the two age panels, frozen after `pair`. | none | card | none |
| `info` (27.1 s) | Two tokens at a desk with a clipboard (backdrop); then a 2x2 grid: columns Diseased (red tokens) / Not diseased (green tokens), rows Exposed / Not exposed. Counts 30, 70, 15, 85 as tokens in a grid (thumbnail dots, 100 per row group is too many: draw 1 dot = 5 people, so 6, 14, 3, 17 dots). | `gather`: the clipboard shows two identical rulers (same way). `wrong`: caption "wrong exposure or outcome or both" with Exposure and Outcome tags. `grid`: the 2x2 grid draws, dots appear by cell. `swap`: 20 % of exposed healthy dots turn outlined (black ring) and slide to the unexposed row, showing misclassification. | the swapping dots | `table2x2` (kit) |
| `src1` (37.1 s) | Five numbered rows, as chips on a rail at the left, filling in as said; the active row's icon plays at the right. | `five`: five empty chips appear (1 gathering, 2 diagnostic suspicion, 3 family history, 4 recall, 5 observer). `s1`: chip 1 lights; icon: a bed with a token and a clipboard (cases) vs a phone with a token (controls), two different arrows. `s2`: chip 2 lights; icon: a magnifier sweeping over a group of tokens in a ring labelled "drug users", more red dots pop up there than in the rest. `s3`: chip 3 lights; icon: a family tree of tokens, the affected branch has speech marks "diagnosis", the healthy branch a blank. | the active icon | source-chip rail (page-local); `biasIcons` (kit) |
| `src2` (20.1 s) | Same rail, chips 1-3 filled, 4 and 5 now fill. | `s4`: chip 4 lights; icon: two thought bubbles, the case's bubble crowded (many exposures remembered), the healthy one's bubble thin. `s5`: chip 5 lights; icon: one observer token with a lens, over the exposed group a thick lens (careful), over the unexposed group a thin one. | the bubbles, then the lens | thought bubble pair, observer lens (kit `biasIcons`) |
| `effect` (46.2 s) | The 2x2 from `info` as a count table (30, 70 / 15, 85) with two risk bars to its right ("exposed" and "unexposed") and a "x2" ratio badge. | `true`: bars grow to 30 % and 15 %; badge "x2.0". `recall`: the table cross-fades to the reported one: healthy-exposed 49 (21 faded out), unexposed healthy 106; bars regrow to 38 % and 12 %. `three`: badge becomes "x3.1" in red, the truth line "x2.0" remains as a dashed tick on the ratio gauge. `nondiff`: a second small table (24, 56, 21, 99) with bars 30 % and 17.5 %, badge "x1.7 (shrinks)", caption "added example, not on the slides". | the badge | `table2x2`, `riskBars` (kit) |
| `q2` | Side-card quick check over the two thought bubbles. | none | card | none |
| `control` (27.4 s) | Three cards in a row. | `ctl`: three empty cards appear. `blind`: card 1 an observer token with a mask over its eyes (blinded) beside a sealed envelope. `std`: card 2 a ruler and a questionnaire used by two observers, both reading the same value. `proper`: card 3 a field of tokens with the sampling box neatly spread over it; an arrow "selection" links it to the bias tree's selection leaf. | each card in turn | `biasIcons` (blind, ruler) |
| `wrap` (33.2 s) | The bias tree in full, with the five source chips under Information and three control chips beside it. | `w1`: root and definition lit, target small. `w2`: Selection leaf filled, question text. `w3`: Information leaf filled, question text, five source chips pop under it. `w4`: three control chips light; Confounding dimmed with "next". | the tree | `biasTree` filled state |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: scale (wide), push to the target pair, tree, field, panels, clipboard and 2x2, rail, tables, cards, tree.

## Storyboard (key frames)

1. `scale`: a flat grey clinic scale on a wood-tone floor line; five patient tokens in a queue; the needle always 2 kg past the true tick, an amber arrow marks the offset.
2. `target`: left target with six amber arrows grouped off centre; right target with arrows scattered around the centre; the second has a green tick "averages out".
3. `pick`: the field of 48 tokens, 12 gold, a dashed box over the 9 bottom-left tokens, 7 gold; counters "25 %" vs "78 %".
4. `swap`: 2x2 grid, a handful of outlined tokens sliding down across the row line.
5. `effect`: two cream-and-amber bars (38 % and 12 %) under a red "x3.1", a dashed "truth x2.0" tick beside.

## Kit requests

Shared (`stats.js`):
- `biasTarget`: two dartboard targets (cream rings), one with an amber cluster off centre, one with random scatter around the centre; setters `.show(p)` for the arrows landing as a pure function of p.
- `biasTree`: the chapter-12 thread: root "Bias" with leaves selection (pink), information (cyan), confounding (amber), later association types; states per leaf hidden, dim, lit, filled; `.chips(group, list)` for source and control chips under a leaf.
- `tokenField({rows, cols, colors, sample})`: a grid of faceless person tokens with per-token colour and a dashed sample box, `.countGold()`; every state a pure function.
- `table2x2({counts, dotsPerPerson})`: the exposure by disease grid with token dots, setters for moving a share of dots between cells (`.move(from, to, p)`), reported/true toggle without text overlap.
- `riskBars` and a ratio badge: two bars with percent labels and an x ratio badge, drawing from the same rounded value they cache on.
- `biasIcons`: bedside bed-and-phone pair, magnifier over a group, family tree of tokens, thought bubbles pair, observer with lens, masked observer, ruler and questionnaire.

Page-local: scale backdrop, percent counter pair, source-chip rail.
