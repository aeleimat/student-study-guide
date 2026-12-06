# Chapter 3, lesson 2: Independent, Dependent and Confounding Variables

Source: pages/chapter-03/lesson-02/text.md and page_0006 to page_0014 (slides 6-14). Slides 15 (thank you) and 16 (blank) are not content. All PNGs were opened. Slides 6-14 are pictures with no text layer; slides 6 and 7 carry a student's pink and green highlighter, red underlines (hints only); slide 14 and 12 have red circles on answers (checked below).

## Concepts

1. **Independent variable = predictor / presumed cause**: the factor you change, control, set or choose in an experiment or study (s6). Easy.
2. **Independent: other names predictor, treatment, exposure; values numerical, categorical or both** (s6, s7). Easy.
3. **Independent examples (s6)**: type of drug (new vs standard), exercise program (30 vs 60 minutes/day), teaching method (traditional vs online).
4. **Dependent variable = outcome / effect**: the factor you measure, record or observe; the presumed effect that "depends" on the independent variable (s6). Easy.
5. **Dependent: other names response, target, output; values numerical, categorical or both** (s6, s7).
6. **Dependent examples (s6)**: blood pressure (mmHg), haemoglobin level (g/dL), body weight (kg).
7. **Comparison table (s7)**: role (cause/input vs effect that depends), action (manipulate, set, choose vs measure, record, observe), graph position (horizontal x axis vs vertical y axis), type of data, other names. Single-study example: exercise duration (minutes/day) -> resting heart rate (beats/min).
8. **Confounding variable (s8)**: an extraneous variable that may be distributed unequally in the comparison groups; can potentially influence the results and obscure the true relationship between independent and dependent variable. Medium.
9. **Coffee example (s9, s10)**: coffee drinkers may have more heart disease than non-drinkers; coffee drinkers may smoke more; smoking is the confounder; the extra heart disease may be due to smoking, not coffee. Triangle (s10): independent (exposure) coffee drinking, dashed arrow to dependent (disease) heart disease; confounder smoking with arrows to both.
10. **Obesity example (s11)**: decreased physical activity (exposure) -> high blood pressure / hypertension (disease); confounder body mass index (obesity), related to both.
11. **Review MCQs (s12-14)**: six questions, see Questions.

## Vocabulary

Independent variable (predictor, cause, treatment, exposure); dependent variable (outcome, effect, response, target, output); confounding variable (confounder); extraneous variable; comparison groups; exposure; association; hypothesis; manipulate; x axis (horizontal), y axis (vertical); hypertension; body mass index (BMI).

## Figures

- **s6** two-column card: blue Independent (Predictor/Cause) and orange Dependent (Outcome/Effect), rows Definition, What you do, Values, Other names, Example (pill, dumbbell, group of people; clipboard, blood drop, scale).
- **s7** table, features by row; bottom: runner -> grey arrow -> heart with pulse line.
- **s8** text only (definition). **s9** text only (example). **s10, s11** triangle figures: two boxes on top (blue independent/exposure left, green dependent/disease right, dashed arrow between), confounder box underneath centre (purple) with two solid arrows going up to the two boxes; caption sentence beneath. s10: cup of coffee, heart, cigarette. s11: person on sofa with TV, blood-pressure cuff reading 140/90, a round person (obesity). We draw these as flat icons and faceless tokens (no realistic person).

## Numbers

Slides give none to compute except 140/90 (blood-pressure reading on s11, a decoration). Computed illustration (ours, labelled "made-up numbers" on screen and in voice), script run in scratchpad, asserted:
- 100 coffee drinkers, 100 non-drinkers. Smokers: 60 among drinkers, 20 among non-drinkers. Risk of heart disease: 20 % in smokers, 5 % in non-smokers, whatever they drink.
- Cases among drinkers: 60 x 0.20 + 40 x 0.05 = 12 + 2 = **14** (14 %). Among non-drinkers: 20 x 0.20 + 80 x 0.05 = 4 + 4 = **8** (8 %). Ratio 1.75 (almost double).
- Within smokers: drinkers 12/60 = 20 %, non-drinkers 4/20 = 20 %. Within non-smokers: drinkers 2/40 = 5 %, non-drinkers 4/80 = 5 %. So the gap vanishes once smoking is held fixed.
Picture worker: compute these from the arrays in code, do not type them.

## Questions

Slide questions (key checked by us):
- Q1 (s12) categorical variable? Age / annual income / GPA / **social class** (circled D). Correct (ordinal categorical). Lesson 1's content; used as one practice recap.
- Q2 (s12) the variable manipulated by the researcher? **Independent** (circled B). Correct.
- Q3 (s13) continuous quantitative: **height** (B). Correct (number of students is discrete, grade on a test is a score; gender categorical). Recap question.
- Q4 (s13) describes a confounding variable? D: "a variable that affects the outcome as well as, or instead of, the independent variable" (no circle on the PNG, key D by elimination). See Possible problems.
- Q5 (s14) ordinal categorical: **severity of anaemia: mild, moderate, severe** (circled C). Correct.
- Q6 (s14) age associated with both smoking habits and lung cancer risk: **confounding variable** (circled B). Correct.

