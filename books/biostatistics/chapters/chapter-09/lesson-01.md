# Chapter 9, lesson 1: Pie Charts, Cartograms, Scatter Diagrams and Bar Charts

Source: pages/chapter-09/lesson-01/text.md and page_0001-0012.png (slides 1-12). Slides 1-2 are title and the summarization map; 3-5 text; 6 pie figure; 7 world map (a picture); 8 scatter figure; 9 bar-chart rules; 10-12 three bar figures. All PNGs opened. Handwriting on slides ("Angle = % x 3.6 = frequency / total x 360", "Discrete", "two components") is the student's, used as hints only; the angle formula is right.

## Concepts
1. **Graphs are a visual display of data using plots and charts** (p3). Easy.
2. **A graph does not replace a table (approximate values), but gains attention, stresses information, gives a quick idea; simple and self-explained** (p3). Easy.
3. **Eight graph types** (p4): pie, cartogram, scatter, bar, histogram, frequency polygon, smooth curve, exploratory graphs. This lesson 1-4; lessons 2-3 the rest.
4. **Pie chart: valid for all levels; shows % distribution; 360 deg = 100 %, 1 % = 3.6 deg; 2 to 6 slices; read from 12 o'clock clockwise** (p5). Medium.
5. **Pie parts: title, legend, direction of reading** (p6). Easy.
6. **Angle = % x 3.6 = frequency / total x 360** (p6 handwriting, correct). Medium.
7. **Cartogram: a map of the geographic distribution of a variable (disease prevalence, infant mortality)** (p7); neonatal mortality rate, deaths per 1,000 live births, by country, 2020; bands >35, 25-35, 12-25, 5-12, <=5, no data. Easy.
8. **Scatter diagram: relationship between two quantitative variables** (p8; "quantitative" circled). Easy; chapter 10 goes deeper.
9. **Bar chart: height = frequency; space between bars = categorical (nominal/ordinal) or discrete; 2-5 components in stacking; types simple, clustered, component** (p9). Medium.
10. **Simple / clustered / component bar charts** of deaths in 1960, 1970, 1980, 1990 (p10-12). Easy.

## Vocabulary
Graph, pie chart, slice (sector), central angle, legend, title, direction of reading, cartogram, scatter diagram, bar chart, simple / clustered / component bar chart, frequency, categorical, discrete, neonatal mortality rate.

