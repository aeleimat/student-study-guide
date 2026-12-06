# Chapter 11, lesson 1: r, r Squared and Significance

Source: pages/chapter-11/lesson-01/text.md and page_0001-0006.png (slides 1-6). All PNGs opened. Slide 1 title, slide 2 the summarisation map (correlation branch, thread), slide 3 text (r), slide 4 text plus a figure (two overlapping circles with "r2" in the overlap), slide 5 worked example, slide 6 significance bullets. Neighbours: chapter-10 lessons 1-2 taught r, its sign and strength, scatter plots; chapter-11/lesson-02 (slides 7-12) teaches the four cautions (linear only, restricted range, outliers, causation). Not taught here: sign/strength bands, how to draw scatters, cautions.

## Concepts

1. **r measures a linear relationship between two variables in the same group** that are believed correlated, in direction, strength and significance (p3). Stated. Easy.
2. **r cannot tell which variable predicted which** (p3, bold). Stated. Medium (swap axes, r unchanged).
3. **Coefficient of determination r² = share of variability of the dependent variable predicted by the change of the independent variable; r² is the square of r** (p4, figure of two overlapping circles, overlap labelled r²). Stated. Medium.
4. **Example: height (X, cm, independent) and weight (Y, kg, dependent): r = 0.67, r² = 0.45 = 45 %** (p5). Stated. Easy.
5. **Interpretation: 45 % of the variability of weight is explained by the variability of height; or "height predicts 45 % of change in weight so we can calculate weight using height"** (p5). Stated; second wording loose (see errata).
6. **Statistical significance is shown by the p-value; significant if p <= 0.05** (p6). Stated. Easy.
7. **The correlation is significant if p <= 0.05, meaning r is significantly different from zero** (p6). Stated. Medium.
8. **Conclusion: a significant linear relationship between x and y in the population at alpha <= 0.05** (p6). Stated. Medium.
9. (Extra, flagged "the slide does not say") **p depends on sample size n as well as r**: same r, small n, not significant; big n, significant; significant is not strong. Added for the lesson's length and because the p-value rule is easy to misuse. Computed below.

## Vocabulary

- **Correlation coefficient (r)**; **linear**; **direction, strength, significance**; **dependent / independent variable** (chapter 3: weight / height).
- **Coefficient of determination (r²)**; **variability** (spread of values); **explained** / **predicted**.
- **p-value**; **statistically significant**; **alpha level (alpha)**, the cut-off 0.05; **significantly different from zero**; **population**.

## Figures

- **p4**: two black circles overlapping, "r2" in the lens-shaped overlap, left circle larger. Taught as: left circle = variability of Y (weight), right circle = variability of X (height), overlap = the shared part = r².
- **p5, p6**: text only.

## Numbers (all computed in Python)

