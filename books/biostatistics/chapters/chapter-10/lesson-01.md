# Chapter 10, lesson 1: Association, Correlation and the Coefficient r

Source: pages/chapter-10/lesson-01/text.md and page_0001-0007.png (slides 1-7), all opened. Slides 1-2 title and the summarisation map (the thread). Slide 3 has a table (image text, read from the PNG). Slides 4-7 are text. Slide 7 carries a student's red handwriting ("< 0.5 > 1 or -1", an Arabic word): not source, used only as a hint.

## Concepts

1. **Association** = relation between two qualitative (categorical) variables, expressed by frequency, tested by chi-square (p3). Stated. Easy.
2. **Correlation** = strength of relationship between two quantitative (numerical) variables, tested or summarised by the correlation coefficient r (p3). Stated. Easy.
3. The lecture says students confuse the two words (p3): the first question is "what kind of variables?". Stated.
4. **Principles (p4)**: requirement = two quantitative variables; indication = show a relationship and its strength; summarised by r; correlation analysis measures the degree of association between x and y (height and weight); correlation tells us how much they are **linearly** related. Stated.
5. **Examples (p5)**: children's IQ and parents' IQ; children's weight and height; university funding and students' publications; police patrols and crime; exam grade and exam time. Stated.
6. **Types (p6)**: Pearson (parametric data), Spearman rank (non-parametric data). Stated.
7. **r (p7)**: a statistical test of the degree to which two variables are related; value +1 to -1; sign = direction; magnitude (ignoring sign) = strength / how close the points lie to a straight line, described weak, moderate, strong, perfect; r = 1 perfect, r = 0 none; correlation shows association, not necessarily causation. Stated.
8. Slide 3's worked association: amoxicillin 144 improved (60 %) / 96 not (40 %), total 240; erythromycin 160 (67 %) / 80 (33 %), total 240; chi-square 2.3, p = 0.13. Stated.

## Vocabulary

association, correlation, qualitative / categorical, quantitative / numerical, chi-square test, correlation coefficient (r), linear, Pearson (parametric), Spearman rank (non-parametric), direction (sign), magnitude (strength), weak, moderate, strong, perfect, causation.

## Figures

- **Slide 3 table** (blue header): rows Improvement / No improvement / Total, columns Amoxicillin / Erythromycin / "Chi square Test" (merged cell "2.3; p = 0.13"). Yellow highlighter on 144 (60%) and 96 (40%): ignore.
- Slides 1, 2, 4-7: text only, no figure. Slide 2 is the summarisation map (correlation line 4 is the point).

## Numbers

Computed in code (python):
- chi-square from the table: 2.2967 (uncorrected Pearson), p = 0.1297: matches the slide's 2.3 and 0.13. Percentages 144/240 = 60 %, 160/240 = 66.7 % (slide 67 %).
- Demo data, ten patients, height (cm) 150, 155, 158, 162, 165, 168, 172, 175, 180, 185 and weight (kg) 52, 58, 55, 63, 66, 64, 72, 70, 80, 78: mean height 167, mean weight 65.8, **r = 0.9633 (0.96)**, r squared 0.93 (not taught here; chapter 11).
- Exercise hours 1-8 vs resting heart rate 82, 80, 78, 77, 73, 72, 70, 66: **r = -0.9903 (-0.99)**.
- Three clouds, x = 1..10: y = 5, 2, 8, 4, 7, 3, 8, 2, 6, 5 gives **r = 0.05** (none); y = 4, 8, 3, 9, 5, 7, 6, 10, 5, 9 gives **r = 0.40** (weak to moderate); y = 3, 5, 4, 7, 6, 9, 8, 10, 9, 12 gives **r = 0.94** (strong). The page must recompute these r in JS from the points and show the rounded value.

## Questions

Source has no question slide in slides 1-7. Quick checks and practice are written fresh (spec below under Questions after Beats).

## Possible problems

- Slide 3 calls the chi-square a test of "association", fine; but the lecture says correlation is "tested or summarized" by r while slide 7 calls r "a statistical test": loose (r summarises; the test is whether r differs from zero, chapter 11).
- Slide 4: "degree of association between two quantitative variables" uses "association" for correlation, contradicting slide 3's split. Loose wording.
- Slide 7: weak / moderate / strong have no numeric cut-offs; the student's handwriting suggests 0.5, and textbooks differ. Not source.
- Slide 7's "Magnitude ... how close the points to a straight line": true only for linear relations (chapter 11).
- Slide 6: Pearson "parametric": also assumes linearity and roughly normal data; Spearman works on ranks (monotonic relation). Lecture level kept.
- Slide 3: chi-square "2.3; p = 0.13" with no degrees of freedom (1). Not needed.
- Slide 5's pairs are listed only as "is there a linear relation?"; police patrols and crime is a classic causation trap.

