# Chapter 2, lesson 2: Collecting, Cleaning and Analysing Data

Source: pages/chapter-02/lesson-02/text.md and page_0007-0010.png (slides 7-10), plus slide 15 of lesson 3's folder (tools for analysis, page_0015.png). All PNGs opened. IMPORTANT: the PDF text layer of slide 10 reads "Tools for data analysis" but the slide's picture is **Coding of Data in Statistics**; the real "Tools for Data Analysis" picture is slide 15 (text layer repeats there, picture-only otherwise). Brief row says slide 10 = analysis tools: this lesson teaches slide 10's picture (coding) and slide 15's tools. Slides 7, 8, 9, 10 and 15 are mostly figures; slide 7 is a tree, slide 8 a two-column table, slide 9 five columns, slide 10 four columns with example tables, slide 15 six cards.

## Concepts

1. **Data are sorted by source: primary and secondary** (p7, "Types of Data according to source"). Stated. Easy.
2. **Primary data: collected first-hand** (p7). Three methods: observation (direct observation, use of checklists), interviewing (structured, semi-structured, unstructured), questionnaire (self-administered, interviewer-administered). Stated.
3. **Secondary data: already existing data, from documents**: government publications, research articles, disease registries, census data, hospital and health service records, patients' medical records (p7). Stated.
4. **Four methods with tools** (p8): using available data (documents) -> data collection sheets, reports, official publications; observation -> checklist, eye, watch, scales, microscope, pen and paper; interviewing -> schedule, agenda, questionnaire, recorder, telephone and internet surveys; questionnaire -> different types (structured, semi-structured, open-ended). Stated. Medium (list memorising).
5. **Cleaning data, five steps** (p9): 1 check for errors (identify missing values, find out-of-range values, detect impossible or inconsistent values, look for duplicate records); 2 correct or handle errors (correct entry mistakes, decide how to handle missing data: delete or impute, standardize formats e.g. dates and units, remove duplicates); 3 ensure consistency (consistent coding and labels, check data types numeric/text/date, uniform units and categories); 4 validate (review summary statistics, identify and investigate unusual values, compare with original data or external sources); 5 finalize (complete, accurate, consistent; recode variables if necessary; document all changes; prepare dataset for analysis). Stated. Medium.
6. **Coding, four steps** (p10): assign codes (a numerical code to each category of a categorical variable; one scheme for the whole dataset; gender male 1, female 2); create a codebook (all variables, codes and labels; missing-value codes such as 9 or 99; marital status single 1, married 2, divorced 3, widowed 4, missing 9); apply the codes (replace text with codes; coded-data table of 5 patients); check and validate (valid codes, coding errors or out-of-range values, coded data match the original). Stated.
7. **Tools for data analysis: no more hand-made analysis** (p15, text layer p10): SPSS (widely used for statistical analysis in health research), Stata (powerful for epidemiological and biostatistical analysis), Minitab (user-friendly, statistical analysis and quality control), SAS (advanced analysis of large and complex datasets), Epi Info (designed for epidemiological data analysis), other tools (R, Python, Excel, online tools). Stated.
8. **Thread (chapter 2 pipeline)**: collection, cleaning, analysis are stages three to five of the pipeline from lesson one. Derived from the brief.

## Vocabulary

- **Primary data**: collected first-hand (p7). **Secondary data**: already existing data (p7).
- **Observation / interviewing / questionnaire**: the three primary methods (p7).
- **Checklist, schedule, agenda, data collection sheet**: tools (p8). A schedule is the list of questions an interviewer fills in (said in the voice only if asked; the voice just names it).
- **Data cleaning**: finding and fixing errors before analysis (p9).
- **Missing value, out-of-range value, duplicate record, impute** (fill a missing value with an estimate, p9: "delete or impute").
- **Coding, code, codebook, missing-value code** (p10).
- **SPSS, Stata, Minitab, SAS, Epi Info**: analysis packages (p15).

## Figures

