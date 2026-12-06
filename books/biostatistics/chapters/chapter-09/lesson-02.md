# Chapter 9, lesson 2: Histograms, Frequency Polygons and Smooth Curves

Source: pages/chapter-09/lesson-02/text.md and page_0013.png to page_0017.png (slides 13-17). All five PNGs opened. Slides 14, 15 and 17 are figures. Slides carry a student's red handwriting ("x-axis", "Mid point = (lower + upper) / 2") and yellow highlighter: hints only. No question slides in this lesson (chapter 9's are in lesson 3).

## Concepts

1. **Histogram: for continuous variables** (p13). Stated. Easy.
2. **Bars side by side (touching) show the variable is continuous** (p13). Stated; contrast lesson 1's bar chart (gaps). Easy.
3. **Bar width = class interval, height = frequency** (the lecture says this on ch9 slide 9; the figure p14 shows it). Equal class widths assumed. Medium.
4. **How many bars: usually 5-20; too many gives a jagged look, too few a sleek (flattened) look** (p13). Stated. Medium.
5. **Slide 14: birth weights of babies in Hospital X** (histogram, ounces, 13 bars). Figure.
6. **Frequency polygon: midpoints of the bar tops joined by straight lines** (p15). Stated.
7. **Class midpoint = (lower + upper) / 2** (p15, handwritten; correct, ch5 grouped mean uses it). Easy.
8. **Polygon closed: the first point joins the midpoint of the previous (empty) interval on the x-axis, the last point the midpoint of the following interval** (p15 callouts). Stated.
9. **What to look for: frequency distribution including skewness; area of data clustering (highest concentration); outliers** (p16). Stated.
10. **Smooth curve: negatively (left) skewed mean < median < mode; symmetrical mean = median = mode; positively (right) skewed mean > median > mode** (p17). Stated; ties to chapter 5 lesson 3.

## Vocabulary

Histogram; continuous variable; class interval (class width); frequency; frequency polygon; midpoint; frequency distribution; skewness (positive = right, negative = left); data clustering; outlier; smooth curve; symmetrical; jagged; sleek (flattened); mean, median, mode.

## Figures

1. **p14 histogram, "Weight of babies at birth in Hospital X"**: x-axis "Birthweight (ounces)", ticks 60, 80 ... 180; y-axis "Frequency", ticks 0 to 250 by 50. Thirteen bars each 10 oz wide, from 50 to 180. Heights read off the figure (approximate, about +-2): 50-60: 2; 60-70: 6; 70-80: 21; 80-90: 41; 90-100: 104; 100-110: 183; 110-120: 277; 120-130: 281; 130-140: 175; 140-150: 93; 150-160: 36; 160-170: 11; 170-180: 5. Bell-shaped, symmetrical-ish.
2. **p15 left, polygon on a histogram of ages**: x "Age (in Years)", y "No. of Members". Six bars 0-10, 10-20 ... 50-60 with heights 2, 1, 3, 4, 3, 2 (15 members). Black dots at the bar-top midpoints (5, 15, 25, 35, 45, 55), lines joining; plus closing points at -5 and 65 on the x-axis (arrows "first data point connected to mid-point of previous interval on X-axis", "last data point connected to mid-point of following interval"). The slide's axis labels -10, 0, 10 ... 70 are loosely placed; we redraw it properly.
3. **p15 right, "Ages in a village"**: polygon alone (blue line, crosses) at ages 5, 15 ... 85, values 5, 20, 15, 30, 24, 21, 12, 7, 2 roughly; not closed at the left. Not reused (we draw our own).
4. **p17 three smooth curves**: negatively skewed (left tail; mean, median, mode left to right in that order, mean farthest left) with "mean < median < mode"; symmetrical with all three at the centre; positively skewed (right tail; mode, median, mean left to right) with "mean > median > mode". Highlight marks mode and mean on the right panel.

## Numbers

