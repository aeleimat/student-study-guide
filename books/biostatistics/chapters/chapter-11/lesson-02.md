# Chapter 11, lesson 2: Cautions in Interpreting Correlation

Source: pages/chapter-11/lesson-02/text.md and page_0007.png to page_0012.png (slides 7-12). All PNGs opened. Slide 7 has a figure (three scatter plots a, b, c with empty green boxes where r values were meant to go), slide 8 a figure (two red scatter plots, r = 0.46 and r = 0.34), slide 9 text only, slide 10 questions (with a red tick on each answer and a student's handwriting), slide 11 the key (1 C, 2 B), slide 12 "THANK YOU". The handwriting on slide 10 (a "which r is significant?" note with p = 0.9, 0.8, 0.01, and "HR & Age r = (-0.28)^2 = 7.8 %") is not source; only its r-squared sum is reused, recomputed.

## Concepts

1. **Correlation should be used with caution, or not at all, in certain situations** (p7). Four are listed. Easy.
2. **Caution 1, linear only: r says how much two variables are linearly related, not how related they are in general; a strong, even perfect, relationship may be curvilinear** (p7). Medium. The picture: three scatter plots (a rising curve, a U, a cluster with one far point).
3. **Caution 2, restricted (truncated) range: if the full range of one or both variables is not available, correlation is smaller and can deceive** (p8). Medium.
4. **Caution 3, outliers: an on-line outlier inflates r, an off-line outlier deflates r** (p8; slide figure r = 0.46 vs 0.34). Medium.
5. **Caution 4, correlation is not causation: a strong relation does not mean one variable causes the other** (p9). With X and Y correlated we cannot know: X causes Y, Y causes X (or both), or a third variable Z causes both. Easy.
6. **Practice facts**: the stronger correlation is the one farther from zero, whatever its sign (r = -0.90 beats 0.70); a correlation is significant when p is at or below 0.05 (p = 0.03).

## Vocabulary

- **Linear relationship**: points lie along a straight line (p7).
- **Curvilinear relationship**: a relationship that follows a curve (p7).
- **Restricted (truncated) range**: only a narrow part of a variable's values is available (p8).
- **Outlier**: a point far from the rest. **On-line outlier**: lies along the trend line, inflates r. **Off-line outlier**: lies away from the line, deflates r (p8).
- **Inflate / deflate**: make r artificially larger / smaller (p8).
- **Causation (causality)**: one variable produces a change in the other (p9).
- **Third variable Z**: a variable that causes both X and Y (p9). Chapter 3's confounder, named only as a link ("the confounder from chapter three"), not re-taught.
- **Significant**: p at or below 0.05 (lesson one).

## Figures

1. **p7, three scatter plots with x and y axes, labelled (a), (b), (c)**, each with an empty green box top left. (a) nine points rising in a convex curve (steep at the right). (b) a U: points fall then rise. (c) a tight cluster of ten points at the right-bottom and one lone point far top-left. Our lesson redraws (b) as the main figure (see Numbers) and mentions (a) and (c) only if the picture worker wants them as faint extras.
2. **p8, two scatter plots of about 100 red points with a red best-fit line**. Left: r = 0.46, one point far up on the line at the top right. Right: r = 0.34, the same cloud with a point far off the line at the bottom right. Not recomputable (the picture has no data); our lesson recreates the idea with its own 12 points and quotes the slide's r = 0.46 and 0.34 as the lecture's numbers.
3. **p9, text only**: green box "Correlation does not denote causality"; the X, Y, Z questions.
4. **p10 and p11, questions and key.**

## Numbers

All computed with numpy in code (scratch folder `scratchpad/plan-11-02/d.py`, `d2.py`); the page must recompute r from the arrays below, not type it.

- **U shape (caution 1).** x = 0..8 (body mass index, scaled, illustrative), y = (x - 4)^2 = [16, 9, 4, 1, 0, 1, 4, 9, 16]. **r = 0.00 exactly** (the line is flat). Every point is on the curve y = (x - 4)^2.
- **Restricted range (caution 2).** Twenty patients, height h (cm) and weight w (kg):
  h = [150,152,154,156,158,160,162,164,166,168,170,172,174,176,178,180,182,184,186,188]
  w = [55,50,62,56,68,60,64,72,60,70,66,76,64,74,80,70,86,76,84,90]
  **Full range r = 0.87** (0.8746). Keep heights 162 to 174 cm: **7 patients (162 to 174), r = 0.20** (0.1963). Dimmed points = the 13 left out.
- **Outliers (caution 3).** Twelve points: x = [2,3,3,4,5,5,6,6,7,8,8,9], y = [3,2,5,3,6,4,7,5,6,6,8,5]. **Base r = 0.69** (0.6937). Add (16, 11), on the trend: **r = 0.86** (0.8587, inflated). Add (16, 1) instead, off the trend: **r = -0.10** (-0.1003, deflated). The slide's own pair: 0.46 and 0.34.
- **Causation (caution 4).** Twelve months, temperature t = [5,7,12,16,21,25,28,27,22,16,10,6] degrees C; ice cream sales ic = [20,24,38,52,70,88,96,92,72,50,30,22] (hundreds of cones); sunburn cases sb = [2,3,8,12,25,40,48,44,28,10,4,2]. r(ice, sunburn) = **0.98** (0.9798); r(temp, ice) = 0.996; r(temp, sunburn) = 0.962. Invented illustrative data, say "an example".
- **Practice r-squared**: r = -0.28 gives r^2 = 0.0784, **7.8 %** (the student's note, recomputed).
- Slide 10: 4 options each for 2 questions.

## Questions

Quick checks (side cards, in lesson):
- `q1` id `c-curve`, `choice`: "Nine points form a perfect U shape and r is zero. What does that tell us?" Right: there is no straight-line relationship, but the variables may still be strongly related. Wrong: the variables are unrelated (a perfect curve is a relationship); the data must contain an error (no, r is right for a line); the relationship is negative (a flat line has no direction). Hint: r only looks for straight lines. Picture: the U with the flat line (frozen after `zero`).
- `q2` id `c-ice`, `choice`: "Ice cream sales and sunburn cases are strongly correlated (r = 0.98). What is the best explanation?" Right: a third variable, hot sunny weather, raises both. Wrong: ice cream causes sunburn; sunburn makes people buy ice cream; the correlation must be a calculation error. Picture: the two curves over twelve months (frozen after `ice`).

Practice (`final1`, 7 questions; from slide 10 plus our own, answers verified):
1. `p-strong` `choice`, slide 10 Q1: "Which correlation coefficient is the strongest?" Options A r = 0.26, B r = 0.70, C r = -0.90, D r = 0. Right: C, r = -0.90 (strength is the distance from zero; the sign gives direction only). Wrong: B (0.70 is closer to zero than 0.90); A, D (weak, none). The slide's key (C) is correct. Picture: a gauge from -1 to +1 with the four values as ticks, -0.90 nearest the left end.
2. `p-sig` `choice`, slide 10 Q2: "Which correlation is significant?" Options A p = 0.6, B p = 0.03, C p = 0.78, D p = 0.1. Right: B, p = 0.03 (at or below 0.05). Wrong: the others are above 0.05. The slide's key (B) is correct. Picture: a p-value line with the 0.05 cut-off and four ticks, green below the cut.
3. `p-curve` `choice`: "A scatter plot shows a perfect curve, yet r is near zero. Which caution applies?" Options: the correlation coefficient measures only linear relationships; restricted range; an outlier; correlation is not causation. Right: linear only. Picture: the U with its flat line.
4. `p-range` `choice`: "A study enrols only patients between 162 and 174 cm tall. What happens to the correlation between height and weight?" Options: it gets smaller (truncated range); it gets larger; it is unchanged; it becomes -1. Right: it gets smaller (in our example from 0.87 to 0.20). Picture: the 20 points with the band, 13 dimmed.
5. `p-outl` `grid` (On-line / Off-line, `multi: false`): "Does this outlier inflate or deflate r?" Rows (three short): "one far point on the trend line: inflates" / "one far point away from the line: deflates"; use column labels **Inflates r / Deflates r**; rows: "On the trend line" (inflates), "Away from the line" (deflates), "At the top right, on the trend" (inflates). Why lines: "pulls r up", "pulls r down", "pulls r up". Picture: the base cloud with a ghost point.
6. `p-cause` `choice`: "X and Y are strongly correlated. Which statement is correct?" Options: we cannot tell whether X causes Y, Y causes X, or a third variable Z causes both; X must cause Y; Y must cause X; Z cannot be involved. Right: the first. Picture: the X, Y, Z triangle.
7. `p-r2` `blanks` (numbers): "A study of heart rate and age finds r = -0.28. What percentage of the variability does r squared explain? Give a number with one decimal." Answer 7.8 (tolerance 0.1; 0.0784 = 7.8 %). Hint: square r. Picture: the gauge with a bar 7.8 % filled. (Lesson one's r squared; if the page worker prefers choice, offer 7.8 % with 28 %, 0.28 %, 52.8 %.)

Answer key (choice index from 1, fixed by the builder after shuffling): p-strong C, p-sig B, p-curve linear only, p-range smaller, p-outl inflates/deflates/inflates, p-cause "cannot tell", p-r2 7.8.

## Possible problems

- Slide 7 heading "Correlation represents a linear relations" (grammar). Cosmetic.
- Slide 7 "strong perfect relationship but not linear": fine, but a perfect curve does not always give r near zero; a rising curve (like (a), y = x^2) still has r about 0.98. Loose: the lesson uses the U shape, where r is exactly zero, and says "can hide behind zero", not "always zero".
- Slide 7's three green boxes are empty (the r values were removed). Not source; we show our own.
- Slide 8: "a correlation is smaller if the range is truncated": true for a linear relationship; strictly, the size of r falls. Said as the lecture says it.
- Slide 8: "on-line outliers inflate, off-line deflate": a simplification (an outlier far along the line inflates; one away from the line deflates); fine for the lecture. The slide's figure has no data, so r = 0.46 and 0.34 are quoted, not checked.
- Slide 9: "correlation does not denote causality" is right. It omits chance (coincidence) as a fourth explanation; the lesson does not add it.
- Slide 10 Q1 "stronger": fine, key C correct. Q2 "which correlation is significant" lists p-values not correlations: loose wording; the lesson rewords to "which result is significant" with the p-values.
- Student's handwriting on slide 10 (which r is significant, p = 0.9 ...) is not source. Its r^2 = 7.8 % is correct (0.0784).

## Errata

1. Slide 7 heading grammar: written "Correlation represents a linear relationship".
2. Slide 7 "perfect but not linear": use the U (r = 0), and say a near-zero r "does not mean no relationship". A curved relationship may still give a high r (the rising curve) but then the line is the wrong description; not mentioned on screen.
3. Slide 10 Q2 wording: "Which correlation is significant?" becomes "Which result is significant?", the p-value is the evidence of significance (lesson one). Key unchanged (B).
4. Slide 8's r values quoted as the lecture's, our own 12 points shown for the demonstration (r computed).
5. Slide 7's empty green boxes ignored.
6. The student's handwriting ignored except the recomputed r-squared (7.8 %) in practice question 7.

## Plan

Taught, in order: (1) backdrop, a clinic wall with a scatter plot and the r gauge, four warning lights named; (2) caution one: the U shape, r = 0.00, flat line, curvilinear; quick check q1; (3) caution two: 20 height and weight points, r = 0.87, band 162 to 174 cm keeps 7, r = 0.20; (4) caution three: 12 points r = 0.69, on-line outlier r = 0.86, off-line r = -0.10, the slide's 0.46 and 0.34; (5) caution four: X, Y, Z triangle, ice cream and sunburn with the sun as Z; quick check q2; (6) wrap on the gauge, four lights; 7 practice questions.
Added for length: the worked data sets for cautions 1 to 3 (the slide figures have no data), the ice cream example, the r-squared practice item. Dropped (neighbours cover): r, r squared and the p-value (lesson one), scatter-plot reading (chapter 10), confounding as a design topic (chapter 12).
Thread (chapters 10 to 11, the scatter plot with the r gauge): opens on the clinic wall scatter plot and gauge; the wrap returns to the gauge with four warning lights (curve, range, outlier, causation) lit one after another.
Pacing: measured 256.6 s of voice (10 clips: 6 narrated beats 235.4 s, two checks 12.9 s, final1 4.4 s, finish 3.9 s) plus 2 checks and 7 practice questions. The lesson plays about 6 minutes with checks and practice.
Order: intro, lin, q1, range, outl, cause, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (29.2 s) | Backdrop: a clinic wall with a framed scatter plot (about 25 cream dots, orange rising dashed line) and, beside it, the r gauge (-1 to +1). Title card. | `wall`: frame and dots drop in. `gauge`: gauge draws, needle rests at +0.67 (lesson one's number). `four`: four small warning-light badges in a row under the gauge appear one per word said (Linear only, Restricted range, Outliers, Causation), all dim. | the plot, then the gauge, then the badges | clinic wall backdrop (page-local); scatter + gauge thread (kit) |
| `lin` (46.0 s) | Push in from the wall to a large plot, axes "BMI" and "risk score". Nine points fixed (Numbers). A badge 1 lit. | `pts`: nine points pop in left to right and a faint curve y = (x - 4)^2 draws through them (not as a line "fit"); caption "low and high both risky". `fit`: dashed cream best-fit line draws, lying flat at y = 4.89. `zero`: r gauge needle swings to 0 with a "r = 0.00" readout. `name`: the curve brightens, label "curvilinear". `rule`: label "r sees only straight lines"; the flat line fades, a small "plot first" eye icon blinks. | the U, the flat line, the needle | U data; gauge needle animates with the line |
| `q1` | Side-card quick check over the plot frozen after `zero`. | none | card | none |
| `range` (42.8 s) | 20 height-weight points (Numbers), cream dots, x 150 to 190, y 50 to 90, orange best-fit line, readout "r = 0.87". Badge 2 lit. | `full`: dots appear, line draws, readout counts to 0.87. `cut`: a gold band slides over 162 to 174 cm; the 13 outside dots dim to 20 %, line and readout update to the 7 inside dots; band label "enrolled: 7 of 20". `low`: line redraws almost flat, readout counts down to 0.20 (grey, weak). `why`: the dimmed dots flash back (pure function of t) and the readout returns to 0.87 with the caption "same relationship, narrower window". | the band, the readout | band selector; correlation readout with count tween |
| `outl` (47.7 s) | The 12-point plot, x 0 to 18, y 0 to 12, line and readout "r = 0.69". Badge 3 lit. | `base`: 12 dots, line, readout 0.69. `on`: a red ringed outlier at (16, 11) falls in at the right on the trend; line steepens and readout rises to 0.86, label "on-line outlier: inflates". `off`: that outlier slides down to (16, 1); line drops, readout falls to -0.10, label "off-line outlier: deflates". `slide`: two small side thumbnails (the lecture's "r = 0.46" and "r = 0.34") appear. `look`: the red ring pulses with an eye icon. | the red outlier, the readout | outlier point with state function of t; thumbnails with labels |
| `q2` | Side-card quick check over the ice cream plot frozen after `ice`. | none | card | none |
| `cause` (43.7 s) | Left: two nodes X and Y with a double-headed "?" arrow (slide 9). Then the 12-month example. Badge 4 lit. | `xy`: X and Y nodes, arrows "X -> Y?" and "Y -> X?" blink in turn. `z`: a node Z (amber, like the chapter-3 confounder) appears above with two arrows down to X and Y. `ice`: X becomes "Ice cream sales" and Y "Sunburn cases"; two monthly curves over twelve months (computed data) rise and fall together; readout r = 0.98. `sun`: Z becomes a sun icon, labelled "hot weather", two arrows to X and Y light; the X to Y arrow gets a red cross. `none`: the green slide banner "Correlation does not denote causality" slides in. | the triangle, then the cross | X Y Z triangle; month curves; sun icon |
| `wrap` (26.0 s) | Back on the gauge, the four badges in a row, lit one by one. | `w1`: gauge with plot. `w2`: badge 1 lit, mini U. `w3`: badge 2 lit, band. `w4`: badge 3 lit, ringed outlier up/down arrows. `w5`: badge 4 lit, X Y Z. | each badge | four-badge gauge |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: wall (wide), push to the U plot, same plot for range and outliers with a slow pan, cut to the triangle, pull back to the gauge for the wrap.

## Storyboard

1. **intro**: navy board, a wooden-framed plot on a pale clinic wall, left; the gauge to its right; four dim lights below. Title "Cautions in interpreting correlation" top right.
2. **lin, after zero**: big plot, nine points on a clear U, dashed cream flat line cutting through the middle, the gauge needle at 0, readout "r = 0.00", caption "a perfect curve, but no straight line".
3. **range, after cut**: 20 points, seven bright between two gold bands, 13 dim; readout 0.87 striking out into 0.20.
4. **outl, after off**: 12 cream dots, red ringed point bottom right, line falling, readout -0.10; ghost of the previous on-line point faint at the top right.
5. **cause, after sun**: X "Ice cream sales" and Y "Sunburn cases" linked by a crossed arrow; sun icon above with arrows to both.

## Kit requests

Shared (`stats.js`):
- `scatterPlot({data, xr, yr, x, y, w, h, xLabel, yLabel})`: axes with ticks and labelled ends, dots as data tokens; `.dim(indexSet, a)`, `.add(point, t)` (a point that falls in, pure function of t), `.fit(p)` best-fit dashed line drawn from the shown points (recomputed each frame from the dots at alpha above 0.5), `.band(lo, hi)` highlight a range on x.
- `rGauge({x, y, w})`: the -1 to +1 gauge (negative blue, positive orange, none grey) with needle `.set(r)` and numeric readout `corrReadout` showing r to two decimals; part of the chapters 10 and 11 thread.
- `outlierRing`: red ring and glow around one point with a label (on-line / off-line).
- `warnBadges(list)`: a row of lit/dim lesson-point badges `.lit(i)`.
- `xyzTriangle({x, y, z})`: three nodes with arrows, `.q(arrowName)` blink, `.cross(arrowName)` red cross, `.sun()` for Z icon.
- `seasonCurves`: two twelve-month line charts on shared x axis with month labels (can be page-local).
- Clinic wall backdrop with a framed plot (page-local).
Page-local: U-curve overlay, the heights data selector, example data arrays, thumbnails of the slide's r = 0.46 and 0.34.
