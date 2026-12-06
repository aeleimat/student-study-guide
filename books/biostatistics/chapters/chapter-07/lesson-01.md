# Chapter 7, lesson 1: Percentiles and Quartiles

Source: pages/chapter-07/lesson-01/text.md and page_0001-0006.png (slides 1-6). PNGs opened: slide 4 (percentile text, highlighted) and slide 6 (figure). Slide 1 title, slide 2 the data-summarisation map (measures of location lit: "Percentiles & Quartiles"), slides 3-5 text, slide 6 a bell curve figure. Green/yellow highlighter on slides 4 and 6 is a student's: not source.

## Concepts

1. **Measures of location say where a value sits among the others** (p2: central tendency, dispersion, location). Stated.
2. **xth percentile = the value that x % of the observations fall at or below** (p3). Stated.
3. **Maximum = 100th percentile** (all observations at or below it); **median = 50th percentile** (p3). Stated.
4. **Order the data smallest to largest; the 1st percentile has 1 % at or below and 99 % above; 2nd has 2 %; and so on** (p4). Stated.
5. **Deciles: 10th, 20th ... 90th percentiles divide the ordered set into ten equal groups** (p4). Stated.
6. **Quartiles: 25th, 50th, 75th percentiles divide it into four equal groups; the 50th is the median** (p4). Stated.
7. **Q1 = 25th, Q2 = median = 50th, Q3 = 75th, Q4 = 100th percentile** (p5). Stated.
8. **Figure p6**: bell curve, four areas of 25 % cut by Q1, median, Q3; minimum far left, maximum (100th) far right (the two middle areas shaded grey). Stated.
9. **Growth-chart reading** ("this child's weight is at the 75th percentile"): the brief's addition, not on the slides.

## Vocabulary

