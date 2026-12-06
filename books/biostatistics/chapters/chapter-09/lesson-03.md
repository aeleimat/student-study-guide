# Chapter 9, lesson 3: Exploratory Graphs and Choosing a Graph

Source: pages/chapter-09/lesson-03/text.md and page_0018.png to page_0028.png (slides 18-28). All PNGs were opened. Slides 20, 21, 22, 24 (figure), 25 and 26 are figures or pictures with text; slide 23 is a two-column table; slide 28 is "THANK YOU". Handwriting on slides 21 and 22 ("Maximum", "Q1, Q2, Q3", "= Q3 - Q1", "change over time") is a student's; read only as hints. Yellow highlights on the answers of slides 24-26 are a student's too; the key is slide 27.

## Concepts

1. **Exploratory graphs are the eighth type of graph (after pie, cartogram, scatter, bar, histogram, polygon, smooth curve)** (slides 18, and slide 4 of lesson 1). Three kinds: stem-and-leaf, box plot, line chart. Easy.
2. **Stem-and-leaf: a simple way to order and display data at once** (p19). The stem is all digits but the last, the leaf is the last digit. Easy.
3. **Reading it**: the park ages (p20) go into rows by stem; leaves sit in order; the key "3 | 7 = 37" says how to read a leaf; the plot keeps every value; rows read like bars (shape and clusters). Medium.
4. **Box-and-whisker plot (slide: "Box-and-Plot"): a graph based on percentiles that displays at once the median, the IQR, and the smallest and largest values** (p21). Box = Q1 to Q3 (IQR = Q3 - Q1), line = median, whiskers to smallest and largest. Medium.
5. **Box plots compare groups side by side** (p21: four patient types with n = 587, 51, 105, 32; one outlier circle above the first). Medium.
6. **Line chart: frequently used to display longitudinal trends, change over time** (p22: cholera in ten decades; average monthly rainfall for two cities). Easy.
7. **Choosing a graph by data type** (p23): discrete -> bar and pie; continuous -> histogram, frequency polygon, smooth curves; time trends -> line; graphs based on percentiles -> box plot. Easy.
8. **Five practice questions** (p24-27) with a key; checked below.

## Vocabulary

- **Exploratory graph**: a graph that helps explore data (stem-and-leaf, box plot, line chart) (p18).
- **Stem / leaf / key** (p19-20). **Box-and-whisker plot (box plot)**, **whisker**, **outlier** (the circle on p21). **Percentile**, **median**, **IQR** (p21; chapter 7). **Line chart**, **longitudinal trend** (p22). **Discrete / continuous data** (p23).

## Figures

