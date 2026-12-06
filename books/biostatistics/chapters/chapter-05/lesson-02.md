# Chapter 5, lesson 2: The Mode and the Median

Source: pages/chapter-05/lesson-02/text.md and page_0007.png to page_0012.png (slides 7-12). All opened. Slide 7 is a picture of a table, crossed out by hand with a yellow X (not source; the table itself is right). Slide 8 has Arabic handwriting ("the most frequent"; not source). Slide 10 has red circles around the position formulas (n+1)/2, n/2, n/2+1. Slide 11 is two worked examples (picture). Slides 9 and 12 are text with highlights.

## Concepts

1. **Central tendency = the average value for a distribution** (p7). Easy.
2. **Which measure is allowed depends on the level of measurement** (p7 table): nominal: mode only; ordinal: mode, median; interval: mode, median, mean; ratio: all three. Checked against lesson 5.1's ladder: correct.
3. **Mode = the value with the highest frequency; found by inspection** (p8). Weights 9, 8, 12, 7, 8 kg: mode 8 kg. 13 occupations: mode farmer (5 of 13).
4. **Mode advantages**: all levels; not affected by extremes; easy for categorical data (p9).
5. **Mode disadvantages**: none when all frequencies are equal (uniform); bimodal / multimodal (22, 24, 26, 28, 24, 26: 24 and 26); can ignore most of the data (33, 36, 36, 81, 82, 84, 86, 89, 91, 95, 97, 98: mode 36, while 9 of 12 are in the 80s-90s) (p9).
6. **Median = the value dividing the ordered data in halves, 50 % below, 50 % above** (p10).
7. **Odd n: arrange ascending, median = value at position (n+1)/2** (p10, p11 ex.1: 9 values, position 5, median 6).
8. **Even n: average of the values at positions n/2 and n/2 + 1** (p10, p11 ex.2: 10 values, positions 5 and 6, both 54, median 54).
9. **Median advantages: usable with quantitative and ordinal data; not affected by extremes** (p12: stays 1, 2, 3, 4, 5 days: median 3, mean 3; with 150 instead of 5: median 3, mean 32).
10. **Median disadvantage: cannot be used with nominal data** (p12).

## Vocabulary

- **Measure of central tendency**: one value standing for the average of a distribution (p7).
- **Mode (Mo)**: most frequent value. **Bimodal / multimodal**: two / more than two modes. **Uniform distribution**: all frequencies equal, no mode.
- **Median (Md)**: middle value of ordered data. **n**: number of observations. **Position (rank)**: place in the ordered list.
- **Extreme observation (outlier)**: a very high or low value.

## Figures

1. **p7 table**: rows nominal, ordinal, interval, ratio (blue, green, orange, pink); columns Mode (Mo), Median (Md), Mean (x bar). Ticks: nominal: mode only; ordinal: mode, median; interval and ratio: all three; dashes elsewhere. Crossed out by hand: ignore the X.
2. **p8**: two examples (weights 9, 8, 12, 7, 8 kg circled 8s; 13 occupations).
3. **p10**: two panels, odd (green) with step 1 order, step 2 middle value at (n+1)/2; even (pink) with positions n/2 and n/2+1 and the average formula.
4. **p11**: Example 1 (blue): the numbers 4, 4, 5, 6, 7, 7, 12, 3 (as printed; see errata), ordered 3, 4, 4, 5, 6, 7, 7, 7, 12, 9 values, position 5, median 6. Example 2 (green): 78, 56, 22, 34, 45, 54, 39, 68, 54, 84, ordered 22, 34, 39, 45, 54, 54, 56, 68, 78, 84, 10 values, positions 5 and 6, median 54.

## Numbers (computed in code)

- Weights 9, 8, 12, 7, 8: sorted 7, 8, 8, 9, 12; mode 8; (median 8, mean 8.8 not taught here).
- Occupations (13): farmer 5, butcher 2, all others 1; mode farmer.
- 22, 24, 26, 28, 24, 26: modes 24 and 26 (two each).
- Drug times (12): mode 36 (2 of 12); values from 81 to 98: nine.
- Example 1 ordered: 3, 4, 4, 5, 6, 7, 7, 7, 12 (n 9, position 5, median 6; the printed list of eight values would give 5.5, see errata).
- Example 2: n 10, 5th and 6th = 54, 54, median 54 (mean 53.4, not shown).
- Hospital stay 1, 2, 4, 3, 5: median 3, mean 3. With 150: median 3, mean 32 (160/5).
- Check q2: 4, 5, 7, 8, 9, 12: n 6, positions 3 and 4 = 7 and 8, median 7.5.
- Practice: 12, 3, 9, 5, 7 sorted 3, 5, 7, 9, 12 median 7 (position 3); heart rates 62, 70, 66, 74, 80, 58 sorted 58, 62, 66, 70, 74, 80, median (66+70)/2 = 68; 4, 6, 6, 9, 9, 12 modes 6 and 9; stays 2, 3, 3, 4, 48: median 3, mean 12; n 15 position 8.