1. **p7 tree**: root "According to Source"; left Primary Data (Collected first-hand) with three boxes under it (Observation with a doctor-and-patient icon, bullets Direct observation, Use of checklists; Interviewing with two people at a table, bullets Structured, Semi-structured, Unstructured; Questionnaire with a clipboard, bullets Self-administered, Interviewer-administered); right Secondary Data (Already existing data) -> Documents box with six bullets. Student highlighting and red underlines are not source.
2. **p8 table**: header Methods | Tools, four rows with icons (documents sheet, eye + clipboard + pen, calendar + microphone + phone, clipboard with boxes). Arabic handwriting at the bottom right ("structured", "semi-structured") is a student note: not source.
3. **p9**: five coloured columns with numbered circles, a header, an icon (magnifier on a page, gear on a page, database with check, bars with magnifier, database with check) and four/three/three/four bullets.
4. **p10**: four columns (Assign Codes, Create a Codebook, Apply the Codes, Check and Validate), with small example tables: Gender (Male 1, Female 2); Marital status (Single 1, Married 2, Divorced 3, Widowed 4, Missing 9); Coded data (ID 1-5, Gender 1, 2, 1, 2, 1; Marital status 2, 1, 3, 2, 9). Red circles are the student's.
5. **p15**: six cards SPSS, Stata, Minitab, SAS, Epi Info, Other tools, each with a logo and a one-line use. Logos are not drawn (real brands): draw plain flat name plaques in the lesson's colours.

## Numbers

All computed in code (python) from the on-screen example rows.
- Cleaning demo (page-local table, 8 raw rows, columns id, age, sex, weight kg): (1, 34, F, 62), (2, 51, M, 78), (3, blank, F, 55), (4, 29, M, 81), (5, 240, F, 59), (6, 45, male, 70), (7, 38, F, 154), (2, 51, M, 78 duplicate).
- Errors: 1 missing age (row 3), 1 out-of-range age (row 5, 240, meant 24), 1 inconsistent label ("male" vs "M", row 6), 1 unit error (154 is lb; 154 / 2.2046 = 69.9 kg, "about seventy"), 1 duplicate (row 2 twice). Five errors, one per bullet type.
- Mean age raw: 7 values present (34, 51, 29, 240, 45, 38, 51) sum 488, mean 69.71 (shown 69.7). Mean age cleaned: 6 values (34, 51, 29, 24, 45, 38; missing and duplicate out) sum 221, mean 36.83 (shown 36.8). Narration: "nearly seventy" and "under thirty-seven".
- Mean weight raw 79.6 kg (8 rows), cleaned 67.8 kg (7 rows) (screen only, optional).
- Cleaned table has 7 rows (duplicate removed), 6 ages (one missing kept as blank, not imputed).
- p10 coded table: gender codes 1, 2, 1, 2, 1 -> 3 males (code 1), 2 females; marital status codes 2, 1, 3, 2, 9 -> one missing (patient 5).
- 5 cleaning steps; 4 coding steps; 3 primary methods; 6 secondary document types; 4 collection methods; 6 analysis tool cards (five packages + other).

## Questions

No question slides in this lecture's range (the review questions on slides 16-17 belong to lesson 3). Practice is written here from the slides' lists.

## Possible problems

