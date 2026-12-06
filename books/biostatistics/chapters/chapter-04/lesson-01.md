# Chapter 4, lesson 1: Populations, Samples and a Good Sample

Source: pages/chapter-04/lesson-01/text.md and page_0001..0007.png (slides 1-7). All PNGs opened. Slide 1 title, slides 3, 4, 7 are figures (no text layer), slides 2, 5, 6 text. Neighbours: lesson 2 (slide 8 onwards, non-probability), lesson 3 (simple, systematic), lesson 4 (stratified, cluster, multistage). Stay off all of them; stratification and randomisation are named here only as the slide's "e.g.".

## Concepts

1. **Target population**: the large population to which results from a representative sample can be generalised (p2). Medium.
2. **Study population**: the accessible part of the target population from which the sample is selected (p2). Medium.
3. **Sample**: a subset of the population used to gain information about the entire population (p2). Easy.
4. **Sampling**: the process of selecting a sample from a population (p2). Easy.
5. **Nesting** (p3): target population (large ellipse) contains study population (green ellipse, partly inside), and an arrow takes the sample (small blue circle, 5 people) out of the study population.
6. **Sampling and inference as a cycle** (p4): population box -> "Sampling" arrow down -> sample box -> "Inference" arrow back up to the population.
7. **Six advantages of sampling** (p5): cost-effectiveness, time savings, enhanced accuracy, increased scope and flexibility, reduced bias, easier data management.
8. **Three characters of a good sample** (p6): representative (well chosen to represent its parent population; e.g. stratification), adequate (large enough to show significance; e.g. increased power), unbiased (estimates close to the parameters of the population; e.g. randomization).
9. **Representative vs unrepresentative** (p7): includes individuals from the different subgroups (reflects diversity) vs only a few subgroups (does not).
10. **Parameter vs statistic**: p6 uses "parameters of the population"; the lesson adds the matching word statistic (a number from a sample). Brief says teach only if slides use it: they use "parameters", so one short beat.

## Vocabulary

Target population, study population, sample, sampling, parent population, generalise, inference, representative, adequate, unbiased, power, stratification, randomization, parameter, statistic, subgroup.

## Figures

1. **p3**: beige big ellipse "Target Population" holds about 30 small people; a green ellipse "Study Population" overlaps the bottom right, holding 10 people (one person straddles the edge); a thick dark arrow from the study ellipse to a blue circle "Sample" with 5 people.
2. **p4**: rounded box "Population" with about 100 small figures, ~20 of them orange among dark navy; a down arrow "Sampling" to a box "Sample" with 15 figures (7 orange, 8 navy: roughly the same share); a big U-turn arrow from the sample back up to the population labelled "Inference". The orange share matches in both, which is the point of a good sample.
3. **p7**: "Target population": box of 35 coloured figures in seven colours (red, blue, green, yellow, orange, purple; two rows 17 + 18). Two arrows: left to a green "Representative sample" (12 figures, every colour present, mostly 2 each) with the text "Includes individuals from the different subgroups of the target population (reflects the diversity)"; right to a pink "Unrepresentative sample" (10 figures: 7 purple, 3 red) with "Includes individuals from only a few subgroups (does not reflect the diversity of the target population)". Check marks and X.

## Numbers

Slide numbers: 6 advantages, 3 characters, 4 definitions. Demonstration numbers (made for this lesson, computed in code, `random.seed(41)`, `pop=[1]*300+[0]*700`, 1000 draws of `random.sample(pop, n)`, percent with the trait = sum/n*100):
- n = 5: lowest 0 %, highest 100 %; 68.2 % of draws land within 10 points of 30.
- n = 50: lowest 12 %, highest 48 %; 91.5 % within 10 points of 30.
- Parameter = 30 % (300 of 1000). The page must reproduce these with the same recipe (or embed the computed draws), so picture and voice agree. Voice says only "nothing at all to everybody" for n = 5 and "closer to the true thirty percent" for n = 50.
- Field for tokens (page-local): 100 tokens, 30 with the trait (gold-ringed diabetes dots); representative sample 20 = 6 with + 14 without (30 %); biased clinic sample 20 = 14 with + 6 without (70 %). Computed as 6/20 and 14/20.

## Questions (from the slides)

No question slides. Own practice written (below).

## Possible problems

- **"Enhanced accuracy" and "reduced bias"** (p5) read as if any small sample is more accurate or less biased. True only when the saved effort goes into careful measurement and supervision; a badly chosen sample is still biased. Loose.
- **"Large enough to show significance"** (p6): size alone does not guarantee significance; adequacy means enough power to detect a real effect. Loose; keep as the lecture's wording, spoken as "increases the power".
- **Unbiased e.g. randomization / representative e.g. stratification**: stratification also aids representativeness; randomization also does. Fine as e.g.
- **Study population overlaps the target ellipse's edge on p3**: a drawing artefact; study is a part of target.
- **Target vs study** are sometimes called "target vs accessible"; not an error.
- **"Sample ... entire population"** (p2) says "population" without target/study: the sample speaks first for the study population, then by inference for the target. Loose.

## Errata

