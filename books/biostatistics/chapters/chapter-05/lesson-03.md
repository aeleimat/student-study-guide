# Chapter 5, lesson 3: The Mean and Skewness

Source: pages/chapter-05/lesson-03/text.md and page_0013-0022.png (slides 13-22). Opened: 14, 15, 16, 17, 19 (figures and worked tables; slides 13, 18, 20, 21 are text and match text.md). Slide 22 is THANK YOU. Slides carry a student's red circles and pink highlighter (slides 15, 17, 19): not source.

## Concepts
1. **Arithmetic mean = sum of all observations / number of cases** (s13). Stated. Easy.
2. **Population mean mu = sum X / N; sample mean x bar = sum X / n** (s14). Stated.
3. **Weights 34, 41, 37, 32, 36 kg: mean 36 kg** (s13 title text; computed: 180/5). The slide shows no answer; we compute it.
4. **Listed data: scores 12, 55, 74, 79, 90; sum 310, n 5, mean 62** (s14). Verified.
5. **Frequency data: x bar = sum f(x) / n; 16 apartments: x 1,2,3,4 with f 5,6,3,2; products 5, 12, 9, 8; sum 34; mean 2.125 people** (s15). Verified.
6. **Grouped data: midpoint = (lower + upper) / 2; classes 1-5 (7), 6-10 (10), 11-15 (6); midpoints 3, 8, 13; products 21, 80, 78; sum 179; n 23; mean 7.78 years** (s16-17). Verified (179/23 = 7.7826).
7. **Advantages: easy for continuous quantitative data; good index when data is normal (symmetrical); shows skewness** (s18).
8. **Skewness: mean > median = positive (right) skew; mean < median = negative (left) skew** (s18); slide 19: right: mean > median > mode; left: mean < median < mode.
9. **Disadvantages: affected by extreme values (outliers); affected by skewed data unless n is large; affected by non-symmetrical data** (s18).

## Vocabulary
arithmetic mean; mu; x bar; sigma (sum); N, n; frequency f; class interval; midpoint; skewness; right/positive, left/negative skew; outlier; normal (symmetrical).

## Figures
- s14: table of 5 student scores with total 310 and a 3-step solution.
- s15: 16-apartment frequency table (x, f, x*f) with totals n = 16, sum 34.
- s16-17: class-interval table, then the solution table with midpoint and x*f columns, total 179, mean 7.78 years.
- s19: two curves: (a) right-skewed, long tail to the right, mode left of median left of mean; (b) left-skewed mirror image. Each marked with dashed mode (orange), median (pink), mean (blue) lines.

## Numbers (all recomputed in python)
- Boys: sum 180, n 5, mean 36 kg.
- Scores: sum 310, mean 62, median 74 (mean below median).
- Apartments: sum 34, n 16, mean 2.125.
- Grouped ages: products 21, 80, 78; sum 179; n 23; mean 7.7826 -> 7.78.
- Waits 10, 12, 15, 18, 20: mean 15, median 15. Replace 20 by 95: mean 30, median 15.
- Stays 2, 3, 3, 4, 5, 6, 22: mean 6.43, median 4 (mode 3): right skew.
- Check q1 heart rates 70, 72, 75, 78, 80: sum 375, mean 75.
- Practice grouped: ages 10-19 (4), 20-29 (10), 30-39 (6): midpoints 14.5, 24.5, 34.5; products 58, 245, 207; sum 510; n 20; mean 25.5.
- Practice frequency: children per family x 0,1,2,3 with f 3,5,8,4: sum f(x) 33, n 20, mean 1.65.

## Questions
Slide questions 20-21 have no key; answers decided: Q1 D (range is dispersion), Q2 B (median), Q3 A (mean), Q4 C (mode). All correct as stated.

Quick checks (side cards):
- `q1` id `c-mean`, `blanks` (number): "Resting heart rates 70, 72, 75, 78, 80. Mean?" Answer 75. Hint: add, divide by five. Picture: five dots on a line, a fulcrum.
- `q2` id `c-skew`, `choice`: "Mean stay 48 days, median 40. Skew?" Right: positive (right). Wrong: negative (mean would be below median); none (mean and median would match); can't tell (compare mean and median). Picture: lopsided curve with mean and median lines.

