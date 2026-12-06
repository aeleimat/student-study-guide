# Chapter 4, lesson 4: Stratified, Cluster and Multistage Samples

Source: pages/chapter-04/lesson-04/text.md and page_0019, 0020, 0022, 0023, 0024 (slides 18-24; 25 is THANK YOU, 26 blank). All opened. Slides 19, 20, 22 are figures; 23 and 24 are a two-slide table. Green and yellow highlighter on 19 and 20 is a student's: not source. Stock-style people, houses and the university crest are not used; drawn as flat tokens.

## Concepts

1. **Stratified random sample: used when a character is not equally distributed (non-homogeneous population)** (p18). Stated.
2. **Step 1 divide into strata (homogeneous groups, e.g. males and females, age groups); step 2 simple random sample from each stratum** (p18, p23). Stated.
3. **Within a stratum a simple random or a systematic sample may be used** (p23). Stated.
4. **Slide 19 figure: population N of 24 coloured people -> 4 strata of 6 -> random selection within each stratum (2 per stratum, boxed) -> stratified sample n = 8.** Stated in the picture.
5. **Cluster sample: the sampling unit is a group of individuals (cluster), e.g. city block, family, school class; easier to investigate people in small areas than scattered places** (p20, p24). Stated.
6. **Clusters are selected randomly from all groups of the same type; all members of a selected cluster are included** (p24). Stated. Slide 20 figure: 10 clusters of 8, clusters 2 and 9 circled, shown as "Selected cluster 2/9".
7. **Multistage sample: suited to a wide geographical area; random sample drawn at each successive stage to form the final sample** (p21, p24). Stated.
8. **Two stage example: 1st stage random sample of schools, 2nd stage random sample of children from each selected school** (p21, p24). Stated.
9. **More than two stages: towns, districts, streets, finally houses** (p21). Slide 22 figure: States (1st), Districts (2nd), Villages (3rd), Households (4th), Household members (5th); example B, district 2, village 2, household 5, members 4 and 5.
10. **Choosing a technique from the population's character** (p23-24): homogeneous/uniform + full list -> simple random (random number table or computer); heterogeneous (both sexes, all ages) -> stratified; list with regular interval (every 3rd, 5th, 10th), random start -> systematic; unit is a group (family, school class), all members studied -> cluster; wide area -> multistage.

## Vocabulary

- **Stratum (strata)**: a homogeneous subgroup of a heterogeneous population (p18, p23).
- **Stratified random sample**: divide into strata, then a random sample from each stratum.
- **Homogeneous / heterogeneous (non-homogeneous)**: alike / mixed in the character studied.
- **Cluster**: a group of individuals that is the sampling unit (block, family, class).
- **Cluster sample**: randomly chosen clusters, every member studied.
- **Stage; multistage sample**: successive random draws down levels of units.
- **Sampling unit**: the thing chosen (a person, or a group).
- **Sampling frame**: list of all units (p23).
- **Random number table**: p23.

## Figures

1. **p19 stratified.** Four boxes left to right with arrows: Population (N): ~28 scattered people in four colours (blue, red, green, purple, some dark); Divide into strata: four coloured bands (Stratum 1 blue, 2 red, 3 green, 4 purple) of 6 people each; Random selection within each stratum: same bands, 2 per band boxed in red; Stratified sample (n): 2 of each colour. Not a count to quote (the scatter is uneven); the strata of 6 and the 2 picked per stratum are clear.
2. **p20 cluster.** Ten boxes in two rows of five (Cluster 1-10), each 8 people (4+4); cluster 2 (red) and 9 (amber) circled with red arrows to "Selected cluster 2" and "Selected cluster 9", showing all 8 people (an extra person appears drawn in the selected boxes; ignore, teach 8). Two clusters x 8 = 16.
3. **p22 multistage.** A five-panel chain: States A, B, C?, D map with B boxed; B's districts D1-D4 with D2 boxed; D2's villages V1-V4 with V2 boxed; V2's households H1-H6 with H5 boxed; H5's members M1-M5 (with 4 and 5 chosen, final sample M4, M5). Red dashed zoom lines link the panels. Caption under each: "Randomly select one or more ... (e.g. ...)".
3b. The figure's last stage selects some members (M4 and M5 of five); not all.
4. **p23-24 table.** Two columns, population characteristics | appropriate technique; five rows (simple, stratified, systematic on p23; cluster, multistage on p24).

## Numbers