1. Accuracy and reduced bias: spoken with the reason (fewer people can be measured more carefully, small studies easier to supervise) and "only helps if chosen well" in `adv` note; the page shows a "chosen well?" tag.
2. Adequacy = power, not a promise of significance: said "increases the power of the study" only.
3. Parameter and statistic added in `cycle` (slide 6 uses "parameters"); marked on screen as "parameter" (population) and "statistic" (sample).
4. Stratification and randomization appear only as the slide's examples; lesson 4 and lesson 3 teach them.

## Plan

Taught: (1) clinic waiting room backdrop, push to the field of tokens: one doctor, whole country; (2) the three terms by nested ellipses (target, study, sample, sampling), check q1; (3) the sampling and inference cycle with parameter and statistic; (4) six advantages as six cards popping onto a bench with a "chosen well?" note; (5) a good sample's three characters, with slide 7's coloured crowd for representative, a size gauge for adequate, a dartboard of estimates for unbiased; (6) the size demo (1000 draws of n = 5 and n = 50 as two dot strips of sample percentages around a 30 % line; then the clinic-only biased sample); check q2; (7) wrap on the field with the three layers and three characters; 7 practice questions.
Added for length: clinic backdrop, parameter/statistic, size demo, the bias demo. Dropped to neighbours: probability and non-probability methods (lessons 2-4).
Thread (chapter 4): the population field (100 tokens, faint) with a dashed sampling frame list at the side; this lesson builds the field, the target ellipse, the study ellipse, the sample tokens in gold. Later lessons open on it.
Pacing: 269.9 s voice measured across 11 clips (9 narrated beats incl. q1, q2, plus final1 and finish), plus 2 checks and 7 practice questions.
Order: intro, terms, q1, cycle, adv, good, demo, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (23 s) | Backdrop: clinic waiting room (chairs, a clinic desk, a wall poster), faceless tokens seated, a doctor token with a clipboard. Title top right. | `clinic`: room slides in, tokens bob. `field`: camera pushes from the room into the open field: 100 faint tokens in a rounded ellipse, a "?" over the whole country label. `how`: three small labels "who", "why it works", "good sample" appear in a row. | room, then the field | room backdrop (page-local); `personField` (kit) |
| `terms` (40 s) | The field. Big ellipse. | `target`: whole ellipse lights cream, label "target population: who we speak about" and a "generalise" arrow outward. `study`: a green ellipse overlaps the ellipse's lower right; its tokens lit green; label "study population: the part we can reach"; a dashed list (frame) appears beside it. `sample`: from the green ellipse an arrow carries 20 tokens, turned gold, to a blue circle on the right; label "sample". `sampling`: the arrow pulses, label "sampling". The three labels line up in a row at the end. | each ellipse in turn | ellipses, `sampleArrow` (kit) |
| `q1` | Side card, over the field frozen after `sample`. | none | card | none |
| `cycle` (32 s) | Slide 4 redrawn: population box top, down arrow, sample box below with its tokens, U-turn arrow back up. | `pop`: box with tokens, 30 % gold ones. `draw`: 20 tokens fly down; arrow "Sampling". `measure`: a pill "30 % have diabetes" appears under the sample. `infer`: U-turn arrow draws back up with a "Inference" label, a "?" pill on the population shifts to "about 30 %". `names`: population pill gets "parameter", sample pill "statistic", with an "estimates" arrow. `cheat`: sample and population tokens share gold share: a mirrored 30 % bar on each. | sample pill, then the arrow | `samplingCycle` (kit) |
| `adv` (39 s) | Bench of six flat cards in two rows of three, with icons: coin (cost), clock (time), target (accuracy), toolbox (scope), shield (bias), folder (data). | `head`: bench appears. `a1`..`a6`: each card pops in on its word, pulse. `note`: a "chosen well?" tag stamps on the whole bench and the cards dim to 60 %. | each card | six cards (page-local) |
| `good` (54 s) | Slide 7 redrawn: target box of 35 coloured tokens (seven colours listed in the plan; colours from the series palette), two arrows to two boxes. | `three`: three tags "representative", "adequate", "unbiased" line up at the top, dimmed. `rep`: the representative tag lights; the target box tokens appear. `yes`: arrow left, 12 tokens (all colours) appear with a green tick and "reflects the diversity". `no`: arrow right, 10 tokens (7 purple, 3 red) with a red X and "only a few subgroups"; the colours missing from it ring-pulse in the target. A small "stratification" tag by `yes`. `ade`: camera to a size gauge: a slim bar fills to "large enough", a power bulb glows, tag "increased power". `unb`: a small dartboard: estimates (gold dots) cluster at the cream bullseye "population parameter"; a dice icon "randomization". | the tag that is lit, then its picture | colour crowd; size gauge; dartboard (page-local) |
| `demo` (35 s) | Two horizontal dot strips (0-100 %) with a dashed cream line at 30 %. Top: n = 5; bottom: n = 50. Left caption: "town of 1,000, 30 % with diabetes (parameter)". | `setup`: the 1000-token town with 300 gold dots, the 30 % line appears. `small`: 1000 dots drop in a stream onto the top strip (cap the drawn dots; use binned stacks): it spreads across 0 to 100 %. `big`: the bottom strip fills and bunches near the line (12 to 48 %). `bias`: a clinic icon samples the 70 % end: a single red dot at 70 % with "diabetes clinic only" and a "wrong" cross; the caption "size cannot repair a biased choice". | strip spread, then the red dot | `sampleStrip` (kit) |
| `q2` | Side card, over the size gauge. | none | card | none |
| `wrap` (20 s) | The field again with three layers. | `w1`: target ellipse lit. `w2`: study ellipse lit. `w3`: sample tokens gold, the inference arrow back. `w4`: three tags light in turn: representative, adequate, unbiased; a "next: how to pick" arrow points off right (to the tree, built in lesson 2). | the ellipses, then the tags | none |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: room (wide), push to the field, hold; cut to the cycle diagram; bench; the crowd; strips; back to the field.