- **Slide 10's text layer is stale** (tools for analysis text; picture is Coding). Note for the coordinator; taught by picture.
- **Slide 7 text layer says "Stat"**: the picture (slide 15) says Stata. Taught as Stata.
- **Unstructured vs open-ended**: slide 7 calls the interview/questionnaire type "unstructured"; slide 8 says "open-ended" for questionnaires. Loose naming; voice says "open-ended" once as the slide does, lesson 3 owns the types.
- **Questionnaire listed twice**: it is a primary method (p7) and also a tool of interviewing (p8). Both true; the voice reads p8 as written.
- **Observation is "primary" with tools like scales and microscope**: measuring is observing here. Fine.
- **Disease registries appear as a secondary source here and as a source in lesson one** (notification of diseases / registries). Consistent.
- **"Standardize formats (e.g. dates, units)" vs ensure consistency**: steps 2 and 3 overlap (the slide's own). Kept as printed; the demo shows the unit fix in step 2 and the "same everywhere" rule in step 3.
- **"Validate: compare with original data or external sources"**: fine.
- **Missing-value codes 9 / 99**: must lie outside valid values; the slide doesn't say why. Optional note on screen: "outside the real range" (not voiced).
- **Imputation** only named; not taught beyond "fill in an estimate".

## Errata

1. Slide 10 picture vs text layer: taught the picture; slide 15's tools card taught here (lesson 3 doesn't list it). Said in notes only.
2. "Stat" -> Stata (slide 15 shows it).
3. Student's highlighter, red underlines and circles, Arabic handwriting (p8): ignored.
4. Logos on p15 (SPSS, Stata, SAS, Epi Info): not copied; name plaques only.
5. "Unstructured" vs "open-ended": voice uses "open-ended" for the slide 8 questionnaire line; screen shows both words exactly as on each slide.
6. Nothing else is wrong. The lecture's lists are taught as printed.

## Plan

