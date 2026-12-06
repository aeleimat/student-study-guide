// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
// A sketch may add one looping motion after it is drawn: give an element a class that lib/units.css animates (swap-a,
// hop, orbit, ride, spin, tilt, breathe, ...), or add your own .seen .unit-art .NAME rule and keyframes in a <style> in index.html.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };
  // A faceless person token: a head and shoulders.
  const person = (x, y, cls = '') => C(x, y, 7, cls) + P(`M${x - 11} ${y + 24}C${x - 11} ${y + 11} ${x + 11} ${y + 11} ${x + 11} ${y + 24}`, cls);
  // Axes with the origin at (x, y), w wide and h tall.
  const axes = (x, y, w, h) => P(`M${x} ${y - h}V${y}H${x + w}`, 'a');

  window.UNIT_ART = [
    // Chapter 1 (Introduction to Medical Statistics): a row of patients whose charts become a small bar chart.
    reset(person(250, 60) + person(286, 60, 'a') + person(322, 60) + P('M346 84H380', 'a') + P('M372 78L382 84L372 90', 'a') +
      axes(400, 140, 170, 100) + P('M420 140V100') + P('M450 140V70') + P('M480 140V110') + P('M510 140V86') + P('M540 140V120') +
      Tx(485, 164, 'people → numbers', 13, 'faint', 'middle')),
    // Chapter 2 (Data and Data Collection): a clipboard questionnaire with ticked boxes, then a filing drawer.
    reset(P('M240 40H330V150H240Z', 'a') + P('M268 34H302V46H268Z', 'a') +
      P('M252 70H264V82H252Z') + P('M254 76L258 80L264 70') + P('M272 76H318', 'faint') +
      P('M252 98H264V110H252Z') + P('M272 104H318', 'faint') +
      P('M252 126H264V138H252Z') + P('M254 132L258 136L264 126') + P('M272 132H318', 'faint') +
      P('M350 95H390', 'a') + P('M382 89L392 95L382 101', 'a') +
      P('M410 50H560V150H410Z') + P('M410 100H560', 'a') + P('M470 72H500M470 122H500') +
      Tx(485, 172, 'collect · clean · analyse', 13, 'faint', 'middle')),
    // Chapter 3 (Types of Variables): a branching tree: variable → qualitative / quantitative → discrete / continuous.
    reset(Tx(410, 34, 'variable', 15, 'a', 'middle') + P('M410 42V56') + P('M320 56H500') + P('M320 56V70') + P('M500 56V70') +
      Tx(320, 88, 'qualitative', 14, '', 'middle') + Tx(500, 88, 'quantitative', 14, '', 'middle') +
      P('M500 96V108') + P('M450 108H550') + P('M450 108V120') + P('M550 108V120') +
      Tx(450, 138, 'discrete', 13, 'faint', 'middle') + Tx(550, 138, 'continuous', 13, 'faint', 'middle') +
      Tx(320, 116, 'nominal · ordinal', 13, 'faint', 'middle')),
    // Chapter 4 (Population and Sampling): a big ring of dots (the population) and a small ring of a few picked out.
    reset((() => {
      let s = C(330, 90, 66, 'a');
      const pts = [[300, 60], [330, 52], [362, 64], [290, 92], [322, 86], [356, 96], [304, 122], [338, 120], [372, 116], [346, 72]];
      pts.forEach(([x, y], i) => { s += C(x, y, 4, i % 3 === 0 ? '' : 'a'); });
      s += P('M404 90H450', 'a') + P('M442 84L452 90L442 96', 'a') + C(510, 90, 34);
      s += C(498, 80, 4) + C(522, 84, 4) + C(504, 104, 4) + C(526, 102, 4);
      s += Tx(330, 172, 'population', 13, 'faint', 'middle') + Tx(510, 172, 'sample', 13, 'faint', 'middle');
      return s;
    })()),
    // Chapter 5 (Measures of Central Tendency): a skewed curve with mode, median and mean marked from the peak rightwards.
    reset(P('M230 140H580', 'a') + P('M240 140C290 140 300 40 340 40C390 40 440 120 570 136') +
      P('M340 40V140', 'faint') + Tx(340, 160, 'mode', 13, 'faint', 'middle') +
      P('M372 52V140', 'faint') + Tx(380, 30, 'median', 13, 'faint', 'middle') +
      P('M404 74V140', 'faint') + Tx(428, 160, 'mean', 13, 'faint', 'middle')),
    // Chapter 6 (Measures of Dispersion): two dot strips with the same centre, one narrow and one wide, with range brackets.
    reset((() => {
      let s = P('M240 70H580', 'faint') + P('M240 130H580', 'faint');
      [380, 396, 410, 424, 440].forEach(x => { s += C(x, 70, 6); });
      [270, 330, 410, 490, 550].forEach(x => { s += C(x, 130, 6, 'a'); });
      s += P('M380 48V40H440V48', 'a') + P('M270 152V160H550V152');
      s += P('M410 30V170', 'faint');
      s += Tx(588, 74, 'small spread', 13, 'faint', 'end') + Tx(588, 112, 'large spread', 13, 'faint', 'end');
      return s;
    })()),
    // Chapter 7 (Measures of Location): a box plot over a number line: whiskers, box (Q1–Q3) and median line.
    reset(P('M240 140H580', 'a') + P('M270 90H350') + P('M350 60H470V120H350Z') + P('M400 60V120') + P('M470 90H560') +
      P('M270 80V100') + P('M560 80V100') +
      Tx(350, 48, 'Q1', 13, 'faint', 'middle') + Tx(400, 48, 'Q2', 13, 'faint', 'middle') + Tx(470, 48, 'Q3', 13, 'faint', 'middle') +
      Tx(410, 164, 'IQR = Q3 − Q1', 13, 'faint', 'middle')),
    // Chapter 8 (Data Summarization Using Tables): a frequency table with tally marks and counts.
    reset(P('M250 34H560V150H250Z', 'a') + P('M250 62H560', 'a') + P('M360 34V150', 'faint') + P('M490 34V150', 'faint') +
      Tx(305, 54, 'class', 14, 'faint', 'middle') + Tx(425, 54, 'tally', 14, 'faint', 'middle') + Tx(525, 54, 'f', 14, 'faint', 'middle') +
      P('M392 74V96M402 74V96M412 74V96M422 74V96M386 92L428 78') + Tx(525, 92, '5', 16, '', 'middle') +
      P('M392 108V130M402 108V130M412 108V130') + Tx(525, 126, '3', 16, '', 'middle') +
      P('M290 86H320M290 120H320', 'faint')),
    // Chapter 9 (Data Summarization Using Graphs): a pie chart beside a histogram with its frequency polygon.
    reset(C(300, 90, 46, 'a') + P('M300 90V44') + P('M300 90L344 104') + P('M300 90L262 116') +
      axes(390, 146, 190, 110) + P('M405 146V110H435V70H465V54H495V84H525V120H555V146', 'a') +
      P('M420 110L450 70L480 54L510 84L540 120') + C(420, 110, 3) + C(450, 70, 3) + C(480, 54, 3) + C(510, 84, 3) + C(540, 120, 3)),
    // Chapter 10 (Correlation 1): a scatter cloud rising to the right, with a fit line that rocks gently.
    reset((() => {
      let s = axes(380, 156, 200, 136);
      [[396, 140], [410, 128], [424, 134], [438, 116], [452, 112], [466, 100], [480, 104], [494, 86], [508, 82], [522, 70], [536, 60], [550, 52]]
        .forEach(([x, y], i) => { s += C(x, y, 4, i % 2 ? 'a' : ''); });
      s += `<path class="d fit-rock" pathLength="1" style="--k:${k++}" d="M390 146L560 44"/>`;
      s += Tx(300, 70, 'r = +0.9', 16, 'faint', 'middle') + Tx(300, 100, '−1 … 0 … +1', 13, 'faint', 'middle');
      return s;
    })()),
    // Chapter 11 (Correlation 2): an r gauge from −1 to +1, and a curved U cloud that r would miss.
    reset(P('M250 120A70 70 0 0 1 390 120', 'a') + P('M320 120L364 82') + C(320, 120, 4) +
      Tx(250, 140, '−1', 13, 'faint', 'middle') + Tx(320, 44, '0', 13, 'faint', 'middle') + Tx(390, 140, '+1', 13, 'faint', 'middle') +
      (() => { let s = ''; [[440, 50], [460, 84], [480, 110], [500, 122], [520, 122], [540, 108], [560, 84], [578, 52]].forEach(([x, y]) => { s += C(x, y, 4, 'a'); }); return s; })() +
      P('M436 46C470 140 548 140 582 46', 'faint') + Tx(510, 164, 'r ≈ 0, yet related', 13, 'faint', 'middle')),
    // Chapter 12 (Bias and Judgment of Association): a target whose darts cluster off the bullseye (bias), and a
    // small X → Y arrow with Z above it (confounding).
    reset(C(320, 90, 60, 'a') + C(320, 90, 38, 'a') + C(320, 90, 14, 'a') +
      C(352, 62, 4) + C(362, 70, 4) + C(348, 74, 4) + C(358, 56, 4) +
      Tx(320, 172, 'bias: off target', 13, 'faint', 'middle') +
      Tx(450, 130, 'X', 18, '', 'middle') + Tx(560, 130, 'Y', 18, '', 'middle') + P('M466 124H542', 'a') + P('M534 118L544 124L534 130', 'a') +
      Tx(505, 50, 'Z', 18, '', 'middle') + P('M496 58L458 108') + P('M514 58L552 108') +
      Tx(505, 164, 'confounder', 13, 'faint', 'middle')),
  ];
})();
