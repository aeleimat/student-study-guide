# Chapter 1, lesson 2: Types of Statistics

Source: pages/chapter-01/lesson-02/text.md and page_0005.png to page_0011.png (slides 5-11). PNGs 5, 8, 9 and 11 opened (slide 5 is a two-card title slide; 8 a two-column comparison; 9 and 11 text panels with a bell-curve icon and a clipboard icon). Slides 6, 7, 10 match their text layer. Student handwriting (Arabic glosses, circles, ticks, underlines) is not source. Every slide carries the same side list of seven "Importance and uses" (lesson three's topic, not taught here).

## Concepts
1. **Two types: descriptive and inferential** (p5). Easy.
2. **Descriptive**: collecting, organizing, summarizing, presenting data; main features of the dataset; does not generalize beyond the data (p6). Examples: mean age 52 years; 35 % smokers; tables, graphs, charts.
3. **Inferential**: sample to larger population; estimation, hypothesis testing, strength of evidence; depends on probability (p7). Examples: new drug vs standard; prevalence of hypertension from a sample; survival difference significant?
4. **Comparison** (p8): descriptive summarizes the data you have, describes the sample, uses tables, graphs and summary measures; inferential concludes about a population from a sample, tests hypotheses and estimates parameters, gives measures of uncertainty (confidence intervals, p-values). Names only.
5. **Parametric** (p9): assume a specific distribution (usually normal); continuous data; assumptions such as normality and homogeneity of variances. t-test, ANOVA, linear regression.
6. **Non-parametric** (p10): no assumed distribution; non-normal or ordinal data; small samples or non-normal. Chi-square, Mann-Whitney U.
7. **Univariate / bivariate / multivariate** (p11): one variable (describes distribution and central tendency; mean age); two variables (association, exposure and outcome; smoking and lung cancer); more than two (adjusts for confounders, independent predictors; multiple regression).

## Vocabulary
Descriptive, inferential, sample, population, estimation, hypothesis testing, probability, parameter, confidence interval, p-value (names), parametric, non-parametric, normal distribution, homogeneity of variances, continuous, ordinal, t-test, ANOVA, linear regression, chi-square, Mann-Whitney U, univariate, bivariate, multivariate, exposure, outcome, confounder, independent predictor.

## Figures
p5 two cards (a bar icon for descriptive, blank circle for inferential); p8 comparison with a magnifier; p9 a bell curve and clipboard icon. All redrawn in code.

## Numbers (computed in python; these are shown on screen)
- Ward: 20 patients, ages [34,38,41,44,46,48,49,50,51,52,53,54,55,57,58,58,60,62,64,66], sum 1040, mean 52.0 years. 7 of 20 smoke (token colours: choose 7, e.g. patients 3,6,9,11,14,17,19), 7/20 = 35 %.
- Town sample: 100 adults, 24 with hypertension, 24 %. Normal-approximation 95 % interval 15.6 % to 32.4 % (screen shows "about 16 % to 32 %" as a bracket labelled "range of plausible values"; the voice does not read it).
- Nothing else numeric.

## Possible problems
- Slide 8 "test hypothesis": reads "tests hypotheses" (grammar).
- Parametric/non-parametric are classes of inferential tests; the lecture lists them under "Types of Statistics" beside descriptive vs inferential, which can look like a third parallel family. Loose.
- p9 "used for continuous data" and "assume normal": ANOVA and linear regression assume normal errors/residuals, and the t-test is robust in large samples. Teach as the lecture's guide.
- p10 chi-square is non-parametric in the lecture's sense (works on counts, no normal assumption); listed as the slide says.
- Mann-Whitney U compares two independent groups (an ordinal or non-normal analogue of the t-test): optional aside, not said.
- p11 multivariate "Multiple regression": strictly "multivariable" (many predictors, one outcome); keep the slide's word.
- p11 bivariate "association": the same word as chapter 10; fine.
- p8 "estimates parameters": parameter not yet defined (chapter 4 may); say "estimates a population value".

## Errata
1. "tests hypotheses": corrected in voice.
2. Parametric/non-parametric: said as "a different split... about the tests we use", so it is not a third family of the first split. Screen: its own band, labelled "tests".
3. Parametric = continuous, bell curve: kept, called a "rule of thumb" in `nonpar`.
4. "Estimates parameters": voice says "estimates parameters" once (slide's term) and the screen adds "a number for the population".
5. Confidence interval and p value: names only, one-line gloss, "we meet them properly later".
6. Multiple regression kept as on the slide.

## Plan
Taught, in order: (1) ward backdrop with patient files, push to the chapter thread (statistics map), the two branches; (2) descriptive on 20 patients: ages as dots, mean 52 line, 7 of 20 smokers = 35 %, tables and graphs, a wall around the ward ("stays inside"); (3) inferential: a town of faint tokens, a sample of 100 gold, 24 red, a bracket "about 16 % to 32 %" on a prevalence ruler pointing back at the town, three words (estimation, testing, evidence), probability, three medical examples; (4) side-by-side comparison; q1; (5) parametric: bell curve, continuous ruler, assumptions chips, tests t-test/ANOVA/linear regression; (6) non-parametric: skewed dots and an ordinal pain ladder, small sample, chi-square and Mann-Whitney U; q2; (7) univariate / bivariate / multivariate: one, two, many variables on a lit patient file, examples; (8) wrap on the map (descriptive/inferential, parametric/non-parametric, 1/2/3+ variables); 7 practice questions.
Added for length: the ward and town pictures with numbers, the "stays inside the wall" idea, the rule of thumb. Dropped (neighbours cover): the seven uses (lesson three), sampling methods (chapter 4), variable types (chapter 3), tests themselves (not taught beyond names).
Thread (chapter 1, the statistics map): opens with the map, descriptive and inferential branches lit, tables/graphs/numbers under descriptive and sample-to-population under inferential; the wrap shows the map with all three splits as tags on the two branches.
Pacing: 291 s total voice (measured), 267 s of lesson beats, plus 2 checks, 7 practice questions. Order: intro, desc, infer, compare, q1, param, nonpar, q2, multi, wrap, final1, finish.

## Beats
| Beat | Picture and action | Marks and action | Eye | New |
|---|---|---|---|---|
| `intro` (27.6 s) | Backdrop: hospital ward with two beds and a clipboard of files; title card top right. | `ward`: ward slides in. `map`: camera pushes to the statistics map (patients -> data, two branches), branches dim. `two`: descriptive (cream/teal) then inferential (gold) branches light in turn. | ward, map, branches | ward backdrop; statsMap |
| `desc` (37.8 s) | Descriptive branch lit, camera to a row of 20 age dots on a number line (34 to 66) and a 20-token file rack. | `files`: 20 tokens and the ages appear. `do`: "collect, organize, summarize, present" chips along the branch. `mean`: dots drop onto the line; a mean marker lands at 52, "mean age 52 years". `smoke`: 7 tokens turn red, "7 of 20 = 35 %" badge. `tables`: a small table, bar and pie icons slide in. `stay`: a dashed wall rings the 20 patients; an arrow trying to leave bounces off ("no generalising"). | the mean, then the wall | ageLine, smoker tokens, wall |
| `infer` (43.6 s) | Inferential branch lit; a town of ~100 faint tokens in a grid. | `pop`: town of faint tokens. `sample`: 100 gold tokens fly out of the town into a frame; 24 turn red, "24 of 100". `draw`: an arrow from sample back to town labelled "conclusion about the population". `three`: three chips: estimation, hypothesis testing, strength of evidence; on estimation a ruler 0 to 100 % with a bracket about 16 % to 32 % labelled "plausible values"; on testing two bars compared; on evidence a gauge. `prob`: dice icon "probability" under the arrow. `ex1`-`ex3`: three example cards in turn (pill vs standard pill with two bars; town with "prevalence?"; two survival curves with "significant?"). | sample to town arrow | town, sample, ruler bracket |
| `compare` (36.9 s) | Two-column table (descriptive / inferential), six cells, magnifier icon. | `side`: columns draw. `d`: left bullets fill in order. `i`: right bullets fill. `unc`: "confidence interval" and "p value" chips, each with a one-line gloss. | left, right | compareTable |
| `q1` | Side-card quick check over the frozen comparison. | none | card | |
| `param` (28.2 s) | A band "tests" over a split board: left Parametric. | `tests`: band appears. `par`: bell curve with dashed centre. `cont`: continuous ruler. `assume`: two chips, normality (bell) and "similar spread" (two equal-width bells). `ex`: t-test, ANOVA, linear regression chips. | bell curve | bell, chips |
| `nonpar` (26.1 s) | Right half Non-parametric. | `non`: a lopsided histogram, a crossed-out bell. `use`: ordinal pain ladder (none, mild, moderate, severe). `small`: only 8 dots. `ex`: chi-square and Mann-Whitney U chips. `rule`: a two-way signpost: bell + measured -> parametric; skewed, ranked or small -> non-parametric. | skewed histogram | ladder, signpost |
| `q2` | Side-card quick check. | none | card | |
| `multi` (39.4 s) | Three columns, a patient file card in each. | `one`: one box lit, a single age dot line, "mean age". `two`: two boxes, smoking and lung cancer, linked by a line (exposure -> outcome). `many`: many boxes (smoking, age, sex, BMI) pointing to one outcome, "adjusts for confounders". `count`: 1, 2, 3+ badges. | the lit boxes | varBox columns |
| `wrap` (27.6 s) | Statistics map with three split tags. | `w1`: descriptive/inferential branches pulse. `w2`: parametric/non-parametric tags land on inferential. `w3`: univariate/bivariate/multivariate tags land. | the map | map tags |
| `final1` | Practice (SCREEN), 7 questions. | none | | |
| `finish` | Score card. | none | | |

Camera: ward (wide), push to map, push to the 20-dot line, push to the town, table, split board, columns, back to the map.

## Storyboard
1. Navy board, a hospital ward drawn flat with two beds; "Types of Statistics" at top right; the map slides over it.
2. 20 cream dots on a line from 34 to 66; an orange triangle marker lands on 52; below, seven red tokens among 20 labelled "35 %"; a dashed wall around them.
3. A faint town of 100 tokens; 100 gold ones lift into a frame, 24 red; a green bracket "about 16 % to 32 %" on a 0 to 100 % ruler; an arrow looping back to the town.
4. A split board: bell curve left, lopsided histogram right with an ordinal ladder; signpost in the middle.

## Questions
Quick checks (side cards):
- `q1` id `c-desc`, `choice`: "A study reports the mean age of its 200 patients. Which type of statistics is that?" Right: descriptive. Wrong: inferential (it only describes those patients, no conclusion about a wider population); parametric (that is about a test's assumptions, not a type of summary). Hint: is it about the data we have?
- `q2` id `c-nonpar`, `choice`: "A small sample rates its pain from none to severe, and the data are clearly not normal. Which kind of test fits?" Right: non-parametric. Wrong: parametric (it assumes a normal distribution); descriptive (that is not a kind of test).

Practice (`final1`, 7 questions; the lecture has no question slides, all new):
1. `p-type` `choice`: "Which statement is inferential?" Right: "Hypertension affects about 24 % of the town, judging by a sample of 100." Wrong: "The mean age of these 20 patients is 52." (descriptive); "Seven of the ward's 20 patients smoke." (descriptive); "Here is a bar chart of ward ages." (descriptive). Picture: ward vs town.
2. `p-grid` `grid` (Descriptive / Inferential, `multi:false`): rows: "35 % of these 20 smoke" (D), "Is the new drug better?" (I), "A table of ages" (D), "Prevalence in the town" (I). Why lines: "data we have", "tests a claim", "just presents", "from a sample".
3. `p-gen` `choice`: "Which type of statistics does NOT generalize beyond the collected data?" Right: descriptive. Wrong: inferential; probability alone (it supports inference); parametric (that is about a test's assumptions).
4. `p-par` `choice`: "Which test is parametric?" Right: t-test. Wrong: chi-square; Mann-Whitney U; (the third wrong option) "none of these". Picture: bell curve.
5. `p-grid2` `grid` (Parametric / Non-parametric, `multi:false`): rows: "Blood pressure, bell-shaped" (P), "Pain score none to severe" (N), "Only 8 patients, skewed" (N), "ANOVA" (P). Why lines: "continuous, normal", "ordinal", "small, skewed", "assumes normal".
6. `p-var` `choice`: "Smoking and lung cancer are studied together. Which analysis is this?" Right: bivariate. Wrong: univariate (only one variable); multivariate (needs more than two variables). Picture: two boxes linked.
7. `p-multi` `choice`: "Which analysis adjusts for confounders and finds independent predictors?" Right: multivariate (such as multiple regression). Wrong: univariate; bivariate; descriptive only. Picture: many boxes pointing to one.
Answer key (builder fixes indexes after shuffling): q1 descriptive, q2 non-parametric, p-type the town sentence, p-grid D/I/D/I, p-gen descriptive, p-par t-test, p-grid2 P/N/N/P, p-var bivariate, p-multi multivariate.

## Kit requests
Shared (`stats.js`):
- `statsMap`: the chapter-1 thread (patients -> data -> descriptive branch (tables, graphs, numbers) and inferential branch (sample -> population, probability)); `.branch(name, state)` hidden/dim/lit/filled; `.tag(split, text)` for the wrap.
- `wardBackdrop`: flat ward with two beds, a clipboard of files; `.slideIn(p)`.
- `personToken({x,y,color})` and `tokenGrid(n)`: faceless tokens; states faint, gold (sampled), red (flagged), cream; `.set(i, state)` as pure functions.
- `numberLine({min,max,ticks})` with `dots(values)` and a `meanMarker(v)` (orange triangle).
- `sampleDraw`: tokens fly from a population grid into a frame (`.p(t)` pure) with the arrow back to the population.
- `rulerBracket(lo, hi, label)`: a percentage ruler with a plausible-range bracket.
- `bellCurve({skew})` and a lopsided histogram (`histogram(values)`).
- `compareTable(rows)`: two-column table with per-row reveal.
- `varBox({label,color})` and `varLink`: labelled variable boxes with lines (exposure -> outcome), for the 1/2/many columns.
- `chip`: rounded name chip (states lit, dim, dashed).
Page-local: dashed wall, ordinal pain ladder, signpost, three example cards, practice pictures.
