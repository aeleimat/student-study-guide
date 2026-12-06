# Chapter 8, lesson 1: Raw Data and Simple Frequency Tables

Source: pages/chapter-08/lesson-01/text.md and page_0001-0011.png (slides 1-11). Opened: 4, 5, 7, 8, 10, 11 (the figures and tables); 1, 2, 3, 6, 9 are text only (text.md is complete). Slide 4 is a text list; slide 5 a 15-row table; slide 7 two small tables with Variable/Values call-outs; slide 8 a 60-number grid beside a 4-class table; slide 10 a 20-row income table; slide 11 the 7-class income table.

## Concepts
1. Summarising with tables: a method of organising and presenting data so a series of observations is arranged concisely and clearly (p3). Easy.
2. Frequency = the number of times a particular score (value) appears in the data (p4). Easy.
3. Four frequency tables: listed (raw), simple, relative, cumulative; plus the contingency table (p4). Lesson 1 teaches the first two; lesson 2 the rest. Easy.
4. Listed (raw) data table: each case a row, each variable a column, every value shown separately (p5-6). Advantage: displays the raw data separately in enough detail. Disadvantages: many rows and columns; not informative, impractical (2000 subjects instead of 15) (p6). Easy.
5. Simple frequency table: for each value of a variable, the number of cases with that value (p7). Parts: variable (heading), values (categories), frequency f, total = number of cases (p7). Easy.
6. Class intervals: only for interval/ratio data (p9). Many different values (heights, incomes) are collapsed into suitable intervals "for proper summarisation and analysis" (p10). Medium.
7. Counts per class add to the total (60 children, 20 respondents): every case counted once (p8, p11). Easy.

## Vocabulary
Frequency (f); listed / raw data table; case; variable; value; simple frequency table; total; class interval (class, cluster); collapse the data; interval/ratio data.

## Figures
- p5: table "Results of a Survey of 15 people": Case number 1-15, Sex, Health rating, Age in years (data below).
- p7: two tables; variable header (Sex / Health rating) with Frequency (f); values; Total. Sex: Male 9, Female 6, Total 15. Health rating: Unhealthy 5, Healthy 3, Very healthy 7, Total 15. Yellow tags "Variable" and "Values" with arrows.
- p8: 6 x 10 grid of heights (cm) of 60 children (100 and 139 highlighted yellow) and its table: 100- 10, 110- 15, 120- 25, 130-140 10, Total 60.
- p10: Case number 1-20 and weekly income US$.
- p11: weekly income classes 0-99 2, 100-199 0, 200-299 1, 300-399 3, 400-499 9, 500-599 3, 600+ 2, Total 20; tag "Intervals or clusters".

## Numbers (all recomputed in python from the slide data)
- Survey of 15. Sex: M F in order M M F M F M F M F M M F M M F = Male 9, Female 6.
- Health rating (VH VH H U VH U U VH H H U VH VH VH U): Very healthy 7, Healthy 3, Unhealthy 5. Slide order: Unhealthy, Healthy, Very healthy.
- Age (18 21 20 18 19 18 22 19 18 20 18 19 22 19 20): 18 x5, 19 x4, 20 x3, 21 x1, 22 x2 = 15. (Not on the slides' table; used in the lesson's "count" animation and practice.)
- Heights (60 values, transcribed row by row from p8):
  R1 101 113 113 120 133 119 126 105 130 129; R2 112 121 103 122 105 104 123 106 123 138; R3 100 122 117 121 132 115 127 118 139 124; R4 128 116 107 128 127 108 137 117 124 138; R5 121 116 123 109 131 125 118 125 124 123; R6 111 131 118 136 119 127 119 126 128 121.
  min 100, max 139. Classes of ten: 100-109 = 10, 110-119 = 15, 120-129 = 25, 130-139 = 10. Total 60. All match the slide.
- Weekly incomes (20): 0 0 250 300 360 375 400 400 400 420 425 450 462 470 475 502 520 560 700 1020. Classes of 100: 0-99 = 2, 100-199 = 0, 200-299 = 1, 300-399 = 3, 400-499 = 9, 500-599 = 3, 600+ = 2 (700 and 1020). Total 20. All match.