Practice (`final1`, 7):
1. `p-not` `choice` (slide Q1): "Which is NOT a measure of central location?" mean, median, mode, range. Right: range (spread). Picture: number line, a range bracket.
2. `p-match` `grid` (Mean / Median / Mode, `multi:false`; slide Q2-Q4): rows "half above, half below" median; "most frequent value" mode; "most affected by extremes" mean. Why lines: "the middle", "most often", "pulled by outliers". Picture: dot plot with three lines.
3. `p-grp` `blanks` (slide method, own data): age classes 10-19 (4), 20-29 (10), 30-39 (6): "Mean age in years?" Answer 25.5 (tolerance 0.05). Picture: the class table with midpoint column.
4. `p-freq` `blanks`: children per family table above: mean 1.65. Picture: x, f, x*f table.
5. `p-skew` `grid` (Right / Left / None, `multi:false`): rows mean 52 vs median 46 right; mean 31 vs median 35 left; mean 40 vs median 40 none. Why lines: "mean above", "mean below", "equal". Picture: three small curves.
6. `p-out` `choice`: "In the waits 10, 12, 15, 18, 95 minutes, which measure stays at 15?" Right: median. Wrong: mean (it is 30), the 95 pulls it; range (it grows); none. Picture: dot plot with the outlier ring.
7. `p-when` `choice`: "When is the mean a good measure of the average?" Right: symmetrical (normal) data. Wrong: nominal categories (no mean); data with outliers; right-skewed data. Picture: symmetric bell with three lines together.

## Possible problems
- Slide 13 shows no worked answer for the boys; computed here (36 kg).
- Slide 18 "affected by non-parametric data (non symmetrical distribution)": loose; parametric/non-parametric names data assumptions, here it means non-symmetrical data.
- Slide 18 "Mean > Median = positive right skewness": a rule of thumb; true for these single-peaked curves, not an iron law.
- Slide 18 "affected by skewed data unless sample size is large enough": loose (a large sample does not remove skew); said as the lecture's.
- Slide 17: grouped mean 7.78 is an estimate; midpoint with whole-year classes (1-5 midpoint 3) is the lecture's.
- Slide 19's curves have a student's highlighter marks: ignored.
- Slide 14 uses X for values and the table is "Student 1..5": fine.

## Errata
1. Boys' answer: show 36 kg, computed.
2. Grouped mean: say "an estimate" (voice `approx`).
3. "unless n is large": taught as the lecture's, then the outlier beat shows the real cause; voice says "unless the sample is large enough".
4. "non-parametric data": spoken as "suits symmetrical distributions best".
5. Skew rule taught as the lecture's with the curves and one worked case.
6. Symbols said as "mu", "x bar", "sigma"; on screen X is written x bar with a bar.

## Plan
Thread (chapter 5): the dot plot with mode (gold), median (green) and mean (orange fulcrum). Backdrop: a weighing scale in a clinic; five person tokens step on it and become dots. Order: intro, formula, listed, balance, freq, grouped, q1, adv, outlier, skew, q2, wrap, final1, finish. Voice measured 357 s including check and closing clips. Dropped (neighbours): mode and median methods (5.2), spread (ch 6), graphs of skew (9.2).