Measures of location; percentile; "at or below"; ordered set; decile; quartile (Q1, Q2, Q3, Q4); median; minimum / maximum; growth chart (brief's).

## Figures

Slide 6 (opened): a bell curve on a baseline with a yellow frame. Under the baseline five black arrows: smallest value (minimum), 25th percentile = First Quartile (Q1), median = 50th percentile, 75th percentile = Third Quartile (Q3), largest value (maximum) = 100th percentile. Vertical lines from the curve down at Q1, median, Q3. Four areas each labelled 25 %; the two middle ones shaded grey. Tails thin out at the minimum and maximum.

## Numbers (computed in python)

Page-local dataset: 20 one-year-olds, weights in kg, ordered: 7.4, 7.8, 8.1, 8.4, 8.6, 8.9, 9.0, 9.2, 9.4, 9.6, 9.8, 10.0, 10.1, 10.3, 10.5, 10.8, 11.0, 11.3, 11.7, 12.2. (Invented for teaching; say "twenty babies" only.) Percentile of the kth child = k / 20 × 100 = 5k %.
- 15th child, 10.5 kg: 15 of 20 at or below = **75 %**, 5 above (25 %).
- 20th, 12.2 kg: 100 %. 10th, 9.6 kg: 50 %. 5th, 8.6 kg: 25 %. 18th, 11.3 kg: **90 %** (q1). 12th, 10.0 kg: **60 %** (p5).
- Deciles: 9 cuts, 10 groups of 2 babies. Quartiles: 4 groups of 5 babies (cut lines after child 5, 10, 15; draw them BETWEEN tokens, show no quartile value in kg: lesson 7.2 settles the method for computing Q1 and Q3).
- Deciles = 9 values; each decile group 2 babies.

## Questions

The lecture has no question slides. Quick checks and practice are written for this lesson (below).

## Possible problems

- p3: "the maximum has 100 % at or below it": true. Median "has 50 % at or below": exact only for odd n or by the interpolated convention; loose, fine for teaching.
- p4: "1 % at or below and 99 % above": for small data sets a percentile has no exact value; the slide treats them as ideal. Say nothing extra; the dataset uses ranks that fall exactly on multiples of 5 %.
- p4: "the 10th ... 90th percentiles are called deciles" lists nine values making ten groups: made explicit ("nine cuts make ten groups").
- p5: calls the 100th percentile "the fourth quartile (Q4)"; standard usage has three quartile values (Q4 is the top quarter or the maximum). Kept as the lecture's.
- p6: the bell curve implies symmetric data; quartiles exist for any shape. Said that groups are equal in count, not in width.
- Percentile is not a percentage of a score (a common student mistake): the brief's growth-chart line is used to say so.
- Slide 4's highlighted text is student marks.

## Errata

1. Q4: taught as the lecture's "fourth quartile = 100th percentile (maximum)", with the screen tag "the maximum". No correction spoken.
2. Nine deciles / ten groups: made explicit in the voice (`nine`).
3. Percentile is a rank, not a percent of a score: added in `trap`.
4. Small-sample percentile method: not discussed; the example's quartile cuts are drawn between tokens with no value shown (lesson 7.2).
5. The symmetric bell curve: voice says "groups equal in count, not width" (`five`) and the strip shows uneven spacing.

## Plan

Taught, in order: (1) clinic-wall growth chart backdrop, a baby token at the 75th line, then the summarisation map with the Location branch lit and a push-in; (2) twenty baby tokens (weights as bar-tokens on a kg ruler), sorted smallest to largest, then ranked 1-20; (3) the rule "x % at or below" on the 15th child (75 %, five above), the maximum (100th), the median (50th); (4) the 1st, 2nd, ... 99th percentile slices; quick check q1; (5) deciles, nine cuts, ten groups of two; (6) quartiles, four groups of five, Q1 / Q2 / Q3 / Q4 named, equal count not equal width; (7) slide 6's bell curve with four 25 % areas; (8) growth chart reading and the "not 75 % of anything" trap; quick check q2; (9) wrap; 7 practice questions.
Added for length: the invented 20-baby ordered line, the growth chart reading, the bell-curve walk. Dropped (lesson 7.2 covers): the IQR, how to compute Q1 and Q3, outliers.
Thread (chapter 7, the ordered strip with a percentile ruler): built in this lesson: twenty tokens in a line along a kg ruler with a 0-100 % percentile ruler under it, filled step by step (rank numbers, then 100th / 50th / 75th flags, then decile ticks, then quartile lines teal). Later lessons open on it with the Q1 and Q3 lit.
Pacing: 249 s of narrated beats plus check and closing clips = 271.5 s of voice (13 clips), 2 checks and 7 practice questions.
Order: intro, order, pct, ones, q1, deciles, quart, fig, growth, q2, wrap, final1, finish.
Mark note: `quart` has marks named q1..q4 and beats `q1`/`q2` are the check clips: the builder should key marks per beat and not confuse them. `max` and `mid` occur in two beats.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (26.6 s) | Backdrop: a clinic wall with a flat growth chart (grid, three gently rising curves labelled 25th, 50th, 75th), a small baby-token on the top-right of the chart. Title card. | `wall`: chart slides in. `map`: the baby dot lands on the 75th curve; camera cuts to the data-summarisation map (slide 2: numeric measures branch with three sub-branches), Location lit teal, the other two dim. `zoom`: push in on Location, map fades to the strip stage. | the dot on the 75th curve, then the Location branch | clinic wall and growth chart (page-local); summarisation map (kit) |
| `order` (21.7 s) | Stage: kg ruler 7 to 13 across the board; 20 cream tokens scattered above it (heights random). | `twenty`: tokens pop in, jumbled. `sort`: tokens slide into a line, lightest left, each sitting over its kg value on the ruler. `rank`: rank numbers 1-20 appear under the tokens one by one, fast. | tokens moving into line | token strip with kg ruler (kit `orderedStrip`) |
| `pct` (37.4 s) | Same strip; percentile ruler (0 to 100 %) appears under it. | `def`: caption "x % at or below it" with a bracket. `c15`: token 15 (10.5 kg) lights gold; tokens 1-15 tint gold, counter "15 of 20 = 75 %", label "75th percentile". `above`: tokens 16-20 tinted grey, "5 above (25 %)". `max`: token 20 pulses, flag "100th percentile = maximum". `med`: token 10 pulses green, flag "50th percentile = median" (drawn at the 10th token; caption "half at or below"). | the gold group and its counter | percentile ruler; at-or-below bracket; counter; flags |
| `ones` (18.4 s) | Strip fades to small dots; a 100-slice ruler (thin ticks) under it. | `first`: slice 1 lit, "1 % at or below, 99 % above". `second`: slice 2 lit, "2nd percentile". `sonon`: all ticks light left to right up to 99. | the lit slice moving right | 100-tick ruler |
| `q1` | Side-card quick check over the strip with token 18 lit and its weight 11.3 kg shown. | none | card | none |
| `deciles` (22.8 s) | Strip with percentile ruler. | `ten`: tick marks at 10, 20 ... 90 appear one by one, the strip is cut into ten sections of two tokens. `name`: label "Deciles" over the cuts. `nine`: counters "9 cuts, 10 groups" with a fence-post/section mini sketch (9 posts, 10 spans). | the cuts appearing | decile ticks; fence mini sketch |
| `quart` (29.8 s) | Strip, ruler. Deciles fade, groups of five appear. | `four`: strip regroups into four groups of five tokens, each group a colour wash (series colours). `q1`: teal cut line at 25 %, tag "Q1 = 25th percentile". `q2`: cut at 50 %, "Q2 = median = 50th". `q3`: cut at 75 %, "Q3 = 75th". `q4`: the right end tagged "Q4 = 100th, the maximum". `five`: counters "5 5 5 5"; the tokens' kg spacing is shown by dotted drop lines so the groups are visibly uneven in width (bunched in the middle) | each line in turn | quartile cut lines with tags (kit `quartileCuts`) |
| `fig` (31.5 s) | Slide 6's bell curve on the board: baseline, curve, five arrow flags below. | `curve`: curve draws. `min`: flag "minimum (smallest)" at far left. `cuts`: three vertical lines drop from the curve (Q1, median, Q3), flags "25th percentile Q1", "median 50th", "75th percentile Q3". `quarter`: four areas fill in turn, each "25 %". `max`: flag "maximum = 100th percentile". `mid`: the two middle areas get a grey halo, caption "middle 50 %". | each area in turn | bell curve with quartile areas (kit `bellQuartiles`) |
| `growth` (34.3 s) | Growth chart back (large), a baby dot, a vertical line at age 12 months crossing three curves. | `chart`: curves labelled 3rd, 25th, 50th, 75th, 97th (curves only, no weights typed). `read`: the dot on the 75th curve; a crowd of 20 small tokens beside, 15 sink at or below it, 5 above. `trap`: a big crossed-out "75 % of ideal weight" and a ticked "a place in the line". `mid2`: dot slides to the 50th curve ("the median"), then to the 3rd curve with a small "check" tag. | the dot on the curves | growth chart with dot (page-local) |
| `q2` | Side-card quick check over the growth chart, dot on the 25th curve. | none | card | none |
| `wrap` (26.9 s) | The strip stage with the percentile ruler. | `w1`: tokens sorted. `w2`: the "at or below" bracket. `w3`: deciles ticks then quartile lines. `w4`: Q1 25th, median 50th, Q3 75th, max 100th flags. `w5`: a teal box brackets Q1 to Q3 with "?" over it (teaser, no value). | the flags | none |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: clinic wall (wide), summarisation map, push to the strip, then hold with ruler overlays; bell curve is a separate stage; growth chart back full.

## Storyboard

- `intro` end: the map with Location lit teal and the strip rising from it.
- `pct` at c15: tokens 1-15 gold, 16-20 grey, ruler flag "75th percentile", counter 15 of 20 = 75 %.
- `quart` at five: four colour-washed groups of five, three teal lines, drop lines showing uneven spacing.
- `fig` at quarter: the bell curve in four fills, two middle ones grey.
- `growth` at trap: dot on the 75th curve, a crossed-out "75 % of weight".

## Questions

Quick checks (side cards):
- `q1` id `c-p90`, `choice`: "In the ordered line of twenty babies, the 18th child weighs 11.3 kg. Which percentile is that?" Right: the 90th (18 of 20 = 90 %). Wrong: 18th (that is the rank, not the percent); 80th (16 of 20); 100th (that is the heaviest, child 20). Hint: count how many are at or below, then divide by twenty.
- `q2` id `c-p25`, `choice`: "A child is at the 25th percentile for weight. What does that tell you?" Right: about a quarter of children that age weigh the same or less. Wrong: weighs 25 % of the ideal weight; is 25 % underweight; three quarters weigh the same or less.

Practice (`final1`, 7 questions):
1. `p-med` `choice`: "Which percentile is the median?" Right: 50th. Wrong: 25th (first quartile); 75th (third quartile); 100th (maximum). Picture: the strip with the middle flag.
2. `p-max` `choice`: "The largest value in a data set is which percentile?" Right: 100th. Wrong: 99th (one value is above it? no, none is); 75th; 50th. Why for 99th: "all are at or below". Picture: strip with the last token.
3. `p-dec` `blanks` (numbers only): "How many deciles (cut points) divide an ordered data set into ten equal groups?" Answer 9. Picture: fence-post sketch with ticks.
4. `p-q1` `blanks`: "A data set has 40 values. How many are at or below the first quartile?" Answer 10 (25 % of 40). Picture: 40 small dots with the first quarter tinted.
5. `p-60` `choice`: "In the line of twenty babies the 12th child weighs 10.0 kg. Which percentile?" Right: 60th (12 of 20). Wrong: 12th; 40th; 50th. Picture: the strip, tokens 1-12 tinted.
6. `p-groups` `grid` (columns 2 groups / 4 groups / 10 groups, `multi: false`): "How many equal groups?" Rows: median (2 groups), quartiles (4 groups), deciles (10 groups). Why lines: "halves", "quarters", "tenths". Picture: three stacked strips cut into 2, 4, 10 parts.
7. `p-map` `grid` (columns 25th / 75th / 100th, `multi: false`): "Match each to its percentile." Rows: first quartile (25th), third quartile (75th), fourth quartile (100th). Why lines: "quarter at or below", "three quarters", "the maximum". Picture: bell curve with flags.

Answer key (choice index from 1, builder fixes after shuffling): c-p90 90th; c-p25 a quarter weigh the same or less; p-med 50th; p-max 100th; p-dec 9; p-q1 10; p-60 60th; p-groups 2/4/10; p-map 25/75/100. Every number computed: 18/20, 12/20, 0.25 × 40 and the 9 cuts are derived in code (python, see Numbers).

## Kit requests

Shared (`stats.js`):
- `summaryMap({lit})`: the data-summarisation map (numeric measures with central tendency, dispersion, location; tables; graphs; correlation) with branch colours from style.json; `.lit(name)` lights one branch and dims the rest; animates a pulse on the lit branch.
- `orderedStrip({values, unit})`: n tokens on a kg ruler; `.order(p)` (0 = jumbled, 1 = sorted, as a pure function of p), `.rank(p)` shows rank numbers, `.tint(from, to, color)`, `.lit(k)`.
- `percentileRuler({n})`: a 0-100 % ruler under a strip; `.flag(pct, label)`, `.bracketAtOrBelow(k)`, `.ticks(step, p)` (decile ticks 10..90, or 1..99), `.counter(k, n)`.
- `quartileCuts({strip})`: teal cut lines between tokens at 25, 50, 75 % with Q tags, `.show(p)`, group colour washes, drop lines to the kg ruler.
- `bellQuartiles()`: slide 6's bell curve with flags, four 25 % areas filling in turn (`.fill(i)`), `.midHalo(p)`.
- `tokens`: faceless baby token (used for the growth dot) and `fencePosts(n)` sketch (page-local if the kit worker prefers).

Page-local: clinic wall growth chart, the at-or-below counter styling, quick-check pictures, practice pictures.
