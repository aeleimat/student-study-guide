# Chapter 8, lesson 2: Relative, Cumulative and Contingency Tables

Source: pages/chapter-08/lesson-02/text.md and page_0012-0016.png (slides 12-16; 17 is THANK YOU, 18 blank). All PNGs opened. Slides 13, 14 and 16 are table pictures with no text layer; slide 12 and 13 carry student handwriting ("relative frequency % = f/n x 100", "cumulative frequency = accumulated f x 100 / n"): hints only. Neighbour: lesson 1 owns raw and simple frequency tables and class intervals (the chapter map is rebuilt there; here it is reopened).

## Concepts

1. **Relative frequency** = the count in each value as a % or proportion of the total (p12). %= f / n x 100. Easy.
2. **Cumulative frequency table**: running total; only for ordinal and interval/ratio data (variables that permit ranking) (p13). Easy.
3. **Contingency table**: compares similar variables among different populations (p14); groups in columns, characteristics in rows, a total column. Medium.
4. Slide 15-16 questions: ICU stays (build the table), continuous variable, identify a contingency table, which table needs ranked data.

## Vocabulary

relative frequency; proportion vs percentage; cumulative frequency / cumulative %; ranking (order); ordinal; interval/ratio; contingency table; population/group; column total; row; class.

## Figures

- **p12**: Classes (height in cm) / Frequency (no of children) / Relative frequency % = f/n (total) x 100. Rows 100-: 10, 16.7%; 110-: 15, 25%; 120-: 25, 41.6%; 130-140: 10, 16.7%; Total 60, 100.
- **p13**: Health rating / Frequency (f) / Cumulative %. Unhealthy 5, 5/15*100 = 33.3%; Healthy 3, 5+3/15*100 = 53.3%; Very healthy 7, 5+3+7/15*100 = 100%; Total 15, 100%. Callout: "How many respondents are not very healthy?"
- **p14**: Variables x Males 254 (78.4%) / Females 70 (21.6%) / Total 324 (100%). Smoking 50 (19.7%), 30 (42.9%), 80 (24.7%); Drug abuse 40 (15.7%), 4 (5.7%), 44 (13.6%); Alcohol abuse 94 (37.0%), 11 (15.7%), 105 (32.4%); C.V. diseases 70 (27.6%), 25 (35.7%), 95 (29.3%).
- **p16 Q3 table**: Variable / Adolescents n=150 / Adults n=170 / Total. Smoking 100, 88, 188; Depression 80, 30, 110.

## Numbers (all computed in code; python check)

- Heights: 10, 15, 25, 10 of 60 -> 16.67, 25.00, 41.67, 16.67 %. Rounded to 1 dp: 16.7, 25.0, 41.7, 16.7 (sum 100.1: say "about 100").
- Health: 5, 3, 7 of 15; cumulative counts 5, 8, 15; cumulative % 33.3, 53.3, 100. Not very healthy = 5 + 3 = 8.
- Contingency (column %): males 254/324 = 78.4, females 70/324 = 21.6. Smoking 50/254 = 19.7, 30/70 = 42.9, 80/324 = 24.7. Drug 15.7, 5.7, 13.6. Alcohol 37.0, 15.7, 32.4. CVD 27.6, 35.7, 29.3. Every row's male + female = total (checked). All slide values correct.
- ICU (slide Q1): n = 40, min 1, max 34, mean 14.7. Distinct values 23; modal values 12 and 14 (4 each). Missing from 1..34: 2, 6, 25-33. Classes of 5 days, with f, rel %, cum f, cum %:
  - 1-5: 4, 10.0, 4, 10.0
  - 6-10: 5, 12.5, 9, 22.5
  - 11-15: 14, 35.0, 23, 57.5
  - 16-20: 10, 25.0, 33, 82.5
  - 21-25: 6, 15.0, 39, 97.5
  - 26-30: 0, 0.0, 39, 97.5
  - 31-35: 1, 2.5, 40, 100.0