Quick checks (side cards):
- `q1` id `c-axis`, `choice`: "In a study of exercise duration and resting heart rate, which variable goes on the horizontal axis?" Options: Exercise duration (right); Resting heart rate (that is the outcome, on the y axis); Both; Neither. Hint: which one depends on which?
- `q2` id `c-age`, `choice`: "Age is associated with both smoking habits and lung cancer risk. In a study of smoking and lung cancer, age is the:" Options: Confounding variable (right); Dependent variable (lung cancer is); Independent variable (smoking is); Outcome variable (lung cancer is). Picture: triangle with smoking and lung cancer, age underneath.

Practice (`final1`, 8 questions, a picture each):
1. `p-ind` `choice` (slide Q2): "The variable that is manipulated or changed by the researcher is called the:" Dependent / **Independent** / Confounding / Outcome. Why wrong: dependent is measured; confounding is not set by the researcher; outcome is the dependent variable. Picture: dial being turned on the left box.
2. `p-roles` `grid` (Independent / Dependent, `multi:false`), "Pick the role." Rows: "type of drug" (Independent), "blood pressure" (Dependent), "minutes of exercise per day" (Independent), "resting heart rate" (Dependent). Why: "you choose it", "you measure it". Picture: two boxes with arrow.
3. `p-axis` `choice`: "On a graph, the dependent variable goes on the:" Vertical y axis (right) / Horizontal x axis / Either / Neither. Picture: blank axes.
4. `p-conf` `choice` (slide Q4, reworded): "Which describes a confounding variable?" Right: "A variable related to both the exposure and the outcome, which can obscure their true relationship." Wrong: "A variable the researcher sets" (independent); "A variable measured with an unreliable scale" (measurement error); "A variable made only of categories" (not about its role). Picture: triangle.
5. `p-age` `choice` (slide Q6): as `q2` wording with four options; right: Confounding variable. To avoid repeating `q2`, reword: "A researcher studies smoking and lung cancer. Age is linked to both smoking habits and lung cancer risk. In this study, age is a:" Distinct enough; picture: tokens of two ages with different smoker shares.
6. `p-tri` `grid` (Independent / Dependent / Confounder, `multi:false`; three columns, 3 rows, short): "Coffee and heart disease." Rows: coffee drinking (Independent), heart disease (Dependent), smoking (Confounder). Why: "the exposure", "the outcome", "linked to both". Picture: the triangle. Measure the three-column grid at 1440 x 900.
7. `p-bmi` `choice`: "Less physical activity is linked to high blood pressure, and obesity is linked to both. What is obesity (body mass index) here?" Confounder (right) / Independent variable (that is physical activity) / Dependent variable (that is blood pressure) / Outcome (blood pressure is). Picture: sofa, cuff, BMI badge.
8. `p-cont` `choice` (slide Q3, recap): "Which is a continuous quantitative variable?" Height (right) / Number of students in a class (counted, discrete) / Grade on a test (a score) / Gender (categorical). Hmm: "Grade on a test" is arguable; why line: "a score, not measured on a continuum". Picture: the variable tree with continuous lit.
(Slide Q1 and Q5 are lesson 1's; not used, to stay in lane. Q3 stays as a short recap bridge.)

Answer key (builder shuffles): c-axis exercise duration; c-age confounding; p-ind independent; p-roles I/D/I/D; p-axis vertical; p-conf related to both; p-age confounding; p-tri I/D/C; p-bmi confounder; p-cont height.

## Possible problems

- **Q4's option D** says a confounder "affects the outcome ... as well as, or instead of, the independent variable". It omits the key condition that the confounder is linked to the exposure (the slide's own s10 caption does say "related to both"). Loose. Kept as the slide's key but reworded in practice (item 4).
- **s6/s7 "cause"**: "independent = cause" is a presumption; in observational studies (coffee) it is an exposure, not an assigned treatment. Loose, handled by voice.
- **"Distributed unequally in the comparison groups" (s8)** is the lecture's definition; a confounder must also affect the outcome and not lie on the causal path (chapter 12). Not mentioned fully here.
- **s11 "Obesity" under "Body mass index"**: BMI is quantitative, obesity a category; we use "obesity (a higher body mass index)" as the slide does.
- **s6 "Teaching method" and s7's "dependent: numerical, categorical, or both"** fine.
- **Q3 option C "Grade on a test"** is a score, usually treated as discrete or interval; the key is height. Fine, why line says "a score".
- **Q4 has no circle** on the slide (page 13 text only); key D from the content.
- Handwriting on s6, s7, s14 is not source.