## Beats
| Beat | Picture and action | Marks and action | Eye |
|---|---|---|---|
| `intro` 23 s | Clinic scale backdrop, board navy. Five person tokens step on in turn. Camera pushes to a number line. | `scale`: scale and tokens slide in, weights 34, 41, 37, 32, 36 kg float above. `dots`: tokens become cream dots on a line; mode and median markers from the chapter thread shown faint. `mean`: an empty orange fulcrum slot appears; title "The Mean". | scale, then line |
| `formula` 32 s | Two cards: population (mu = sum X / N) and sample (x bar = sum X / n), formulas drawn with math.js. | `def`: sentence ribbon draws. `sym`: the two cards draw, mu and N pulse then x bar and n. `boys`: five weights as chips in a row. `sum`: chips slide into a sum bar showing 180. `ans`: fraction 180/5 = 36 kg; the fulcrum lands under dot at 36. | formula, sum bar |
| `listed` 29 s | Table of five students and scores 12, 55, 74, 79, 90 with a total row; three numbered step chips at right. | `table`: table draws. `s1`: total counts up to 310. `s2`: n = 5. `s3`: 310/5 = 62 in orange. `med`: a green median marker at 74 appears; orange mean at 62 left of it, caption "mean below median". | total, 62 |
| `balance` 22 s | Seesaw (the mean as a balance point): the five scores as dots on a plank, fulcrum at 62. | `seesaw`: plank and dots drawn. `fulcrum`: fulcrum slides to 62, plank level. `arms`: lavender arms from each dot to 62, left total equals right total, bar shows both. `tip`: fulcrum slides to 40 and the plank tips; back to 62. | plank, arms |
| `freq` 39 s | Table x 1..4, f 5, 6, 3, 2 beside a row of 16 apartment squares coloured by occupancy; right side shows calc. | `apts`: 16 squares appear. `rows`: table rows light with their squares. `prod`: x*f column fills 5, 12, 9, 8. `tot`: totals n = 16 and 34 count up. `res`: 34/16 = 2.125 people, fulcrum on a 1-4 line at 2.125. | table, fulcrum |
| `grouped` 45 s | Class table 1-5 (7), 6-10 (10), 11-15 (6) with empty midpoint and x*f columns. | `cls`: table draws, total 23. `mid`: midpoint column fills 3, 8, 13 with (lower + upper)/2 under each. `mult`: x*f fills 21, 80, 78. `sum2`: 179. `res2`: 179/23 = 7.78 years. `approx`: children as dots inside each class slide to its midpoint; caption "estimate". | midpoint column |
| `q1` 10 s | Side card c-mean over five heart-rate dots. | none | card |
| `adv` 22 s | Three tick cards: easy for continuous data; good for normal data; shows skewness. A symmetric bell with mode, median and mean lines all together. | `good`: card 1. `normal`: card 2, the bell's three lines coincide. `skewtell`: card 3 with a lopsided curve ghost. | cards, bell |
| `outlier` 33 s | Dot plot of five waits 10, 12, 15, 18, 20 with mean and median markers at 15. | `waits`: dots, both markers at 15. `big`: 20 slides to 95 (red ring, outlier). `move`: mean fulcrum slides to 30, median stays at 15, gap shown. `three`: three disadvantage chips. | the sliding fulcrum |
| `skew` 56 s | Two stacked curves like slide 19, drawn by code, with dashed mode (gold), median (green), mean (orange) lines. | `curve`: a lopsided curve draws, tail highlighted. `right`: right-skewed curve, lines drop in order mode, median, mean, left to right; "mean > median > mode", label "positive, right". `left`: mirror curve, "mean < median < mode", "negative, left". `days`: dot plot 2, 3, 3, 4, 5, 6, 22 with median 4 and mean 6.43, tail points right. `rule`: two-line rule card. | the three lines |
| `q2` 7 s | Side card c-skew over a curve. | none | card |
| `wrap` 30 s | Thread picture: the dot plot with the orange fulcrum, with four chips for the formula, three methods, the cautions, the skew rule. | `w1` formula chip. `w2` three method chips (listed, frequency, grouped). `w3` caution chip with outlier ring. `w4` skew chip with both curves. | chips |
| `final1` | Practice (SCREEN), 7 questions. | none | card |
| `finish` | Score card. | none | score |

Camera: scale wide, push to the number line; hold on tables; pull back to the seesaw; bottom-up to curves.

## Storyboard
1. Intro: navy board, a clinic scale on the left, five faceless tokens in a row; one steps on, a dot drops onto a number line labelled kg.
2. Listed: a blue-headed table, a total bar 310, big orange "62", green median tick at 74 to its right.
3. Outlier: five cream dots near 15, the right-most dot flies out to 95, turns red with a ring, the orange fulcrum rides across to 30 while the green median tick stays.
4. Skew: top panel a long right tail with gold, green, orange lines in left-to-right order; bottom panel the mirror image.

## Kit requests
- `dotPlot({values, min, max, ...})`: dots stacked on a number line with `.markers({mode, median, mean})`, each animating to a new x as a pure function of t.
- `fulcrum`: orange triangle balance point under a line, positionable; `seesaw` plank with arms (lavender) showing left and right distance totals, tilt as a function of fulcrum x.
- `statTable({cols, rows, totals})`: header panel with rules, row-by-row fill and count-up total cells.
- `sumBar`: chips slide into a bar and a running total.
- `skewCurve({dir})`: smooth curve (left, right, none) with dashed mode, median and mean lines, drop-in order.
- `personToken`, `clinicScale`: flat token, weighing-scale backdrop.
- `midpointRow`: class interval row showing (lower + upper)/2 with dots sliding to the midpoint.