## Questions

Slides 7-12 have no question slides. All questions below are written for the lesson.

## Possible problems

- **p11 Example 1 lists eight numbers (4, 4, 5, 6, 7, 7, 12, 3) but the ordered list has nine (a third 7) and says "9 observations".** One 7 is missing from the printed list. With eight values the median would be 5.5, not 6.
- p9: "not affected by extreme observations" for the mode is true but loose (it can ignore most of the data).
- p9: "80th to the 90th" means the 80s to the 90s (seconds), not percentiles.
- p8: "plummer" is plumber (spelling).
- p10: even-n average of two middle values is not meaningful for ordinal categories (the median of ordinal data is the middle category). Slide says only ordered data; loose.
- p7 table crossed out by hand: the table is right.
- p12: the median is "not affected" by extreme values in size, though it does shift in rank if values move across the middle; fine at this level.

## Errata

1. p11 Ex.1 missing 7: teach the ordered nine-value list and median 6 as the slide; the voice says "and a third seven", the screen lists 4, 4, 5, 6, 7, 7, 7, 12, 3 (the missing 7 appears as a dashed chip "a third seven, missing on the slide").
2. "plummer" written and said plumber.
3. "80th to the 90th" said and written "the eighties and nineties".
4. Slide 7 hand-crossed X: ignored; table shown clean.
5. Ordinal even-n average: not raised; the lesson's examples are quantitative.
6. "Mode not affected by extremes" kept as the lecture's; the third disadvantage shows its blind spot.

## Plan