## Possible problems
- p8 class labels "100-, 110-, 120-, 130-140": the first three are open-ended on the right, the last is closed and 140 would also fit the next class. All 60 heights are 100-139, so the counts are right.
- p11 last class "600+" is open-ended while the others are closed 100-wide; the other classes use "0-99" style which only works for whole dollars.
- p4 "score" for value: loose wording, kept as "value".
- p3 "(organizing) and (presenting)": fine.
- Raw-table cell colours (cyan and grey) mean nothing: no meaning attached.
- p9 "Class intervals: only for interval/ratio data": right as a rule of thumb (ordinal data with few categories does not need it); keep as the lecture's rule.

## Errata
1. p8 "130-140": teach the classes as 100-109, 110-119, 120-129, 130-139 ("each child in one class only"); screen shows the slide's labels in the table (100-, 110-, 120-, 130-139) with a small mint note "130-139: no overlap". Voice says "the last class" with no number.
2. p11 "600+": kept as printed, said "six hundred or more"; the class rules voice says every value must fit in exactly one class and the classes cover every value.
3. "Score" read as "value".
4. The lecture's rule "class intervals only for interval/ratio data" kept as the lecture's.
5. Question 2 of the lecture (ch8, two right options) is not in this lesson; not reused.

## Questions
Lecture question slides are in lesson 2 (slides 15-16); none here. Practice written for this lesson.

Quick checks (side cards):
- `q1` id `c-meaning`, `choice`: "In the sex table, the frequency next to Female is 6. What does the 6 mean?" Right: 6 of the 15 respondents are female. Wrong: the average age of the women is 6 (frequency is a count, not a mean); women are 6 % of the group (that is relative frequency, next lesson); the sixth case is female (case numbers are not frequencies). Picture: the survey table frozen with the six female rows lit.
- `q2` id `c-collapse`, `choice`: "The twenty weekly incomes are almost all different. What makes a useful table?" Right: group them into class intervals. Wrong: one row for every income (as long as the raw list); delete the highest and lowest incomes (loses cases); list them in order of case number (still raw). Picture: the income list beside the seven classes.

Practice (`final1`, 7 questions; each with a picture):
1. `p-raw` `choice`: "Which table shows every case's value separately, exactly as collected?" Right: the listed (raw) data table. Wrong: simple frequency table (it counts); contingency table (it compares groups); class-interval table (it groups). Picture: the 15-row table.
2. `p-count` `blanks` (number): "In the survey, how many respondents are 18 years old?" Answer 5 (cases 1, 4, 6, 9, 11). Picture: the age column with the 18s lit.
3. `p-ratings` `choice`: "Seven of the 15 gave which health rating?" Right: very healthy. Wrong: healthy (3); unhealthy (5); male (not a rating). Picture: the health rating frequency table.
4. `p-which` `grid` (columns "Own row" / "Class intervals", `multi:false`): "How should each variable's table be built?" Rows: sex (own row), weekly income (class intervals), height (class intervals), health rating (own row). Why lines: "two values", "many values", "measured", "three values". Picture: a small icon per row (no picture needed beyond the grid; use the two table sketches).
5. `p-total` `blanks` (number): "A table of 20 weekly incomes has class counts 2, 0, 1, 3, 9, 3 and a last class, 600 or more. What is the last count?" Answer 2 (20 - 18). Picture: the income table with the last cell empty.
6. `p-large` `choice`: "A survey has 2000 subjects. What is best before reading it?" Right: summarise it in a frequency table (or class intervals). Wrong: print the raw table and read every row (impractical); keep only the first 15 (loses cases); there is nothing to do (we can always summarise). Picture: a tall stack of sheets next to a short table.
7. `p-sum` `choice`: "In a simple frequency table, the frequencies add up to what?" Right: the total number of cases. Wrong: the number of different values; the largest frequency; always 100. Picture: the sex table with 9 + 6 = 15 lit.

