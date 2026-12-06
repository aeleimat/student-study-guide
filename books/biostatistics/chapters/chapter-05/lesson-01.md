# Chapter 5, lesson 1: Types of Data and Levels of Measurement

Source: pages/chapter-05/lesson-01/text.md and page_0002.png ... page_0006.png (slides 1-6). All PNGs opened. Slide 1 title; slide 2 a mind map; slide 3 a checkmark table crossed out by hand ("self" written beside it); slide 4 text; slide 5 the examples table, crossed out by hand; slide 6 the data-summarisation map. Highlighter and crosses are not source. Neighbour: lesson 2 (slides 7-12) teaches mode and median and which measure each level allows; this lesson only hints at it in `wrap`.

## Concepts

1. **Data are first split into qualitative (categorical variables) and quantitative (numerical variables)** (p2). Stated. Easy.
2. **Qualitative: nominal = categories, labels; ordinal = ordered categories, ranking** (p2). Easy.
3. **Quantitative: discrete = countable whole numbers; continuous = fractions, decimals** (p2). Easy.
4. **Level of measurement = the classification that describes the nature of data within the values assigned to a variable** (p3). Easy.
5. **Four levels and what each adds** (p3 table): nominal categorizes and labels; ordinal adds ranking in order; interval adds known, equal intervals; ratio adds a true or meaningful zero. Ticks checked: all correct and cumulative (nominal 1 tick, ordinal 2, interval 3, ratio 4). Easy.
6. **Examples** (p5): nominal gender, blood group (A, B, AB, O), marital status, type of residence (urban, rural); ordinal pain severity, socioeconomic status, Likert scale, disease stage (I-IV); interval temperature in C or F, calendar years (1990, 2000), IQ scores, dates (years, months); ratio height (cm), weight (kg), age (years), income (JD), number of children, time (seconds, minutes). Medium.
7. **Four key points** (p4): (1) the level limits how you can analyse the data; (2) hierarchy of complexity and precision, low nominal to high ratio; (3) cumulative: each level takes on the lower levels' properties and adds new ones; (4) decide the level before data collection. Medium.
8. **Data summarisation map** (p6): 1 numeric measures (central tendency, dispersion/spread, location); 2 tables; 3 graphs; 4 correlation. Easy; the chapters' thread.

## Vocabulary

Qualitative / categorical; quantitative / numerical; nominal; ordinal; discrete; continuous; level of measurement; interval; ratio; true (meaningful) zero; hierarchy; cumulative; Likert scale; IQ; central tendency; dispersion (spread); location; correlation.

## Figures

1. **p2, mind map.** Centre "Types of Data". Top "Qualitative Data (categorical variables)" joined to left "Nominal Data: Categories, Labels" and right "Ordinal Data: Ordered categories, Ranking". Bottom "Quantitative Data (numerical variables)" joined to left "Continuous Data: Fractions, Decimals" and right "Discrete Data: Countable, Whole numbers". Highlighter only.
2. **p3, checkmark table.** Rows: Categorizes and labels variables (ticks in all four columns); Ranks categories in order (ordinal, interval, ratio); Has known, equal intervals (interval, ratio); Has a true or meaningful zero (ratio only). Columns coloured blue, green, purple, pink.
3. **p5, examples table** as listed in Concepts 6; row colours blue, green, orange, pink.
4. **p6, four coloured bands** (blue, green, orange, pink): numeric measures (with its three bullets), tables, graphs, correlation; only the first band has bullets.

## Numbers (computed in code)

- Weight 80 kg / 40 kg = 2.0 (a true zero lets ratios mean something).
- 20 C = 293.15 K, 40 C = 313.15 K; 313.15 / 293.15 = 1.068, "about 1.07" (not twice as hot). 40 - 20 = 20 degrees (differences are fine).
- Equal steps: 37 to 38 C and 39 to 40 C, each 1 degree.
- 4 levels, 2 + 2 types, 4 key points, 4 summarisation branches (3 numeric measures).
- Age example: 60 years is twice 30 years.