All computed in Python from the data on screen (kept for the picture worker; the page should compute them in JS from the arrays too).
- Hospital example (own): N = 500: children 100, adults 250, older 150; n = 50 = N/10 -> 10, 25, 15, sum 50. Equal allocation alternative: 2 per stratum (the slide).
- Slide figure: 4 strata x 6 = 24 drawn, 2 picked per stratum -> 8.
- Cluster: 10 clusters x 8 = 80 people; 2 clusters chosen -> 2 x 8 = 16 studied.
- Two-stage school example (own): 30 schools, 6 chosen, 10 children each -> 60 children.
- Multistage chain: 5 stages; final members 4 and 5 = 2 people.

## Questions

Lecture has no question slides; all questions are the worker's own (below under Beats/Questions).

## Possible problems

- p23 "Simple random sample: population should be homogeneous or uniform" is loose: simple random sampling works on any listed population; homogeneity is the lecture's rule of thumb for choosing it over stratified.
- p18 says "Done when ... not equally distributed" (non-homogeneous) and p23 says the strata should be "homogeneous": consistent (mixed population, alike strata); say both clearly.
- p18 says simple random sampling in each stratum; p23 adds systematic. Not an error; teach both.
- p19 draws only 2 per stratum from strata of equal size; real studies often sample in proportion to stratum size. The lecture does not say; added as the hospital example.
- p20 the Selected cluster boxes seem to show nine or ten figures against eight in the cluster (drawing glitch). Teach 8.
- p22 the "one or more" at each stage while the figure selects one; the last stage selects members. Cluster vs multistage last stage: cluster takes all members, multistage's last stage a sample: said in `diff`.
- Cluster sampling's lower precision (design effect) is not in the lecture: one clause, flagged as a note not for the exam.
- Slide 18-24 call clusters "of the same type": clusters of the same kind (all blocks, all classes), unlike strata which are different kinds of people.
- Quota sampling "not used in medicine" is lesson 2's, not here.

## Errata

1. "Population should be homogeneous" for simple random (p23): taught as the lecture's guide ("uniform population with a full list"); no claim that it is required.
2. Added proportional allocation (500 -> 10/25/15) alongside the slide's 2 per stratum; screen labels "equal draw, as the slide" and "one tenth of each".
3. Cluster precision clause kept to one sentence, `cost`; screen caption "more people needed".
4. Drawing glitch on p20: eight per cluster, 16 for two.
5. Multistage final stage: "the last draw forms the final sample" (draws members), matched to slide 22 members 4 and 5.
6. Strata vs clusters: teach the contrast ("all groups, some members" vs "some groups, all members"); not stated outright by the lecture, but follows from p18 and p24.

## Plan

