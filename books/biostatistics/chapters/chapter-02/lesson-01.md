# Chapter 2, lesson 1: Data, Information and Sources of Data

Source: pages/chapter-02/lesson-01/text.md and page_0001-0006.png (slides 1-6), all opened. Slides 2, 3, 4, 5 and 6 are infographics; slides 2-6 carry a student's highlighter, red underlines and Arabic glosses (not source). Note: the text layer says slide 5 is "Tools & Methods of Data Collection", but the PNG of slide 5 is the **Classification of Data** tree (qualitative: nominal, ordinal; quantitative: discrete, continuous). The PNG is taken as the slide; the tools-and-methods content belongs to lesson 2 (slide 8). Slide 1 is the title (Introduction to Medical Statistics - 2).

## Concepts

1. **Data = the raw material of statistics: observations of variables that carry no or little meaning alone; interpreting data leads to information** (p2, p3 "raw observations of variables", "individual observations or measurements", "by themselves they have little meaning"). Stated. Easy.
2. **Examples of data** (p2): ages in years 23, 27, 19, 45, 32; systolic BP in mmHg 120, 130, 110, 145, 125; cholesterol in mg/dL 180, 220, 195, 240, 175. Stated. Easy.
3. **Information = processed data with meaning, supporting decision makers, policy makers and planners to take proper action** (p2, p3). Stated. Easy.
4. **Information is organized, summarized and interpreted data; it provides meaning and answers to questions** (p3). Examples: average age, percentage with hypertension, trend over time, comparison between groups (p3); p2: mean age of patients with hypertension 35 years, 60 % have systolic BP >= 140, average cholesterol 200 mg/dL. Stated.
5. **Used for policy making, planning and decision making, to take proper action in healthcare** (p3, p4). Stated. Easy.
6. **The flow (p4): Data -> Statistical analysis -> Information -> policy, planning, decision making.** Descriptive statistics (organizes, summarizes, presents data; describes the main features) and inferential statistics (draws conclusions about a population from sample data; tests hypotheses and estimates parameters) both feed into the analysis box. Stated. Medium.
7. **Data classification (p5):** qualitative (categorical): nominal (no natural order; categories/labels; sex, blood group, disease status), ordinal (natural order, unequal intervals; pain severity mild/moderate/severe, socioeconomic status); quantitative (numerical): discrete (counted, whole numbers only; number of children, hospital visits), continuous (measured, any value, fractions possible; height, weight, blood pressure). Stated. Previewed only; chapter 3 teaches it.
8. **Seven sources of data (p6):** 1 census (complete count of a population; population size, age and sex distribution); 2 registration of vital events (births, deaths, marriage); 3 notification of diseases / disease registries (notifiable infectious diseases); 4 records of health services and hospitals (hospital admissions, outpatient records, laboratory and radiology data); 5 epidemiological surveillance (systematic and continuous collection of health-related data); 6 health surveys (household health, nutrition, behavioral surveys); 7 published articles and reports (research articles, government and WHO reports, professional organization reports). Stated. Medium (seven to remember).

## Vocabulary

- **Data**, **observation**, **variable**, **raw**, **processed data**, **information**, **statistical analysis**, **descriptive statistics**, **inferential statistics**, **population**, **sample**, **hypothesis**, **parameter** (named only).
- **Policy maker**, **planner**, **decision maker**.
- **Census**, **vital events**, **registration**, **notification**, **disease registry**, **notifiable disease**, **epidemiological surveillance**, **health survey**, **published reports**.
- **Qualitative/categorical, quantitative/numerical, nominal, ordinal, discrete, continuous** (names only).

## Figures