## Questions

No question slides in this lecture's first six slides. Own questions (below).

## Possible problems

- p3 and p5 are crossed out by hand: the content is right, taught. The ticks are all correct.
- p4 point 4 says "you should use the level of measurement before data collection": means *decide* it; said so.
- p2 "Continuous: fractions, decimals" is loose: continuous means any value in a range, measured; said "can take fractions and decimals" plus "you count discrete, you measure continuous".
- p5 Likert scale as ordinal: standard; some researchers treat summed scales as interval. Not raised (keep to the lecture).
- p5 "Dates (e.g., years, months)" duplicates calendar years; kept as printed in the picture, voiced as "calendar years".
- p5 "Time (seconds, minutes)" means duration (ratio); the time of day on a clock is interval. Not raised.
- p5 "Number of children" is ratio and also discrete: type and level are different schemes; the `sort` beat says so.
- p5 temperature "C or F" interval; Kelvin would be ratio; voiced as the `temp` aside.

## Errata

1. Point 4 "use the level before data collection" -> "decide the level of measurement before you collect data" (voice; screen text "Decide the level before collecting data").
2. p2 continuous defined by fractions: kept plus "you measure it", and the picture shows a ruler against stepped bars.
3. Nothing else is wrong; the p3 ticks and p5 examples stand. Hand crosses ignored.

## Plan