Taught, in order: (1) backdrop clinic filing cabinet and a clipboard, camera pushes to the chapter-2 pipeline (sources, collection, cleaning, analysis, information, decisions) with collection, cleaning and analysis lit; (2) source tree: primary (observation, interviewing, questionnaire) vs secondary (documents, six types), the "did you gather it yourself?" test; (3) method-and-tool table, four rows; quick check q1 (secondary); (4) cleaning: eight messy rows, five steps, each fixing the table in front of the reader, with the mean age jumping 69.7 -> 36.8; q2 (age 240 -> check for errors); (5) coding: four steps with the gender and marital codebook, the five-row coded table; (6) six analysis tool plaques; (7) wrap on the pipeline with the three stages filled; 7 practice questions.
Added for length: the messy-table demo with computed means, the coded table, the primary/secondary test. Dropped (neighbours cover): questionnaire types and construction (lesson 3), the seven sources (lesson 1), descriptive vs inferential (chapter 1).
Opening backdrop and camera: wide clinic filing cabinet with a clipboard, push to the pipeline strip (the thread), then into each stage panel as taught; back out for the wrap.
Thread (chapter 2, the data pipeline): opens with sources, collection, cleaning, analysis, information, decisions as six boxes joined by arrows; collection, cleaning and analysis lit, the rest at 25 %; each stage fills (checkmark) as taught; the wrap shows all six filled in the order taught.
Pacing: 337 s of voice measured (11 clips: 8 narrated beats plus q1, q2, final1, finish; 313 s of teaching beats) plus 2 checks and 7 practice questions.
Order: intro, source, method, q1, clean, q2, code, tools, wrap, final1, finish.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (28 s) | Backdrop: flat filing cabinet with open drawer, a clipboard with tick lines; title card top right. | `desk`: cabinet and clipboard slide in, clipboard bobs once. `pipe`: camera pushes to the pipeline strip, six boxes (Sources, Collection, Cleaning, Analysis, Information, Decisions) draw on left to right, all dimmed. `lit`: Collection, Cleaning, Analysis light with a pulse, the others stay at 25 %. | cabinet, strip, lit boxes | pipeline strip (kit); cabinet backdrop (page-local) |
| `source` (36 s) | Stage: tree. Root "Data by source". Left Primary (cream person tokens icon, "first-hand"); right Secondary (stack of documents, "already existing"). | `split`: root and the two branches draw. `prim`: Primary box lights; three chips drop under it (Observation, Interviewing, Questionnaire) one per word said. `sec`: Secondary box lights; six document chips fly in, in the order said (government publications, research articles, disease registries, census data, hospital and health service records, patients' medical records). `rule`: a question tag "gathered it yourself?" pulses; a yes arrow to Primary, a no arrow to Secondary. | the two branches, then the tag | source tree (page-local, may use kit chips) |
| `method` (38 s) | Stage: two-column table Methods | Tools, four rows, each with a simple icon (documents, eye, microphone, clipboard). | `table`: header and rows draw on. `docs`: row 1 lights, tools chips slide in (data collection sheets, reports, official publications). `obs`: row 2 lights, chips (checklist, eye, watch, scales, microscope, pen and paper), a small scale icon wobbles. `int`: row 3 lights, chips (schedule, agenda, questionnaire, recorder, telephone and internet surveys). `quest`: row 4 lights, three small chips structured, semi-structured, open-ended with a "lesson three" tag. | the lit row | method-tool table (page-local) |
| `q1` | Side-card quick check over the table frozen after `quest`. | none | card | none |
| `clean` (86 s) | Stage: left a table "raw clinic data", 8 rows by 4 columns (id, age, sex, weight kg), cream text on header panel; right a five-step ladder (circles 1 to 5, dimmed). Under the table, a mean-age readout "mean age". | `raw`: table rows type in one by one; mean readout shows 69.7. `step1`: ladder step 1 lights; five red rings in turn on the problem cells (blank age, 240, "male", 154, duplicate row 2) with tiny tags: missing, out of range, inconsistent, wrong units, duplicate. `step2`: step 2 lights; the cells fix in turn: 240 morphs to 24 (pure function of t), "male" to M, 154 to 69.9, the duplicate row slides out, the blank gets a grey "delete or impute" tag and stays blank. Row count 7. `step3`: step 3 lights; a green bracket around the sex and weight columns "same codes, same units". `step4`: step 4 lights; the mean readout counts down 69.7 to 36.8 over the line (computed), a magnifier on the readout. `step5`: step 5 lights; the table gets a green check frame, three small tags: complete, accurate, consistent; "documented"; the table slides toward an arrow reading "analysis". | the problem cell, then the readout | messy table with cell-level fix animation (page-local); five-step ladder (kit) |
| `q2` | Side-card quick check over the table with the 240 cell ringed. | none | card | none |
| `code` (55 s) | Stage: four panels left to right, dimmed. | `why`: panels draw on; a text word "Male" turns into the number 1. `assign`: panel 1 lights with the gender table (Male 1, Female 2). `book`: panel 2 lights with the marital codebook table (Single 1, Married 2, Divorced 3, Widowed 4, Missing 9); the 9 row pulses amber. `apply`: panel 3 lights with the coded-data table (ID 1 to 5, gender, marital); the 9 in row 5 pulses and a tag "missing" appears. `check`: panel 4 lights; a magnifier sweeps the coded table; a green tick on each valid code, an out-of-range 7 flashes red once and is struck out (demo value, label "not in the codebook"). | the lit panel's table | four-panel steps (page-local, kit ladder reused) |
| `tools` (43 s) | Stage: six plaques in a row, name only (SPSS, Stata, Minitab, SAS, Epi Info, Other tools), each in a series colour; a monitor icon with bars at the top. A strike-through hand-calculation sheet at the left. | `ana`: the hand sheet crosses out, "no more hand-made analysis" caption, the monitor appears, plaques dim. `pk1`..`pk5`: each plaque lights in turn with its one-line use under it. `pk6`: "Other tools" with R, Python, Excel chips. `out`: an arrow from the cleaned table into the monitor, the label "clean in, clean out". | the lit plaque | tool plaques (page-local) |
| `wrap` (27 s) | The pipeline strip from `intro`, now with detail under each of the three middle boxes. | `w1`: Sources feeds Collection; under it a small tree primary/secondary. `w2`: Cleaning shows five ticks. `w3`: a code table icon appears under Cleaning (coding). `w4`: Analysis lights, arrow to Information and Decisions; all boxes filled. | the strip, left to right | strip with details (page-local over the kit strip) |
| `final1` | Practice (SCREEN), 7 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: cabinet (wide), push to the strip, stage per topic, back to the strip for the wrap.

## Questions

Quick checks (side cards):
- `q1` id `c-source`, `choice`: "A researcher studies the hospital's patient records from last year. Is this primary or secondary data?" Right: secondary. Wrong: primary (the data were collected earlier, by others, for other purposes); observation (that is a method of collecting primary data).  Hint: who gathered it?
- `q2` id `c-clean`, `choice`: "One patient's age is 240 years. Which cleaning step spots this?" Options: check for errors; ensure consistency; validate; finalize. Right: check for errors (out-of-range values). Wrong: ensure consistency (same labels and units); validate (compare summaries and original sources); finalize (document changes, prepare for analysis). Note: validating could also catch it; the slide lists "find out-of-range values" under step 1, which is the answer. Hint: out-of-range is on the first step's list.

Practice (`final1`, 7 questions):
1. `p-source` `grid` (Primary / Secondary, `multi: false`): "Primary or secondary?" Rows: questionnaire given to patients (primary), census data (secondary), watching hand-washing with a checklist (primary), disease registry (secondary). Why lines: "first-hand", "already existing", "observation", "document". Picture: the source tree.
2. `p-tool` `choice`: "Which tool belongs to observation?" Options: scales; telephone survey; data collection sheet; recorder. Right: scales. Wrong: telephone survey (interviewing); data collection sheet (using available data); recorder (interviewing). Picture: the method table with row 2 lit.
3. `p-order` `choice`: "Which cleaning step comes first?" Options: check for errors; validate the data; finalize the cleaned data; correct or handle errors. Right: check for errors. Wrong: you must find errors before you correct them; validate and finalize come at the end. Picture: the five-step ladder.
4. `p-step` `grid` (Check / Correct / Validate, `multi: false`): "Which step?" Rows: find a duplicate record (Check), remove the duplicate (Correct), compare with the original data (Validate). Why lines: "look for", "fix it", "compare". Picture: the messy table.
5. `p-mean` `choice`: "In the clinic table, one age was 240 instead of 24. What happened to the mean age?" Options: it was pulled far above the true value; it was unchanged; it was pulled below the true value; it could not be calculated. Right: pulled far above (69.7 vs 36.8, computed). Picture: the mean readout, 69.7 and 36.8.
6. `p-code` `blanks`: "In the coded table, gender code 1 means male. How many of the five patients are male?" Gender codes 1, 2, 1, 2, 1. Answer 3 (computed). Picture: the coded table with gender column lit.
7. `p-pipe` `choice`: "Which stage of the data pipeline comes right after cleaning?" Options: analysis (with software); collection; sources; decisions. Right: analysis. Wrong: collection and sources come before; decisions come last. Picture: the pipeline strip.

Answer key (choice index from 1, to be fixed by the builder after shuffling): q1 secondary, q2 check for errors, p-source P/S/P/S, p-tool scales, p-order check for errors, p-step Check/Correct/Validate, p-mean far above, p-code 3, p-pipe analysis.

## Kit requests

Shared (`stats.js`):
- `pipelineStrip({lit, filled})`: the chapter-2 thread: six rounded boxes Sources, Collection, Cleaning, Analysis, Information, Decisions with arrows; setters `.lit(names)`, `.fill(name, b)`, `.dim(b)`, `.detail(name, node)`; animate a pulse on lit boxes and a check on filled ones.
- `stepLadder({steps, color})`: numbered circles with labels in a row or column, `.light(i)`, `.done(i)`; pure function of the index, used for the five cleaning and four coding steps.
- `dataTable({cols, rows, x, y, cellW})`: a header-plus-rows table of text cells with `.cell(r, c)` access, `.ring(r, c, color)`, `.setText(r, c, text)`, `.rowOut(r, p)` (slide row away), `.hiCol(c)`; every state a pure function of its arguments.
- `chip({text, color})`: rounded label chip with `.at(x, y)` and fly-in `.fly(from, to, p)`.
- `tokens`: person-token and dot helpers (shared by every chapter); not needed beyond that here.
- `valueReadout({label, from, to, digits})`: a big number that counts between two values as a pure function of p.

Page-local: cabinet and clipboard backdrop, source tree, method-tool table (built on `dataTable`), messy-table fix animation, coded-data panels, tool plaques, wrap details.