## Errata

1. Q4 option D: kept as one practice question reworded (practice 4) so it states the link to both exposure and outcome; the slide's wording is not shown.
2. "Cause": voice says "the presumed cause" and "exposure" for observational studies.
3. Confounder definition: taught as the lecture's, then a plain-words sentence adds "that something else also affects the outcome"; triangle rule "related to the exposure and also affects the outcome". The causal-chain condition is left for chapter 12.
4. Coffee example: the slide's logic taught as printed; the made-up numbers (labelled) show why, they are not in the lecture.
5. Q1 and Q5 left to lesson 1; Q3 used as a recap.
6. Lecture's two terms for the same thing (outcome / response / output / target; predictor / treatment / exposure) are all said.

## Plan

Taught, in order: (1) hospital ward backdrop, a doctor's question, two jobs plus the troublemaker; (2) independent variable (predictor, cause, set or choose; drug, exercise, teaching method; names; values); (3) dependent (outcome; measure; BP, Hb, weight; names); (4) the pair on the exercise to heart rate study, x and y axes, "which depends on which?"; quick check q1; (5) confounder definition (slide 8) in plain words; (6) coffee example with made-up numbers: dots/tokens 100 + 100, smokers, bars 14 vs 8 and the equal bars once split by smoking; (7) the triangle of s10 built piece by piece; (8) obesity example (s11); quick check q2; (9) wrap on the chapter-3 triangle, "could a third variable be behind both?"; 8 practice questions.
Added for length: the ward framing, the graph axes, the made-up-numbers stratification (the clearest way to see confounding), the second triangle. Dropped (neighbours cover): control methods (restriction, matching, stratification, chapter 12 lesson two); the variable types (lesson 1) except as a recap.
Pacing: 269 s of narrated beats (nine beats) + checks (7.4, 9.8) + final1 5.9 + finish 3.9 = 296 s of voice, plus 2 checks and 8 practice questions. Order: intro, ind, dep, axis, q1, conf, coffee, tri, bmi, q2, wrap, final1, finish.
Thread (chapter 3, the variable tree): opens on the variable tree with its branches dimmed (small, top-left), then the stage swaps to the study triangle, which the tree "grows into" (tree shrinks to a corner badge). The wrap shows the triangle and the tree side by side. Colours: independent indigo, dependent pink, confounder amber.

## Beats