## Questions

Quick checks (side cards):
- `q1` id `c-study`, `choice`: "A researcher wants to learn about all adults with diabetes in a country, but can only reach the patients registered at three clinics. What are those registered patients?" Right: the study population. Wrong: the target population (that is all adults with diabetes); the sample (a sample is chosen from them); a statistic (a number, not a group). Hint: the accessible part.
- `q2` id `c-adeq`, `choice`: "Which character of a good sample means it is large enough to show significance?" Right: adequate. Wrong: representative (reflects the subgroups); unbiased (estimates close to the parameters); random (a way of choosing, not a character).

Practice (`final1`, 7 questions):
1. `p-def` `choice`: "Which group is the accessible part of the target population from which the sample is selected?" Right: study population. Wrong: sample (taken from it); parent statistic (not a group); the sampling frame (a list, not a group). Picture: nested ellipses with the middle one lit.
2. `p-sort` `grid` (Target / Study / Sample, `multi: false`): "Which group is it?" Rows: "All adults with diabetes in a country" (Target; why: "who we speak about"), "Patients on three clinics' registers" (Study; why: "can be reached"), "200 patients picked from those registers" (Sample; why: "the few studied"). Picture: three ellipses.
3. `p-adv` `choice`: "Which is NOT an advantage of sampling?" Options: cost-effectiveness, time savings, easier data management, removing every error. Right: removing every error (a sample always has some sampling error). Wrong: the first three are on the lecture's list. Picture: the six-card bench with one card crossed.
4. `p-rep` `choice`: "A sample holds only purple and red people while the target holds seven colours. Why is it unrepresentative?" Right: it includes only a few subgroups. Wrong: it is too big (size is not the issue); it was randomised (no); it has too few purple people (no, it has too many). Picture: the slide-7 pair, computed counts.
5. `p-unb` `choice`: "Estimates close to the parameters of the population are the sign of which character?" Right: unbiased. Wrong: representative; adequate; random (a choice method). Picture: the dartboard.
6. `p-adeq` `choice`: "A tiny sample often fails to show a real effect. Which character of a good sample is missing?" Right: adequate (not enough power). Wrong: unbiased (a tiny sample can be fair); representative (not the point); inferential (not a character). Picture: the n = 5 strip, wide spread.
7. `p-inf` `choice`: "In the sampling cycle, inference takes a result from the ... to the ...?" Right: sample, population. Wrong: population, sample (that is sampling); target, study (not the cycle); sample, sample. Picture: the cycle with the U-turn arrow lit.

Answer key (choice indexes fixed by the builder after shuffling): c-study study population, c-adeq adequate, p-def study population, p-sort T/S/Sa, p-adv removing every error, p-rep only a few subgroups, p-unb unbiased, p-adeq adequate, p-inf sample then population. Grid rows are three short rows with three columns: the e2e must measure the grid card at 1440 x 900 with every row wrong (keep the why lines to a few words).

## Kit requests

Shared (`stats.js`):
- `personToken({x, y, size, color})`: faceless flat token (round head, rounded body) with `.tint(color)`, `.ring(on)`, `.glow(on)`; the book's cast.
- `personField({n, cols, ellipse})`: a population of n faint tokens laid out inside an ellipse (deterministic positions); `.light(indices, color)`, `.tag(indices, fn)`, `.dim(p)`; the chapter-4 thread piece; plus `.studyArea(ellipse)` and `.sampleTo(x, y, idx, t)` to move chosen tokens to a circle as a pure function of t.
- `samplingFrame({items})`: a dashed cream list of names or numbers beside the field, with `.mark(i)`; used by later lessons too.
- `samplingCycle`: population box, sample box, Sampling arrow, U-turn Inference arrow; setters for each arrow `.draw(p)`, labels `.pill(which, text)`.
- `sampleStrip({min, max, line})`: a 0-100 % axis with a dashed target line that stacks binned dots from a data array; `.fill(p)` shows the first p share of the dots, as a pure function of p.
- `tagRow` / `chipTag`: small rounded tags with states dim, lit, tick, cross (representative, adequate, unbiased).
- `clinicRoom` backdrop: waiting-room chairs, desk, wall poster (also useful for later lessons' openers).
Page-local: the six advantage cards, colour crowd and slide-7 pair, size gauge, dartboard.