Taught, in order: (1) backdrop, a hospital ward of beds and a clipboard "500 patients, 50 can be examined"; camera pushes into the chapter thread, the population field with the sampling tree, probability branch with simple and systematic marked done and stratified, cluster, multistage unlit; (2) stratified: a mixed field of tokens coloured by age group, divide into three strata bands, draw 2 per stratum, why (a plain draw could miss children), systematic inside a stratum as an aside; (3) the sums: 500 split 100/250/150, one tenth, 10/25/15 = 50; (4) quick check q1; (5) cluster: ten blocks of eight tokens, two chosen at random (2 and 9), all members light up, 16 studied, frame of clusters, precision cost; (6) strata versus clusters side by side; (7) multistage: two-stage schools, 30 -> 6 -> 10 each = 60, then the five-stage chain with the map zoom; (8) quick check q2; (9) the lecture's table walked row by row, five rows each lighting its tree branch; (10) wrap on the sampling tree with all five branches lit; 8 practice questions.
Added for length: the hospital sums, strata vs clusters, the school sums, tree-lighting during the table. Dropped (neighbours cover): simple and systematic details (lesson three), non-probability (lesson two).
Thread (chapter 4): opens on the population field + sampling tree (simple and systematic done), lights stratified, cluster and multistage as each is taught; wrap shows all five probability branches lit and the non-probability branch dimmed.
Pacing: 311 s of voice (12 clips, 10 narrated beats plus q1, q2, final1, finish) plus 2 checks and 8 practice questions.
Order: intro, strat, alloc, q1, cluster, versus, multi, q2, choose, wrap, final1, finish.
Colours: strata in series colours #f3c95c, #5fd3e8, #ff7aa8 (children, adults, older); clusters in the same series, 10 blocks cycling; selected tokens gold #ffd27a with glow; unselected population #4b6180; frame dashed cream.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
| --- | --- | --- | --- | --- |
| `intro` (27 s) | Backdrop: ward with a row of beds, a clipboard card "500 patients / 50 examined". Title card. | `ward`: beds slide in, clipboard appears. `field`: camera pushes to the population field of tokens (faint) with its dashed sampling-frame list. `tree`: the sampling tree appears; probability branch with five leaves, simple and systematic solid, others dimmed; non-probability branch faint. `three`: stratified, cluster, multistage leaves pulse once each in turn. | ward, field, tree | ward backdrop (page-local); field and tree (kit) |
| `strat` (45 s) | The field of 24 tokens, mixed in three colours (children gold, adults cyan, older pink) scattered. | `mixed`: tokens colour in, caption "not equally distributed". `divide`: tokens glide into three labelled bands (strata). `draw`: in each band two tokens are chosen one after the other (frames flash, turn gold with glow), the band counts "2 of 8". `why`: a faded second picture: a plain random draw of 6 that holds no gold child (red cross over the children band); then fades out fully, back to the stratified draw with every band holding gold. `sys`: small caption "or systematic within a stratum" with a mini every-kth stripe on one band. | the bands | strata bands; draw frames |
| `alloc` (31 s) | Table of three strata: stratum, size, share. Bars proportional to size. Sample bar beneath. | `sizes`: rows 100, 250, 150, total 500, "n = 50, one tenth". `tenth`: each row gets its sample count 10, 25, 15 (counts up). `total`: the sample counts sum to 50, "mirrors the population" (two bars, same proportions). `equal`: a small second table "2 + 2 + 2, as on the slide" fades in beside it. | the table | stratum table with sample column |
| `q1` | Side-card quick check over the frozen strata bands (see Questions). | none | card | none |
| `cluster` (44 s) | Ten blocks (houses-shaped plots) of eight tokens in two rows of five; map-like backdrop of city blocks. | `blocks`: tokens group into rectangles labelled Cluster 1-10, a block label "city block, family, class". `easy`: a faint scatter of the same 80 tokens over a wide city outline, with a long red route line; then fades out fully, back to the compact blocks, short route. `ten`: a random draw spins through the ten labels, lands on 2 then 9 (rings). `all`: all 8 tokens in each chosen block turn gold; counter "2 x 8 = 16". `frame`: a short dashed list "clusters 1 to 10" appears beside the blocks. `cost`: caption "more people needed for the same precision". | the two chosen blocks | cluster blocks (kit) |
| `versus` (19 s) | Two panels side by side: left, three strata bands each with some gold; right, ten clusters with two fully gold. | `vs`: panels appear with titles Stratified and Cluster. `st`: left panel pulses: every band touched, a few gold tokens. `cl`: right panel pulses: two blocks all gold. `tip`: lines "all groups, some members" and "some groups, all members" write in under each. | the two panels | none new |
| `multi` (53 s) | Wide map of four regions; below, the stage strip. | `wide`: map appears (four coloured regions, B at the right); label "wide area". `two`: a row of schools (boxes) with 6 gold; then inside each gold school the children token rows with 10 gold each. `sums`: counter 30 -> 6 -> 10 -> 60. `more`: strip "town, district, street, house" arrows draw. `chain`: five panels (States, Districts, Villages, Households, Members) slide in one at a time; red dashed zoom from B to D2 to V2 to H5 to members 4 and 5; at the end 2 tokens gold. `diff`: caption "a random draw at every stage". | the zoom chain | stage chain (kit) |
| `q2` | Side-card quick check over the faded chain. | none | card | none |
| `choose` (39 s) | The lecture's table rebuilt: five rows (Population character | technique), each with a mini picture on the left (uniform field with a list; mixed bands; a long list with every kth marked; ten blocks; a wide map) and the technique chip on the right. Sampling tree at one side. | `table`: header draws. `simple`: row 1 slides in, chip "simple random sample", tree leaf lights. `strat`: row 2, leaf lights. `syst`: row 3. `group`: row 4. `area`: row 5. | the lit row | technique rows (page-local) |
| `wrap` (26 s) | The sampling tree centred, all five probability leaves present, non-probability dimmed. | `w1`: simple and systematic lit, "list of everyone". `w2`: stratified lit with its tiny bands. `w3`: cluster lit with its two blocks. `w4`: multistage lit with the chain. `w5`: all five glow together under the title "known chance, so we can generalize". | the leaves | none |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward (wide), push to the field, hold on strata bands, shift to blocks, split-screen for `versus`, pull to the map, back to the tree.

