# Chapter 6, lesson 2: Standard Deviation and Coefficient of Variation

Source: pages/chapter-06/lesson-02/text.md and page_0009.png-page_0014.png (slides 9-14). Slides 10, 11 and 14 were opened as images. Slide 10 is the worked SD table (yellow highlighter circles on values, a student's marks); slide 11 is the CV two-uses and formula slide; slide 14 has two MCQs with circled answers (A and D) and a handwritten "36-28=8". Slides 12 and 13 are text. Slide 15 is THANK YOU; slides 16-19 are a student's handwritten notes, not source.

## Concepts

1. **SD is the square root of the variance; the most commonly used and generally the best measure of dispersion** (p9). Stated. Easy.
2. **SD is in the original units of the data; it assesses the spread of each value from the mean** (p9). Stated. Easy (this is why it beats the variance).
3. **SD, like the mean, is affected by extreme values (outliers)** (p9). Stated. Easy.
4. **Symbols S, SD, sigma** (p9). Sigma is the population SD; the lecture's formula uses n - 1 (sample). See Errata.
5. **Worked SD, steps** (p10): mean, deviations (sum to zero), squares, sum of squares, divide by n - 1, square root. Stated. Medium.
6. **CV = (SD / mean) x 100 %, an index of relative variation** (p11). Stated. Easy.
7. **CV is used for (1) distributions in the same unit with different means, (2) distributions in different units** (p11). Stated. Medium.
8. **Worked CV: group a 19.35 y, SD 1.35 -> 7 %; group b 21 y, SD 5 -> 24 %; b shows more variation** (p12). Stated. Easy.
9. **Different units: age 7 % vs weekly income 65/400 -> 16.25 %; income nearly 9 % more variable** (p13). Stated. Easy.
10. **CV above 20 % = heterogeneous data** (p13, "presence of excessive outliers"). The lecture's guide. See Errata.

## Vocabulary

- **Standard deviation (SD, S, sigma)**: square root of the variance, in the data's units (p9).
- **Deviation**: x minus the mean (p10).
- **Sum of squares**: sum of (x - xbar)^2 (p10).
- **Coefficient of variation (CV)**: SD over mean times 100, a percentage with no units (p11).
- **Relative variation**: spread measured against the size of the mean (p11).
- **Heterogeneous data**: widely scattered; CV above 20 % by the lecture's guide (p13).
- **Outlier**: an extreme value that pulls the mean and SD (p9).

## Figures

1. **p10, worked table.** Left: the question card (SD of length of stay in hours for older women in Jordan Hospital) and the formula S = sqrt(sum (X - xbar)^2 / (n - 1)) with key. Right: a three-column table, 10 rows: X = 61, 70, 112, 74, 104, 97, 85, 132, 125, 70; X - xbar = -32, -23, 19, -19, 11, 4, -8, 39, 32, -23; squares 1024, 529, 361, 361, 121, 16, 64, 1521, 1024, 529. Bottom: sum X = 930, n = 10, xbar = 93; sum of deviations = 0; sum of squares 5550; variance 5550/9 = 616.7; SD = sqrt(616.7) = +/-24.8 hours. All recomputed in code and correct.
2. **p11.** Two cards, "index of relative variation used in" 1 same unit, different means; 2 different units; and the formula CV (%) = (SD / Mean) x 100 with key.
3. **p12-13.** Text worked examples (above).
4. **p14.** Two MCQs (below).

## Numbers (computed in code, Python statistics module)

- x = 61, 70, 112, 74, 104, 97, 85, 132, 125, 70; sum 930; n 10; mean 93.
- deviations -32, -23, 19, -19, 11, 4, -8, 39, 32, -23 (sum 0); squares 1024, 529, 361, 361, 121, 16, 64, 1521, 1024, 529; sum 5550.
- sample variance 5550/9 = 616.667 (slide 616.7); sample SD 24.833 -> 24.8 h. (Population SD with n would be 23.56: not used.)
- CV a: 1.35/19.35 x 100 = 6.98 -> 7 %. CV b: 5/21 x 100 = 23.81 -> 24 %. Difference 24 - 7 = 17 (exact 16.8) percentage points.
- Income CV 65/400 x 100 = 16.25 %; age 7 %; income minus age = 9.25 -> "nearly 9".
- Slide 14 Q2: ages 30, 34, 32, 36, 28: range 36 - 28 = 8 (mean 32, SD 3.16, CV 9.9 %, for reference only).
- Own examples: variance 64 -> SD 8; ward A 10 d, SD 3 -> CV 30 %; ward B 60 d, SD 6 -> CV 10 %; stays 1,2,3,4,5 SD 1.58, with 150 added SD 60.03; mean 50 SD 6 -> CV 12 %; (40,6) 15 %, (50,15) 30 %, (200,50) 25 %, (100,10) 10 %; variance 81 -> SD 9.

## Questions

Slide 14 (both circled answers verified):
- Q1 "Which is NOT a measure of dispersion?" Key A, Median: correct (median is central tendency; range, SD, variance are dispersion).
- Q2 "5 ages 30, 34, 32, 36, 28: the age range?" Key D, 8: correct (36 - 28 = 8; the others are the max 36, the mean 32, the min 28). Note: range belongs to lesson 6.1; it is here because slide 14 puts it here.

Quick checks and practice are specified in full under Questions at the end of the Beats section.

## Possible problems

- **"S, SD, sigma" (p9)**: sigma is the population SD (divide by N); the lecture formula (p10) is the sample SD with n - 1 and says "sample standard deviation". Loose symbol list.
- **"+/- 24.8 hours" (p10)**: SD is a non-negative number; the plus-minus is read as "typical distance either side of the mean". Cosmetic.
- **"Difference between the two groups is 17 %" (p12)**: 24 % - 7 % is 17 percentage points, not 17 per cent. Loose wording.
- **"Group b displays more variation than group a" (p12)**: true by CV (and by SD). Fine. But note a's age SD is smaller too; the point of CV is better made by the income vs age pair.
- **"CV more than 20 % means heterogeneity (presence of excessive outliers)" (p13)**: a rule of thumb, not a standard; high CV means wide scatter relative to the mean, which outliers can cause but need not. Also CV needs a ratio-scale mean above zero (not stated).
- **"Nearly 9 % more variability" (p13)**: 16.25 - 7 = 9.25 percentage points. Loose.
- **Slide 14 Q1 and Q2 keys**: correct. Slide 10's yellow dots and slide 11's red mark are a student's highlighter; ignored.
- **p9 "affected by outliers"**: true; a sentence earlier in lecture says "generally the best", kept as the lecture's.

## Errata

1. SD symbols: taught "SD or S for a sample; sigma strictly for a whole population"; screen shows "s" for the sample with n - 1 and a small sigma tag "population". Voice in `sd` (`names`).
2. "17 %" and "nearly 9 %": voice says "seventeen percentage points" (`pp`) and "nearly nine points more" (`more`); screen shows "17 points" and "+9.25 points".
3. "Above 20 %: heterogeneous, excessive outliers": taught as the lecture's guide ("rule of thumb, not a law"); outliers softened to "widely scattered around the mean" (`caveat`). Screen shows a 20 % line on the CV gauge, labelled "lecture's guide".
4. The +/- before 24.8: drawn as "24.8 h" with a bracket "either side of the mean" and no sign.
5. Slide 14 keys verified, used as given.
6. Variance/SD from lesson 6.1 is recalled in `intro` only; the n - 1 rule is restated ("divide by n minus one") without justification.

## Plan

Taught, in order: (1) backdrop, a ward chart with ten length-of-stay bars; recap that variance is in hours squared; the fix is a square root; (2) SD definition, original units, typical distance from mean, outlier sensitivity, symbols; (3) the worked example, five steps on the ten stays as dots on a number line with deviation arms, then squares as real squares, summing to 5550, /9, root = 24.8, then a band of one SD either side of 93; quick check q1 (variance 64 -> SD); (4) why we need a relative measure; CV formula; groups a and b (7 % vs 24 %); (5) different units: age vs income, unit-free percentages; (6) the 20 % guide on a gauge; quick check q2 (ward A vs B: smaller SD, bigger CV); (7) wrap on the thread picture; 8 practice questions.
Added for length: dot-line deviation arms, squares as drawn squares, the SD band, the ward A/B check, the outlier practice question. Dropped (neighbours cover): range and variance derivation (6.1), IQR as the outlier-proof alternative (7.2), normal-curve rules (not in slides).
Thread (chapter 6): two groups with one mean and different spreads. Opens (intro) on the same two-groups picture from lesson 1 (a wide, b narrow, one shared mean) dimmed, with the third dispersion row "SD" lit and then "CV"; the wrap ends on it with SD arms and CV labels filled.
Opening backdrop and camera: wide hospital ward chart (a wall chart with ten stay bars) pushing to the number line for `work`. Camera pulls back to the two groups for `cv`.
Pacing: 300 s of voice measured (11 clips; 270 s excluding q1, q2, final1, finish), plus 2 checks and 8 practice questions, order: intro, sd, work, q1, cv, units, rule, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (28.6 s) | Ward wall chart: a grid with ten bars (stay hours of 61, 70, 112, 74, 104, 97, 85, 132, 125, 70), a clipboard and bed at the side. Title card top right. | `ward`: bars grow in, one by one. `recap`: a "variance" tag with "hours squared" appears, a question mark pulses over the squared unit. `fix`: a root sign draws over the tag, "SD" and "CV" tags slide in, the two-groups thread picture (a wide, b narrow, same mean) sits dimmed top left. | bars, then the tag | ward chart (page-local); thread picture (kit) |
| `sd` (33.2 s) | Board: "SD = sqrt(variance)" in large type; below, a number line with the ten stays as dots, mean 93 as a line. | `def`: sqrt sign over "variance" draws, "SD" appears; "most used, generally best" ribbon. `units`: the unit label "hours squared" crosses out and "hours" lights. `meaning`: a double-headed arm from the mean line to a typical dot pulses, "typical distance from the mean". `outlier`: an extra dot at 250 appears and the arm lengthens (then removed). `names`: symbols s, SD, sigma appear; sigma tagged "population", "s: sample, n - 1". | the unit label, then the arm | formula line, number line with mean (kit `devLine`) |
| `work` (65.9 s) | Left the data table (X, X - xbar, squared) of ten rows beside a number line with dots; right the running tally. | `data`: rows and dots appear in the order read. `mean`: sum 930, n 10 and the mean line appear, 93. `dev`: each dot grows a signed arm to the mean (blue below, pink above) and the column fills; sum 0 badge. `sq`: each arm becomes a square (area = deviation squared) in the third column; rows 32 and 39 pulse (1024, 1521). `sum`: squares stack into one block 5550. `var`: block / 9 = 616.7 "hours squared". `root`: sqrt sign, a square reshapes into a bar of length 24.8, "24.8 hours". `read`: a band of +/- 24.8 around the mean 93 lights on the number line. | the arms, the squares, the final band | table, `devLine` arms, `squareArea` (kit) |
| `q1` | Side-card quick check over the frozen band picture. | none | card | none |
| `cv` (49.1 s) | Two-groups thread picture: group a (mean 19.35, SD 1.35) and group b (mean 21, SD 5) as two dot strips with their means marked; below them the CV formula. | `why`: question mark over SD 5. `ages`: both strips with SD brackets draw on, data labels. `formula`: CV = SD/mean x 100 draws, "no units, a percentage"; "index of relative variation" ribbon. `ca`: a's SD bracket shrinks next to its mean bar, 7 % writes in. `cb`: same for b, 24 % writes in. `cmp`: b's strip glows ("more variation"); a "17 points" gap marker between 7 and 24. `pp`: "17" changes to "17 percentage points". | the brackets, then 7 % and 24 % | CV card (kit `cvBar`) |
| `units` (38.2 s) | Two cards: age (years, 19.35, SD 1.35) and weekly income (US dollars, 400, SD 65). | `two`: two job cards "1 same unit, different means", "2 different units" light in turn. `age`: age and income cards appear, a crossed-out "1.35 vs 65" caption. `pct`: units peel off both cards, 7 % and 16.25 % bars side by side, CV bars grow. `more`: a bracket between them, "+9.25 points, nearly 9". | the two bars | unit-peel animation; `cvBar` |
| `rule` (24.6 s) | CV gauge from 0 to 40 % with a line at 20 %, the three CVs (a 7, income 16.25, b 24) as markers. | `rule`: the 20 % line draws, "more than 20 %: heterogeneous" label, "lecture's guide". `b`: group b's marker lands in the heterogeneous zone and pulses; a and income stay in the homogeneous zone. `caveat`: the label "widely scattered around the mean" appears; "rule of thumb" tag. | the line, the b marker | `cvGauge` (kit) |
| `q2` | Side-card quick check over the gauge. | none | card | none |
| `wrap` (29.9 s) | Thread picture full: two groups, SD arms and CV tags, a five-step row for SD, the 20 % flag. | `w1`: SD tag with "original units, outliers pull it". `w2`: the five steps light left to right (mean, deviations, squares, sum / n - 1, root). `w3`: CV formula, "different means, different units". `w4`: the 20 % flag lights. | each tag | thread picture |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward wall chart (wide), push to the number line, hold for the table, pull back to the two groups, gauge, thread picture.

## Questions

Quick checks (side cards):
- `q1` id `c-sd`, `choice`: "A group of weights has a variance of 64 kg squared. What is the standard deviation?" Options 8 kg, 64 kg, 4096 kg squared, 32 kg. Right: 8 kg. Wrong: 64 kg (that is the variance's number); 4096 (squared again); 32 (halved). Hint: take the square root. Picture: root sign over a 64 block.
- `q2` id `c-cv`, `choice`: "Ward A: mean stay 10 days, SD 3. Ward B: mean 60 days, SD 6. Which varies more relative to its mean?" Options Ward A, Ward B, both equal, cannot tell. Right: Ward A (CV 30 % against 10 %). Wrong: Ward B (larger SD but a much larger mean); equal; cannot tell (CV answers it). Picture: two CV bars.

Practice (`final1`, 8 questions; numbers computed in code):
1. `p-nd` `choice` (slide 14 Q1): "Which of these is NOT a measure of dispersion?" Options Median, Range, Standard deviation, Variance. Right: Median (central tendency). Wrong: the other three are spread measures. Picture: two baskets, centre and spread, with four chips.
2. `p-range` `choice` (slide 14 Q2): "Five people are aged 30, 34, 32, 36 and 28 years. The age range in years is?" Options 36, 32, 28, 8. Right: 8 (36 - 28). Wrong: 36 (the maximum), 32 (the mean), 28 (the minimum). Picture: five dots on a number line with the span marked.
3. `p-root` `blanks` numbers only: "A sample's variance is 81 kg squared. SD in kg?" Answer 9. Picture: 81 square with a root sign.
4. `p-units` `choice`: "Why is the SD preferred to the variance for describing data?" Right: it is in the original units of the data. Wrong: it is always smaller than the mean (not so); it ignores outliers (it does not); it needs no mean (it does). Picture: kg squared crossed out, kg lit.
5. `p-out` `choice`: "Stays of 1, 2, 3, 4 and 5 days have an SD of 1.58. One patient stays 150 days. What happens to the SD?" Options It rises sharply (to 60.03), It stays about the same, It falls, It becomes zero. Right: rises sharply. Wrong: others; it is affected by extremes like the mean. Picture: five dots then a far dot with the arm stretching.
6. `p-cv` `blanks`: "Mean 50 mm Hg and SD 6 mm Hg. CV in per cent?" Answer 12. Picture: CV formula with the numbers.
7. `p-which` `choice`: "You want to compare the spread of ages (years) with the spread of weights (kg). Which tool?" Options Range, Variance, Coefficient of variation, Median. Right: CV (unit-free). Wrong: range and variance carry units; median is not a spread. Picture: years and kg cards with units peeling.
8. `p-het` `grid` (columns Heterogeneous / Not heterogeneous, `multi: false`): "Apply the 20 % guide." Rows: mean 40, SD 6 (not, 15 %); mean 50, SD 15 (heterogeneous, 30 %); mean 200, SD 50 (heterogeneous, 25 %); mean 100, SD 10 (not, 10 %). Why lines: "15 %", "30 %", "25 %", "10 %". Picture: the gauge with four markers. Four short rows only.

Answer key: q1 8 kg, q2 Ward A, p-nd Median, p-range 8, p-root 9, p-units original units, p-out rises sharply, p-cv 12, p-which CV, p-het N/H/H/N.

## Kit requests

- `devLine({values, mean, ...})`: a number line of dots with the mean line; setters for per-dot signed deviation arms (blue below, pink above) and a +/- band around the mean; must animate arms growing and the band widening, drawn from the rounded values.
- `squareArea`: a deviation arm turned into a square (side = deviation, area = squared) that can slide into a block stack; animates square build and stacking.
- `cvBar({label, mean, sd, color})`: a strip with mean mark and SD bracket plus a percentage bar for CV; animates the bracket shrinking against the mean and the bar growing.
- `cvGauge({max, line})`: horizontal 0-40 % gauge with a threshold line and named markers; animates the line draw and marker landing.
- `twoGroups` (chapter 6 thread, shared with lesson 1): two dot strips with one mean and different spreads; accepts an SD bracket and a CV tag per group and a dim/lit state.
- `stepRow`: a five-step row of chips (mean, deviations, squares, sum / n - 1, root) with a lit index.
- `formulaLine` (via `math.js`): the SD and CV formulas as lit expressions.
Page-local: ward wall chart, units-peel animation, the unit-cross-out caption, table of ten rows.