## Figures
- p6 pie (3D, tilted; drawn flat in our page): Lymph N 40, Pleura 34, Bones 16, Urinary 7, Others 3 (%), labels Title / Direction of reading (arc from 12 o'clock) / Legend. Slide spells "Pluera": write Pleura.
- p7 world map shaded in five bands plus grey "no data", legend titled "Neonatal mortality rate (deaths per 1,000 live births)". Darkest: West/Central Africa, Pakistan area. Not copied; the page draws a stand-in map.
- p8 scatter: about 60 blue dots rising from lower left to upper right, x weight, y height (units muddled on the slide). The page draws its own 40 points (below).
- p10 simple bars 1960 100, 1970 90, 1980 80, 1990 60 (y 0-120). p11 clustered: male 70, 60, 50, 40; female 30, 30, 30, 20 (y 0-80). p12 component: stacks with totals 100, 90, 80, 60 (male lower, female upper).

## Numbers (computed in python)
- Pie: 40+34+16+7+3 = 100. Angles 144.0, 122.4, 57.6, 25.2, 10.8; sum 360. Start angles (clockwise from 12 o'clock): 0, 144, 266.4, 324, 349.2, end 360.
- Bars: male 70, 60, 50, 40 + female 30, 30, 30, 20 = 100, 90, 80, 60 (matches p10). Male minus female 40, 30, 20, 20.
- Scatter (seed 9, h = 68 + 3.1 w + N(0,4), n = 40, weight kg 8.1-21.4, height cm 84.6-139.2, r = 0.964; r never shown, chapter 10): (14.5,111.4) (20.1,131.9) (8.1,84.6) (9.1,96.1) (15.8,116.1) (13.3,108.5) (17.8,117.0) (10.2,101.5) (11.3,106.7) (20.9,135.8) (16.3,119.1) (18.4,121.2) (9.4,95.6) (18.2,130.2) (13.9,113.8) (10.9,103.4) (11.9,105.9) (20.4,128.8) (20.3,134.6) (14.9,115.5) (8.3,86.0) (9.6,101.7) (16.4,122.6) (20.5,135.2) (10.8,103.1) (15.6,116.4) (8.2,97.5) (20.9,135.2) (13.9,106.5) (9.3,100.2) (16.1,120.5) (21.4,139.2) (8.8,90.1) (10.1,97.5) (11.8,118.7) (9.7,97.6) (17.9,126.3) (16.6,118.6) (8.6,90.7) (16.3,123.0). Page: compute in code from this list (do not retype results); axes weight 5-25 kg, height 70-150 cm.
- Stand-in map: eight to twelve regions with invented rates placed in the five bands; label it "schematic".

## Questions
Slides 1-12 have no question slides. All questions are new (below, in Plan).

## Possible problems
- p9 "width of the bar corresponds to the class interval": true of a histogram, not a bar chart.
- p7 shaded by bands = strictly a choropleth map; a classical cartogram distorts area. Loose naming.
- p5 "valid for all levels": fine for categories; a continuous variable must first be grouped. Loose; not raised.
- p5 "not more than 6 / not less than 2" slices and p9 "2 to 5" in stacking: rules of thumb, kept as the lecture's.
- p6 3D tilted pie misleads angles; our flat pie is right. "Pluera" misspelt, "Lymph N" = lymph nodes.
- p10-12: only four years (each decade), so bars are not a continuous time axis; time trends use a line chart (lesson 3). Not stated as an error.
- p8 axis units and tick numbers are garbled (weight 10, 20, 30 repeated); not source.
- p12 "Number od deaths" typo.

## Errata
1. Bar width: said once in the voice (`hist`): true of a histogram (next lesson); in a bar chart all bars are equal in width and the width means nothing. Screen: a small tag "equal widths, gaps" on the simple chart and a ghost touching-bars sketch labelled "histogram: next lesson" that fades.
2. Cartogram vs choropleth: lecture's name kept; one spoken aside (`note`). Screen: small caption "also called a choropleth map".
3. 3D pie: drawn flat; no spoken note.
4. Spelling fixed silently: Pleura, lymph nodes.
5. Stacking "2 to 5" and pie "2 to 6": taught as the lecture's rules of thumb (voice says "advises").

## Plan
Taught, in order: (1) backdrop clinic corridor with a notice board of four pinned charts; camera pushes to the **graph gallery** (the chapter 9 thread: eight tiles, lesson 1's four lit, four dimmed), three rules chips; (2) pie: TB organ data builds as five dot stacks (counts) that sweep into a flat pie, title, legend, 12 o'clock clockwise arc, 2-6 slice limit; (3) angle: formula, five angles sum to 360 on a protractor ring; q1 (blanks 90); (4) cartogram: stand-in map shaded by band, legend, grey no-data; (5) scatter: 40 children appear as tokens that drop into dots on axes, a faint rising trend; (6) bar chart: rules (frequency height, equal widths, gaps), simple chart of deaths, histogram warning; (7) clustered then component from the same numbers (bars move: a pair side by side, then stack into one), 2-5 component note; q2; (8) wrap on the gallery; 8 practice questions.
Pacing: 344 s voice in total (11 narrated beats 320 s plus 2 check clips, final, finish) + 2 checks + 8 practice.
Order: intro, pie, angle, q1, carto, scatter, bars, bars2, q2, wrap, final1, finish.
Thread: the graph gallery opens each later lesson of chapter 9 with its tile lit; lesson 1 builds it; lesson 3 closes with the choosing table.

### Questions (full spec)
Quick checks:
- `q1` id `c-angle`, `blanks` (numbers): "A pie slice shows 25 % of the patients. Its central angle is ___ degrees." Answer 90 (25 x 3.6). Hint: 1 % is 3.6 degrees. Picture: pie with a quarter slice, protractor.
- `q2` id `c-side`, `choice`: "In which bar chart do the male bar and the female bar stand side by side in each year?" Right: clustered. Wrong: simple (one bar per year only); component (the two parts are stacked in one bar); pie (not a bar chart).
Practice (`final1`, 8 questions, a picture each):
1. `p-angle` `blanks`: "Bones are 16 % of the extra-pulmonary TB cases. Slice angle in degrees?" 57.6 (tolerance 0.1; compute 16*3.6). Picture: the pie, bones lit.
2. `p-scatter` `choice`: "Which graph shows the relationship between two quantitative variables, such as height and weight?" Right: scatter diagram. Wrong: pie chart (one variable, as a % of a whole); cartogram (a variable over a map); simple bar chart (one variable's counts). Picture: dots.
3. `p-match` `grid` (columns Pie / Cartogram / Scatter, `multi: false`): rows (3, short): "Share of cases by organ" pie, why "% of a whole"; "Infant deaths by country" cartogram, why "on a map"; "Weight against height" scatter, why "two numbers". Picture: three small icons.
4. `p-rule` `choice`: "Which is true of a bar chart for categorical data?" Right: the bars have equal widths with gaps between them. Wrong: the bars touch (histogram, next lesson); the bar width shows the class interval (histogram); each bar's angle shows its share (pie). Picture: gapped bars beside a ghost touching set.
5. `p-diff` `blanks`: "Clustered chart: how many more male than female deaths in 1960?" 40 (70 - 30; compute). Picture: the clustered chart with 1960 lit.
6. `p-read` `choice`: "Where do you start reading a pie chart?" Right: at twelve o'clock, going clockwise. Wrong: at three o'clock, going clockwise (not the rule); at twelve o'clock, going anticlockwise; the largest slice first (no, the reading direction is fixed). Picture: pie with arc arrow.
7. `p-comp` `choice`: "In the component bar chart, what does the whole height of one bar show?" Right: the total deaths that year, males plus females. Wrong: male deaths only; female deaths only; the male minus female difference. Picture: stacked 1990 bar (60).
8. `p-slices` `choice`: "Which data suit a pie chart best?" Right: the % of patients in each of four blood groups. Wrong: height and weight of 40 children (scatter); a pie of twelve diagnoses (too many slices; over six is confusing); deaths by year with a trend (a bar or line chart). Make the wrong options short. Picture: four-slice pie.
Answer key: q1 90, q2 clustered, p-angle 57.6, p-scatter scatter, p-match pie/cartogram/scatter, p-rule equal widths with gaps, p-diff 40, p-read 12 o'clock clockwise, p-comp total, p-slices blood groups. Builder shuffles choices.

## Beats
| Beat | Picture and action | Marks and action | Eye | New elements |
|---|---|---|---|---|
| `intro` (43.6 s) | Backdrop: clinic corridor wall with a notice board, four charts pinned (pie, map, dots, bars). | `wall`: board slides in, charts bob. `gallery`: camera pushes to the graph gallery, eight blank tiles, title "Graphs". `eight`: tiles name themselves (pie, cartogram, scatter, bar, histogram, polygon, smooth curve, exploratory); first four light, last four dim. `rules`: three chips drop in: "not a table", "gets attention, quick idea", "simple, self-explained". | board, gallery tiles, chips | corridor backdrop; gallery |
| `pie` (48.0 s) | Gallery shrinks aside; the pie tile grows to the stage. Five colour dot stacks (counts 40, 34, 16, 7, 3) on the floor. | `pie1`: title "Pie chart", tag "all levels, % distribution". `tb`: stacks appear with the labels in said order, "= 100 %". `circle`: stacks sweep into one flat circle whose slices fill clockwise; a 360 ring, "1 % = 3.6 deg" badge. `read`: orange arc arrow from 12 o'clock clockwise. `parts`: title and legend callouts. `limit`: "2 to 6" gauge; a one-slice circle and a ten-slice circle ghost with red crosses. | stacks, then the circle | pie piece; slice states |
| `angle` (32.9 s) | The same pie with a protractor ring. | `formula`: "angle = % x 3.6 = f / total x 360". `lymph`: slice 1 pulses, "40 x 3.6 = 144 deg". `rest`: slices 2-5 each pulse in turn with their degrees. `sum`: angle labels add up in a bar to 360 deg, ring closes. | slice labels | angle labels |
| `q1` | Side-card check over a quarter pie. | none | card | none |
| `carto` (45.1 s) | Stand-in map (12 regions) in neutral grey; legend of five bands + grey. | `map`: title "Cartogram", map draws on. `shade`: regions shade band by band, light to dark; one grey; caption "schematic". `read2`: darkest region ring-pulses, "where the problem sits". `note`: caption "also called a choropleth map". | map, legend | map piece (page-local) |
| `scatter` (33.3 s) | Axes: weight (kg) x, height (cm) y. 40 child tokens stand along the bottom. | `sc`: title "Scatter diagram", tag "two quantitative variables" with the word quantitative circled. `axes`: axes draw and label. `dots`: tokens fly to their points and become dots (pure function of t). `trend`: faint rising dashed band. `later`: tile "chapter 10" tag. | dots | scatter piece |
| `bars` (46.8 s) | Bar chart axes; a notice with three rules. | `bar1`: title, "height = frequency". `gaps`: gaps highlighted, "categorical or discrete", equal width bracket. `types`: three tabs (simple, clustered, component). `simple`: four bars grow, values labelled 100, 90, 80, 60. `hist`: ghost touching bars sketch fades in, "histogram: next lesson", then out; tag "equal widths, gaps". | bars | bar chart piece |
| `bars2` (42.7 s) | Same axes. | `clus`: each simple bar splits into a pair (male 70, 60, 50, 40; female 30, 30, 30, 20) side by side, legend. `comp`: pairs stack into one bar per year, total labels 100, 90, 80, 60. `limit2`: "2 to 5 components" chip. `which`: two tags: clustered "compare groups", component "total and parts". | the splitting | bar states |
| `q2` | Side-card check over the clustered chart. | none | card | none |
| `wrap` (28.2 s) | Gallery full-stage: four lit tiles, each filling with its mini graph. | `w1`: gallery. `w2`-`w5`: pie, cartogram, scatter, bar tile each pulses with its one-line rule. | tiles | none |
| `final1` | Practice (SCREEN), 8 questions. | none | card | see Questions |
| `finish` | Score card. | none | score | none |
Camera: corridor wall wide, push to gallery, push into each graph; back to gallery.

## Storyboard
1. Corridor wall, navy board, a framed notice board with four paper charts. 2. Gallery of eight rounded tiles, four bright. 3. Five dot stacks pouring into a flat circle, a thin cream protractor ring. 4. Pie with a 144 deg wedge and label, orange clockwise arc. 5. Stand-in map in five rose/plum bands. 6. Forty dots on axes, dashed rising trend. 7. Four indigo bars; then split into male/female pairs; then stacked.

## Kit requests
- `pieChart`: flat pie from values, colours, labels; animate slices filling clockwise from 12 o'clock as a function of t; setters for lit slice, angle labels, legend, reading arc.
- `graphGallery`: the chapter 9 thread, eight named tiles with states dim / lit / filled and a mini graph icon per tile.
- `barChart`: axes, bars from series; modes simple, clustered, component with a pure function of a morph value (0 simple, 1 clustered, 2 stacked); bar growth, value labels, legend, lit bar.
- `scatterPlot`: axes, labels, points from list; tokens-to-dots fly-in as a pure function of t; optional dashed trend band.
- `bandMap`: a stand-in map of regions shaded by value band with legend and no-data grey; `.shade(p)` progression.
- `protractorRing`: 360 ring with tick marks for slice angles and an angle label bar.
- `corridorBackdrop`: clinic corridor wall with a notice board of pinned charts.