## Errata

1. Association/correlation wording overlap (slide 4 "association"): voice keeps the lecture's terms; correlation analysis "measures the degree of association" is said as "how strongly related". Decision: say "relationship" for correlation, keep "association" for categories.
2. r as "test": voice says "tested or summarized", as the slide.
3. No numeric strength cut-offs invented: only weak / moderate / strong / perfect plus the three computed examples labelled in words. No 0.5 rule. The handwriting is ignored.
4. Pearson "parametric" kept as the lecture's; added "roughly normal" and for Spearman "ranks, skewed data, small samples, ordered categories" (consistent with chapter 1's parametric definition).
5. p = 0.13 reads as "not significant" (above 0.05), the lecture's own convention (chapter 11 teaches p fully; here it is named only).

## Plan

Taught, in order: (1) backdrop: a clinic wall growth chart (height and weight grid with a few dots), push to the summarisation map with its fourth branch (correlation, green) lit; (2) association vs correlation: two cards, qualitative (pink) vs quantitative (cyan), with a decision question "what kind of variables?"; (3) association example: the antibiotic table fills, bars for 60 % and 67 %, chi-square badge with p = 0.13 grey (not significant); (4) correlation principles: x and y, linear, a straight line fades over points; (5) the ten-patient scatter, dots appear, a dashed line, the r gauge showing 0.96, and the five slide pairs as chips; check q1; (6) Pearson vs Spearman two cards; (7) the r scale: gauge -1 to +1, sign (orange up, blue down), magnitude, perfect and none, three clouds (0.05, 0.40, 0.94) and the exercise-heart-rate negative cloud (-0.99); check q2; (8) not causation: ice-cream and drowning with a hot-weather sun over both; (9) wrap on the thread; 7 practice questions.
Added for length: the ten-patient scatter built from data, the three clouds, the negative example, ice-cream example. Dropped (neighbours cover): scatter-plot reading and curved shapes (lesson two), r squared, p-values and cautions (chapter 11).
Camera: clinic wall wide, push to the map, push to the two cards, in to the table, out to a scatter stage with the gauge below, cards, gauge stage, backdrop seesaw-free ice-cream panel, back to the map.
Thread (chapters 10-11): the scatter plot with the r gauge; this lesson builds it. The map (slide 2) opens the lesson; the wrap shows the scatter with the gauge.
Pacing: 295.9 s of narrated beats (9 beats) plus q1, q2, final1, finish = 322.4 s of voice, plus 2 checks and 7 practice questions.
Order: intro, confuse, table, principles, examples, q1, types, scale, q2, cause, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (23.6 s) | Backdrop: clinic wall with a growth chart (grid, a few cream dots rising), title top right. | `wall`: chart slides in, dots pop one by one. `map`: camera pushes to the data-summarisation map (numeric measures #f39a2b, tables #5fd3e8, graphs #ff7aa8, correlation #8fd6b0), all four lit softly. `corr`: the first three dim to 25 %, correlation branch pulses and grows a tiny scatter icon. | the growth chart dots, then the green branch | wall backdrop (page-local); summarisation map (kit) |
| `confuse` (36.8 s) | Two cards side by side. Left (pink, "Association"): two category chips Antibiotic / Improved and the word chi-square. Right (cyan, "Correlation"): two number lines x and y, and "r". A question line under: "What kind of variables?" | `two`: both cards slide in, titles only. `assoc`: left card fills (qualitative, frequencies, chi-square badge). `corr`: right card fills (quantitative, r badge). `rule`: the question line appears with two arrows: categories to left card, numbers to right card; both pulse. | each card in turn, then the question | two definition cards (page-local) |
| `table` (40.1 s) | Slide 3's table redrawn: header Amoxicillin / Erythromycin; rows Improvement 144 (60 %), 160 (67 %); No improvement 96 (40 %), 80 (33 %); Total 240, 240. Chi-square cell empty. Side: two small bars. | `head`: header and row labels draw. `amox`: amoxicillin column fills (144, 96, 240); gold bar to 60 %. `ery`: erythromycin column fills; bar to 67 %. `chi`: chi-square badge "2.3; p = 0.13" with a grey "p > 0.05, not significant" tag. `note`: the table shrinks and the words "counts in categories" appear under it. | the filled column, then the badge | contingency table with bars (kit/page-local; counts and chi-square computed in JS) |
| `principles` (25.9 s) | A board with four tick rows: Requirement, Indication, Summarised by, Tells us; to its right an empty x-y axes pair. | `req`: row 1 ticks "two quantitative variables"; two cyan chips x and y. `ind`: row 2 "relationship + strength". `xy`: axes label x (height) and y (weight). `lin`: a dashed cream straight line draws across the axes, the word "linearly" highlights. | the ticks, then the line | tick board (page-local); axes (kit) |
| `examples` (36.6 s) | Scatter stage: x height 150-185 cm, y weight 50-80 kg. r gauge (-1 to +1) below, needle at 0. | `hw`: ten dots appear one at a time, labelled axes. `rise`: dashed best-fit line draws; dots pulse. `r`: the needle swings from 0 to 0.96, the number "r = 0.96" counts up (computed from the data in JS). `five`: scatter shrinks left; five chips slide in on the right in order said (IQ, weight/height, funding/publications, patrols/crimes, exam grade/time). `each`: chips pulse together, caption "both numbers, linear?". | the dots, the needle, the chips | scatter plot with fit line; r gauge (kit) |
| `q1` | Side-card quick check over the frozen table. | none | card | none |
| `types` (26.4 s) | Two cards: Pearson (parametric: bell icon, numbers, "x, y values") and Spearman (non-parametric: ranked ladder icon, "ranks"). One shared -1...+1 scale strip between them. | `two`: cards slide in. `pear`: left card lights, bell appears. `spear`: right card lights, ranks 1 2 3 appear over dots. `pick`: both point to the same strip; caption "same scale, data decides". | each card, then the strip | two cards with bell and ladder icons (page-local) |
| `scale` (59.0 s) | Gauge enlarged across the stage, -1 on the left (blue), 0 centre (grey), +1 right (orange). Below, a row of mini scatter stages. | `line`: the gauge draws. `sign`: two arrows: "+ rises together" (orange) and "- one rises, one falls" (blue) with small trend lines. `mag`: a band over the gauge half grows from 0 outwards labelled weak, moderate, strong (no numeric bands); "ignore the sign". `perfect`: a stage with dots exactly on a rising line, r = 1, then a falling line, r = -1. `none`: a cloud, r = 0. `ex`: the three clouds line up under the gauge (0.05, 0.40, 0.94), the needle moves to each in turn as the voice names them. `neg`: the exercise vs heart-rate dots appear (falling), needle to -0.99, blue. | the needle and the matching cloud | gauge with needle; mini scatter stages for fixed point sets (kit) |
| `q2` | Side-card quick check over the gauge frozen with two needles (-0.8 and +0.3). | none | card | none |
| `cause` (25.5 s) | Two simple line charts (ice-cream sales and drownings by month) rising together; an orange r badge between. | `show`: the badge appears "r shows relation". `ice`: both curves rise together, a question mark "ice cream causes drowning?" with a cream cross. `hot`: a sun appears over both curves with two arrows down to them. `cau`: two words "correlation" and "causation" with a heavier gold bar under the second. | the sun | two monthly curves (page-local; draw from one data array, summer peak) |
| `wrap` (22.1 s) | The scatter plot with the gauge (the thread) and, beside, the two cards (association / correlation) small. | `w1`: left pink card pulses (categories, chi-square). `w2`: the scatter dots and r gauge pulse (numbers, r). `w3`: the two small Pearson and Spearman tags light. `w4`: gauge arrows (sign, size) pulse; "r is not proof of cause" caption. | gauge | none new |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

## Storyboard

1. Wide clinic wall, growth chart with dots; the camera pushes in until the map fills the stage and the green correlation branch glows.
2. Two cards, pink Association and cyan Correlation, with "What kind of variables?" between them.
3. The table filled, a grey badge "2.3; p = 0.13".
4. Ten dots on height-weight axes, a dashed line through them, the gauge needle at 0.96 in orange.
5. The gauge across the stage with three mini clouds beneath: r 0.05 grey, 0.40 pale orange, 0.94 orange; then a blue falling cloud with the needle left at -0.99.
6. Ice-cream and drowning curves under a sun.

## Questions

Quick checks (side cards):
- `q1` id `c-tool`, `choice`: "A researcher compares two antibiotics and records whether each patient improved or not. Which tool fits?" Right: the chi-square test (association between two categorical variables). Wrong: the correlation coefficient r (needs two quantitative variables); Pearson's coefficient (same); Spearman's coefficient (needs numbers or ranks). Hint: what kind of variables? Picture: the frozen table.
- `q2` id `c-strong`, `choice`: "One study finds r = -0.8 and another r = +0.3. Which relationship is stronger?" Right: r = -0.8. Wrong: r = +0.3 (a plus sign does not mean stronger); both equal (the size 0.8 beats 0.3); cannot compare (the sign is only direction). Hint: ignore the sign. Picture: gauge with two needles.

Practice (`final1`, 7 questions; written fresh, no source questions in these slides):
1. `p-assoc` `choice`: "Which pair of variables is a correlation question?" Options: blood group and disease status; height and weight; smoker (yes/no) and lung cancer (yes/no); type of antibiotic and improvement. Right: height and weight (both quantitative). Wrong: the others are all categorical, association. Picture: four small chip pairs.
2. `p-test` `grid` (Chi-square test / Correlation coefficient, `multi: false`): "Which tool for each pair?" Rows: gender and diagnosis (chi-square), age and blood pressure (correlation), treatment and improved (chi-square), weight and height (correlation). Why lines: "two categories", "two numbers", "two categories", "two numbers". Picture: two cards.
3. `p-range` `choice`: "Which value of r is impossible?" Options: -0.4; 0; +0.9; 1.3. Right: 1.3 (r runs from -1 to +1). Wrong: the others lie in range. Picture: the gauge with a red mark off the end.
4. `p-sign` `choice`: "r = -0.7 between hours of exercise and resting heart rate. What does it say?" Right: more exercise goes with a lower heart rate. Wrong: more exercise goes with a higher heart rate (that is +); no relationship (that is r = 0); exercise lowers the heart rate for sure (r is not proof of cause). Picture: falling blue cloud.
5. `p-order` `choice`: "Which r shows the strongest relationship?" Options: +0.2; -0.9; +0.5; 0. Right: -0.9 (size 0.9, sign ignored). Wrong: +0.5 (moderate); +0.2 (weak); 0 (none). Picture: four mini clouds (computed r on each from points).
6. `p-pear` `choice`: "Heights are skewed and the sample has only eight patients. Which coefficient fits better?" Right: Spearman's rank (non-parametric). Wrong: Pearson (parametric: roughly normal data); chi-square (categories); neither (both work on numbers). Picture: two cards with ranks.
7. `p-cause` `choice`: "A study finds r = 0.85 between ice-cream sales and drownings. What can we conclude?" Right: they rise together, but this does not show one causes the other. Wrong: ice cream causes drowning; drowning raises ice-cream sales; r = 0.85 is weak. Picture: the two curves with a sun.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 chi-square test, q2 r = -0.8, p-assoc height and weight, p-test CH/CO/CH/CO, p-range 1.3, p-sign lower heart rate, p-order -0.9, p-pear Spearman, p-cause no causation.
Keep each grid to 4 short rows; p-test has 4.

## Kit requests

Shared (`stats.js`):
- `summaryMap`: the data-summarisation map (numeric measures, tables, graphs, correlation) with `.light(name, p)` per branch (0 = dim 25 %, 1 = lit).
- `scatterPlot({x, y, w, h, xlab, ylab, pts})`: axes and dots; `.show(n)` dots appear as a pure function of count; `.fit(p)` draws the dashed best-fit line; `.r()` returns Pearson r computed from the points; `.color(c)`.
- `rGauge({x, y, w})`: horizontal -1 to +1 scale (blue left, grey centre, orange right) with a needle and a numeric readout; `.set(r)` (draws from the rounded value), `.band(label, p)` for weak/moderate/strong marks.
- `miniScatter(pts, {r})`: a small cloud with its r tag, for the three clouds.
- `pearson(xs, ys)` helper and `spearman(xs, ys)` (ranks with ties averaged).
- `contingency({rows, cols, vals})`: a table with header, totals, `.reveal(col, p)`; and `chiSquare(table)` helper returning the statistic and p.
- `personToken` (faceless token) only if reused: not needed here.

Page-local: clinic wall backdrop with growth chart, two definition cards, tick board, Pearson / Spearman cards with bell and ladder icons, ice-cream / drowning curves with a sun.
