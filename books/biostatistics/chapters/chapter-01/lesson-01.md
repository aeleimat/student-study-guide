# Chapter 1, lesson 1: What Statistics Is

Source: pages/chapter-01/lesson-01/text.md and page_0001-0004.png (slides 1-4). All four PNGs opened. Slide 1 is the title (Dr. Ghazi Sharkas, Dr. Khaldoun Abu-Al-Ghanam, Ibn Sina University; "Introduction to Medical Statistics - 1"): not content. Slides 2-4 are text cards ("Definitions", two per slide) with a student's highlighter, red underlines and boxes: not source. Slide 3's variable card and slide 4's sample card have empty circle icons.

## Concepts

1. **Statistics = the art and science of collecting, summarizing, presenting, analyzing and evaluating conclusions from data, depending on the science of probability** (p2). Stated. Medium. The five verbs are the examinable list.
2. **Medical statistics = the application of statistics principles in the field of medicine** (p2). Stated. Easy.
3. **Data = recorded observations or measurements collected from individuals, patients, or experiments** (p3). Stated. Easy.
4. **Variable = a characteristic that can take different values across individuals: age, blood group, blood pressure** (p3). Stated. Easy.
5. **Population = the entire group of individuals or observations about which a researcher wishes to draw conclusions** (p4). Stated. Medium (the researcher's question decides it).
6. **Sample = a subset of the population selected for study; its measurements help us understand the larger population** (p4). Stated. Easy.

## Vocabulary

Statistics, medical statistics, probability, data (plural of datum, used here as "the recorded values"), observation (looked at and recorded: blood group), measurement (taken with an instrument: blood pressure), variable, value, individual, experiment, population, sample, subset, conclusion.

## Figures

No figures on slides 2-4. All three are text cards. The lesson draws its own picture: a 40-bed ward, charts, and a table.

## Numbers

Computed in python (random.seed(7), 40 patients; the page must use exactly these arrays, in bed order 1..40):
- ages = [40,29,45,61,23,24,72,54,26,43,57,23,78,52,33,22,25,47,46,24,35,25,55,47,23,72,56,27,34,60,60,57,23,56,57,45,23,34,22,55]
- blood group = [O,A,A,A,A,O,A,O,O,B,O,A,A,A,O,B,A,O,AB,A,O,O,A,O,O,O,O,A,O,A,B,O,A,O,A,O,O,O,O,A]
- systolic BP (mmHg) = [149,127,143,136,142,156,134,109,158,110,165,122,135,149,147,109,108,151,149,124,146,141,148,157,133,123,150,129,161,147,127,106,165,134,127,115,144,112,136,108]
- Sample of 8 (0-based indices 5, 8, 13, 15, 18, 25, 31, 35 = beds 6, 9, 14, 16, 19, 26, 32, 36):

| bed | age | group | BP |
|---|---|---|---|
| 6 | 24 | O | 156 |
| 9 | 26 | O | 158 |
| 14 | 52 | A | 149 |
| 16 | 22 | B | 109 |
| 19 | 46 | AB | 149 |
| 26 | 72 | O | 123 |
| 32 | 57 | O | 106 |
| 36 | 45 | O | 115 |

- Population mean age 42.25 (said "about forty-two"); sample mean age 43.0 (said "forty-three"). Sample ages in voice: 24, 26, 52, 22, 46, 72, 57, 45 (mean of these = 344/8 = 43.0). The page should recompute both from the arrays in code, not type them.
- 8 of 40 = one fifth (said "a fifth").
- Practice numbers: 200 patients (q2), 150 clinic attenders (p-pop).

## Possible problems

- p2 "analyzing and evaluating conclusions from data": the grammar is loose ("evaluating conclusions"). Taught as printed; the voice says "judge what conclusions they support".
- p2 "depending on the science of probability": descriptive statistics does not need probability; inference does. Lesson two (types) separates them. Here probability "sits underneath", telling how far to trust a conclusion. Loose, not wrong.
- p3 "Data" is plural; the slide treats it as a plain definition. Teaching: data = the recorded values; a variable = the characteristic they are values of. Slide's own wording kept.
- p4 population "of individuals or observations": a population need not be people (could be all blood-pressure readings). The lesson uses people and notes the researcher decides.
- Student's red marks and highlights (p2-p4) are not source; the "different values" box on p3 and "entire group" circle on p4 are hints only (both stressed in the lesson).

## Errata

1. "evaluating conclusions" loose grammar: keep the five verbs exactly; on screen the fifth chip reads "evaluating conclusions", the voice says "judge what conclusions they support".
2. Probability: taught as the lecture says (underneath, how far to trust a conclusion), not "all statistics is probability". Lesson two refines.
3. Population may be people or observations: voice says the researcher decides it by deciding what the conclusions are about.
4. Nothing on these four slides is wrong. No answer keys exist.

## Plan

Taught, in order: (1) backdrop: a 40-bed ward, one chart per bed, each chart with age, blood group, BP; camera pushes from the ward to one chart; the question "this ward older? treatment working?" (2) the definition: five verb chips fill a pipeline over the ward (collect from charts, summarize into figures, present as table/graph, analyze, evaluate conclusions), probability as a base bar under them, "medical statistics" = same pipeline with a stethoscope/patient data (3) data: a chart gets an "observation" tag on blood group and a "measurement" tag on BP; "recorded" stamps; three sources (individuals, patients, experiments) (4) variable: patients become table rows, variables become columns; age column varies; if all the same, it is not a variable; quick check q1 (5) population: all 40 tokens lit; a wider ring (all hypertensive patients in the country) as a second example; cost/time cannot reach everyone (6) sample: 8 tokens picked and lit gold, measured, a small table of 8, means compared (about 42 vs 43), careful pick warning; quick check q2 (7) wrap: the chapter's thread, the statistics map (patients, data, descriptive branch, inferential branch with sample to population and probability), only the left and top lit; lesson two lights the branches. 7 practice questions.
Added for length: ward backdrop, the pipeline walk-through, observation vs measurement, rows and columns, the real-versus-sample mean check. Dropped (neighbours cover): types of statistics (lesson two), uses (lesson three), types of variables (chapter three), how to sample (chapter four), mean (chapter five).
Opening backdrop and camera: wide ward, push to one bed chart, pull back to the pipeline over the ward, push into the chart for `data`, tilt to the table for `vari`, pull back to the whole ward for `pop` and `samp`, then the map for `wrap`.
Thread (chapter 1, the statistics map): patients (tokens) -> data (table) -> descriptive branch (tables, graphs, numbers) and inferential branch (sample -> population, probability). Lesson one builds the trunk: patients, data, and the sample-to-population arrow, with both branches' labels dim and unnamed ("next lessons"). Lessons two and three open on it and light their part.
Pacing: 264.6 s of voice in 11 clips (9 narrated beats incl. 2 check prompts, final1, finish; narrated lesson beats 226 s) plus 2 checks and 7 practice questions.
Order: intro, defn, data, vari, q1, pop, samp, q2, wrap, final1, finish.

## Beats

Durations measured from the voiced clips. Mark times are seconds into the clip.

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (26.4 s) | Backdrop: a flat ward, two rows of 20 beds, a faceless cream token in each, a small chart clipboard at the end of each bed; title card top right. | `ward` (3.6): beds and tokens slide in with a stagger. `chart` (10.9): camera pushes to one bed; its chart enlarges showing three rows: age, blood group, blood pressure. `ask` (15.9): camera pulls back; two question bubbles over the ward: "older?", "treatment working?"; a pulsing "?" over all 40 tokens. | ward, chart, bubbles | ward backdrop, bedChart (kit) |
| `defn` (48.8 s) | The ward dims to the back; a pipeline strip across the middle: five chips in a row, each with a small icon. Probability bar under the strip. | `stat` (0): definition card writes in (cream text on panel). `five` (about 17): the five chips pop in one by one at the spoken verbs (collecting, summarizing, presenting, analyzing, evaluating conclusions); the voice reads them in order. `walk` (about 24): a pulse runs left to right along the strip while ward tokens drop numbers into it: charts (collect), a few big figures (summarize), a tiny bar chart (present), a magnifier on a scatter (analyze), a check mark on a conclusion note (evaluate). `prob` (about 36): probability bar draws under the whole strip in gold, label "how far can we trust it?". `med` (40.8): a stethoscope badge stamps over the title "statistics" so it reads "medical statistics = statistics applied to medicine"; the tokens in the ward glow. | the chips left to right, then the bar | pipeline chips, probability bar (page-local), stethoscope badge |
| `data` (30.4 s) | Camera on one chart enlarged: age 24, blood group O, BP 156 mmHg (bed 6 values). A nurse's pen mark. | `data` (0): word "Data" with the definition. `look` (about 6): a magnifier tags blood group with "observation" (pink), a cuff icon tags BP with "measurement" (cyan). `rec` (about 17): a "recorded" stamp lands on the chart; beside it a crossed-out ungiven reading "not written down, not data". `three` (22.6): three source icons fan out: individuals (a token), patients (a bed), experiments (a flask), each sends a chart to a stack labelled "data". | chart tags, then the stamp, then the three icons | observation and measurement tags, recorded stamp, three source icons (page-local) |
| `vari` (37.9 s) | The charts of beds 1-8 slide into a table (row per patient, columns bed, age, blood group, BP); first 8 rows only, "40 rows" note. | `vari` (0): the word "Variable" with its definition. `three2` (about 8): the three column headers glow one by one: age (indigo), blood group (pink), BP (cyan). `col` (about 13): each column is outlined in turn. `vals` (about 21): the age column values pulse; the values 24, 26, 52 (bed 6, 9, 14 shown with the others) light up and a double arrow shows "different values". `same` (31.1): the blood group column is forced to all O (a ghost version), greys out with a cross and the caption "nothing varies, not a variable here". | the columns, then the age values | tableOfPatients (kit) |
| `q1` (7.1 s) | Side-card quick check over the BP column frozen. | none | card | none |
| `pop` (31.1 s) | Back to the ward. All 40 tokens in a cream ring labelled "population". | `pop` (0): ring draws; definition. `forty` (about 12): tokens glow, counter "40 patients". `wide` (about 17): the camera pulls out; the ring grows into a faint field of hundreds of tokens, label "all patients with high blood pressure in the country", second counter "?". `hard` (24.6): a coin and a clock icon appear over the field with a barrier line stopping a hand from reaching every token. | the ring, then the field, then the barrier | population ring and field (kit), coin and clock icons (page-local) |
| `samp` (41.6 s) | The ward again. Eight tokens (beds 6, 9, 14, 16, 19, 26, 32, 36) detach from the rest. | `pick` (0): the eight tokens go gold with a soft glow and lift out into a small group labelled "sample, 8 of 40". `meas` (about 9): the sample table appears (the eight rows above, bed, age, group, BP); the ages light in the order said (24, 26, 52, 22, 46, 72, 57, 45). `help` (about 21): an arrow from the sample table up to the population ring, label "helps us understand the larger population". `close` (about 25): two badges: "whole ward, mean age 42.25" (computed from the 40 ages) and "sample, mean age 43.0" (computed from the 8); they sit side by side, caption "close, from a fifth of the patients". `care` (32.4): a second group of 8 tokens all in one corner of the ward turns red-ringed with a question mark, "careful choice: chapter four". | the eight tokens, the table, the two badges | sample tokens and gold glow (kit), meanBadge (page-local) |
| `q2` (9.3 s) | Side-card quick check over the 200-patient hospital picture (a field of tokens with 200 gold). | none | card | none |
| `wrap` (24.1 s) | The statistics map (thread, chapter 1): left, a ward group of tokens labelled "patients" with variable columns; arrow to a table "data"; two branches to the right, dim and unnamed ("next lessons"): tables, graphs, numbers (top) and sample to population with probability (bottom). | `w1` (0): map draws on. `w2` (about 5): patients and data (left half) light. `w3` (about 11): the top branch's three words appear dim (collect, summarize, present, analyze). `w4` (about 15): the bottom branch lights: sample tokens, arrow to population, probability bar. `w5` (19.7): the two branches pulse once, caption "lesson two splits these". | left to right, the sample to population arrow | statsMap (kit) |
| `final1` (4.8 s) | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` (3.7 s) | Score card. | none | score | none |

Camera: wide ward, push to a chart, pull back to the pipeline, push into a chart, tilt to the table, pull back to the ward and the field, back to the ward, then the map.

## Storyboard

1. Frame `intro` at 10 s: forty beds in two rows, tokens cream, each bed with a tiny clipboard; one chart enlarged at the right showing "age 24, blood group O, BP 156 mmHg".
2. Frame `defn` at 30 s: five chips across the middle (collecting, summarizing, presenting, analyzing, evaluating conclusions), a gold probability bar under them, the ward faint above.
3. Frame `vari` at 25 s: a table of eight rows; the age column outlined and its values pulsing, the header chips coloured indigo, pink, cyan.
4. Frame `samp` at 30 s: eight gold tokens lifted out of the ward, the sample table on the right with the eight rows, two mean badges 42.25 and 43.0 under an arrow pointing to the population ring.
5. Frame `wrap`: the statistics map, left half bright, branches dim.

## Questions

Quick checks (side cards):
- `q1` id `c-var`, `choice`: "A nurse records the blood pressure of every patient on the ward. What is blood pressure?" Options: variable, population, sample, probability. Right: variable (a characteristic that takes different values). Wrong: population (the group of patients), sample (a subset of the group), probability (the science of chance). Hint: it is a characteristic that differs from patient to patient. Picture: the BP column frozen.
- `q2` id `c-samp`, `choice`: "A researcher measures the blood pressure of 200 patients chosen from all the patients in a hospital. What are the 200 patients?" Options: a sample, the population, a variable, the data. Right: a sample. Wrong: the population (that is all the hospital's patients), a variable (a characteristic, not a group), the data (the readings are the data, not the people). Picture: tokens with 200 gold.

Practice (`final1`, 7 questions). No question slides in lecture 1, so these are written from the definitions; every answer follows the slides' own wording.
1. `p-verb` `choice`: "Which of these is NOT one of the five verbs in the definition of statistics?" Options: collecting, summarizing, presenting, curing. Right: curing (statistics describes and judges the data, it does not treat the patient). Wrong: the other three are in the lecture's list. Picture: the five chips with a sixth "curing" greyed.
2. `p-med` `choice`: "Medical statistics is..." Right: the application of statistics principles in the field of medicine. Wrong: a separate science with its own methods (same principles); the study of diseases only (statistics is not limited to diseases); collecting data without analysing it (that is only one of the five verbs). Picture: stethoscope badge on the pipeline.
3. `p-dv` `grid` (Data / Variable, `multi: false`): "Data or variable?" Rows: age (variable), a recorded reading of 148 mmHg (data), blood group (variable). Why lines: "a characteristic", "a recorded value", "differs between patients". Picture: the chart with the three entries.
4. `p-varies` `choice`: "In a ward of 40 patients, which is NOT a variable?" Options: age; blood group; blood pressure; being a patient on this ward. Right: being a patient on this ward (true for every one of them, so it does not vary). Wrong: the other three differ across patients. Picture: the table with a ghost all-same column.
5. `p-pop` `choice`: "A researcher wants conclusions about all adults with diabetes in a city. A clinic sees 150 of them. What is the population?" Options: all adults with diabetes in the city; the 150 clinic patients; the blood-sugar readings; blood sugar itself. Right: all adults with diabetes in the city. Wrong: the 150 (a sample); the readings (data); blood sugar (a variable). Picture: a city field with 150 gold tokens.
6. `p-ps` `grid` (Population / Sample, `multi: false`): "Population or sample?" Rows: all 40 patients on the ward (population, when the question is about the ward), the 8 patients we measured (sample), every patient with high blood pressure in the country (population). Why lines: "the whole group", "a subset", "the group we ask about". Picture: ring and gold group.
7. `p-why` `choice`: "Why do researchers usually study a sample?" Right: reaching the whole population costs too much time and money, and is often impossible. Wrong: a sample is always more accurate than the population (it is only an estimate); a population has no variables (every group has); a sample is the group the conclusions are about (the conclusions are about the population). Picture: coin, clock and the barrier.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 variable, q2 a sample, p-verb curing, p-med application of principles in medicine, p-dv V/D/V, p-varies being a patient on this ward, p-pop all adults with diabetes in the city, p-ps P/S/P, p-why cost and time.

## Kit requests

Shared (`stats.js`):
- `ward({beds, x, y})`: flat hospital ward backdrop, rows of beds with a token and a clipboard each; `.fill(n)` how many occupied, `.light(indices, color)` to glow chosen beds' tokens; must animate a staggered slide-in as a pure function of t.
- `token({x, y, color, size})`: faceless flat person token (round head, rounded body) with `.glow(b)`, `.ring(color)`, `.lift(dy)`.
- `bedChart({age, group, bp})`: clipboard chart with three rows, `.tag(row, text, color)`, `.stamp(text)`.
- `patientTable({rows, cols, x, y})`: a table of values on a header panel, `.colLit(i, color)`, `.rowLit(i)`, `.cell(i, j).pulse()`, a `.ghostColumn(j, value)` to show an all-same column crossed out.
- `popField({n, x, y})`: a field or ring of person tokens in faint population colour (also used by chapter 4): `.ring(label)`, `.sample(indices)` gold glow, `.grow(k)` to widen to hundreds.
- `statsMap`: the chapter-1 thread; patients, data, descriptive branch, inferential branch with sample to population and probability; `.light(part)` where part is patients, data, descriptive, inferential, probability, `.dim()`.
- `probBar({label, color})`: the gold probability bar with label.

Page-local: pipeline chips with five verbs, observation and measurement tags and the recorded stamp, three source icons, coin and clock icons, mean badges, stethoscope badge.