1. **p20, stem-and-leaf figure.** Text: "Below are the ages of people in years who are at a park" and 20 numbers in two rows of ten: 15 1 28 7 5 33 41 4 10 35 / 24 2 32 6 11 4 12 5 37 30. Plot: stems 0..4 down the left, a vertical rule, leaves in order: 0 | 1 2 4 4 5 5 6 7; 1 | 0 1 2 5; 2 | 4 8; 3 | 0 2 3 5 7; 4 | 1. Arrows labelled Leaf and Stem; box "Key: 3 | 7 = 37". Recomputed in code: matches.
2. **p21, box plot figure.** Four red boxes, black median lines, whiskers, y axis 0-100, x groups "New (N=587), failure (51), relapsed (105), TAI (32)", axis title "Patients type". Values read off the figure (approximate, +/- 2): New: whiskers 10 to 75, box 25 to 46, median 35, an outlier circle labelled 18 near 90; failure: 15 to 70, box 35 to 50, median 40; relapsed: 16 to 70, box 28 to 50, median 37; TAI: 20 to 61, box 30 to 48, median 38. The IQR is drawn with a bracket and the student wrote Q3 and Q1.
3. **p22, two line charts.** Left, "Cholera in ten decades": x years 1900, 1920, 1940, 1960, 1980, 2000 ("Decade"), y "No. of Cases" from -2000 to 8000, a red line with error bars: about 3,500 (1900), 6,000 (1920), 2,400 (1940), 1,000 (1960), 200 (1980), 0 (2000). Right, "Average monthly rainfall" (units not given), Jan to Dec, two lines with markers, legend City 1 and City 2. Approximate: City 1: 5.0, 3.8, 3.0, 2.4, 1.6, 1.4, 1.0, 1.4, 1.6, 2.4, 4.3, 5.0; City 2: 2.2, 1.6, 2.0, 1.0, 0.5, 0.25, 0.1, 0.25, 0.4, 0.6, 0.5, 0.5 (the slide shows Nov and Dec at about 0.5).
4. **p23, the choice table**: two columns "Type of Data" and "Most common type of Graphs used", four rows as in Concept 7.
5. **p24, Q1 figure**: two pie charts, total males = 6,573 and total females = 427; legend Unintentional injuries (white), Homicide (light grey), Suicide (mid grey), Other (black). Males: 82.1, 11.6, 3.1, 3.2 %; females: 47.5, 41.2, 5.4, 5.9 % (clockwise from 12 o'clock after the big white slice; suicide 3.1 and 5.4, other 3.2 and 5.9 by slice position). Each pie sums to 100.0.
6. **p25, Q3 figure**: a histogram, serum potassium (mmol/l) on x from <3.5 to 5.8 (about 25 touching bars), y "No. of men" 0-800, peak near 4.2 (about 760), a right-hand tail.

## Numbers

All computed in code (python) from the park ages.
- Park ages sorted: 1 2 4 4 5 5 6 7 10 11 12 15 24 28 30 32 33 35 37 41. n = 20, sum 342, mean 17.1, **median 11.5** (10th and 11th values 11 and 12), min 1, max 41, range 40.
- Stem rows: 0 | 1 2 4 4 5 5 6 7 (8 leaves); 1 | 0 1 2 5 (4); 2 | 4 8 (2); 3 | 0 2 3 5 7 (5); 4 | 1 (1). 8 + 4 + 2 + 5 + 1 = 20.
- Quartiles of the park ages: halves method (median of each half) Q1 = 5, Q3 = 31, IQR = 26; the (n+1)/4 position method gives 5 and 32. They differ by 1, so the page draws the box at 5 and 31 and prints no quartile numbers (ch7 lesson 2 sets the method); only min 1, median 11.5, max 41 are printed. No outlier (upper fence 31 + 1.5 x 26 = 70).
- Q4 data (glucose, mg/dL) sorted: 369, 387, 393, 411, 423, 440; mean 403.8, median 402, range 71.
- Pie angles (if wanted): males 82.1 % = 295.6 deg, 11.6 % = 41.8, 3.1 % = 11.2, 3.2 % = 11.5.
- Four patient groups' n: 587, 51, 105, 32 (total 775).

## Questions

Slides 24-26 hold five MCQs, key on slide 27: 1 A, 2 C, 3 A, 4 A, 5 C. All checked:
1. Two pies: **pie chart** (A) correct.
2. Continuous variable: infant deaths (a count, discrete), hospital beds (discrete), ICU temperature (measured: continuous), records (count). **C** is the only continuous one: correct (single answer, unlike chapter 8's question).
3. Histogram of serum potassium: touching bars, one continuous variable: **histogram** (A) correct.
4. Six diabetic patients' glucose values: key says bar chart (A). Defensible when the stem means one bar per patient (six separate patients, one reading each, no time order, too few values for classes). Line chart needs an order in time (B), cartogram needs a map (C), polygon needs grouped frequencies and six values are too few (D). Kept, with the stem reworded.
5. Longitudinal trends: **line charts** (C) correct.

## Possible problems

- **Slide 21 title "Box and plots" / "Box-and-Plot"**: the standard name is box-and-whisker plot (box plot). Loose.
- **Slide 21 does not say what is measured** on the y axis (0-100) or how outliers are defined; the circle labelled "18" is a case number, not a value. The figure's quartiles are not given. Loose.
- **Slide 21 says the box plot displays the smallest and largest values**: whiskers reach the smallest and largest values that are not outliers; outliers are drawn separately. Loose.
- **Slide 22 cholera chart**: y axis runs to -2000 cases (counts cannot be negative), error bars are not explained, "ten decades" but six points (1900-2000, every twenty years), and the axis title says "Decade" over years. Loose.
- **Slide 22 rainfall chart has no units.** Cosmetic.
- **Slide 23 table lacks the stem-and-leaf plot, and says "discrete data" -> bar and pie**: bar and pie also suit qualitative data (lesson 1: pie for all levels). Loose.
- **Question 4's key** arguable (above). **Question 2's wording**: "the death number of infant", "number of bed hospital", "Jordan Hospital": language slips; reworded.
- **Slide 19 says the stem is "typically" all digits but the last**: a convention; fine.

## Errata

1. Box plot named "box-and-whisker plot (box plot)"; said once as "the box and whisker plot, also called the box plot". Screen caption "box plot".
2. Whiskers drawn to the smallest and largest values, and the outlier drawn apart as a ringed red circle with "outlier" (said in `out`); the "18" label is dropped.
3. Slide 21's measured variable is unnamed: the picture's y axis says "value" with a small "slide gives no unit" caption; the voice never names it. Group names kept as the slide's (new, failure, relapsed, TAI); n kept.
4. Cholera: redrawn with a y axis from 0 (no negative cases), no error bars; x labelled "Year"; six points. The values are approximate (read off the figure): the picture carries a small "approximate, read from the slide" caption. The voice speaks only of the shape (peak near 1920, almost none by 2000).
5. Rainfall: kept as drawn, labelled "approximate"; units omitted (as the slide).
6. Slide 23's table taught as printed; the voice adds "and categories too" for bar and pie and one extra row for the stem-and-leaf plot ("small set you want to keep in view"), drawn dashed "not on the slide".
7. Q4: stem reworded "six different patients, one reading each"; the key (bar chart) kept, with the why for each wrong option.
8. Q2: wording fixed ("the number of infant deaths", "the number of hospital beds", "the temperature of each ICU patient", "the number of records in a hospital").
9. Quartile method: the box is drawn from the halves method (5 and 31) with no quartile numbers shown; the voice says "lower quartile" and "upper quartile".

## Plan

Taught, in order: (1) backdrop: a ward clipboard with a page of numbers, then the chapter's graph gallery (thread) with seven thumbnails lit and the eighth, "exploratory", glowing; (2) stem-and-leaf: the 20 park ages drop out of a list, split into stem and leaf, fall into rows, sort, tilt to read as bars; (3) the key and counts (n = 20, min, max, median 11.5); check q1; (4) box plot: the same ages on a number line, the five values, the box, median line, whiskers, skew; check q2; (5) four patient groups side by side, medians, spreads, the outlier; (6) line chart: cholera trend drawn in, then two-city rainfall; (7) the choosing table; (8) wrap with the gallery complete; 8 practice questions.
Added for length: the five-value build of a box from the same ages, the skew reading, the rainfall chart, the "ask two things" rule. Dropped (neighbours cover): bar chart and histogram detail (lessons 1-2), scatter detail (chapter 10), quartile method (chapter 7).
Thread (chapter 9, the graph gallery): eight thumbnails in a 4 x 2 grid (pie, cartogram, scatter, bar, histogram, polygon, smooth curve, exploratory); the lesson opens on it with the first seven dimmed to 40 % and the eighth lit; at the end all eight are lit, each tagged with its data type, and the gallery closes the chapter. Camera: backdrop wide, push to the gallery, push into one graph per beat, back to the gallery for `choose` and `wrap`.
Pacing: voice 329.4 s measured in total (307 s of narrated beats; the clips are intro 35.0, stem 55.4, key 26.3, q1 8.4, box 51.1, q2 4.9, compare 42.2, line 39.4, choose 37.1, wrap 20.5, final1 5.2, finish 3.8) plus 2 checks and 8 practice questions.
Order: intro, stem, key, q1, box, q2, compare, line, choose, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (35.0 s) | Backdrop: a ward wall with a clipboard holding a page of tiny numbers. Title top right. | `ward` 5.2 s: clipboard slides in, numbers shimmer. `gallery` 12.5: camera pushes to the graph gallery, 4 x 2 thumbnails, seven lit then dimmed to 40 % one by one as named. `eighth` 23.1: the eighth thumbnail lights and opens into three small icons (stem-and-leaf, box plot, line). `goal` 31.8: a small signpost "which graph?" fades in. | clipboard, then gallery | ward clipboard (page-local); `graphGallery` |
| `stem` (55.4 s) | Stage: left a two-row list of the 20 ages (cream dots with numbers, as on the slide); right an empty frame for the plot. | `ages` 0.1: the list appears. `split` ~14: one age (28) splits into a gold "2" (stem) and a cyan "8" (leaf), then 7 into "0" and "7". `rows` ~28: stems 0-4 appear down a rule, every age flies in order of reading as its leaf into its row (leaves slightly staggered); the row 0 pulses with its eight leaves. `sort` ~42: leaves in each row slide into order. `turn` ~44: the plot rotates a quarter turn behind a ghost so the rows read as bars (bars drawn behind the leaves as faint bands, longest row 0); the label "most are children". | the moving leaves | `stemLeaf` with `.drop(p)`, `.sort(p)`, `.bars(p)` |
| `key` (26.3 s) | Plot stays; key box drawn on the right. | `key` 0.1: the key "3 | 7 = 37" appears; the row 4 | 1 pulses and a token labelled "41" appears. `count` ~12.9: leaves counted with a counter 1..20; min 1 and max 41 pulse; a median marker at 11.5 between the 10th and 11th leaves. | the key | key box; counter |
| `q1` (8.4 s) | Side-card quick check over the frozen plot. | none | card | none |
| `box` (51.1 s) | The park ages as dots on a horizontal number line 0-45 (kit axis). | `def` 0.1: a title "box plot, based on percentiles" and the three words median, IQR, smallest and largest appear. `build` ~14: five markers drop onto the line in order (min 1, Q1, median 11.5, Q3, max 41), labelled; only min, median and max carry numbers. `box` ~30: a teal box grows from Q1 to Q3 with an IQR bracket. `line` ~37: the median line draws across the box (green). `whisk` ~39: whiskers extend to min and max. `skew` ~43: the median and the longer upper whisker are circled; caption "bunched among the young". The line flips vertical at the end so it matches slide 21. | the five markers, then the box | `boxPlot` (one group, horizontal or vertical) with `.grow(p)` per part |
| `q2` (4.9 s) | Side-card quick check over the box. | none | card | none |
| `compare` (42.2 s) | Four vertical boxes, y axis 0-100, x groups New (587), failure (51), relapsed (105), TAI (32), "Patients type"; values from Figures. | `four` 0.1: boxes grow one by one, n labels under each. `med` ~17: a dashed horizontal guide at about 38 crosses the medians; they pulse. `spread` ~24: the New box's whiskers pulse and a bracket marks its full spread. `out` ~35: the red ringed outlier circle above New. `why` ~38: a small table of raw numbers fades behind, dimmed, struck by the word "slow" (a cross), boxes glow. | medians, then outlier | `boxPlot` with several groups, `.guide(y)`, outlier dot |
| `line` (39.4 s) | A thermometer-style line chart frame: x years, y cases from 0. | `line` 0.1: title "longitudinal trends: change over time". `axes` ~9: time axis labelled, measure axis labelled. `cholera` ~15: the red line draws left to right through six points, peak 1920 pulses; caption "approximate, read from the slide". `rain` ~25: the chart swaps to monthly rainfall; two lines draw Jan to Dec, orange City 1 and pink City 2, legend; July trough pulses. `order` ~35: a small tag "points have an order: time". | the drawing line | `lineChart` with `.draw(p)`, two series |
| `choose` (37.1 s) | Camera back to the gallery; beside it the slide's table drawn as four rows with graph icons. | `table` 0.1: table frame. `disc` ~6: row 1 lights, bar and pie icons. `cont` ~12: row 2, histogram, polygon, smooth curve. `time` ~19: row 3, line chart. `pct` ~21: row 4, box plot. `small` ~28: a dashed fifth row "small set -> stem and leaf (not on the slide)". `ask` ~32: two question cards "what type of data?" and "what should the reader see?". | the row lit | `dataTypeTable` |
| `wrap` (20.5 s) | The gallery with all eight lit, each tagged with its data type. | `w1`: stem-and-leaf thumbnail pulses. `w2`: box plot thumbnail. `w3`: line chart thumbnail. `w4`: all eight pulse together; the chapter closes. | each in turn | gallery states |
| `final1` (5.2 s) | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` (3.8 s) | Score card. | none | score | none |

## Storyboard

1. Ward wall: a clipboard of tiny numbers, the camera pushes into the gallery, seven thumbnails dim, the eighth blooms into three icons.
2. Twenty cream dots with ages in two rows; "28" splits into gold 2 and cyan 8; leaves fall into five rows on a vertical rule; row 0 is the long one; the key box "3 | 7 = 37" at the right.
3. A number line with five markers; a teal box grows between two of them, a green median line, whiskers reach out; "bunched among the young".
4. Four boxes in series colours on a 0-100 axis, n under each; a dashed guide crosses the medians; a red ringed dot floats above the first box.
5. A line draws itself up to a peak and down towards zero; then two coloured lines trace a valley through the year.
6. The choice table beside the gallery: each data type's row lights its graph icons.

## Questions

Quick checks (side cards):
- `q1` id `c-key`, `choice`: "With the key 3 | 7 = 37, what age does the row 4 | 1 stand for?" Options: 41 (right), 4.1, 5, 14. Wrong: 4.1 (the key has no decimal), 5 (that adds the digits), 14 (stem and leaf are the wrong way round). Hint: stem first, leaf last. Picture: the frozen plot.
- `q2` id `c-box`, `choice`: "In a box plot, which values does the box itself cover?" Options: the middle half of the data, from the lower to the upper quartile (right); from the smallest to the largest value; the lowest quarter only; the mean plus and minus the standard deviation. Wrong: smallest to largest are the whiskers; the box is the IQR, not one quarter; the box is built on percentiles, not the mean. Picture: the frozen box plot.

Practice (`final1`, 8 questions), the first five from slides 24-26 (answers checked):
1. `p-pie` id `p-pie` `choice` (slide Q1): "Which type of graph does this figure show?" Options: pie chart (right), bar chart, line chart, box plot. Wrong: the data are shares of a whole in circles (no bars); no time axis; no median or quartiles. Picture: two pies, males 82.1 / 11.6 / 3.1 / 3.2 % and females 47.5 / 41.2 / 5.4 / 5.9 %, titled "Total males 6,573, total females 427".
2. `p-cont` `choice` (slide Q2, reworded): "Which of these variables is continuous?" Options: the number of infant deaths, the number of hospital beds, the temperature of each ICU patient (right), the number of records in a hospital. Wrong: three are counts, whole numbers (discrete). Picture: four small icons (baby cot, bed, thermometer, file).
3. `p-hist` `choice` (slide Q3): "What type of graph is this?" Options: histogram (right), smooth curve, clustered bar chart, frequency polygon. Wrong: no smooth line is drawn; clustered bars sit apart in groups, and these touch; a polygon is a line, not bars. Picture: a histogram of serum potassium (about 25 touching bars, right tail), computed in code from a made-up count list (peak 760 near 4.2).
4. `p-gluc` `choice` (slide Q4, reworded): "Six different patients each have one glucose reading: 423, 369, 387, 411, 393, 440 mg/dL. Which graph suits these data?" Options: bar chart (right), line chart, cartogram, frequency polygon. Wrong: a line needs readings in time order; a cartogram needs a map; a polygon needs classes and more values. Picture: six patient tokens with a number each beside six faint bar outlines.
5. `p-long` `choice` (slide Q5): "Which chart is best for longitudinal trends?" Options: stem-and-leaf, box plot, line chart (right), pie chart. Wrong: stem-and-leaf lists values; box plot shows spread; pie shows shares. Picture: the cholera line.
6. `p-count` `blanks` (numbers only): "In the park stem and leaf plot, how many people are in their thirties?" Answer: 5 (row 3 | 0 2 3 5 7). Why: count the leaves in the row with stem three. Picture: the plot with row 3 pulsing.
7. `p-pick` `grid` (columns: Bar or pie / Histogram / Line chart, `multi: false`): "Which graph fits each data set?" Rows: blood groups of 200 patients (Bar or pie), serum potassium of 5,000 men (Histogram), cholera cases in each year (Line chart). Why lines: "categories", "continuous", "over time". Picture: three small icons.
8. `p-box` `choice`: "Which graph compares the median and the spread of several patient groups side by side?" Options: box plot (right), pie chart, line chart, cartogram. Wrong: a pie shows shares; a line shows change in time; a cartogram needs a map. Picture: three boxes with medians.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 41, q2 middle half, p-pie pie chart, p-cont temperature of each ICU patient, p-hist histogram, p-gluc bar chart, p-long line charts, p-count 5, p-pick Bar or pie / Histogram / Line, p-box box plot.

## Kit requests

- `graphGallery`: the chapter-9 thread, eight graph thumbnails in 4 x 2 (pie, cartogram, scatter, bar, histogram, polygon, smooth curve, exploratory); states per thumbnail hidden, dim, lit, tagged (data-type label); setters as pure functions of their args.
- `stemLeaf(data, opts)`: stem-and-leaf plot computed from the data (stems, sorted leaves, key); `.drop(p)` leaves fly from the list into rows, `.sort(p)` leaves slide into order, `.bars(p)` ghost bands showing the shape, `.row(stem)` highlight, key box.
- `boxPlot({groups:[{label,n,min,q1,med,q3,max,out}], axis, horizontal})`: one or several boxes; `.grow(p)` per part (markers, box, median line, whiskers), `.guide(y)` dashed guide, `.outlier(p)` ringed red dot, IQR bracket.
- `lineChart({series, xLabels, yAxis})`: axes, markers and a line that draws left to right with `.draw(p)`, optional legend, `.pulsePoint(i)`.
- `dataTypeTable(rows)`: the slide-23 table with graph icons per row and `.light(i)` row states.
- `chartAxes` / `graphIcon(kind)` (shared with lessons 1-2): axes with ticks and labels; small icons for bar, pie, histogram, polygon, smooth, line, box, stem-and-leaf, scatter, cartogram.
- `pieChart` and `histogram` pictures for practice 1 and 3 (shared with lessons 1-2): `pieChart({slices})` with labels, `histogram(counts)` with touching bars.
- `dotList(values)`: the raw numbers as cream dots in rows, from which pieces fly.

Page-local: ward clipboard backdrop, the "raw numbers table struck out" overlay, three-row practice grid pictures, patient-token glucose picture.