Answer key: q1 6 of 15 females, q2 class intervals, p-raw raw, p-count 5, p-ratings very healthy, p-which E/C/C/E, p-total 2, p-large summarise, p-sum total cases. Builder shuffles. (If the engine's `blanks` wants a tolerance, use exact.)

## Plan
Taught, in order: (1) backdrop: a clinic's filing cabinet, camera pushes to the data-summarisation map with the Tables branch lit; (2) the types map: frequency tables (raw, simple, relative, cumulative) and contingency, with today's two lit; (3) the raw table of 15 people, advantage and disadvantage, a 2000-row scroll; (4) counting tokens into stacks (sex), the simple table builds with Variable and Values tags; health rating table; q1; (5) 60 heights tiles, sorted into four classes with counts; (6) the interval/ratio rule; (7) income list of 20, collapsed into seven classes; q2; (8) the class rules and the detail-for-picture trade; (9) wrap; 7 practice questions.
Added for length: the counting of tokens, the 2000-row scroll, the heights sort, the rules and the trade. Dropped (neighbours cover): relative, cumulative, contingency (lesson 2), graphs (chapter 9).
Thread (chapter 8, raw list -> table): the lesson builds a "raw list -> table" strip: a column of dots (person tokens' values) funnelling into a frequency table. Later lesson opens on the same strip with relative and cumulative columns added.
Pacing: 291.6 s of voice (15 clips; 258 s of narrated beats excluding q1, q2, final1, finish) plus 2 checks and 7 practice questions.
Order: intro, types, raw, pile, simple, q1, heights, only, income, intervals, q2, rules, wrap, final1, finish.

## Beats
| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (24 s) | Backdrop: clinic wall with a filing cabinet, drawers open, sheets peek out; title top right. | `files`: cabinet drawers slide open, sheets fan out. `map`: camera pushes into the data-summarisation map (slide 2), Tables branch lit, other three dimmed. `table`: the branch grows a small neat table icon beside a messy sheet pile. | cabinet, then branch | filing-cabinet backdrop (page-local); summarisation map (kit) |
| `types` (28 s) | The types map: root "Tables" with "Frequency tables" (four boxes: raw, simple, relative, cumulative) and "Contingency table" box. | `freq`: root and the frequency branch draw; a dot stack with "f = how many times" label. `four`: the four boxes appear one by one; raw and simple lit, other two dimmed. `cont`: contingency box appears dimmed with "next lesson" tag. | boxes in turn | tableTypeMap (kit) |
| `raw` (32 s) | The 15-row survey table (Case, Sex, Health rating, Age), person-token icon beside each row. | `survey`: rows type in quickly, bracket "15 people". `cols`: three variable headers pulse in turn. `read`: label "listed (raw) data table". `good`: green tick, "every value, in detail". `bad`: red cross; the table scrolls fast to a tiny-print blur and a counter "2000 rows" spins up. | table, then the counter | rawTable (kit); scroll blur (page-local) |
| `pile` (9 s) | Camera on the sex column; nine blue Male chips and six pink Female chips fall out of the table into two stacks. | `pile`: chips lift from the column. `males`: nine land, count 9. `females`: six land, count 6. `total`: "9 + 6 = 15" with the total bracket. | the stacks | tokenStacks (kit) |
| `simple` (30 s) | The simple frequency table for sex builds from the stacks, then the health rating table below. | `def`: slide's definition text across the top. `var`: yellow tag "Variable" on the Sex header. `vals`: tag "Values" on Male/Female. `f`: "Frequency (f)" column header pulses and fills 9, 6. `tot`: total row 15, equal to "15 cases". `health`: health table fills Unhealthy 5, Healthy 3, Very healthy 7, total 15. | tags then counts | freqTable (kit) |
| `q1` | Side-card quick check over the sex table frozen after `tot`, the six female rows lit in the raw table at left. | none | card | none |
| `heights` (33 s) | 6 x 10 grid of 60 height numbers (100 and 139 highlighted). | `sixty`: tiles pop in. `tiles`: tiles shimmer to show variety. `range`: 100 and 139 pulse, label "shortest" and "tallest". `bins`: four class bins appear below, labelled 100-109 ... 130-139. `count`: tiles fly into their bins, each batch counted: 10, 15, 25, 10. `sum`: "10 + 15 + 25 + 10 = 60" with total bracket. | tiles, then the bins | numberGrid and classBins (kit) |
| `only` (12 s) | Two tables side by side: a variable tree chip row (nominal, ordinal, interval/ratio) and a tag. | `only`: interval/ratio chip lit, label "class intervals". `nom`: sex and health rating chips show "own row" tags. | chips | variable-type chip row (page-local, thread from ch3) |
| `income` (23 s) | The 20-row income list (US$) on the right, a dot strip 0-1020 under it. | `twenty`: list fills in. `spread`: dots drop on the strip: two at 0, one at 1020; most cluster 360-560. `need`: a big question mark over a 20-row table; "collapse". `sort`: seven equal-width class gaps appear on the strip. | list, strip | dotStrip (kit); classBins |
| `intervals` (28 s) | The seven-class income table beside the strip. | `table2`: table frame draws. `a` ... `g`: each row lights in turn and its dots drop into the class: 2, 0, 1, 3, 9, 3, 2. `tot2`: total row 20. | row lit, dots into bin | freqTable (kit) |
| `q2` | Side-card quick check over the income list and the seven classes. | none | card | none |
| `rules` (28 s) | Three short rule lines (no overlap, cover everything, sum = total) beside the class table. | `rules`: rule lines tick on one by one while rows pulse. `trade`: the table shrinks; label "less detail, clear picture"; the 400-499 row glows; "most earn 400-599". | rules, then the glowing row | none |
| `wrap` (22 s) | The chapter thread strip: raw list -> frequency table, with the five summary phrases on a card. | `w1` strip appears. `w2` "f" pulses. `w3` raw table with cross for 2000. `w4` simple table. `w5` classes with "sum = total". | each phrase | thread strip (kit) |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: cabinet (wide), map, types, table, stacks, heights grid, bins, income strip, class table, strip.

## Storyboard
- Frame 1 (`files`): navy board, cream filing cabinet at left with three open drawers and sheets; title card at right.
- Frame 2 (`bad`): the 15-row table fading into a blur with a red "2000 rows" counter.
- Frame 3 (`females`): sex column on the left, nine blue and six pink chips stacked in two columns with counts.
- Frame 4 (`count`): sixty cream tiles in a grid, a batch flying into the third class bin, label "25".
- Frame 5 (`e`): income table with the 400-499 row glowing gold and nine dots in its bin.

## Kit requests
- `summaryMap({lit})`: the data-summarisation map (numeric measures, tables, graphs, correlation) with one branch lit and the rest dimmed; `.lit(name)` pure function of the name.
- `tableTypeMap({lit})`: the Tables-branch tree (frequency tables: raw, simple, relative, cumulative; contingency); `.lit(names)`, `.dim(name)`.
- `rawTable({cols, rows})`: a case-by-variable table with typed-in rows; `.rowsShown(n)`, `.hiCol(i)`, `.hiRows(set)`; no zero-size rows.
- `freqTable({header, rows, total})`: a simple frequency table (variable header, value labels, f column, total row); `.fill(p)` counts values up as a pure function, `.hiRow(i)`, `.tags(bool)` for the Variable/Values tags.
- `tokenStacks({groups})`: chips falling from a column into labelled stacks with counts; `.drop(t)` as a pure function of t.
- `numberGrid({values, cols})` and `classBins({classes, counts})`: tiles of numbers and class bins they fly into with running counts; `.fly(t)`.
- `dotStrip({values, min, max, classWidth})`: a number line with dots and class gaps; `.dots(t)`, `.classes(p)`.
- Thread strip `listToTable`: a column of values funnelling into a frequency table (chapter 8's thread).