Computed in code from the data above (re-run these in the page, never type them):
- Birth-weight counts as in figure 1: **n = 1,235**; class midpoints 55, 65 ... 175; grouped mean (sum of midpoint x count / n) = **119.0 oz**; the two tallest classes 110-120 and 120-130 hold 277 + 281 = **558** (45 %). Cumulative: below 100 oz = 174 (14.1 %); below 130 oz = 915 (74.1 %). 120 oz = 120 x 28.35 g = **3,402 g = 3.4 kg**.
- Ages example: 2, 1, 3, 4, 3, 2, n = 15; midpoints 5, 15, 25, 35, 45, 55; polygon extra points at -5 and 65 (classes of width 10, so midpoint of the previous interval = 0 - 5 = -5 and of the following = 60 + 5 = 65), frequency 0.
- Bin-count demo (page code): the 1,235 weights regenerated from the 13 counts, uniformly inside each class with a fixed seed. Redraw with width 50 oz (3 bars: 174, 1,009, 52, from 50-100, 100-150, 150-180... use classes 50-100, 100-150, 150-180 only for the "few" picture), width 10 oz (13 bars) and width 1 oz (130 bars) for "many". Counts for each come from the same dots in code.
- Midpoint of 20-30 = 25.

## Questions

No question slides in this lecture part. Question list is below under Plan (checks and practice).

## Possible problems

- p13 "Sleeked appearance": odd word. Meaning: smooth and flattened, the detail is lost. Voice says "flattened and sleek".
- p13/p14: "bar width corresponds to the class interval, height to frequency" is true only for equal class widths. We use equal widths throughout; the lesson says "here, ten ounces".
- p13 "usually from 5-20" is a rule of thumb, not a law. Said as "usually".
- p14: axis tick labels run every 20 oz while bars are 10 oz wide; heights are read from the figure (the lecture gives no table). We say "about".
- p15 right ("Ages in a village"): polygon is not closed at the left end (starts at age 5, frequency 5, off the axis), contradicting the left figure's rule. Not used; we teach the closed form.
- p15 left: x-axis labels -10 and 0 are not aligned with the bar edges; the closing points -5 and 65 are right.
- p15 "Mid point = lower + upper / 2" handwriting: ambiguous layout but it means (lower + upper) / 2. Correct.
- p16 "outliers" are named but not defined here; defined in chapter 5/ch11 lessons; we say "a lone value far from the rest, check for error".
- p17: left curve's dashed lines are drawn near each other; order mean < median < mode is correct. Slide title says "Smooth curve" without saying it is the limit of a polygon with many narrow bars: we add that (it is the usual reading).
- Ounces: unit used by the slide's source (US); the book teaches kg elsewhere. Kept the slide's ounces, said "120 oz is about 3.4 kg".

## Errata

1. "Sleeked appearance": taught as "flattened and sleek" on screen and in the voice, meaning lost detail; label on screen "too few: flattened".
2. Equal widths: the screen caption "bar width = class interval (10 oz)" and "height = frequency (equal widths)". No claim for unequal widths.
3. Heights approximate: on screen the histogram has no printed counts except when the reader taps/ pulses a bar (kit shows the count as "about 277"); voice says "close to three hundred", "roughly twelve hundred".
4. Village polygon not closed: not shown; the lecture's closing rule is taught on the left figure's data.
5. Outlier example (a 200 oz baby) is ours, not the slide's: marked "example" on screen with a dashed red bar.
6. Slide 17 mean/median/mode ordering is kept as on the slide; the voice adds "the mean follows the tail" (chapter 5).

## Plan