Taught, in order: (1) backdrop, a ward chart on a clinic wall with children's weights, camera pushes to the data-summarisation map with numeric measures lit, and the three measures (mode gold, median green, mean orange dimmed); (2) the levels table of p7 with ticks filling row by row; (3) the mode: dot stacks for the weights, then 13 occupation tokens sorted into bars, farmer tallest; quick check q1 (blood group); (4) mode advantages and the three disadvantages (uniform, bimodal, drug times with the 36 stack vs nine dots in the 80s-90s); (5) the median: dots slide into order, the middle marked, odd n with position (n+1)/2 on example 1, even n with example 2; quick check q2; (6) median versus extremes with the days-in-hospital dots (150 slides away, the median stays, the mean jumps); nominal limit; (7) wrap with the table and the thread picture, mode, median lit and the mean waiting; 7 practice questions.
Added for length: the occupations count as a bar race, the bimodal dot plot, the drug-times strip, the extremes dot plot with a median line vs the mean fulcrum, the wrap.
Dropped (neighbours cover): the mean, skewness, mean vs median (lesson 5.3).
Opening backdrop and camera: wide ward chart on a clinic wall, push to the data-summarisation map, then onto the chapter's dot plot (the thread), with a gold mode stack, a green median line and an orange mean fulcrum (dim until lesson 3).
Thread (chapter 5, the dot plot with mode, median, mean): lesson 1 built the map; here the dot plot's mode (gold) and median (green) come on; the mean fulcrum stays dim and says "next lesson". Wrap ends with the dot plot showing both lit.
Pacing: about 320 s of voice for the 9 beats, plus q1, q2, final1, finish clips (about 21 s); two checks and 7 practice questions.
Order: intro, levels, mode, q1, modeadv, median, even, q2, extreme, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (29 s) | Backdrop: clinic wall with a ward chart (five rows, child tokens and weights). Title top right. | `chart`: chart slides in, five weights read out in order. `map`: camera pushes to the summarisation map, numeric measures lit orange, central tendency pulses. `avg`: a vertical marker sweeps over a dot strip and settles in the middle: "average value". `three`: three labels pop in: Mode gold, Median green, Mean orange (mean dimmed "next lesson"). | the chart, then the map | wall chart backdrop (page-local); map (kit) |
| `levels` (23 s) | The p7 table redrawn: four level rows (nominal, ordinal, interval, ratio colours) and three columns Mo, Md, x bar. Empty cells. | `dep`: table draws on. `nom`: row nominal gets a tick under Mo, dashes elsewhere. `ord`: row ordinal ticks Mo, Md. `int`: interval and ratio rows tick all three. `rule`: a ladder arrow on the left runs up; each row's ticks pulse, new tick brighter. | the ticks | levelsTable |
| `mode` (48 s) | Dot plot axis 6-13 kg. Five child dots wait above. Then an occupation panel. | `def`: label "highest frequency, the most frequent value" in gold. `wt`: five dots drop onto the axis in the order said, 9, 8, 12, 7, 8; the two 8s stack; the 8 stack turns gold, "mode = 8 kg". `occ`: dot plot clears; 13 tokens with occupation labels slide in the order said. `farm`: tokens regroup into bars (farmer 5, butcher 2, six singles), counting aloud 1..5; farmer bar gold, "mode = farmer". `cat`: the label "no arithmetic needed" with a nominal pink chip. | the tallest stack | dotStack(values), tokenSort bars |
| `q1` | Side-card quick check over the occupations bars frozen. | none | card | none |
| `modeadv` (57 s) | A two-column card: three green advantages (all levels, extremes, categories) over three red disadvantage rows that open one at a time. | `adv`: three ticks appear. `dis`: red header. `none`: a uniform dot plot (every value once) with "no mode" and a grey question mark. `bi`: 22, 24, 26, 28, 24, 26 dots stack; 24 and 26 both gold, "bimodal"; a small "multimodal: more" label. `trap`: drug-times strip 33 to 98: two dots at 36 gold, "mode = 36". `eighty`: a bracket over the nine dots in the 80s and 90s, "nine of twelve" in coral; the gold 36 is a thin arrow. | the stacks | dotStack with multi mode; strip with bracket |
| `median` (48 s) | The weights from lesson 5.1 gone; example 1 numbers as cards on a rail (4, 4, 5, 6, 7, 7, 12, 3 and a dashed 7). | `def`: a vertical green line labelled "50 % below, 50 % above". `order`: the cards slide into ascending order. `odd`: formula "position (n+1)/2" written, n = 9 counter. `ex1`: cards listed, the dashed 7 turns solid "the slide missed this 7"; positions numbered 1..9; formula gives 5. `six`: the fifth card turns green, "median = 6", 4 cards left and 4 right. | the middle card | cardRail(values, order, median) |
| `even` (45 s) | Example 2: ten cards. | `even`: "n even" label. `two`: formulas "n/2" and "n/2 + 1" shown, n = 10. `ex2`: cards shuffled then sorted in the order said. `mid`: cards 5 and 6 (both 54) glow green. `avg`: (54 + 54)/2 = 54 written, a green line lands between them: "median = 54". | the two middle cards | same cardRail with pair median |
| `q2` | Side-card quick check over six cards 4, 5, 7, 8, 9, 12 frozen. | none | card | none |
| `extreme` (44 s) | Dot plot of stay days 1, 2, 3, 4, 5, with median line green and mean marker orange both at 3 (a fulcrum). | `los`: five dots drop, 3 green line and 3 orange fulcrum coincide. `big`: the 5 dot slides along to 150 (the axis compresses with a break mark, the dot turns red with a ring). `med`: the green line stays at 3 with a pulse. `mean`: the orange fulcrum slides to 32, shaking the plot. `more`: ticks "ordinal, quantitative" show. `nom`: pink nominal chips with a red cross on the median: "no order, no middle". | the red dot, the two markers | extremes dot plot with median line and mean fulcrum |
| `wrap` (25 s) | The thread dot plot with mode (gold stack) and median (green line) lit, mean fulcrum dim; the levels table small at the left. | `w1`: mode panel: stack, three words. `w2`: median panel: odd and even formulas. `w3`: ticks on the table for Mo and Md. `w4`: the mean fulcrum lights faintly with "lesson three". | the dot plot | none |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: wall chart (wide), push to the map, push to the dot plot, the table, the rail of cards for the median, back to the dot plot for the wrap.

## Storyboard (key frames)

