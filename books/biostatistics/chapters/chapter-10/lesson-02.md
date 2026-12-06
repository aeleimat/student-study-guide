# Chapter 10, lesson 2: Scatter Plots: Direction and Strength

Source: pages/chapter-10/lesson-02/text.md and page_0008.png to page_0014.png (slides 8-14). Opened: 9, 10, 11, 12, 13 (8 and 14 are text only). Slide 10 is a figure (six plots with r and a best-fit line; red handwriting "weak" and "No correlation" is a student's, not source). Slide 11 is a figure (six blue-dot plots, red hand-drawn lines and underlines, not source). Slide 14 is THANK YOU.

## Concepts

1. **A scatter plot shows the relationship between two quantitative variables on an x and y axis; when all the pairs of values are plotted, the result is the scatter plot** (p8). Stated. Easy.
2. **Direction: variables can be positively or negatively correlated** (p9). Stated.
3. **Positive correlation: when one variable goes up, the other goes up** (p9, arrows up/up). Easy.
4. **Negative correlation: when one goes up, the other goes down** (p9, arrows up/down). Easy.
5. **Slide 10: r = 0.7 and r = -0.7 (points near the line), r = 0.3 and r = -0.3 (scattered; "weak" is handwritten), r = 0 twice (flat line, no pattern; "no correlation" handwritten).** Figure. Medium.
6. **Slide 11: r = 0.50, 0.90, 1.00 (top) and -0.50, -0.90, -1.00 (bottom); the nearer to the line the stronger; at 1.00 and -1.00 all points lie on the line.** Figure. Medium.
7. **Strength is how closely the points follow a straight line; direction is the sign** (read from slides 10-11; the lecture never states the sentence). Derived, certain.
8. **Slide 12 questions** (Pearson's r): see Questions.

## Vocabulary

- **Scatter plot**: a graph with one point per pair of values, x axis one variable, y axis the other (p8).
- **Positive / negative correlation** (p9).
- **Correlation coefficient r**: from -1 to +1 (lesson one; used on p10-11).
- **Perfect** (|r| = 1), **strong**, **moderate** (about 0.5), **weak** (about 0.3), **none** (0): the lecture's figures label 0.3 as weak (hand) and 0 as no correlation; other words are lesson one's.
- **Best-fit line**: the straight line through the cloud (p10, p11).

## Figures

1. **p10.** 2 rows x 3 columns, axes with arrowheads, no axis labels. Top: r = 0.7 (12 points close to a rising line), r = 0.3 (about 20 points, wide cloud, rising line), r = 0 (about 20 points, horizontal line at mid height). Bottom: r = -0.7 (about 14 points near a falling line), r = -0.3 (about 20 points, falling line), r = 0 (about 20 points, flat line). Lines are thin grey.
2. **p11.** Top row (a) r = 0.50 (about 40 blue dots, broad rising band, red line), (b) r = 0.90 (about 25 dots, narrow band), (c) r = 1.00 (8 dots exactly on a line). Bottom row (d) r = -0.50 (about 30 dots, broad falling band), (e) r = -0.90 (13 dots, narrow falling band), (f) r = -1.00 (7 dots on a falling line). Axes labelled x and y.
3. **p9** is text with red up-arrows and blue down-arrow (positive red, negative blue). The book uses its own colours (positive orange, negative blue).

## Numbers

All computed in Python (script in the scratchpad `plan-10-02`; formulas reproduced here).

Morph data for the shared scatter piece (20 points, x and e both standardised to mean 0 and SD 1 and exactly uncorrelated; y = r*zx + sqrt(1 - r^2)*e gives sample correlation exactly r for any r; checked at 1, 0.9, 0.7, 0.5, 0.3, 0, -0.3, -0.5, -0.7, -0.9, -1):
- zx = [-1.648, -1.474, -1.301, -1.127, -0.954, -0.78, -0.607, -0.434, -0.26, -0.087, 0.087, 0.26, 0.434, 0.607, 0.78, 0.954, 1.127, 1.301, 1.474, 1.648] (= (i - 9.5)/SD, i = 0..19)
- e = [-0.686, 0.31, -0.538, -0.59, -1.288, -0.353, 1.327, 0.54, 1.347, 0.438, 0.673, 0.472, -1.741, 1.406, 1.034, 1.081, -1.547, -1.555, -0.452, 0.121]

Page code should copy these exactly (three decimals) and compute r on screen with a tiny `pearson()` from the points it draws.

Story datasets (ten patients each; r computed in code, rounded to 2 dp):
- **Height (cm) vs weight (kg):** H = 152, 158, 160, 163, 165, 168, 171, 174, 178, 183; W = 52, 50, 60, 57, 70, 60, 72, 66, 76, 68. r = **0.79**, r^2 = 0.63 (r^2 not taught here).
- **Exercise (hours a week, 0..9) vs resting heart rate (beats/min):** E = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9; HR = 82, 86, 78, 80, 70, 76, 66, 74, 64, 68. r = **-0.85**.
- **Shoe size (EU) vs systolic blood pressure (mmHg):** S = 36, 38, 39, 40, 41, 42, 43, 44, 45, 37; BP = 128, 118, 135, 122, 130, 117, 126, 133, 120, 124. r = **-0.04** (about zero, "none").
The page computes each r from its own arrays; narration says only "close to zero" for shoe size and never states 0.79 or -0.85 (the screen shows them).

## Questions

Slide 12's two single-best-answer questions (key on slide 13: 1 C, 2 A, matching the circles). Both keys are correct; options B and D of Q1 and A of Q2 are loose (see problems). Used as practice 1 and 2 with options reworded.

## Possible problems

- Slide 12 Q2 option A "allow us to state mathematically the relation" is vague: r gives a number for the strength and direction of a linear relation (the equation of the line is regression). The key A is right as the only true option (B false: -1 to +1; C and D swapped signs).
- Slide 12 Q1 option B "At least one measurement on each variable is required": true-ish (needs paired measurements), weak as a wrong option. Option D is wrong (Pearson's r is for linear relations). C is the lecture's key.
- Slide 12 Q2 option C/D say "association" for correlation (lecture's loose use: chapter 10 slide 2 separates association from correlation).
- Slide 10's r = 0 plots are not the same as "no relationship": a curved relation can give r about 0 (lesson 11.2). Said as "no linear relationship".
- No axis labels on slide 10; slide 11's blue plots show 25-40 points but the sample is not stated.
- The lecture never defines weak/moderate/strong cut-offs; handwriting calls 0.3 "weak". Use "about 0.3 weak, 0.5 moderate, 0.7 to 0.9 strong" only as read from the figures and lesson one.
- Brief mentioned "curved" figures on slides 10-11: neither slide shows one. Not taught here.

## Errata

1. Slide 12 Q2 option A: reworded on screen to "Gives a number for the direction and strength of a linear relation between two variables" (key still A).
2. Slide 12 Q1 option B reworded to "Needs measurements on only one of the two variables" (false), key C unchanged. Option D kept ("The relation between the variables is not necessarily linear").
3. Slide 12 Q2 options C and D keep "association" in the first drafts of choice text; say "relationship" instead.
4. Handwriting ("weak", "No correlation", red lines, underlines) is not source; the page labels r = 0.3 "weak" because lesson one's scale agrees.
5. r = 0 reads "no linear relationship", not "no relationship" (caption and voice).

## Plan

Taught, in order: (1) ward backdrop with a clipboard of ten patients' heights and weights, camera pushes into the data table, then the plot; (2) building the plot: axes, each patient one dot, the cloud (p8); (3) direction: positive (height-weight, climbing cloud), negative (exercise-heart rate, sliding cloud), up/up and up/down arrows (p9); quick check q1; (4) strength: the best-fit line, closeness, the r gauge with sign and size; (5) slide 10 and 11 as a six-plot sweep driven by the shared morph (0.3, 0.7, -0.7, -0.3, 0.5, 0.9, 1, -1); (6) direction and strength are separate: -0.9 beats +0.5; quick check q2; (7) the oval trick (slim oval strong, round oval none, tilt = sign); (8) no pattern: shoe size vs blood pressure, flat line, r about 0 (p10 r = 0); (9) what a scatter plot needs (two quantitative variables, paired); (10) wrap on the thread picture; 7 practice questions.
Added for length: the clinical datasets, the oval trick, the pairs note. Dropped (neighbours cover): r itself and the Pearson/Spearman choice (10.1), r squared and significance (11.1), curved and outlier cautions (11.2), causation (10.1/11.2).
Thread (chapters 10-11, scatter plot with the r gauge): opens on the cloud with the gauge needle, the cloud and the gauge move together. Lesson 1 builds it; this lesson turns it into the morph from -1 to +1; the wrap parks the needle at 0.79 for the clinic data and shows the gauge sign/size labels.
Pacing: 290.7 s of voice (14 clips: 11 narrated beats plus q1, q2, final1, finish; measured), 2 checks, 7 practice questions.
Order: intro, plot, dir, q1, line, strong, sign, q2, oval, none, need, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (18 s) | Backdrop: ward with two beds and a doctor's clipboard (flat); clipboard shows a 2-column table of ten patients: height, weight. Title card top right. | `ward`: ward slides in, clipboard bobs. `table`: camera pushes to the clipboard, ten rows type in (the story data). `board`: table moves left and an empty scatter frame (axes) draws on at right; chapter thread gauge dim. | clipboard, then frame | ward backdrop, clipboard (page-local); axes frame (kit) |
| `plot` (28 s) | Scatter frame with x axis "height (cm)" and y axis "weight (kg)". Left: the ten-row table. | `pair`: row 1 highlighted. `axes`: axis labels light. `dots`: each row in turn highlights and a cream dot drops from the row to its place, ten dots spread across the time (the voice says "each patient is one point"). `cloud`: all ten dots pulse, a soft cyan oval hugging them. Readouts of r not yet shown. | row, dot landing, cloud | dot-from-row animation (page-local) |
| `dir` (34 s) | Two scatter frames side by side: left height-weight, right exercise-heart rate; below each a pair of arrows. | `dirt`: title "direction"; both frames appear, dots drawn but dim. `pos`: left frame lit, up arrow beside "height", up arrow beside "weight", an orange arrow line sweeps lower left to upper right along the cloud; label "positive" in orange. `neg`: right frame lit, up arrow beside "exercise hours", down arrow beside "heart rate", blue arrow line sweeps upper left to lower right; label "negative" in blue. | each frame in turn | arrow pair (page-local) |
| `q1` | Side-card quick check; the right frame stays frozen. | none | card | none |
| `line` (20 s) | One frame, the height-weight cloud. | `fit`: dashed cream best-fit line draws through the cloud. `near`: thin dashed brackets from every dot to the line grow (the distances), all short, "strong" tag; then a loose cloud (r about 0.3) fades in beside it for contrast with long brackets, "weak" tag (one cloud at a time: fade the first fully out before the second shows). `gauge`: the r gauge slides in below, needle from -1 to +1 with "sign = direction" at the left/right halves and "size = strength" labels. | line, brackets, gauge | residual brackets (kit or page); r gauge (kit) |
| `strong` (44 s) | The six-plot sweep: a 2 x 3 grid of small scatter frames using the same 20 points with different r. Gauge under. | `s7`: top-left frame r = 0.7 lit (others dim), the line and gauge needle at 0.7. `s3`: r = 0.3 lit, tag "weak". `neg7`: bottom frames r = -0.7 then -0.3 light one after the other. `six`: the grid redraws as slide 11 (0.50, 0.90, 1.00 above; -0.50, -0.90, -1.00 below): 0.50 lit, then 0.90 lit and the dots visibly slide closer to the line (the morph). `perfect`: at 1.00 all dots on the line, "perfect" tag; then -1.00 likewise, "perfect negative" tag. | the lit frame and the gauge needle | morph scatter grid (kit `scatterR`) |
| `sign` (17 s) | Two frames: r = -0.9 (blue, tight) and r = +0.5 (orange, wide), each with its |r| bar under it. | `twoq`: two question chips "uphill or downhill?" (points to the tilt) and "how tight?" (points to the bar). `nine`: the |r| bars grow: 0.9 beats 0.5; the 0.9 frame gets a gold tick "stronger". | the two bars | |r| bar (page-local) |
| `q2` | Side-card quick check over four tiny scatters labelled with r. | none | card | none |
| `oval` (26 s) | One 20-point cloud at r = 0.9 with a cyan oval hugging it. | `ov`: oval draws round the cloud. `thin`: the oval is slim, "strong". `fat`: the cloud morphs to r = 0.3 and the oval fattens, "weak". `none2`: morph to r = 0, the oval becomes a circle, "none". `tilt`: morph to r = -0.5, the oval slants down to the right; a small tilted arrow, "tilt = direction; thinness = strength". | oval | oval fit (page-local ellipse from the points' covariance; draw from the same rounded values) |
| `none` (27 s) | Shoe size vs blood pressure frame, ten grey dots (the "none" colour), flat dashed line, r gauge showing -0.04. | `shoe`: frame, axis labels, dots appear. `flat`: dashed best-fit line draws, nearly flat; r gauge needle sits at about zero; caption "no linear relationship". `round`: two small frames from slide 10 (r = 0 x2, flat line) appear beside it. | flat line, needle | |
| `need` (23 s) | A patient token with two small tags (height, weight) and a dot dropping to the plot. Then an axis diagram: x "what we think explains", y "what it may affect". | `pairs`: two tags join into one dot from the same token; caption "both quantitative, same patient". `axes2`: the axis diagram with a small independent (indigo) and dependent (pink) tag from chapter 3. | the token and dot | person token (kit) |
| `wrap` (24 s) | The chapter thread: scatter cloud with the r gauge, one frame at a time. | `w1`: a cloud builds from dots. `w2`: it morphs to +0.9 (orange, "both rise") then -0.9 (blue, "one rises, one falls"). `w3`: a tight and a loose cloud with brackets. `w4`: the needle moves to 0 (flat line) then to +1 (points on the line). | the gauge | thread piece (kit) |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward (wide), push to the clipboard, push to the scatter frame, hold on a single frame for `line`, pull back to the six-plot grid, push in to two frames for `sign`, centre for `oval`, back to wide for the wrap.

## Storyboard

1. `intro` end: left, the clipboard table (ten height, weight rows); right, empty axes with an arrow dropping from row 1.
2. `plot` end: ten cream dots in a cloud climbing to the right, the cyan oval hugging them, axis labels in the series colours.
3. `dir`: two frames; left an orange diagonal arrow with "positive: up, up"; right a blue arrow with "negative: up, down".
4. `strong`: 2 x 3 grid, each frame small with its r under; the lit frame at r = 0.9 shows dots tight against the dashed line; the gauge needle at 0.9.
5. `sign` end: two frames, blue -0.9 with a long gold bar and orange +0.5 with a short bar.
6. `none`: grey dots scattered with a flat dashed line and the needle at the gauge centre.

## Questions

Quick checks (side cards):
- `q1` id `c-dir`, `choice`: "As the hours of exercise rise, the resting heart rate falls. What kind of correlation is this?" Options: positive, negative, none, perfect. Right: negative. Wrong: positive (that needs both to rise); none (there is a clear trend); perfect (the points are not all on one line). Hint: does the second variable rise or fall?
- `q2` id `c-strong`, `choice`: "Which value of r shows the strongest relationship?" Options: +0.5, -0.9, +0.3, -0.7. Right: -0.9. Wrong: +0.5 (the sign is only the direction; look at the size), +0.3 (weakest), -0.7 (tighter than the others except -0.9). Picture: four tiny scatters from the morph.

Practice (`final1`, 7 questions):
1. `p-pear` `choice` (slide 12, Q1): "The Pearson correlation:" Options: A "is used to quantify the relation between two nominal variables"; B "needs measurements on only one of the two variables"; C "is used to quantify the relationship between two continuous variables"; D "describes a relation that is not necessarily linear". Right: C. Wrong: A (nominal data uses association, chi-square), B (needs both), D (it is for linear relations). Picture: a scatter of two continuous variables.
2. `p-r` `choice` (slide 12, Q2): "The Pearson correlation coefficient r:" Options: A "gives a number for the direction and strength of a linear relation between two variables"; B "ranges from 0 to 1 in all cases"; C "+1 is a perfect negative relationship"; D "-1 is a perfect positive relationship". Right: A. Wrong: B (it runs from -1 to +1), C (+1 is perfect positive), D (-1 is perfect negative). Picture: the -1 to +1 gauge.
3. `p-dir` `grid` (Positive / Negative, `multi: false`): "Which direction?" Rows: height and weight (positive), hours of exercise and resting heart rate (negative), age of a child and height (positive), cigarettes a day and lung capacity (negative). Why lines: "both rise", "one falls", "both rise", "one falls". Picture: two arrow pairs. Note: do not teach the cigarette claim as a measured fact; keep it as an illustration ("tends to").
4. `p-match` `grid` (Positive / Negative / None, `multi: false`): "Name each plot." Rows: three small scatters at r = 0.7, -0.5 and 0 drawn with the shared morph. Why lines: "uphill", "downhill", "no pattern". Picture: the three plots.
5. `p-strong` `choice`: "Which plot has the strongest relationship?" Four tiny scatters labelled r = 0.3, -0.5, 0.9, -0.7 (or "which r?" with the options as numbers). Right: r = 0.9. Wrong: -0.7 (tight but looser than 0.9), -0.5, 0.3 (weak). Picture: the four scatters.
6. `p-perfect` `choice`: "What do the points look like when r = -1.00?" Options: all on a falling straight line; scattered with no pattern; all on a rising straight line; in a loose downward band. Right: all on a falling straight line. Wrong: no pattern (that is r = 0), rising (that is +1), loose band (that is about -0.5). Picture: the slide's (f) plot.
7. `p-none` `choice`: "Shoe size and blood pressure give r = -0.04 for ten patients. What does that say?" Options: almost no linear relationship; a strong negative relationship; a perfect relationship; a strong positive relationship. Right: almost no linear relationship. Wrong: the other three need |r| well above zero. Picture: the grey cloud with the flat line.

Answer key (choice indexes fixed by the builder after shuffling): q1 negative, q2 -0.9, p-pear C text, p-r A text, p-dir pos/neg/pos/neg, p-match pos/neg/none, p-strong 0.9, p-perfect falling line, p-none almost no linear.

## Kit requests

- `scatterR({x, y, w, h, r, color, ...})`: framed scatter axes with the 20 morph points (zx, e above) at correlation r, setter `.r(v)` as a pure function of v (points and best-fit line, line dashed cream); must animate smoothly while r moves from -1 to +1 and recolour orange / blue / grey by sign.
- `rGauge({min:-1, max:1})`: horizontal -1 to +1 needle with sign and size labels, `.value(v)`; animates needle.
- `scatterFrame({xLabel, yLabel, points})`: axes with labelled arrowheads and dots placed from data arrays with `.dot(i, p)` revealing one point at a time (also used for the three story datasets) and `.bestFit(p)` growing the line.
- `residualBrackets(frame)`: thin brackets from each point to the best-fit line, `.show(p)` and grows with the distance.
- `pearson(xs, ys)` helper returning r.
- `personToken` (faceless flat patient) for the intro and need beats.
Page-local: ward backdrop, clipboard, arrow pairs, |r| bars, oval fit, dot-from-row drop.