Taught, in order: (1) backdrop nursery scale and weight chart, dots of weights on an ounces ruler stack into bars (the chapter thread, the graph gallery from lesson 1, opens with the histogram, polygon and curve cards lit, rest dimmed); (2) histogram rule: continuous, touching bars, width = class interval, height = frequency, compared with a gapped bar chart; (3) how many bars: a bin-width control, 3 bars flattened, 130 bars jagged, 13 right; check q1; (4) the slide's Hospital X histogram read: tallest classes, tails, 120 oz = 3.4 kg, total about 1,235; (5) frequency polygon on the ages example: midpoints (lower + upper) / 2, join, close at -5 and 65, bars fade leaving the polygon; (6) what to look for: skew, cluster, outlier (a 200 oz bar shown); (7) smooth curve: the polygon smooths as bins narrow, three curves with mean, median, mode lines and the three inequalities; check q2; (8) wrap; 7 practice questions.
Added for length: the dots stacking demo, the bin-count control, the kg conversion, the outlier example, the polygon with bars fading, cross-link to chapter 5 (mean follows the tail). Dropped (neighbours cover): bar charts and pie charts (lesson 1), stem-and-leaf, box plot and line chart (lesson 3), the graph-choice table (lesson 3).
Thread (chapter 9, the graph gallery): opens on the gallery (eight cards) with histogram, polygon and smooth curve lit and the other five dimmed; the wrap returns to the gallery with those three ticked.
Pacing: 288 s of voice in 12 clips (9 narrated beats about 245 s, plus q1, q2 and the two closers; measured, total 288.0 s) plus 2 checks and 7 practice questions.
Order: intro, rule, count, q1, weights, poly, look, smooth, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (28.9 s) | Backdrop: nursery wall: a flat baby scale (tray, dial) and a weight chart on the wall; title card. Then board with an ounces ruler 50-180 at the bottom. | `ward` (5.8): scale and chart slide in, dial needle swings once. `dots` (11.0): about 1,235 cream dots rain onto the ruler as a thin smear (drawn from the data, in sorted-by-class batches). `stack` (18.7): dots fall into ten-ounce stacks, the stacks look like bars. `goal` (22.0): the gallery strip (histogram, polygon, curve cards) lights at the top; pulses one by one. | scale, dots, stacks, cards | nursery scale and chart backdrop (page-local); `dotRain`; gallery strip (kit) |
| `rule` (36.8) | Axes (ounces, frequency); the stacks from `intro` become solid cyan bars (continuous = #5fd3e8) touching. A lesson-1-style bar chart (gapped pink bars, categories) appears small beside. | `cont` (0.1): ruler gets a smooth glide marker: "any value, no gaps". `bars` (10.6): bars fill and their edges align, "touching" bracket between two bars pulses. `width` (18.2): a bracket under one bar "class interval 10 oz", a bracket at the side "frequency = number of babies"; "equal widths" tag. `gap` (25.6): the gapped bar chart slides in with "gaps: categories", the histogram "no gaps: a ruler"; the gaps fill with a cyan sliver to show the ruler is continuous. | the touching bars, then the bracket | histogram (kit); width and height brackets; mini bar chart |
| `count` (25.5) | Same dots; a bin-width control (a slider or three notched buttons: 50 oz, 10 oz, 1 oz). The histogram redraws from the dots at each width. | `ask` (0.1): control appears at 10 oz, "usually 5-20 bars". `few` (8.5): width goes to 50 oz: 3 fat bars, label "too few: flattened"; the hump disappears. `many` (14.0): width goes to 1 oz: 130 spikes, label "too many: jagged". `right` (20.4): back to 10 oz, 13 bars, tick "5-20", the label "just right". | the bars changing | `binHistogram(dots, width)` (kit); width control; verdict labels |
| `q1` | Side-card quick check over the 1 oz jagged histogram frozen. | none | card | none |
| `weights` (38.0) | The slide's Hospital X histogram: 13 bars with the thirteen counts above, axes with ounces ticks and the title "Weight of babies at birth in Hospital X". | `read` (0.1): axes light in turn (x, y). `tall` (11.6): the two bars 110-120 and 120-130 turn gold (mode colour) with "about 280" tags; band bracket 110-130. `ends` (20.0): small end bars pulse and get "a handful". `kg` (26.9): a ruler marker at 120 oz with a tag "120 oz = 3.4 kg" (computed). `total` (30.5): counts add up in a running tally to "about 1,235 babies". | tall bars, ends | Hospital X data array (page-local, from the notes); tally readout |
| `poly` (36.9) | Switch to the ages example: six bars 0-10 ... 50-60 (2, 1, 3, 4, 3, 2) on a new axis (ages, no. of members). | `start` (0.1): bars appear. `mid` (6.8): a formula card "midpoint = (lower + upper) / 2" and a worked "(20 + 30) / 2 = 25" with the 20-30 bar's top midpoint dot dropping on; then the other five dots in turn. `join` (14.3): straight lines join the dots left to right. `ends` (20.1): two dashed segments extend to open dots at -5 and 65 on the x-axis, labelled "previous interval" and "following interval", "frequency 0". `outline` (29.3): bars fade to 15 %, polygon outline thickens; a second faint polygon (a second group) slides in to hint at comparison. | the dots, then the closing segments | polygon overlay on histogram (kit); formula card; second group (page-local, optional) |
| `look` (30.6) | Three small histogram thumbnails on the board: a skewed one, a one with a gold cluster, and the Hospital X histogram plus a lone dashed red bar at 200 oz. | `ask` (0.1): three empty frames appear with the heading. `shape` (7.5): left thumbnail, a right-tailed histogram, tail pulses with "shape and skewness". `cluster` (14.2): the Hospital X thumbnail highlights its peak area in gold, "where the data cluster". `out` (22.0): a red ringed far-right bar appears at 200 oz, tag "outlier? check it". | each thumbnail in turn | three thumbnails (page-local); outlier bar |
| `smooth` (44.8) | The Hospital X polygon on the board; the bins narrow (13, 26, 65, 130 bars) and the line smooths into a curve. Then three curves in a row: left-skewed, symmetrical, right-skewed, each with dashed mean (orange), median (green), mode (gold) lines. | `smooth` (0.1): polygon smooths as the bins narrow, bars fade. `sym` (8.4): the three curves appear; the middle one lights, one dashed line in three colours, "mean = median = mode". `pos` (17.7): right panel lights, tail pulses, lines separate (mode at peak, median, mean farthest into the tail), "mean > median > mode", an arrow from mean toward the tail. `neg` (31.4): left panel lights, mirror image, "mean < median < mode". `link` (38.0): the dot plot fulcrum from chapter 5 appears small under the right curve, "the mean follows the tail". | the dashed lines moving apart | `skewCurves` (kit); smoothing animation (kit `histToCurve`) |
| `q2` | Side-card quick check over the right-skewed curve frozen with its three lines. | none | card | none |
| `wrap` (22.5) | The graph gallery with the three cards enlarged one by one. | `w1` (0.1): histogram card: bars touching, "5-20 bars". `w2` (7.2): polygon card: dots joined, closed ends. `w3` (11.0): "shape, cluster, outliers" three chips. `w4` (14.3): curve card with the right-skew lines; the three cards ticked. | each card | gallery (kit) |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Mark times above are the first run's; read the real ones from `timings.js` (m('name') in the page).
Camera: nursery wall (wide), push to the ruler with dots, push to the axes, pull back to the bin control, push into the Hospital X bars, push to the ages example, three thumbnails, then pull back for the three curves and the gallery.

## Questions

Quick checks (side cards):
- `q1` id `c-bins`, `choice`: "A histogram of blood pressure has forty very narrow bars and a jagged top. What would help?" Options: use wider classes, so fewer bars (right); use gaps between the bars (wrong: a histogram's bars touch); switch to a pie chart (wrong: continuous data); add more bars (wrong: that makes it more jagged). Hint: five to twenty bars.
- `q2` id `c-skew`, `choice`: "Mean length of stay is 8 days and the median is 5 days. How is the curve skewed?" Options: positively, to the right (right); negatively, to the left (wrong: the mean would be below the median); symmetrical (wrong: mean = median); cannot say (wrong). Hint: the mean follows the tail.

Practice (`final1`, 7 questions):
1. `p-type` `choice`: "Which graph suits birth weights in ounces (a continuous variable)?" Right: a histogram. Wrong: a pie chart (for a few categories); a bar chart with gaps (categories); a cartogram (a map). Picture: scale and baby-weight dots on a ruler.
2. `p-touch` `choice`: "Why do the bars of a histogram touch?" Right: the variable is continuous, with no gaps between values. Wrong: to save space; the bars are different widths; the categories are nominal. Picture: touching bars with a bracket.
3. `p-mid` `blanks` (numbers only, one blank): "The class 40 to 50 years has what midpoint?" Answer: 45 ((40 + 50) / 2, computed in code from the shown limits). Picture: the 40-50 bar with its top.
4. `p-close` `choice`: "A polygon is drawn on classes 0-10, 10-20 ... 50-60. Where does it end on the right?" Right: at 65, the midpoint of the next empty class, at frequency zero. Wrong: at 60, the top of the last bar (that leaves it open); at 55, the last midpoint (that leaves it open); at 70 (that is a class limit, not a midpoint). Picture: the ages polygon with the right end highlighted.
5. `p-bars` `grid` (Flattened / About right / Jagged, `multi: false`): "How many bars?" Rows: "2 bars" (flattened; "detail lost"), "12 bars" (about right; "5 to 20"), "80 bars" (jagged; "chance spikes"). Picture: three bin settings.
6. `p-skew` `grid` (Right / Symmetric / Left, `multi: false`): "Name the skew." Rows: "mean > median > mode" (right; "mean in the tail"), "mean = median = mode" (symmetric; "all equal"), "mean < median < mode" (left; "tail on the left"). Picture: the three curves. Keep labels short; the e2e answers every row wrong and measures the card.
7. `p-out` `choice`: "A histogram shows one lone bar far from all the others. What is it?" Right: a possible outlier, to check. Wrong: the area of clustering (that is the tallest part); the class interval (that is a bar's width); skewness (that is the overall shape). Picture: Hospital X with the dashed red bar at 200 oz.

Answer key (choice index from 1, fixed by the builder after shuffling): q1 wider classes, q2 positively, p-type histogram, p-touch continuous, p-mid 45, p-close 65, p-bars Flat/Right/Jagged, p-skew R/S/L, p-out possible outlier.

## Kit requests

(`stats.js`, names only; each is a pure function of its arguments and t)
- `histogram({data|counts, edges, color, labels})`: bars from counts on axes with ounces ticks; setters `.grow(p)`, `.hiBars(list, color)`, `.tag(i, text)`; must draw from the same rounded values it caches on.
- `binHistogram(values, width)`: histogram drawn from raw values re-binned at a width, with `.setWidth(w)` morphing between widths as a pure function of a progress; verdict labels from the caller.
- `dotRain(values, ruler)`: dots on a ruler, `.fall(p)` into stacks as a pure function of p; used to turn dots into bars.
- `polygon({points, closeEnds})`: frequency polygon over a histogram: dots, straight lines, dashed closing segments and open end points; setters `.draw(p)`, `.closing(p)`, `.fadeBars(p)`.
- `midpointFormula`: card showing (lower + upper) / 2 with a worked example; `.set(lower, upper)`.
- `histToCurve(counts, p)`: polygon whose line smooths from jagged to a smooth curve as bins narrow.
- `skewCurves(kind)`: smooth curve with dashed mean (orange), median (green), mode (gold) lines for `neg`, `sym`, `pos`; `.sep(p)` slides the three lines from the middle to their final places (mode at the peak); formula labels.
- `graphGallery`: the chapter's eight-card gallery thread; `.lit(list)`, `.tick(name)`.
- `weightScale`: the flat baby scale with a dial, `.swing(p)` (nursery backdrop).
- Page-local: nursery wall backdrop, three thumbnails, bin-width control layout, outlier bar, tally readout.