1. **p2 (Data and Information).** Top panel "Data": definition and three example columns (ages, systolic BP with a cuff icon, cholesterol with a test tube), each with five numbers. Down arrow. Bottom panel "Information": definition and three examples (mean age 35 years with a "Mean = 35" icon; 60 % of patients with a pie; average cholesterol 200 mg/dL with bars).
2. **p3 (Information = Processed Data).** Left: Data (raw observations of variables; a table of numbers with a pen); big arrow "Processing (Statistical analysis)"; right: Information (processed data with meaning; charts under a magnifier). Bottom bar: "Used for policy making, planning, and decision making to take proper action in healthcare."
3. **p4 (flow).** Data (database icon) down to Statistical Analysis, fed from left by Inferential Statistics and from right by Descriptive Statistics, down to Information (bulb), down to Policy making, Planning, Decision making.
4. **p5 (classification tree).** Classification of Data splits into Qualitative (Nominal, Ordinal) and Quantitative (Discrete, Continuous), each with bullets and examples.
5. **p6 (seven sources).** Seven numbered cards with icons: people, birth certificate and gravestone, clipboard with cross, hospital, magnifier with bars, survey clipboard, document with bars.

## Numbers

All computed in code (python) from the p2 data.
- Ages 23, 27, 19, 45, 32: n = 5, sum 146, **mean 29.2 years**; sorted 19, 23, 27, 32, 45.
- Systolic BP 120, 130, 110, 145, 125: sum 630, **mean 126 mmHg**; values >= 140: only 145, so **1 of 5 = 20 %**.
- Cholesterol 180, 220, 195, 240, 175: sum 1,010, **mean 202 mg/dL**.
- 15 numbers in all (3 variables x 5 patients). 7 sources. 3 uses of information (policy, planning, decision). 4 data kinds.

## Questions

