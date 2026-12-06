# Chapter 7, lesson 2: The Interquartile Range

Source: pages/chapter-07/lesson-02/text.md and page_0007.png to page_0012.png (slides 7-12; 13 is THANK YOU). All PNGs opened. Slide 8 is a figure (a four-part strip with Q1, Q2, Q3); slide 9 carries a student's handwriting (Q1 = 2.75, Q3 = 6.25, IQR 3.5, Arabic notes): not source, used only as a hint that the halves method gives different numbers.

## Concepts

1. **IQR = Q3 - Q1, the range from the 25th percentile (1st quartile) to the 75th (3rd quartile)** (p7, p8). Stated. Easy.
2. **Quartiles cut ordered data into four parts of 25 % each; Q2 = median = 50th percentile; the middle two parts are the middle 50 %** (p8 figure). Stated.
3. **Steps: locate the main median; Q1 = median of all data points below it; Q3 = median of all points above it** (p7). Stated. Medium (the main median itself is left out of the halves when n is odd).
4. **The IQR is mainly used in growth charts** (p8, as written on the slide). The lecture's claim, kept as theirs. Not distorted by outliers is the lecture's chapter-6 hint ("hence the IQR") and follows from the steps; shown by the experiment.
5. **Worked example, 20 sarcoma diameters (cm)**: range 13.0 - 0.5 = 12.5; Q1 = 5th = 2.5; Q2 = (10th + 11th)/2 = 4.75; Q3 = 16th = 6.5; IQR = 4 (p9).
6. **Training questions**: 7 children 8, 10, 15, 23, 25, 34, 37 kg: 50th percentile 23, 75th percentile 34, IQR 24; mean is the central tendency most affected by extremes (p10-12).

## Vocabulary

Interquartile range (IQR); first quartile Q1 (25th percentile); third quartile Q3 (75th percentile); main median (the median of all the data); range (max - min); outlier; growth chart.

## Figures