- Q3 table: 150 + 170 = 320; smoking 100 + 88 = 188; depression 80 + 30 = 110. Adolescents depression 80/150 = 53.3 %, adults 30/170 = 17.6 % (not narrated).

## Questions (slides)

1. ICU 40 stays -> simple frequency table. Built in code (above). Taught in beat `icu` as a grouped table with relative and cumulative columns; practice p-icu.
2. "Which is continuous?" A deaths of infants, B number of hospital beds, C distance between beds in ICU, D number of records, E length of stay. **Two correct (C and E)**. Fixed in practice (see Errata).
3. Table with Adolescents / Adults, Smoking / Depression: answer **B, contingency** (groups in columns, a characteristic per row, totals). Verified.
4. Tables only used with variables that permit ranking: answer **D, cumulative frequency tables** (p13). Verified.

## Possible problems

- p12 prints 41.6 % for 25/60 = 41.67 (truncated, not rounded). The printed column sums to 99.9 (or 100.1 once corrected).
- p13 writes "5+3/15 * 100": by precedence this is 5 + 0.2 x 100 = 25, not 53.3; brackets are missing: (5+3)/15 x 100.
- p13's table has frequency and cumulative % but no cumulative frequency column, though the name is "cumulative frequency".
- p12's last class "130-140" is 11 wide against 10-wide classes before it (100-, 110-, 120- stand for 100-109 and so on). Loose; shown as printed.
- p14: the percentages are column percentages (of each group); rows overlap (a person can smoke and drink), so columns don't sum to 100. The slide doesn't say so.
- p14 "different populations" / "similar variables": really the same characteristic measured across groups, laid out as rows x columns.
- Q2: two correct options (C distance between beds, E length of hospital stay). A (deaths), B (beds) and D (records) are counts, so discrete.
- Slide 13 and 12 handwriting is not source.

## Errata

1. 41.6 % -> **41.7 %** (25/60 = 41.67). Screen: the cell shows 41.7 % with a small amber "slide: 41.6, rounded up" tag after it appears; voice says it in `rel`. Total row reads 100 with "about" caption "rounded values may add to 100.1".
2. Missing brackets on p13: draw the sum as **(5 + 3) / 15 x 100 = 53.3 %** and (5 + 3 + 7) / 15; voice says "needs brackets" in `cum`.
3. Add a **cumulative frequency column** (5, 8, 15) beside the cumulative % so "running total" is visible; the slide's % column stays.
4. p12's 130-140 class: shown as printed; not spoken (lesson 1 owns class intervals). The practice never uses it.
5. Contingency percentages: say "each percentage uses its own column's total" (column %) and "rows overlap, columns do not add to 100" (voice `cont`, caption on screen).
   - Picture worker, 2026-12-05: the slide's columns DO add back to their groups (50 + 40 + 94 + 70 = 254, 30 + 4 + 11 + 25 = 70, so 100.0 % each). `cont` `over` re-voiced: "Here each column adds back to its group total, one hundred percent. If one person could both smoke and drink, the rows would overlap, and a column would add up to more than that." The screen shows the column sums.
6. Q2: keep the slide's idea, one right answer: options "Number of infant deaths", "Number of beds in the hospital", "Number of records in the hospital", "Length of hospital stay" (only the last is measured, so continuous). Not taught in the lesson; sits in practice as a variable-type recap.
7. Handwritten formulas are not source; the formula is the slide's printed one.
8. Slide's table order says "II- Contingency" and "3.", "4.": numbering is not taught.

## Plan