No question slides in lecture 2 (the questions at its end are on slides 11-18's lessons). Questions below are the lesson's own, specified in Plan.

## Possible problems

- **p2 information examples are not computed from the data shown.** The slide's information examples (mean age 35 years of patients with hypertension, 60 % with systolic BP >= 140, mean cholesterol 200) cannot come from the five values shown (mean 29.2; 20 %; 202). Loose, an illustration of the form of information.
- **"Notification of diseases (Disease registries)" fuses two things.** Notification is the reporting of a case to the health authority; a registry is the list that collects them. Loose; taught as printed.
- **Registration of "marriage"** (p6): fine as a vital event; singular as printed.
- **Ordinal "unequal intervals" (p5)**: the gaps between mild, moderate and severe are not known or equal. Fine; chapter 5 expands.
- **p3 says information is "organized, summarized and interpreted" data**, p2 and p4 say "processed data with meaning". Same idea.
- **Text-layer mismatch for slide 5** (see Source).
- **Slide 4 shows descriptive and inferential as inputs of the analysis box**: fine, shorthand for the two things statistical analysis does.
- Student's Arabic annotations and the circled orange "1 2 3" on p3: not source.

## Errata

1. p2 vs p3 numbers: voice and screen use the **five patients' data computed in code** (29.2 years, 20 %, 202 mg/dL) and say "that is information"; the slide's 35 / 60 % / 200 are not shown as results of these values. On p2's "Examples of Information", the picture may show the form only, with our own numbers.
2. Notification/registry: taught as printed ("notification of diseases, the disease registries"), no extra claim.
3. Slide 5 is only a preview, named and put on the pipeline as "kinds of data"; chapter 3 lesson one teaches it.
4. The three-way grouping of the sources (counts everyone / runs all the time / records made by others / asks people) is **our memory aid**, said so in the voice (`group`) and labelled "memory aid" on screen.
5. WHO read "W H O" in the voice.

## Plan

Taught, in order: (1) backdrop: a ward with bed cards, a clipboard chart and a filing cabinet; the camera pushes to a pile of loose numbers, then back to the chapter-two pipeline strip with everything dimmed; (2) data: the three columns of five numbers (ages, systolic BP, cholesterol) drop onto a clipboard as raw cream tiles, "raw, little meaning alone"; (3) information: the same tiles run through a "processing" box and come out as three meaning cards (mean age 29.2 years, 20 % with systolic >= 140 as a 5-token row with one gold, mean cholesterol 202), then the three uses; (4) the flow: descriptive and inferential branches feed the processing box, as in slide 4; quick check q1; (5) the four data kinds as a small tree (names, preview only); (6) seven sources, shown as seven icon cards on the left of the pipeline, three then four; (7) a grouping memory aid; quick check q2; (8) wrap on the pipeline strip; 8 practice questions.
Added for length: the worked five-patient example with computed means, the kinds preview, the memory-aid grouping, the pipeline wrap. Dropped (neighbours cover): primary and secondary data, tools and methods, cleaning, software (lesson two), questionnaires (lesson three), variable types in depth (chapter three), descriptive vs inferential in depth (chapter one).
Thread (chapter 2, the data pipeline): six boxes in a row: Sources, Collection, Cleaning, Analysis, Information, Decisions. Lesson one builds it: all dim at `pipe`; `lit` lights Sources and Information/Decisions (gold glow) and leaves the middle three dim and dashed; each later lesson opens on it with its part lit; the chapter's last lesson closes it. Seven small source icons hang from the Sources box in `src1`/`src2`.
Camera: ward (wide) -> number pile -> pipeline strip (`pipe`) -> clipboard (`data`) -> processing box (`info`) -> flow diagram (`stats`) -> small tree (`kinds`) -> pipeline with sources fanning out (`src1`, `src2`, `group`) -> pipeline (`wrap`).
Pacing: about 273 s of narrated voice (11 beats; `intro` 29.2, `data` 41.9, `info` 32.8, `stats` 35.4, `kinds` 33.8, `src1` 23.4, `src2` 34.5, `group` 23.9, `wrap` 18.1) plus q1 4.1, q2 6.6, final1 5.5, finish 3.6 = 292.8 s of clips in all; 2 checks, 8 practice questions.
Order: intro, data, info, stats, q1, kinds, src1, src2, group, q2, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (29 s) | Backdrop: ward with three beds with bed cards, a wall clipboard chart, a filing cabinet; title card top right. | `ward`: ward slides in, bed cards flip once showing a number each. `pile`: number tiles fly off the cards into a loose pile centre, caption "numbers alone". `pipe`: camera pulls to the pipeline strip, six boxes draw on left to right, all dim. `lit`: Sources and Information/Decisions glow and pulse; middle boxes stay dim dashed. | cards, pile, the strip ends | ward backdrop (page-local); pipeline strip (kit) |
| `data` (42 s) | Clipboard in centre with three empty columns headed Age (years), Systolic BP (mmHg), Cholesterol (mg/dL). Cream tiles. Title "Data". | `def`: "Data: raw observations of variables" label under the clipboard; tag "little meaning alone". `ages`: five age tiles drop in one per spoken value (23, 27, 19, 45, 32). `bp`: five BP tiles (120, 130, 110, 145, 125) in order said. `chol`: five cholesterol tiles (180, 220, 195, 240, 175). `so`: all 15 tiles pulse, a grey "?" bubble with a doctor-free question mark appears over them. | the column being filled | clipboard table (kit table); tile drop |
| `info` (33 s) | The clipboard shrinks left; a "Processing: statistical analysis" box (gear icon) centre; three result cards on the right, empty. | `proc`: tiles stream into the box, gears turn. `mean`: card 1 appears: "Mean age 29.2 years" with the five ages as a dot strip and a balance mark at 29.2. `pct`: card 2: five person tokens, the 145 one gold, "1 of 5 = 20 % with systolic >= 140". `chol2`: card 3: "Mean cholesterol 202 mg/dL". `def2`: all three cards frame as "Information: processed data with meaning"; the cards turn toward a small target icon. `use`: three chips below: Policy making, Planning, Decision making, lit in turn. | box, then each card | processing box; dot-strip mean; token row; use chips |
| `stats` (35 s) | The slide-4 flow: Data (cylinder) down to Statistical analysis, Information, then the three-use bar; Inferential branch left (green), Descriptive branch right (orange). | `flow`: boxes draw and the arrows run top to bottom, one pulse each. `desc`: right branch arrow slides in; mini icons: table, pie, number. `inf`: left branch arrow slides in; mini icons: sample dots inside population, a "?" mark labelled "hypotheses, parameters". `later`: both branches pulse into the analysis box; caption "sits in the processing". | the two arrows into the middle | flow diagram (page-local or kit `flowBox`) |
| `q1` | Side-card check over the flow, frozen. | none | card | none |
| `kinds` (34 s) | A small tree: Data kinds -> Qualitative (Nominal, Ordinal) and Quantitative (Discrete, Continuous); one example under each (blood group, mild-moderate-severe, children, height). Tag "chapter three". | `kinds`: tree root and Qualitative branch draw; nominal chips (pink), ordinal ladder (salmon). `quant`: Quantitative branch; discrete steps (indigo), continuous ruler (cyan). `next`: whole tree pulses once; tag "details in chapter three". | each branch in turn | four-colour kind tree (stats kit variable colours) |
| `src1` (23 s) | Pipeline strip at the top; below, the Sources box opens into a vertical list; seven numbered slots. | `ask`: Sources box pulses, seven empty slots. `s1`: card 1 census (three person tokens; "complete count of a population"; "size, age and sex"). `s2`: card 2 (birth certificate, gravestone). `s3`: card 3 (clipboard with cross, "notifiable infectious diseases"). | the card appearing | seven source cards (kit `sourceCard(n)`) |
| `src2` (35 s) | Same list; cards 4-7 fill. | `s4`: hospital card, three chips "admissions", "outpatient", "lab and radiology". `s5`: magnifier card, an endless loop arrow, "systematic, continuous". `s6`: survey card, chips household, nutrition, behavioral. `s7`: document card, chips "research", "government, WHO", "professional". `seven`: counter 7, all cards pulse. | card in turn | as above |
| `group` (24 s) | The seven cards rearranged into four rows, each row label in teal "memory aid". | `left`: census slides to row "counts everyone". `cont`: cards 2, 3, 5 slide to row "keep going all the time" (looping arrow icon). `rec`: cards 4, 7 slide to row "records others made". `surv`: card 6 to row "asks a chosen group"; the tag "memory aid, not the lecture's" shows. | each row | row groups of the same cards |
| `q2` | Side-card check over the grouped cards. | none | card | none |
| `wrap` (18 s) | Pipeline strip, full width. | `w1`: Sources box lit with the seven icons fan in. `w2`: Collection, Cleaning, Analysis boxes light in turn (dashed, "lesson two"). `w3`: Information and Decisions light, an arrow from data tile to information card. `w4`: a spotlight moves to the middle three boxes, "next: lesson two". | strip left to right | pipeline strip with states |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

## Storyboard

1. Ward: three beds with bed cards, a clipboard on the wall, the filing cabinet; bed-card numbers lift off into a loose pile in the middle of the board; title "Data, Information and Sources of Data".
2. Pipeline strip: six rounded boxes in a row (Sources, Collection, Cleaning, Analysis, Information, Decisions), arrows between; only the two ends glow gold.
3. Clipboard: three columns of five cream tiles with units; a grey "?" over them.
4. Processing: tiles stream into a gear box; three cards appear: a dot strip with a balance mark at 29.2; five person tokens, the fifth gold, "20 %"; "202 mg/dL".
5. Seven source cards in a column on the left, each with an icon and a short example line; the slot being taught is bright, the others dim.
6. The wrap: the strip again, Sources with seven small icons fanned into it, Information and Decisions lit, the middle three dim.

## Questions

Quick checks (side cards):
- `q1` id `c-info`, `choice`: "Which of these is information, and not raw data?" Options: "The mean systolic pressure of the five patients is 126 mmHg"; "A hundred and ten, a hundred and twenty, a hundred and thirty"; "One patient's age, 45"; "A column of blood pressure readings". Right: the mean (126 mmHg, computed in code from 120, 130, 110, 145, 125). Wrong: the other three are observations or a list of observations. Hint: has it been processed? Picture: the flow frozen.
- `q2` id `c-vital`, `choice`: "A ministry wants the number of babies born in the country last year. Which source records that?" Options: Registration of vital events; Census; Health survey; Published articles and reports. Right: registration of vital events (births, deaths, marriages). Wrong: census (a complete count of the population, not each birth); survey (asks a chosen group); published reports (someone else's summary).

Practice (`final1`, 8 questions, shuffle options; picture in brackets):
1. `p-sort` `grid` (Data / Information, `multi: false`): "Raw or processed?" Rows: "23, 27, 19, 45, 32" (data; why "raw numbers"); "Mean age 29.2 years" (information; "processed"); "20 % have systolic 140 or more" (information; "summarized"); "A list of cholesterol readings" (data; "raw readings"). (clipboard and cards)
2. `p-def` `choice`: "What is information?" Right: processed data with meaning that supports decisions. Wrong: raw observations of variables (that is data); any number on a sheet; data kept on a computer. (processing box)
3. `p-step` `choice`: "Which step turns data into information?" Right: statistical analysis (processing). Wrong: policy making (information is used there); collecting the numbers (that gives data); planning (a use of information). (flow)
4. `p-use` `choice`: "Which is NOT one of the lecture's three uses of information?" Options: policy making, planning, decision making, drawing blood. Right: drawing blood. (three use chips)
5. `p-branch` `grid` (Descriptive / Inferential, `multi: false`): "Which branch?" Rows: "Mean age of 40 patients" (descriptive; "describes data at hand"); "Estimate a city's prevalence from 300 people" (inferential; "sample to population"); "A pie chart of blood groups" (descriptive; "presents data"). (two branches)
6. `p-census` `choice`: "A complete count of a population, giving its age and sex distribution: which source?" Right: census. Wrong: health survey (a chosen group); epidemiological surveillance (continuous health data); registration of vital events (only births, deaths, marriages). (census card)
7. `p-surv` `choice`: "The systematic and continuous collection of health-related data is called..." Right: epidemiological surveillance. Wrong: census; health survey; published reports. (magnifier card)
8. `p-count` `blanks` (numbers): "How many sources of data does the lecture list?" Right: 7. (the seven cards)

Answer key (choice index from 1 to be fixed by the builder after shuffling): q1 mean 126 mmHg, q2 registration of vital events, p-sort D/I/I/D, p-def processed data with meaning, p-step statistical analysis, p-use drawing blood, p-branch D/I/D, p-census census, p-surv epidemiological surveillance, p-count 7.

## Kit requests

Shared (`stats.js`):
- `pipeline({x,y,w})`: the chapter-two thread: six boxes (Sources, Collection, Cleaning, Analysis, Information, Decisions) with arrows; `.state(i, 'hidden'|'dim'|'lit'|'dashed')`, `.focus(range)`; draws every state from its argument each frame.
- `dataTile({text, color})`: a cream rounded number tile; `.drop(t)` pure function of t into a slot; used 15 times in `data`.
- `clipboardTable({cols, rows})`: header row panel, rule lines, cell slots; `.fill(c, r, text)`.
- `processBox({label})`: a gear box that tiles flow into; `.run(p)` spins gears from p.
- `dotStrip({values, mean})`: a number-line of dots with a balance triangle at the mean; `.mean(p)` slides the marker.
- `tokenRow({n, hi})`: n faceless person tokens, the hi-th gold, with percent label.
- `sourceCard(n)`: the seven numbered cards (census, vital events, notification, hospital records, surveillance, survey, published reports) with their flat icons; states dim, lit, row-slot position `.moveTo(x, y)`.
- `kindTree()`: Qualitative/Quantitative tree with nominal pink, ordinal salmon, discrete indigo, continuous cyan; `.reveal(k)`.
- `flowBox` + `arrow`: labelled box and arrow for the slide-4 flow.
- `wardBackdrop`: beds with bed cards, wall clipboard, filing cabinet (a backdrop for the book).

Page-local: the slide-4 flow arrangement, the row grouping, the practice pictures.