- p8: a horizontal line with four equal red-labelled segments 25 % | 25 % | 25 % | 25 %, vertical ticks Q1, Q2, Q3; "Q2 = Median = 50th percentile"; "IQR = Q3 - Q1"; below, two small lines: Q1 = 25th percentile splits 25 % | 75 %; Q3 = 75th percentile splits 75 % | 25 %.
- p9: the 20 values with positions 1st..20th, 5th and 16th highlighted green/pink (the slide's picks), 10th and 11th yellow (the median pair).

## Numbers (computed in python)

- 7 children: sorted 8, 10, 15, 23, 25, 34, 37; median 23; lower half 8, 10, 15 -> Q1 10; upper half 25, 34, 37 -> Q3 34; IQR 24; range 29. Both methods agree (weibull positions (n+1)/4 = 2 and 6).
- Outlier experiment: 37 becomes 90: range 82, Q1 10, Q3 34, IQR 24 (unchanged).
- 20 tumours: range 12.5, median 4.75. Slide method (positions (n+1)/4 = 5.25 -> 5th, 3(n+1)/4 = 15.75 -> 16th): Q1 2.5, Q3 6.5, IQR 4. Halves method: Q1 2.75, Q3 6.25, IQR 3.5.
- Practice blank set: 4, 7, 9, 12, 15, 18, 22, 26, 30 (n = 9): median 15, lower half 4, 7, 9, 12 -> Q1 8; upper 18, 22, 26, 30 -> Q3 24; IQR 16; range 26. Methods agree (positions 2.5 and 7.5 give 8 and 24 by interpolation).

## Questions

Slides 10-11 hold four MCQs, key on slide 12 (A, B, D, C). Verified: (1) mean is most affected by extreme values: A correct (range is also extreme-sensitive, but is a measure of spread, not central tendency); (2) 50th percentile of the 7 = 23: B; (3) 75th = 34: D; (4) IQR = 34 - 10 = 24: C. Key correct.

## Possible problems

- Slide 7 says Q1 is the median of the values below the main median; slide 9 takes the 5th and 16th values of 20 (positions (n+1)/4 rounded). The two methods differ for even n (IQR 3.5 vs 4). Not an error but two conventions.
- Slide 9 "Q1 = 9 + 1 / 2 = 5th" is loose notation: it reads as the middle position (9 + 1)/2 = 5 of the first nine values, which matches the positions rule (n + 1)/4 = 5.25 rounded to 5. Q3 = 16th is the mirror. Not reproduced on screen as written.
- Slide 8 "IQR is mainly used in growth charts" is an overstatement (box plots, reporting skewed data); kept as the lecture's claim with a pointer to chapter nine's box plot.
- Slide 10 Q1's range option is also affected by extremes; the question asks for central tendency, so A stands.

## Errata

1. Two quartile conventions: teach slide 7's halves steps first (7 children, where both agree), show slide 9's printed answer (Q1 2.5, Q3 6.5, IQR 4) and then in `methods` the halves result (2.75, 6.25, 3.5), saying both are in use, which one the lecture uses, and always to state the method. Screen: a two-row comparison with a gold "lecture" tag on the positions row. No practice answer depends on the choice (n odd or numbers agree).
2. "Q1 = 9 + 1/2 = 5th": shown on screen as the lecture's positions (n+1)/4 = 5.25, taken as the 5th; the odd slide notation is not reproduced.
3. "Mainly used in growth charts": the voice says "the lecture says".
4. Student's handwriting on p9 not used as a source (it matches the halves method, which we computed ourselves).

## Plan

Backdrop: a clinic corridor wall with a growth chart (weight vs age, three percentile curves, a shaded middle band, a dot for a child). Camera pushes from the wall into a flat strip of ordered data. Thread (chapter 7, the ordered strip with a percentile ruler, from lesson 1): the strip appears with ticks at 25, 50, 75; the middle two quarters glow teal for the IQR; the rest dimmed.
Order: intro (wall, band, idea), idea (the strip, Q1, Q3, IQR formula, four 25 % parts, the middle 50 %, range as the full width), steps (7 child tokens/bars with weights, median, halves, subtract), q1, outlier (swap 37 to 90, range grows, IQR stays), tumour (20 dots in order with positions, range, median pair, the 5th and 16th picks, IQR 4), methods (halves vs positions comparison), q2, growth (back to the wall: percentile curves 25/50/75, a child in and out of the band, box icon), wrap, practice (8 questions), finish.
Added for length: the outlier experiment, the methods comparison, the wrap. Dropped (neighbours cover): percentile and decile definitions (7.1), box-plot drawing (9.3), skewness (5.3).
Pacing: 311 s of voice measured (12 clips, 288 s narrated beats plus checks and closings) plus 2 checks and 8 practice questions.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (23.6 s) | Clinic corridor wall, framed growth chart: x age, y weight, curves p25, p50, p75 with a shaded band between p25 and p75, one cream dot. Title top right. | `wall`: wall and chart slide in. `band`: the band fills teal. `idea`: camera pushes into the band, label "the middle half". | the band | chart backdrop (page-local or kit `growthChart`) |
| `idea` (39.4 s) | Ordered strip (kit `quartileStrip`) of 40 cream dots in a row on a line, a percentile ruler under it. | `def`: ticks Q1 (25th) and Q3 (75th) appear, teal. `iqr`: a teal bracket joins Q1 to Q3, formula "IQR = Q3 - Q1" writes in (math.js). `four`: Q2 tick, four segments labelled 25 % each pulse in turn. `mid`: two middle segments fill teal, label "middle 50 %". `range`: a coral bracket spans min to max, label "range = max - min", the IQR bracket stays. | brackets | strip with ticks and brackets (kit) |
| `steps` (49.7 s) | Seven child bars (tokens above bars), heights 8, 10, 15, 23, 25, 34, 37 kg, in a row, values printed. | `kids`: bars grow in order. `one`: the 4th bar (23) turns green, label "main median". `two`: the three left bars get a bracket, the middle one (10) turns teal, label "Q1 = 10". `three`: the three right bars bracket, the middle (34) teal, "Q3 = 34"; the 23 stays green and is excluded. `sub`: Q3 and Q1 slide into "34 - 10 = 24 kg" (blanks counting as pure state). `mean`: a teal span over the bars from 10 to 34 labelled "24 kg". | the median, then each half | bar row with halves (kit `halvesBars`) |
| `q1` | Side-card quick check over the frozen "Q1 12, Q3 30" strip. | none | card | none |
| `outlier` (38.2 s) | Same seven bars. | `swap`: the 37 bar grows to 90 (red outlier dot ring), axis rescales. `range`: coral range bracket 29 -> 82 kg, number counts. `same`: Q1 10 and Q3 34 pulse, IQR stays "24 kg". `why`: halves outlined, the median markers glow. `use`: label "robust to outliers" next to IQR, "range: not". | the coral bracket vs the teal bracket | outlier state (page-local) |
| `tumour` (43.8 s) | 20 tumour diameters as dots on a number line (0 to 13 cm) with position numbers 1 to 20 beneath. | `tum`: dots appear in order. `range`: min and max circle, "13.0 - 0.5 = 12.5 cm". `med`: 10th and 11th (4.5, 5) circle yellow, "median 4.75". `q1`: 5th dot teal, "5th = 2.5". `q3`: 16th dot teal, "16th = 6.5". `iqr`: bracket 2.5 to 6.5, "6.5 - 2.5 = 4 cm". `small`: the coral range bracket 12.5 above, the teal 4 below, scale side by side. | dots then brackets | dot-line with positions (kit `valueDots`) |
| `methods` (44.5 s) | The same dots, a two-row table below: "halves" and "positions". | `two`: table draws on, "even n: two conventions". `halves`: lower ten and upper ten bracketed, medians 2.75 and 6.25, IQR 3.5. `pos`: positions 5 and 16 circled, 2.5, 6.5, IQR 4, a gold "lecture" tag. `both`: a "= for odd n" note links to a seven-bar mini strip. `rule`: label "state the method". | the two rows | comparison table (page-local) |
| `q2` | Side-card quick check over the strip with four 25 % parts. | none | card | none |
| `growth` (29.4 s) | Back to the clinic wall chart, now with age on x and weight on y. | `chart`: chart returns. `bands`: p25, p50, p75 curves draw, band teal. `inside`: a child dot in the band, label "typical". `outside`: a second dot above the p75 curve flashes amber, label "look closer". `box`: a small box-plot icon appears beside the band, caption "chapter nine". | the two dots | growth chart (kit `growthChart`) |
| `wrap` (19.2 s) | Strip with Q1, Q3, IQR bracket and the three steps stacked as three chips. | `w1`: formula and bracket. `w2`: three steps chips light in turn. `w3`: red outlier dot far right, bracket unchanged. `w4`: "state the method" tag. | chips | none new |
| `final1` | Practice (SCREEN), 8 questions with a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: wall (wide), push to the strip, hold for bars, wide for tumours, back to the wall.

## Storyboard

1. Wall: navy board, a framed chart with three curves and a teal band, a cream dot inside it; title at the right.
2. Strip: forty cream dots, two teal ticks, a teal bracket between them reading "IQR = Q3 - Q1", a coral bracket above spanning all, "range".
3. Seven bars: the middle bar green "23", left trio bracketed with a teal "10", right trio with a teal "34", a teal span "24 kg".
4. Outlier: the last bar towers (90) with a red ring, coral bracket now huge, teal bracket unchanged.
5. Methods table: two rows, the positions row tagged "lecture".

## Questions

Quick checks (side cards):
- `q1` id `c-iqr`, `choice`: "Q1 = 12 and Q3 = 30. What is the IQR?" Options 18, 42, 21, 30. Right: 18. Wrong: 42 (that adds them), 21 (the mean of Q1 and Q3), 30 (that is Q3 alone). Picture: strip with ticks at 12 and 30.
- `q2` id `c-half`, `choice`: "What share of the observations lies between Q1 and Q3?" Options 25 %, 50 %, 75 %, 100 %. Right: 50 %. Wrong: 25 % (that is one quarter), 75 % (that is up to Q3), 100 % (that is the range). Picture: strip with four parts.

Practice (`final1`, 8 questions):
1. `p-mean` `choice` (slide 10 Q1): "Which measure of central tendency is most affected by extreme values?" Arithmetic mean (right), median, mode, range. Range's why: "spread, not central tendency". Picture: a seesaw/dot line with one far dot.
2. `p-med` `choice` (slide 10 Q2): "7 children weigh 8, 10, 15, 23, 25, 34, 37 kg. The 50th percentile is?" 10, 23, 24, 34. Right 23. Picture: the seven bars with the middle highlighted.
3. `p-q3` `choice` (slide 11 Q3): same data, 75th percentile? 10, 23, 24, 34. Right 34.
4. `p-iqr` `choice` (slide 11 Q4): same data, IQR? 10, 23, 24, 34. Right 24 (34 - 10). Wrong 34 is Q3 alone, 23 the median.
5. `p-blank` `blanks` (numbers only): data 4, 7, 9, 12, 15, 18, 22, 26, 30 (n = 9): Q1 = 8, Q3 = 24, IQR = 16. Picture: nine bars with the median 15 green and halves bracketed. (Three blanks, or one: the builder's choice; narration answers 8, 24, 16.)
6. `p-share` `choice`: "The IQR spans which part of the data?" The middle 50 % (right); the lowest 25 %; the top 75 %; all of it. Picture: strip.
7. `p-out` `choice`: "The largest child's weight rises from 37 to 90 kg. Which statistic stays the same?" IQR (right); range (changes to 82); mean (changes); maximum (changes). Picture: the seven bars with the tall bar.
8. `p-sort` `grid` (Range / IQR, `multi: false`): "Which measure?" Rows (3-4 short): "Q3 - Q1" (IQR); "max - min" (range); "ignores extremes" (IQR); "uses every extreme" (range). Why lines of two or three words ("middle half", "ends only"). Picture: two brackets.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 18, q2 50 %, p-mean mean, p-med 23, p-q3 34, p-iqr 24, p-blank 8/24/16, p-share middle 50 %, p-out IQR, p-sort IQR/range/IQR/range.

## Kit requests

- `quartileStrip({n, x, y, w})`: a row of ordered cream dots on a line with a percentile ruler; setters `.ticks(p)` (Q1, Q2, Q3 teal ticks, fade in by p), `.bracket('iqr'|'range', p)` (teal or coral bracket with label), `.quarters(p)` (four 25 % segments, pulse each), `.mid(p)` (middle two fill teal). Must animate: tick growth, bracket draw, segment fill.
- `halvesBars({values, x, y, w, h})`: labelled bars with values; setters `.median(p)` (middle bar green), `.halves(p)` (brackets on each half), `.q(which, p)` (teal highlight on the middle of a half), `.span(p)` (teal span Q1 to Q3), `.setValue(i, v, p)` (one bar grows to a new value, rescaling the axis, red outlier ring).
- `valueDots({values, min, max, x, y, w})`: dots on a number line with position numbers under them; setters `.mark(indices, color, p)`, `.bracket(a, b, color, label, p)`.
- `growthChart({x, y, w, h})`: wall-framed chart, three percentile curves with a shaded p25-p75 band; setters `.curves(p)`, `.dot(age, weight, state)` (typical / look closer); must animate the curves drawing and the dot.
- `cmpTable` is page-local (the methods comparison); not requested.