| Beat | Picture and action | Marks and action | Eye | New elements |
|---|---|---|---|---|
| `intro` (28 s) | Hospital ward backdrop: two beds, a thermometer chart on the wall, a clinic cuff on a stand. Variable tree small in the corner, dimmed. | `ward`: ward slides in, a question mark above it. `roles`: three role badges appear one by one: indigo "cause", pink "effect", amber "troublemaker". `tri`: the three badges move into triangle positions, empty boxes outlined (the picture the lesson ends with). | badges | ward backdrop (page-local), triangle skeleton |
| `ind` (36 s) | Left half: indigo box "Independent variable (predictor, cause)". | `drug`: box draws, label "you change, set or choose it", a dial/knob icon turns. `ex`: three example chips drop in one by one: pill "new vs standard drug", dumbbell "30 vs 60 min/day", classroom board "traditional vs online" (flat icons). `names`: three name chips (predictor, treatment, exposure) pulse in order. `vals`: two small badges "number" and "category". | box, then each chip | icon chips (kit `varChip`) |
| `dep` (24 s) | Right half: pink box "Dependent variable (outcome, effect)", the indigo box stays at 40 %. | `dep`: box draws, a gauge/needle shows "you measure it". `ex`: three chips: cuff "blood pressure, mmHg", drop "haemoglobin, g/dL", scale "body weight, kg". `names`: response, target, output chips. `vals`: number and category badges. | box, chips | same chips |
| `axis` (28 s) | Stage: both boxes at left, an arrow from indigo to pink labelled "exercise minutes/day" and "resting heart rate, beats/min" with a runner token and a heart pulse. | `pair`: arrow draws indigo to pink, labels on. `graph`: a scatter-axes frame appears right; indigo label slides onto the x axis, pink onto the y axis; five scatter points (computed, mild downward trend) pop in. `tip`: the text "which depends on which?" with an arrow from heart rate back to exercise, crossed out. | arrow, axes | axes frame (kit `axes`), runner token |
| `q1` | Side-card check over the axes frame frozen after `graph`. | none | card | none |
| `conf` (25 s) | Stage clears; the study triangle skeleton with the two boxes top and an empty amber box below. Two groups of 8 tokens each, left "group A", right "group B", drawn above. | `trouble`: the amber box and a question mark appear. `obscure`: a haze veils the dashed arrow between the boxes ("true relationship"). `plain`: the two groups gain amber badges on 6 vs 2 tokens ("something else differs"). | haze, badges | token groups (kit `tokens`) |
| `coffee` (53 s) | Two grids of 100 tokens each (coffee drinkers left, non-drinkers right), a cup icon on the left grid. | `hyp`: grids appear. `smoke`: 60 tokens of the left grid and 20 of the right grid turn amber with a cigarette tick; label "smoking is a confounding variable". `nums`: risk rule chips "smokers 20 %", "non-smokers 5 %" (computed from the data); tokens with heart disease flash as pink rings (14 left, 8 right: chosen by an index rule, deterministic). `risk`: two bars rise: 14 % and 8 %, with "almost double". `strat`: bars split into smokers (20 % and 20 %) and non-smokers (5 % and 5 %): four bars, equal in pairs, the gap closes; caption "made-up numbers". | the amber tokens, then the bars | token grid, bar pair (kit `barPair`) |
| `tri` (25 s) | The triangle of s10 with icons: cup in the indigo box ("Independent variable, exposure"), heart in the pink box ("Dependent variable, disease"), cigarette in the amber box. | `box`: the two boxes draw. `dash`: dashed arrow draws left to right with label "association we think we see". `conf`: amber box draws underneath, two solid arrows go up to both boxes. `rule`: both arrows pulse and the words "related to both" appear. | each arrow | triangle (kit `studyTriangle`) |
| `bmi` (25 s) | Same triangle re-labelled: sofa and TV icon (token on a sofa) / hypertension cuff reading / BMI badge with "obesity". | `sofa`: left and right box swap their icons and labels (fade out then in). `ob`: amber box shows a round token and "BMI"; arrows pulse. `note`: a small bar "some of the link may belong to body weight". | amber box | icon swap on the triangle |
| `q2` | Side-card quick check over the triangle for smoking and lung cancer, age underneath. | none | card | none |
| `wrap` (25 s) | The triangle again, left, with the variable tree at right (lesson one's thread), all lit. | `w1`: indigo box pulses, "x axis" tag. `w2`: pink box pulses, "y axis" tag. `w3`: amber box and arrows pulse. `w4`: a question mark floats above the triangle, "a third variable behind both?". | the three boxes in turn | tree and triangle together |
| `final1` | Practice (SCREEN), 8 questions, a picture each. | none | card | see Questions |
| `finish` | Score card. | none | score | none |

Camera: ward (wide), push to the triangle skeleton, push into the boxes for the definitions, pull out to the axes, back to the triangle for confounding and examples; wrap at medium.

## Storyboard

1. `intro` end: dimmed variable tree top-left, the ward behind, a three-badge row turning into a triangle outline in the centre.
2. `ind`: big indigo box left with a knob and three chips below; nothing else lit.
3. `axis`: left a sketch arrow from a runner token to a heart; right a framed scatter with the indigo label under the x axis and pink beside the y axis.
4. `coffee` (`risk`): two grids of tokens (amber = smokers); under each a bar, 14 vs 8, a "x1.75" tag; after `strat` four bars equal in pairs, amber and cream.
5. `tri`: indigo box (cup) top-left, pink box (heart) top-right, amber box (cigarette) bottom centre, a dashed arrow across the top, two solid arrows going up from amber.
6. `wrap`: triangle with a floating question mark and the tree small beside it.

## Kit requests

Shared (`stats.js`):
- `studyTriangle({x,y,w,h})`: independent box (indigo, left), dependent box (pink, right), confounder box (amber, bottom centre), dashed association arrow, two solid arrows from the confounder up to both; setters `.label(box, title, sub)`, `.icon(box, name)`, `.show(part, p)` for parts boxes/dash/conf/rule, `.pulse(part)`, all pure functions of t; text swaps fade one fully out before the other shows.
- `varChip({text, color, icon})`: rounded chip with a flat icon (pill, dumbbell, board, cuff, drop, scale, cup, heart, cigarette, sofa, runner).
- `personToken({x,y,color,ring})`: faceless token; `tokenGrid({n, cols, color})` with `.mark(indexFn, color)` and `.ringSet(indexFn)`.
- `axes({x,y,w,h,xLabel,yLabel})` with `.points(arr, p)` and `.label(axis, text, p)`.
- `barPair` / `bars({values, colors, labels, max})` with `.set(values, p)` and `.split(groups, p)`.
- `variableTree` (the chapter 3 thread, from lesson one): `.dim(b)`, `.lit(branch)`, small-corner mode.
- `wardBackdrop` (beds, wall thermometer chart, cuff stand): or page-local if not shared.

Page-local: the knob/dial, the made-up-numbers rule chips, the pulse of the three badges, the question mark on the wrap.
