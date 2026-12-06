# Chapter 6, lesson 1: Range and Variance

Source: pages/chapter-06/lesson-01/text.md and page_0001-0008.png (slides 1-8, all opened). Slide 1 title; slide 2 the summarization map (numeric measures: central tendency, dispersion, location; tables; graphs; correlation); slide 3 two income tables (red handwriting on the PNG is a student's, not source); slides 4-5 range; slides 6-8 variance. Numbers below were computed in Python.

## Concepts
1. Central tendency alone cannot describe a mass of data: two distributions can share a mean (p3). Easy.
2. Dispersion = spread = variability (p3). Easy.
3. Range = maximum - minimum (p4). Examples: 46.4, 29.3, 48.2, 35.1, 46.4, 39.5, 41.3, 25.2 -> 48.2 - 25.2 = 23.0; 77, 89, 92, 64, 78, 95, 82 -> 95 - 64 = 31 (p4).
4. Range is a quick, easy way to detect variation: group A 85,000 - 5,000 = 80,000; group B 40,000 - 20,000 = 20,000; A has more variation (p5).
5. Range is sensitive to outliers: add 150,000 to group B, range 150,000 - 20,000 = 130,000 (p5). The IQR compensates (chapter 7, name only).
6. Deviation = x - x bar; larger deviations, greater variability (p6).
7. The mean of the deviations is useless: positives cancel negatives exactly, sum = 0 (p6).
8. Fix: square each deviation (p6), add them, divide by n - 1: s^2 = sum (x - x bar)^2 / (n - 1) (p7).
9. Worked example 3, 4, 6, 7, 7, 9, 13: n 7, mean 7, deviations -4 -3 -1 0 0 2 6, squares 16 9 1 0 0 4 36, total 66, s^2 = 66/6 = 11 (p8).
10. Variance is in squared units (kg -> kg^2), so it is not used as a descriptive statistic (p7).

## Vocabulary
Dispersion, spread, variability; range; maximum, minimum; outlier; deviation; squared deviation; variance (s squared); mean x bar; n; sample variance; square units; interquartile range (name only).

## Figures
- p3: two tables, group A (5,000; 6,500; 8,000; 55,000; 85,000) and group B (20,000; 28,000; 35,000; 36,000; 40,000), each labelled "Mean = 31,900".
- p4: range definition, two examples with min/max arrows.
- p5: A and B range boxes, three bullets, "Group B (with outlier)" box.
- p6: four numbered statements. p7: formula with handwritten labels (sum, each value, mean, number of observations; student's, but correct). p8: table i, x, x - xbar, (x - xbar)^2, total 66, mean step, variance step.

## Numbers
- Group A: sum 159,500, mean 31,900, range 80,000, s^2 = 1,323,300,000, SD 36,377.
- Group B: sum 159,000, mean **31,800** (slide says 31,900), range 20,000, s^2 = 62,200,000, SD 7,887.
- B plus 150,000: n 6, sum 309,000, mean 51,500, range 130,000.
- Example 1 sorted: 25.2, 29.3, 35.1, 39.5, 41.3, 46.4, 46.4, 48.2; range 23.0 (mean 38.925, not taught). Example 2: range 31.
- Variance example: mean 7, deviations -4 -3 -1 0 0 2 6 (sum 0, positives 8, negatives -8), squares 16 9 1 0 0 4 36, sum 66, s^2 = 11.
- Practice: 62, 70, 66, 74, 68 kg: range 12, mean 68. 5, 7, 9, 11, 13: mean 9, squares 16 4 0 4 16 = 40, s^2 = 10. All values equal: s^2 = 0. Check q2: 24 / (4 - 1) = 8.

## Questions
Quick checks (side cards):
- q1 id `c-outlier`, choice: "Group B incomes run from 20,000 to 40,000. One person on 150,000 joins. New range?" Options 130,000 (right), 20,000 (that was before), 150,000 (that is the highest value), 170,000 (adds instead of subtracts). Picture: group B dot line with the red outlier dot, range bar.
- q2 id `c-var`, choice: "Four values have sum of squared deviations 24. Sample variance?" Options 8 (right, 24/3), 6 (divided by n), 24 (forgot to divide), 4 (divided by 6). Picture: formula with 24 and n = 4.

Practice (final1, 7 questions; the lecture has no question slides, all written here):
1. `p-range` choice: "Weights 62, 70, 66, 74, 68 kg. Range?" 12 kg (right; 74 - 62); wrong 8 (74 - 66), 68 (the mean), 36. Picture: dot line with min and max flagged.
2. `p-range2` blanks (numbers): "77, 89, 92, 64, 78, 95, 82. Range = ?" 31. Picture: the seven values on a line.
3. `p-outlier` choice: "Which statement about the range is true?" It uses only the highest and lowest values, so one outlier can change it (right); it uses every value; it cannot change if one value is added; it is in squared units. Picture: B with outlier.
4. `p-cancel` choice: "Why can we not use the mean of the deviations as a spread?" Positives cancel negatives, total zero (right); too hard to compute; it is in squared units; it depends on the outlier only. Picture: arms above and below the mean, summing to zero.
5. `p-var` blanks: "5, 7, 9, 11, 13: sample variance?" 10 (mean 9, sum of squares 40, n - 1 = 4). Picture: table of deviations and squares.
6. `p-unit` choice: "Weights in kg: what unit has the variance?" kg squared (right); kg; no unit; kg per person. Picture: a scale with kg and kg^2.
7. `p-sort` grid (Range / Variance, `multi: false`), 3 short rows: "highest minus lowest" Range ("max - min"); "divide by n - 1" Variance ("sample"); "squared units" Variance ("kg squared"). Picture: two cards.
Key: q1 130,000; q2 8; p-range 12; p-range2 31; p-outlier the outlier statement; p-cancel they cancel; p-var 10; p-unit kg squared; p-sort R/V/V. Shuffle options; the builder fixes the indices.

## Possible problems
- p3 prints "Mean = 31,900" for both groups. Group B sums to 159,000, mean 31,800 (checked in code). A slip; the teaching point (nearly equal means) stands.
- p6 says variance is "the mean of the squared deviations" but p7 divides by n - 1 (a sample), so it is nearly a mean. Loose.
- p5 says Which group has more variation? Group A, by the range alone; range is only two values (fine, it is the lecture's point).
- p7 says variance is "not used as descriptive statistics": a lecture claim; it is used inside tests, but SD is the reported measure.
- p5 "$" on incomes: kept as dollars.
- Handwriting (Arabic labels, "Max-Small" red notes) is not source.

## Errata
1. Group B mean: screen shows the slide's 31,900 struck and corrected to 31,800 with a small "slide slip" tag; voice says it plainly in `same`/`mean`.
2. "Mean of squared deviations": the voice says "strictly the divisor is n minus one" in `n1`.
3. Variance "not used": kept as the lecture's reason (squared units), leading to SD next lesson.

## Plan
Taught, in order: (1) backdrop two wards (beds), pushing into the summarization map with the dispersion branch lit; (2) same mean, different spread, the two income tables as dot strips with the mean balance point; (3) range, definition, two examples, A 80,000 vs B 20,000; (4) the outlier: B + 150,000, range jumps to 130,000; check q1; (5) deviations as lavender arms from the mean, cancelling; (6) squaring, the formula; (7) the worked table, 66, 11; check q2; (8) squared units; (9) wrap on the two-groups thread; 7 practice questions.
Added for length: the dot-strip view of the tables, the arms that cancel animation, the squares drawn as real squares, the all-equal case (s^2 = 0). Dropped (neighbours): IQR (7.2), SD and CV (6.2).
Thread (chapter 6): two groups, one mean, different spreads: two dot strips on a shared income axis with the mean balance point, built in `same`, reused in `outlier`, `wrap`; later lessons open on it. Voice total about 329 s narrated + 24 s of checks/ends = 354 s (13 clips) plus 2 checks and 7 practice questions.
Order: intro, same, range, outlier, q1, dev, square, work, q2, units, wrap, final1, finish.

## Beats
| Beat | Picture and action | Marks and action | Eye | New |
|---|---|---|---|---|
| `intro` (24 s) | Backdrop two wards, five beds each, side by side. | `ward`: beds appear, each with a token. `map`: push into the summarization map, four boxes; numeric measures lit with central tendency checked. `disp`: dispersion box lights, label "spread, variability". | beds, map | ward backdrop (page-local); summarization map (kit) |
| `same` (50 s) | Two income tables (A, B), then dot strips. | `tables`: table A appears. `b`: table B appears. `mean`: both means appear as sums: A 31,900; B 159,000 / 5 = 31,800, the slide's 31,900 struck, tag "slide slip". `dots`: tables turn into dots on one shared income axis, A scattered wide, B bunched, same fulcrum nearly. `not`: caption "mean alone is not enough". | the two strips | twoGroups strips |
| `range` (57 s) | Definition card; example strips; group strips. | `def`: "Range = Maximum - Minimum". `ex1`: eight values sort into order, min 25.2 and max 48.2 flagged, 23.0. `ex2`: seven values, 64 and 95 circled, 31. `ga`: A strip, coral span 5,000 to 85,000, 80,000. `gb`: B strip span 20,000 to 40,000, 20,000. `more`: spans side by side, A four times longer. | min and max flags | range span piece |
| `outlier` (36 s) | Group B strip. | `quick`: only the two end dots glow. `add`: a red ring dot at 150,000 slides in from the right. `jump`: span stretches 20,000 to 130,000, number counts up, other dots stay. `iqr`: tag "IQR, chapter 7" and caption. | the stretching span | outlier dot |
| `q1` | Side-card check over the strip B + outlier. | | | |
| `dev` (43 s) | Dot strip 3, 4, 6, 7, 7, 9, 13 with mean 7 fulcrum. | `idea`: lavender arms from each dot to the mean, length = size. `ex`: values and mean 7 label. `arms`: labels -4, -3, -1, 0, 0, 2, 6 on arms. `cancel`: left arms (8 total) and right arms (8) stack, add to 0, a "0" badge. | arms | deviation arms; cancel stack |
| `square` (40 s) | Same data. | `sq`: each arm becomes a lavender square (16, 9, 1, 0, 0, 4, 36). `sum`: squares stack into a bar. `formula`: formula s^2 = sum(x - xbar)^2 / (n - 1) writes in, parts labelled. `n1`: the n - 1 glows, caption "sample". | squares, formula | squares |
| `work` (33 s) | Table i, x, deviation, square, total. | `table`: squares column appears row by row. `total`: 66. `div`: 66 / 6. `ans`: s^2 = 11 big. `compare`: the dots widen and bunch, the squares and s^2 change live; all equal -> 0. | table, 11 | worked table |
| `q2` | Side-card check over the formula with 24 and n = 4. | | | |
| `units` (26 s) | A scale. | `unit`: weight values in kg, squares in kg^2. `kg`: "kg^2" label with a question mark. `next`: arrow "square root" to lesson two. | units | |
| `wrap` (20 s) | The two-group thread. | `w1`: thread. `w2`: two strips, same mean. `w3`: range spans. `w4`: squares and formula. | | |
| `final1`, `finish` | Practice screen with a picture per question; score card. | | | |

## Storyboard
1. Two wards of five beds, then the summarization map with the dispersion box lit orange.
2. Two dot strips, A wide, B tight, a balance point under both near 31,900 / 31,800, with the corrected number tag.
3. Strip B with a red ring dot far right; the coral span stretches to 130,000.
4. Seven dots with lavender arms to a mean line at 7, then the arms turning into squares, then the table ending in 11.

## Kit requests
- `summaryMap({lit})`: the data-summarization map (numeric measures, tables, graphs, correlation) with a lit branch and sub-branches; must animate lighting by argument.
- `dotStrip({values, axis, label, mean})`: a labelled dot strip with a mean fulcrum; dots can move between positions.
- `rangeSpan(strip)`: coral span from min to max with value labels; animates stretching with a changed max.
- `devArms(strip)`: lavender arms from each dot to the mean with value labels; `.cancel(p)` stacks positives and negatives.
- `sqBox`: squares from arms, `.grow(p)` from arm to square.
- `statTable({cols, rows, total})`: header panel table with row reveal.
- `outlierDot`: red ring dot.
- `wardBeds`: two-ward bed backdrop.