Taught, in order: (1) backdrop, a stack of patient files on a ward desk, then the chapter map (raw list -> simple, relative, cumulative frequency, contingency) with today's three lit; (2) relative: definition, f/n x 100, heights of 60 children, the percentage column fills, 41.7 note, total ~100, why percent compares; (3) cumulative: running total rule, ranked data only, health of 15 people, the stack builds (5, 8, 15) with % and brackets; q1 (8 not very healthy); (4) why only ranked data (blood group has no order; anaemia degree and stay do); (5) contingency: groups in columns, males 254 / females 70, smoking row, column %, raw count misleads (50 > 30 but 42.9 % > 19.7 %), total column, overlap; q2 (42.9 %); (6) ICU build: 40 raw stays, 7 classes, relative then cumulative columns, reading "15 days or fewer = 23, 57.5 %"; (7) wrap with the three questions; 8 practice questions.
Added for length: ICU example with both columns, the ranking contrast, the overlapping rows note. Dropped (neighbours cover): raw and simple tables and class intervals (lesson 1), graphs (chapter 9).
Thread (chapter 8, raw list -> table): lesson 1 built it. This lesson opens on it with relative, cumulative and contingency lit (the others dimmed at 25 %); each of those three lights as it is taught; the wrap shows all three side by side on the map.
Pacing: 313.4 s of voice in 11 clips (intro 26.0, rel 51.5, cum 45.8, q1 8.4, rank 23.7, cont 53.6, q2 6.2, icu 62.4, wrap 26.5, final1 5.6, finish 3.7); the 8 narrated beats alone are 289.6 s. Plus 2 checks and 8 practice questions.
Order: intro, rel, cum, q1, rank, cont, q2, icu, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (26 s) | Backdrop: ward desk, a tilted stack of patient files with a clipboard and a pen cup. Title top right. | `ward`: files slide in and settle. `map`: camera pushes to the chapter map (five boxes: raw list, simple, relative, cumulative, contingency) all at 25 % but raw and simple at 60 % (done). `lit`: relative, cumulative, contingency boxes light in turn (cyan, ring-pulse). | files, then the three boxes | file stack backdrop (page-local); chapter map (kit) |
| `rel` (52 s) | Table panel, 3 columns: Class (height cm), Frequency, Relative %. Rows 100-, 110-, 120-, 130-140; total row. A formula strip above: "relative % = f / n x 100". Below the table, 60 small data dots in four stacks under their rows. | `def`: title "Relative frequency" and the % / proportion phrase. `formula`: formula writes; n = 60 badge. `kids`: frequency column fills 10, 15, 25, 10 while dot stacks grow. `pct`: for each row a bracket f over 60 fills the % cell in turn (16.7, 25, 41.7, 16.7); on 41.7 an amber tag "slide: 41.6, rounded up". `total`: total row 60 and 100 (caption "rounded values may add to 100.1"), a column sum bar glows. `why`: row 3 callout "25 children" shrinks to "41.7 % of the group". | the active row's % cell | formula strip; dot stacks under rows; amber tag |
| `cum` (46 s) | Table: Health rating (Unhealthy, Healthy, Very healthy), Frequency, Cumulative f, Cumulative %. 15 faceless tokens in three colour groups (5, 3, 7) at the top. Banner: "ranked data only: ordinal, interval/ratio". | `rule`: banner appears, a running-total arrow runs down the rows (outline only). `health`: frequency column fills 5, 3, 7; tokens appear in three groups. `c1`: first token group drops into a bar, cumulative f 5, cumulative % "5 / 15 x 100 = 33.3 %". `c2`: second group stacks on the first, cum f 8 (5 + 3), "(5 + 3) / 15 x 100 = 53.3 %" with the brackets pulsing, a caption "slide forgot the brackets". `c3`: third group stacks, cum f 15, 100 %, full bar glows. | the growing bar | cumulative bar of tokens; bracket pulse |
| `q1` | Side-card quick check over the frozen health table (all rows filled). | none | card | none |
| `rank` (24 s) | Two panels side by side: left "Blood group" with chips A, B, AB, O shuffled with a red "?" over the running-total arrow; right "Degree of anaemia" chips mild, moderate, severe on a ladder with the arrow running along, a tick at each step. | `nom`: left panel and the red cross on the arrow. `ord`: right panel, arrow runs up the ladder, a count tag at each rung. `cap`: caption "ordinal, interval, ratio" in green. | left then right | two-panel order contrast (page-local) |
| `cont` (54 s) | Contingency table, 4 columns: Variable, Males 254 (78.4 %), Females 70 (21.6 %), Total 324 (100 %). Rows Smoking, Drug abuse, Alcohol abuse, C.V. diseases. Column headers cyan, green, blue. All rows drawn; the Smoking row is highlighted. | `def`: title and phrase; row and column labels "characteristic" and "group". `head`: header cells fill, 254 + 70 = 324. `smoke`: Smoking row counts fill 50, 30, 80. `pct`: bracket 50 / 254 fills 19.7 %, then 30 / 70 fills 42.9 %, each over its column total (column header glows). `cmp`: two bars (50 vs 30 counts) then two bars (19.7 % vs 42.9 %): counts and percent compared, the percent bars flip the order. `tot`: Total column cell 80 / 324 = 24.7 % pulses. `over`: remaining rows fill; the Smoking and Alcohol rows get a lasso and caption "one person, several rows: columns need not add to 100". | the highlighted row | contingency table (kit); count-vs-percent twin bars |
| `q2` | Side-card quick check over the table with the Females/Smoking cell lit. | none | card | none |
| `icu` (62 s) | Left: a ward thermometer chart backdrop (stay days). Centre: 40 numbers as small cream chips in a block (raw list, 8 per row). | `icu`: title "ICU length of stay, days, n = 40". `raw`: chips appear, min 1 and max 34 chips ringed. `bins`: chips fly into seven class rows (1-5 ... 31-35), frequency column fills 4, 5, 14, 10, 6, 0, 1 (the empty 26-30 row dashed), total 40. `rel`: relative % column fills 10, 12.5, 35, 25, 15, 0, 2.5. `cum`: cumulative f column fills 4, 9, 23, 33, 39, 39, 40 with a running arrow. `read`: row 11-15 outlined (biggest, 14); the cumulative cell 23 and 57.5 % glows with "<= 15 days". | the filling column | raw chip block; class table with three columns |
| `wrap` (26 s) | Chapter map: three table boxes lit with a small example each: relative (f/n x 100), cumulative (running arrow), contingency (2 x 2 grid). | `w1`: relative lights with "what share?". `w2`: cumulative "how many up to here?". `w3`: contingency "how do the groups compare?". `w4`: the three mini tables merge into one row of columns: count, %, cum. | the lit box | none |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: desk, push to the chapter map, push to each table, pull back to the map for the wrap.