Taught, in order: (1) backdrop, a ward chart on a clipboard (name, blood group, pain, temperature, weight) pushing into the data-summarisation map with the numeric branch lit and the other three dim; (2) types of data tree: qualitative (nominal pink, ordinal salmon) and quantitative (discrete indigo steps, continuous cyan ruler); (3) levels ladder, four steps, each step adds a tick row from the p3 table; examples fly onto each step; (4) a true zero: kg scale (80 is twice 40) vs thermometer (40 C not twice 20 C), kelvin shown; subtraction still works; quick check q1; (5) four key points as four cards; quick check q2; (6) types and levels together: the tree crossed with the ladder, three examples; (7) wrap on the map: the ladder is a gate in front of the numeric branch; 8 practice questions.
Added for length: the ward chart, the kelvin aside, the four-question test (name, rank, subtract, ratio), discrete you count vs continuous you measure, age/income ratio.
Thread (the data-summarisation map, chapters 5-11): the map opens the lesson with numeric measures lit; the chapter's own thread (dot plot with mode, median, mean) starts in lesson 2. The wrap shows the map again with a small ladder sitting at the gate of "numeric measures" and the central tendency bullet pulsing.
Pacing: 273 s of voice in 11 clips (9 narrated beats about 247 s, q1, q2, final1, finish) plus 2 checks and 8 practice questions.
Order: intro, types, levels, zero, q1, keys, q2, sort, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (31.4 s) | Backdrop: a clinic clipboard / ward chart with rows: name, blood group O, pain "moderate", temperature 37.8 C, weight 72 kg. Title card. | `chart`: chart slides in, rows tick in one by one. `map`: camera pushes from the chart to the summarisation map (four coloured bands: numeric #f39a2b, tables #5fd3e8, graphs #ff7aa8, correlation #8fd6b0), all lit. `numeric`: the numeric band lights with its three bullets (central tendency, dispersion, location), the other bands dim to 25%. `why`: "central tendency" bullet pulses, a "?" badge with "which average?" appears next to it. | chart, then the map | chart backdrop (page-local); `summaryMap` (kit) |
| `types` (42.4 s) | Map shrinks aside; the types tree centred: "Types of data" root; two children. | `split`: root splits into qualitative and quantitative. `qual`: qualitative branch draws; nominal (pink chips: blood group O, A, B, AB), ordinal (salmon ladder mild < moderate < severe); chips named in order said. `quant`: quantitative branch draws; discrete (indigo stepped bars 0, 1, 2, 3 children, "count"), continuous (cyan ruler with a sliding marker 72.4 kg, "measure"). | each branch as said | `variableTree` (kit); chips, ladder, steps, ruler |
| `levels` (53.6 s) | The four-step ladder (nominal #ff7aa8, ordinal #f4a48c, interval #86c9e8, ratio #5fd3e8) drawn as stairs on the left; the p3 tick table on the right, empty. | `ladder`: stairs draw bottom to top; header "nature of data within the values". `nom`: step 1 lights, row 1 "categorizes and labels" ticks; example chips (gender, blood group, marital status, residence) pop on the step; "no order" shown as a two-way arrow with a cross. `ord`: step 2 lights; row 2 "ranks in order" ticks for ordinal; chips (pain severity, socioeconomic status, Likert, disease stage); the rungs show uneven gaps with "?". `int`: step 3; row 3 "equal intervals" ticks; chips (temperature C, calendar years, IQ); a thermometer with two equal 1-degree brackets (37 to 38, 39 to 40). `rat`: step 4; row 4 "true zero" ticks; chips (height, weight, age, income, children, time); a ruler starting at a bold 0. The cumulative ticks (nominal 1, ordinal 2, interval 3, ratio 4) now read as a staircase. | each step in turn | `levelLadder` (kit); tick table (page-local or kit `levelTable`) |
| `zero` (38.7 s) | Two panels: left a scale with 40 kg and 80 kg bags; right a thermometer in C with a kelvin scale beside it. | `zero`: the scale shows 0 kg empty, then 40 kg and 80 kg bars, bracket "x2". `temp`: thermometer: 20 C and 40 C marks, "x2?" with a cross; the kelvin scale lights 293.15 and 313.15, label "1.07 x"; the zero of the C scale is flagged "water freezes, not no heat". Then the age pair (30 and 60 years) shown as bars with "x2". `diff`: a subtraction bracket "40 - 20 = 20 degrees" with a tick. | the two zeros | `zeroCompare` (page-local) |
| `q1` | Side-card quick check over the ladder, the ordinal step lit. | none | card | none |
| `keys` (35.2 s) | Four cards (slide 4's points) stack beside a small ladder. | `k1`: card 1 "Level limits your analysis" with a lock over the numeric branch. `k2`: card 2 "Hierarchy low to high" with an arrow up the ladder. `k3`: card 3 "Cumulative"; the ladder steps nest like boxes (ratio contains interval contains ordinal contains nominal); an arrow down is allowed (ratio to interval), an arrow up is crossed out. `k4`: card 4 "Decide before collecting"; a weight recorded as "light/heavy" becomes an ordinal step with the kilograms greyed out. | the card said | cards; nested ladder; weight demotion |
| `q2` | Side-card quick check over the thermometer. | none | card | none |
| `sort` (31.6 s) | The ladder with the types tree: nominal and ordinal under qualitative, interval and ratio under quantitative. | `sort`: brackets group the steps (qualitative pink to salmon, quantitative blue to cyan). `cross`: four test questions appear one by one down the side (name? rank? subtract? ratio?), each answered yes lights a step; then three variable chips (children, weight, temperature) get two tags each: level and discrete/continuous: children ratio + discrete, weight ratio + continuous, temperature interval + continuous. | the tags | brackets, tag chips |
| `wrap` (20.0 s) | The summarisation map returns with the numeric band lit; a little ladder stands at its gate. | `back`: map zooms back. `gate`: ladder gate in front of numeric measures; the central tendency bullet pulses. `next`: "mode" and "median" chips drop beside the bullet (a hint of lesson 2), gate opens. | the gate | map (kit) |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward chart (wide), push to the map, push to the types tree, the ladder, the two scales, back to the map.

## Questions

Quick checks (side cards):
- `q1` id `c-pain`, `choice`: "A nurse records pain as mild, moderate or severe. Which level is this?" Right: ordinal. Wrong: nominal (the categories have an order); interval (the gaps are not equal and known); ratio (no true zero). Hint: can you rank them?
- `q2` id `c-temp`, `choice`: "Temperature in C has equal intervals but no true zero. Which level?" Right: interval. Wrong: ratio (needs a true zero); ordinal (the steps are equal and known); nominal (they are numbers, not names).

Practice (`final1`, 8 questions):
1. `p-blood` `choice`: "Blood group (A, B, AB, O) is which level?" Right: nominal. Wrong: ordinal (no order among groups); interval; ratio. Picture: four blood-drop chips.
2. `p-type` `grid` (Qualitative / Quantitative, `multi: false`): "Qualitative or quantitative?" Rows: marital status (qualitative), number of children (quantitative), weight (quantitative), disease stage (qualitative). Why lines: "a category", "a count", "a measure", "ranked category". Picture: the types tree.
3. `p-stage` `choice`: "Disease stage I, II, III, IV is which level?" Right: ordinal. Wrong: nominal (the stages are ordered); interval (the gaps are not known equal); ratio. Picture: ladder rungs I to IV.
4. `p-disc` `grid` (Discrete / Continuous, `multi: false`): "Count or measure?" Rows: number of hospital beds (discrete), hemoglobin (continuous), number of deaths (discrete), height (continuous). Why lines: "you count", "you measure", "you count", "you measure". Picture: steps and ruler.
5. `p-ratio` `choice`: "Which can be called 'twice as much' as another value?" Options: weight 80 kg vs 40 kg; temperature 40 C vs 20 C; IQ 120 vs 60; calendar year 2000 vs 1000. Right: weight. Wrong: the other three have no true zero (interval). Picture: the two scales.
6. `p-cum` `choice`: "Which level takes on all the properties of the levels below it and adds a true zero?" Right: ratio. Wrong: interval (no true zero); ordinal (adds order only); nominal (the lowest level). Picture: nested ladder.
7. `p-before` `choice`: "When should the level of measurement of a variable be decided?" Right: before data collection. Wrong: after the analysis (too late to change the data); only when drawing graphs; it does not matter. Picture: "light/heavy" demoting weight.
8. `p-inc` `choice`: "Income in JD is which level?" Right: ratio (zero income is a true zero). Wrong: interval; ordinal; nominal. Picture: ruler with a bold 0.

Answer key (choice index from 1, to be fixed after shuffling): q1 ordinal, q2 interval, p-blood nominal, p-type Ql/Qn/Qn/Ql, p-stage ordinal, p-disc D/C/D/C, p-ratio weight, p-cum ratio, p-before before data collection, p-inc ratio.

## Kit requests

Shared (`stats.js`):
- `summaryMap({lit})`: the chapter 5-11 thread: four coloured bands (numeric measures with three bullets, tables, graphs, correlation); `.lit(name)` brightens one band, others 25%; `.pulseBullet(i)`; `.gate(p)` draws a small ladder in front of the numeric band; must be a pure function of its arguments.
- `variableTree`: qualitative (nominal, ordinal) and quantitative (discrete, continuous) with the four coloured branches, `.show(branch, p)` to draw each in turn (shared with chapter 3).
- `levelLadder`: four-step ladder in the level colours; `.step(i, state)` (hidden, dim, lit), `.tick(row, p)` for the cumulative tick table, and `.nest(p)` for the nested boxes view.
- `chipRow`: rounded example chips with a colour and label, flying or popping in as a function of t.
- `thermometer` (C scale with a kelvin scale beside it, brackets) and `weighScale` (bars on a scale): used by `zeroCompare`.
- `tokenRow`/data dots not needed here.

Page-local: ward chart backdrop, zero-compare panel (the 80 kg vs 40 kg pair, 20/40 C pair and subtraction bracket), the four key-point cards, the four-question test, the tag chips.