## Questions

Quick checks (side cards):
- `q1` id `c-strat`, `choice`: "A hospital splits its staff into doctors, nurses and technicians. What does a stratified sample do next?" Right: draws a random sample from each group. Wrong: studies every member of one group (that is a cluster); picks every third name from the whole list (systematic); asks for volunteers (not random).
- `q2` id `c-multi`, `choice`: "A team surveys a whole country: regions at random, then towns, then streets, then houses. Which method?" Right: multistage. Wrong: stratified; systematic; simple random.

Practice (`final1`, 8 questions):
1. `p-def` `choice`: "A population is split into men and women, and a random sample is drawn from each group. Which method?" Right: stratified. Wrong: cluster (that studies whole groups); systematic; multistage. Picture: two bands with two gold each.
2. `p-alloc` `blanks` (numbers): "500 patients: 100 children, 250 adults, 150 older. A sample of 50 is drawn in proportion. How many children, adults, older?" 10, 25, 15 (computed, `50 * s / 500`). Picture: the strata table.
3. `p-why` `choice`: "Why choose a stratified sample over a plain random one?" Right: every group is sure to appear in the sample. Wrong: it needs no sampling frame (it does); it studies everyone (no); it is for a wide area only (that is multistage). Picture: the missed-children draw.
4. `p-cl` `choice`: "In a cluster sample, once a cluster is chosen, who is studied?" Right: every member of it. Wrong: a random few (that is stratified or multistage); one person (no); the first person on the list (no). Picture: two gold blocks.
5. `p-count` `blanks`: "Ten clusters of eight people; two clusters are chosen. How many people are studied?" 16 (computed 2 * 8). Picture: the ten blocks.
6. `p-diff` `grid` (Stratified / Cluster, `multi: false`): "Which method?" Rows: "Some members from every group" (stratified); "Every member of some groups" (cluster); "Groups are age bands" (stratified); "Groups are school classes" (cluster). Why lines: "all groups", "whole group", "alike inside", "natural groups". Picture: two panels.
7. `p-stage` `choice`: "Which is a two stage sample?" Right: choose schools at random, then children inside each chosen school. Wrong: choose every fifth patient (systematic); split by sex then sample (stratified); survey one whole class (cluster). Picture: schools and children rows.
8. `p-pick` `choice`: "The villages are scattered over a whole country. Which technique does the lecture suggest?" Right: multistage random sample. Wrong: simple random sample; systematic random sample; cluster sample with no stages (can't: needs a list of every cluster and travel). Picture: the wide map.
Hint rule: the lecture's table, "wide area -> multistage".

Answer key (indices to be fixed after shuffling): q1 draws from each group, q2 multistage, p-def stratified, p-alloc 10/25/15, p-why every group appears, p-cl every member, p-count 16, p-diff S/C/S/C, p-stage schools then children, p-pick multistage.

## Kit requests

Shared (`stats.js`):
- `populationField({n, groupFn, colors})`: field of faceless person tokens with a dashed sampling-frame list; setters `.group(p)` (tokens glide to coloured bands, pure function of p), `.pick(indices, p)` (gold glow), `.dim(b)`.
- `strataBands({sizes, labels, colors, pick})`: labelled bands of tokens with "k of m" counters; `.pick(p)` flashes frames then turns gold.
- `clusterBlocks({n: 10, size: 8, picked: [2, 9]})`: labelled blocks of tokens; `.pick(p)` rings the chosen, `.fill(p)` turns all their tokens gold.
- `stageChain({stages, picks})`: five-panel multistage chain with red dashed zoom lines; `.stage(k, p)`; each panel flat vector (map regions, villages, houses, members).
- `samplingTree`: chapter 4 thread: probability (simple, systematic, stratified, cluster, multistage) and non-probability (judgement, quota, convenience, snowball) branches; `.leaf(name, state)` with hidden, dim, lit, done.
- `counter({label, value})`: running arithmetic counter ("2 x 8 = 16").
- `drawSpinner({labels, landOn})`: random draw cycling through labels and landing, pure function of p.
- `tokenRow`/`token`: the faceless person token (round head, rounded body) at any size.

Page-local: ward backdrop, stratum size table, technique rows with mini pictures, school rows, side-by-side `versus` layout.