Dataset (the picture uses it; 12 children, made up for the lesson, chosen so r rounds to the slide's 0.67):
height cm: 104, 108, 111, 114, 117, 120, 123, 126, 129, 132, 135, 139
weight kg: 17, 21, 25, 19, 20, 20, 24, 27, 23, 22, 24, 28
Computed r = 0.6699 (rounds 0.67); r² = 0.4488 (rounds 0.45); 45 %. The page must compute r, r² and p from these 12 points in code and show 0.67, 0.45, 45 %; p for n = 12, r = 0.6699, df 10, two-sided: t = 2.85, p = 0.0171 (shown "p = 0.017").
- Slide arithmetic: 0.67 x 0.67 = 0.4489 -> 0.45 -> 45 %. Remainder 55 %.
- (-0.8)² = 0.64 -> 64 %. (-0.5)² = 0.25 -> 25 %. (0.8)² = 0.64.
- Sample-size demo, r = 0.67 fixed (two-sided t test, t = r sqrt((n-2)/(1-r²)), Student t integrated numerically):
  - n = 7: t = 2.02, p = 0.0996 (about 0.10), not significant;
  - n = 12: p = 0.0171, significant; n = 20: t = 3.83, p = 0.0012 (about 0.001), significant; n = 30: p = 0.00005;
  - r = 0.20, n = 200: t = 2.87, p = 0.0045 (about 0.005), significant, r² = 0.04 = 4 %;
  - r = 0.20, n = 30: p = 0.289, not significant.
- Voice: 297.6 s total (273 s narrated beats 8; 4 short clips 24.7 s).

## Questions

Slides carry no question slides. Self-checks are written new.

Quick checks (side cards):
- `q1` id `c-r2neg`, `choice`: "r between hours of daily exercise and resting heart rate is -0.5. What is r squared?" Options: 25 % (right: (-0.5)² = 0.25); -25 % (r² is never negative); 50 % (that is |r|, not its square); 5 % (slip of the decimal point). Hint: multiply r by itself.
- `q2` id `c-sig`, `choice`: "In a sample r = 0.3 and p = 0.03. What can we say?" Options: "r is significantly different from zero" (right, p <= 0.05); "Not significant, because r is small" (significance depends on p, not on how big r looks); "Not significant, because p is above 0.01" (the lecture's line is 0.05); "30 % of the variability is explained" (that would be r², which here is 9 %).

Practice (`final1`, 7 questions; each has a picture idea):
1. `p-r2` `choice`: "r = 0.80 between drug dose and response. What is r squared?" Right: 64 %. Wrong: 80 % (that is r); 8 % (decimal slip); 40 % (half of r). Picture: two circles with overlap 64 % shaded.
2. `p-neg` `choice`: "r = -0.70. Which is r squared?" Right: 0.49. Wrong: -0.49 (a square is never negative); 0.70 (that is |r|); 0.14 (twice 0.7 minus... slip). Picture: gauge at -0.70 with the Venn overlap beside it.
3. `p-interp` `choice`: "r = 0.67 between height and weight, so r squared = 0.45. Which is the best statement?" Right: "45 % of the variability in weight is explained by height". Wrong: "67 % of children are tall and heavy" (r is not a percentage of children); "Height causes 45 % of every child's weight" (r² describes variability, not cause); "55 % of the children do not follow the trend" (the rest is other influences, not children). Picture: weight bar with 45 % shaded.
4. `p-sig` `grid` (Significant / Not significant, `multi: false`): "Is the correlation significant at 0.05?" Rows: p = 0.03 (significant); p = 0.05 (significant, the rule is at or below); p = 0.08 (not significant); p = 0.001 (significant). Why lines: "below 0.05", "equals 0.05 counts", "above 0.05", "far below 0.05". Picture: p-value ladder with the 0.05 line.
5. `p-mean` `choice`: "A correlation is statistically significant. This means:" Right: "r is significantly different from zero, so there is a linear relationship in the population". Wrong: "r is close to 1" (significant can be weak); "x causes y" (not shown by a p-value); "p is above 0.05" (that is not significant). Picture: gauge with zero marked and a green tick.
6. `p-limit` `choice`: "Which question can r NOT answer?" Options: how strong the linear relationship is; whether the relationship is positive or negative; whether it is significant; which variable predicted which. Right: which predicted which. Picture: two scatters, axes swapped, r unchanged.
7. `p-blank` `blanks` (numbers): "r = 0.5. r squared as a percentage:" answer 25. Wrong: 50 (that is r as a percentage). Picture: Venn with the overlap.
(optional if length is short: `p-n` choice "Same r = 0.67; with which sample is it more likely significant? 7 children / 20 children", right 20; picture two scatters.) Not included in the seven.

Answer key (builder shuffles): c-r2neg 25 %, c-sig "different from zero", p-r2 64 %, p-neg 0.49, p-interp 45 % explained, p-sig S/S/N/S, p-mean different from zero, p-limit which predicted which, p-blank 25.

## Possible problems

- **"r is a statistical test"** (p3): r is a measure (a statistic); the test is of whether it differs from zero (p6). Loose.
- **"Height predicts 45 % of the change in weight, so we can calculate weight using height"** (p5): loosely worded. r² is the share of variability explained, an approximate prediction, not a calculation, and not a causal share. Loose.
- **"p-value is significant if <= 0.05"** (p6): the p-value itself is not "significant"; the result is. Cosmetic. The 0.05 is a convention, chosen before the study (alpha).
- **"We present the statistically significant difference by the p-value"** (p6): p is a probability (under no relationship, of a result at least this extreme), not the size of a difference. Loose; the lecture level does not define it.
- **Not stated: p depends on sample size, a significant r can be weak.** Added as an extra (concept 9) so the lesson does not leave students thinking significant = strong.
- **r = 0.67, r² = 0.45**: 0.4489 rounds to 0.45. Fine.
- **Slide 5 labels weight as dependent, height independent** (matches chapter 3). r itself is symmetric; r² as well. Consistent with slide 3.

## Errata

1. "r is a statistical test": spoken as "a statistical measure of a linear relationship"; screen word "measure".
2. "Height predicts 45 % of change in weight": taught as the slide says but the voice and a screen caption add "prediction, not proof of cause" (lesson two covers cause).
3. "p-value is significant": voice says "the p-value is significant if it is at or below zero point zero five" (the slide's wording, light), then "the correlation is significant when...". No fuss.
4. Extra, flagged on screen with a small "not on the slide" tag: sample size and weak-but-significant.
5. Dataset is invented (12 children); label "example data" on screen. The slide's own r = 0.67 is the number the lesson uses.

## Plan

Taught, in order: (1) backdrop, a clinic wall with a height chart and a scale, pushing into a scatter of 12 children (height x, weight y) with the r gauge; (2) r: direction, strength, significance chips; the limit "can't tell which predicted which" shown by swapping axes with r unchanged; (3) r²: the two circles, the overlap, r multiplied by itself, the 0-100 % range, negative r gives the same r²; (4) the example: r = 0.67, squared on screen, 0.4489 -> 0.45 -> 45 %, a weight bar with 45 % shaded and 55 % "other things"; (5) interpretation, two wordings, "prediction not proof"; quick check q1; (6) significance: p-value ladder with the 0.05 line, "r differs from zero", conclusion in the population, the 12 children p = 0.017; (7) extra: sample size (n = 7, 20, and weak r = 0.2 with n = 200); quick check q2; (8) wrap (three questions: direction/strength/significance, how much explained, can we trust it); 7 practice questions.
Added for length: swap-the-axes demo, the negative r squared, the sample-size demo. Dropped (neighbours cover): sign and strength bands (10.1/10.2), the four cautions (11.2), Pearson vs Spearman (10.1).
Thread (chapters 10-11, the scatter plot with the r gauge): opens on the summarisation map (slide 2) with "correlation" lit (green #8fd6b0, the others dimmed), pushes to the scatter of 12 children plus the gauge; the gauge needle moves to 0.67; lesson two opens on the same scatter.
Pacing: 297.6 s of voice (12 clips: 8 narrated beats, 2 check clips, final1, finish) plus 2 checks and 7 practice questions.
Order: intro, rdef, r2, example, interp, q1, sig, samples, q2, wrap, final1, finish.

## Beats

Colours: positive correlation orange #f39a2b, r gauge -1 to +1, significance green #8fd6b0, grey #9aa3ad, dependent (weight) pink #ff7aa8, independent (height) indigo #6c8cff, dashed best-fit line cream.

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (25.5 s) | Backdrop: a clinic wall, height chart (ruler strip with a cartoon-free marker) and a weighing scale; summarisation map small top left with "correlation" lit. | `wall`: wall slides in, scale needle wobbles once. `cloud`: camera pushes from the wall into a board with axes (height cm across, weight kg up); the 12 cream dots drop in one by one, rising to the right. `gauge`: dashed best-fit line draws; the r gauge (-1 to +1) appears under it, needle at 0.67 with "r" label, then three small "?" chips pop in: "what does r tell?", "how much explained?", "can we trust it?" | the dots, then the gauge | clinic wall backdrop; scatter with data; r gauge |
| `rdef` (38.0 s) | Scatter and gauge from `intro`. Three chips on the right: Direction, Strength, Significance (the last dimmed). | `r`: title "r = linear relationship, same group". `three`: three chips appear. `dir`: chip "direction" lit; an orange up arrow along the line; a mini scatter with a falling line in blue flashes beside it "minus". `str`: chip "strength" lit; thin tolerance band around the line pulses, points near it. `sig`: chip "significance" lit, "?" . `which`: the scatter flips its axes (dots swap x and y by a smooth rotation about the diagonal; labels height/weight swap) and the gauge needle stays at 0.67; caption "r cannot tell which predicted which". | the chips, then the flip | direction/strength/significance chips; axis-swap transform |
| `r2` (34.0 s) | Two circles (left larger, weight pink; right height indigo) side by side, not yet overlapping, labels "variability of weight", "variability of height". | `venn`: circles draw on, slide together. `overlap`: lens-shaped overlap fills green-gold, label "r²". `def`: caption under: "share of the dependent variable's variability predicted by the independent variable". `sq`: r² = r x r appears with the gauge number 0.67 beside it (value left blank until next beat). `range`: a 0-100 % ruler under the circles; two small gauges: -0.8 and +0.8, both pointing to the same 64 % with the Venn overlap re-sized to 64 %. | the overlap | two circles with variable overlap area (circle-venn piece); r² ruler |
| `example` (31.6 s) | Back to the scatter (12 dots, line). Right panel: "X = height cm (independent)" indigo, "Y = weight kg (dependent)" pink, a tall bar for weight variability. | `ex`: axis labels get their colours and the words "dependent / independent". `r67`: r = 0.67 in big cream type with the gauge needle. `calc`: "0.67 x 0.67 = 0.4489" writes in, then crosses to "0.45 = 45 %". `bar`: a tall weight bar slides in. `share`: the lower 45 % of the bar fills pink-green "explained by height". `rest`: the upper 55 % fills grey "other things" with chips (age, diet, genes, build) dropping in. | the bar | variability bar with explained part (pure function of the fraction) |
| `interp` (27.0 s) | Bar from `example` shrinks to the left; two text lines on the right. | `words`: the two slide wordings appear one after the other as cards ("variability of weight explained by height = 45 %", "height predicts 45 % of the change in weight"). `care`: on the second card a stamp "prediction, not proof of cause" in amber; a gentle shake. | the second card | none |
| `q1` | Side-card quick check over the gauge frozen at r = -0.5 with the exercise / heart rate axis. | none | card | none |
| `sig` (45.1 s) | A p-value ladder (vertical axis 0 to 1 with the cut-off line 0.05 drawn near the bottom, region below green "significant", above grey "not significant"). The scatter with 12 dots small on the left. | `p`: ladder draws on; "p-value" label; a "luck?" thought-chip next to the dots. `line`: the 0.05 line glows, the lower region turns green. `corr`: the gauge reappears with a zero tick and a band around zero labelled "r not different from zero"; the needle at 0.67 is outside the band; caption "r significantly different from zero". `zero`: the zero tick pulses; "0 = no relationship". `concl`: sample (small group of dots) arrows up to a population cloud; caption "significant linear relationship between x and y in the population, alpha <= 0.05". `ours`: a marker drops onto the ladder at p = 0.017 below the line; green tick; label "p = 0.017 (our 12 children)". | the ladder line | p-value ladder with cut-off line and marker (pure function of p); r-near-zero band |
| `samples` (36.8 s) | Three mini scatters with their p-markers on the ladder; "not on the slide" tag. | `n`: the tag, title "sample size matters". `small`: scatter of 7 dots (a subset-looking 7-dot cloud with r = 0.67 the page computes or fixes), marker at p = 0.10 above the line, grey "not significant". `big`: scatter of 20 dots with r = 0.67 and marker at p = 0.001, green. `weak`: scatter of 200 faint dots with a nearly flat cloud r = 0.20, marker at p = 0.005 green, and a tiny sliver Venn "r² = 4 %". `moral`: two chips "r² = how much explained" and "p = can we trust it". | each marker in turn | three mini scatters; Venn sliver |
| `q2` | Side-card quick check over the ladder frozen with the marker at p = 0.03. | none | card | none |
| `wrap` (34.8 s) | The scatter and gauge in the centre, three cards around it. | `w1`: card 1 "r: direction, strength, significance; not which predicts which" lit. `w2`: card 2 "r² = share explained: 0.67 -> 45 %" lit with the Venn. `w3`: card 3 "p <= 0.05: r differs from zero, linear relationship in the population" lit with the ladder. `w4`: three question marks line up as a row of answered tabs "strong? explained? significant?". | each card in turn | none |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: clinic wall (wide), push to the scatter, pull to the circles, back to the scatter and bar, ladder, three small scatters, centre for the wrap.

## Storyboard (key frames)

1. `intro` `cloud`: navy board, a wall-mounted height chart at left, then the axes with 12 cream dots rising right, the dashed cream line half drawn, gauge strip below with orange needle on 0.67.
2. `rdef` `which`: the dots rotating over the diagonal, axes labels swapping, the needle still on 0.67, amber caption.
3. `r2` `overlap`: pink and indigo circles overlapping, the lens filled green-gold with "r²".
4. `example` `calc`: left "0.67 x 0.67 = 0.4489", then "0.45 = 45 %", right a tall bar, 45 % filled.
5. `sig` `ours`: a vertical ladder; the green zone below the 0.05 line; a marker at 0.017 with a green tick.
6. `samples` `weak`: three panels side by side, the third a fuzzy cloud with a sliver Venn "4 %" and a green p marker.

## Kit requests

Shared (`stats.js`):
- `scatterPlot({data, xLabel, yLabel, xColor, yColor, w, h})`: axes plus dots with a dashed best-fit line; setters `.show(p)` (dots drop in count by p), `.line(p)`, `.swap(p)` (axes swap smoothly, labels exchange), `.dim(b)`. Must animate: dots appearing, line drawing, the axis swap. The page can pass the 12-child dataset above (and generated 7, 20 and 200-point sets).
- `rGauge({value, x, y, w})`: -1 to +1 strip with orange/blue colouring, tick marks at -1, 0, +1, needle, "r" label; `.value(v)` as a pure function, `.zeroBand(w, b)` shows a band around zero (the "not different from zero" region), `.lit(b)`.
- `vennPair({a, b, overlap, label})`: two overlapping circles (left larger, pink; right indigo) with a lens-shaped overlap; `.overlap(p)` sets the overlap fraction and resizes the lens (computed from circle geometry, pure function), `.apart(p)` slides the circles from apart to overlapping; `.label(text)`.
- `varBar({explained, color})`: a tall bar with a lower explained part and an upper "other" part; `.fraction(f)`, `.tag(text)`, `.lit(b)`.
- `pLadder({cut: 0.05})`: vertical p axis with the cut-off line, green region below, grey above; `.marker(p, label)` drops a marker at p (log or piecewise scale so 0.001 and 0.1 both read), `.cut(b)` glow.
- `chip({text, color})` and `statCard` for the three-chip and wrap cards (likely already shared).
- `clinicWall`: flat backdrop with a height-chart strip, a scale with a needle, and a wall.
- Also useful (from the summarisation-map thread): `sumMap({lit})` with correlation lit (shared with chapters 5-11).

Page-local: axis-swap flourish layout if not in the kit, the "prediction, not proof" stamp, the three mini scatters for `samples`, the three-card wrap.