## Storyboard

1. `intro` mid: file stack settling on the desk, then the map with three cyan-lit boxes.
2. `rel` at `pct`: table with the third row bracket "25 / 60" over the cell; 41.7 with the amber slide tag; dots stacks below.
3. `cum` at `c2`: bar of eight tokens (5 + 3) with "(5 + 3) / 15 x 100 = 53.3 %" and bracket pulse.
4. `cont` at `cmp`: four bars, two for counts (50 > 30), two for percents (19.7 < 42.9), the Females column header glowing.
5. `icu` at `cum`: seven-row class table with the cumulative column filling and the dashed 26-30 row.

## Questions

Quick checks (side cards):
- `q1` id `c-notvery`, `blanks` (number): "5 people are unhealthy, 3 healthy and 7 very healthy. How many are not very healthy?" Answer: **8** (5 + 3). Hint: add the first two rows (the running total up to healthy). Picture: the health table.
- `q2` id `c-fsmoke`, `choice`: "Of 70 females, 30 smoke. What percent of the females smoke?" Right: **42.9 %**. Wrong: 30 % (that is the count); 9.3 % (30 of all 324 people); 19.7 % (that is the males' percent).

Practice (`final1`, 8 questions):
1. `p-rel` `choice`: "In the height table, 25 of 60 children are in the 120- class. What is its relative frequency?" Right: **41.7 %**. Wrong: 25 % (that is 15 / 60); 16.7 % (that is 10 / 60); 2.4 % (60 / 25). Picture: table with the row highlighted.
2. `p-icu` `choice`: "ICU stays in classes of five days (n = 40). Which class holds the most patients?" Right: **11-15 days (14)**. Wrong: 1-5 (4); 16-20 (10); 21-25 (6). Picture: the ICU class table with frequency column.
3. `p-cum` `choice`: "Same table: how many patients stayed 15 days or fewer?" Right: **23** (4 + 5 + 14). Wrong: 14 (just the one class); 9 (up to 10 days); 33 (up to 20 days). Picture: cumulative column, cell lit.
4. `p-cumpct` `choice`: "What percent stayed 20 days or fewer?" Right: **82.5 %** (33 / 40). Wrong: 25 % (that class alone); 57.5 % (15 days or fewer); 33 % (the count, not a percent). Picture: running bar.
5. `p-ctype` `choice` (slide Q3): "A table has columns Adolescents (n = 150) and Adults (n = 170) and rows Smoking (100, 88, total 188) and Depression (80, 30, total 110). Which type of table?" Right: **contingency table**. Wrong: raw data table (not a list of individuals); simple frequency table (it has two groups); cumulative frequency table (no running totals). Picture: that table.
6. `p-rank` `choice` (slide Q4): "Which type of table is used only with variables that permit ranking?" Right: **cumulative frequency table**. Wrong: contingency; simple frequency; relative frequency (works for any variable). Picture: ladder and arrow.
7. `p-match` `grid` (Relative / Cumulative / Contingency, `multi: false`): "Which table answers it?" Rows: "What share of children are 120-129 cm?" (relative, why "f / n x 100"); "How many stayed up to 15 days?" (cumulative, why "running total"); "Smoking in males and females?" (contingency, why "groups in columns"). Picture: the three boxes.
8. `p-cont` `choice`: "Which variable is measured (continuous), not counted?" Options: Number of infant deaths, Number of beds in the hospital, Number of records in the hospital, Length of hospital stay. Right: **Length of hospital stay** (the others are counts). Picture: ward chart with beds and a stay-days ruler. (Fixes slide Q2.)

Answer key (choice index to be fixed by the builder after shuffling): c-notvery 8, c-fsmoke 42.9 %, p-rel 41.7 %, p-icu 11-15, p-cum 23, p-cumpct 82.5 %, p-ctype contingency, p-rank cumulative, p-match R/C/Ct, p-cont length of stay. Do all numbers in the picture from code (ICU list in the page, binned in JS).

## Kit requests

Shared (`stats.js`):
- `freqTable({cols, rows, total, hi})`: header-row panel table (#152a45 header, #2c4568 rules, bold totals) with per-cell show/fill (`.cell(r,c,text)`, `.fillCol(c,p)`, `.rowHi(r)`, `.dash(r)`); must animate column-by-column fill and row highlight as pure functions of the argument.
- `dotStacks(counts, {x,y})`: small data dots stacked under table rows or class bins; `.grow(p)` fills the stacks; must animate dots appearing in order.
- `tokenGroups(counts, colors)` and `runBar`: faceless person tokens in groups that stack into a running-total bar; `.upTo(k, p)` stacks the first k groups.
- `runArrow({from, to})`: a running-total arrow down table rows, `.show(p)`, with a red-cross state.
- `chipBlock(values, {perRow})` and `.flyTo(binIndex, p)`: raw numbers as chips that fly into class rows, a pure function of p.
- `bracketFrac({num, den})`: the "f over n" bracket linking a count cell to a total cell with a result cell.
- `chapterMap` (the chapter 8 thread: raw list, simple, relative, cumulative, contingency boxes): states hidden, dim, lit, done.
- `groupHeaders` (coloured column heads for contingency tables) can be done by `freqTable`; `twinBars` (count bars vs percent bars with a flip caption).

Page-local: file stack backdrop, thermometer chart backdrop, blood group vs anaemia contrast panels, amber slide-error tag.