1. `intro` at `map`: left a wall chart with child tokens; right the summarisation map with numeric measures lit, three small labels Mo (gold), Md (green), x bar (orange, dim).
2. `levels` at `ord`: the table with the ordinal row ticked for Mo and Md, the lower row dashes, the interval and ratio rows not yet drawn.
3. `farm`: thirteen tokens grouped in bars: farmer five tall in gold, "mode = farmer" label; butchers two; six singles faint.
4. `trap`: axis 30-100 s; two cream dots at 36 with a gold glow; nine dots in 80-98 cluster under a coral bracket "nine of twelve".
5. `six`: nine cards in a row 3 4 4 5 6 7 7 7 12; the fifth, 6, green and lifted, with a bracket "4 below, 4 above".
6. `mean`: stay-days dot plot; four dots at 1-4 left, a red ringed 150 dot far right; green median line still at 3; orange fulcrum triangle at 32, "mean 32 days".

## Questions

Quick checks (side cards):
- `q1` id `c-blood`, `choice`: "Which measure of central tendency can describe blood group?" Right: the mode. Wrong: the median (needs order, blood group has none); the mean (needs numbers); none of them (the mode works for names). Picture: the occupations bars frozen.
- `q2` id `c-med6`, `choice`: "Six values: 4, 5, 7, 8, 9, 12. What is the median?" Options: 7.5, 7, 8, 6.5. Right: 7.5 (positions 3 and 4: 7 and 8; average 7.5). Wrong: 7 and 8 (each is only one of the two middle values); 6.5 (the average of 5 and 8: wrong middle pair).

Practice (`final1`, 7 questions):
1. `p-level` `choice`: "Which measure of central tendency can be used with nominal data?" Right: the mode only. Wrong: the median (needs order); the mean (needs numbers); mode and median (the median needs order). Picture: levels table, nominal row.
2. `p-grid` `grid` (Mode / Median / Mean, `multi: false`): "Highest measure each variable allows." Rows: blood group (Mode: names only), cancer stage (Median: ordered), weight in kg (Mean: all three). Why lines: "names only", "ordered", "a ratio scale". Picture: levels ladder.
3. `p-odd` `blanks`: "Five values: 12, 3, 9, 5, 7. Position of the median (blank 1) and the median (blank 2)." Answers 3 and 7 (sorted 3, 5, 7, 9, 12). Picture: five cards sorted.
4. `p-even` `blanks`: "Heart rates 62, 70, 66, 74, 80, 58 (beats per minute). Median?" Answer 68 (66 + 70 over 2). Picture: six cards sorted with the two middle ones glowing.
5. `p-bimodal` `choice`: "4, 6, 6, 9, 9, 12: how many modes?" Right: two (6 and 9). Wrong: one (both appear twice); none (all values are not equal in frequency: a mode needs a highest frequency, here tied); three. Picture: dot stacks with two gold.
6. `p-extreme` `choice`: "Days in hospital 2, 3, 3, 4, 48. Which measure is least affected by the 48?" Right: the median, 3 days (the mean is 12). Wrong: the mean (pulled to 12); the range (not a centre); all equal. Picture: dots with the red dot.
7. `p-trap` `choice`: "Why can the mode mislead for drug times 33, 36, 36, 81 ... 98?" Right: it ignores most of the data (nine of twelve lie in the 80s and 90s). Wrong: it is affected by extremes (it is not); it can't be used for numbers (it can); there are two modes (just one: 36). Picture: the drug-times strip.

Answer key (builder shuffles): q1 mode, q2 7.5, p-level mode only, p-grid Mode/Median/Mean, p-odd 3 and 7, p-even 68, p-bimodal two, p-extreme median, p-trap ignores most of the data.

## Kit requests

- `dotStack({values, axis, x, y, w})`: dots on a number axis stacked by frequency; `.drop(t)` (dots fall in the order given), `.mode(b)` gold stack(s), `.multi`, `.mark(value)`; pure function of t.
- `cardRail({values, x, y})`: number cards on a rail; `.sort(t)` (slide into ascending order), `.number(b)` positions 1..n, `.mid(k or [k1, k2])` green glow, `.bracket()` "below / above".
- `medianLine` and `meanFulcrum` on a dot plot: green line and orange triangle that can be moved with `.at(v)`; `.dim(b)`; the axis break and a red ringed outlier dot (`outlier(v)` with `.slideTo(t)`).
- `levelsTable({x, y, w})`: levels × Mo/Md/mean grid with `.row(name, state)` and `.tick(r, c, t)`.
- `tokenBars`: tokens (data tokens) regrouping into bars with a count, `.sort(t)`.
- `sumMap`: the data-summarisation map with a lit branch (shared with other chapters).
- `wallChart` backdrop: clinic wall chart with rows of weights (page-local if no kit).
