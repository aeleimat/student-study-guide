'use strict';
// Biostatistics: the book's shared kit. Statistics helpers that compute every number a page shows, the cast (faceless
// person tokens, populations and samples), the chapter threads (statistics map, data pipeline, variable tree and study
// triangle, sampling tree, data-summarisation map, bias tree, graph gallery, levels ladder, tables map), data pieces
// (dot plots, ordered strips, box plots, tables, stacks, bar charts, histograms with polygons, skew curves, pie charts,
// stem-and-leaf, line charts, scatter plots, the r gauge, the bias target) and a few backdrops and icons.
// Loaded after engine.js (and after math.js when a page uses it); it needs nothing else.
//
// Conventions (as Biochemistry's protein.js): every piece is drawn around its own origin with { x, y, s, o } and returns
// its root group with setters. Setters pose everything from their arguments alone: call them every frame from
// prog(k => …) or clockRun(t => …), so play, seek and ?beat=N&t=S draw the same frame. They round their argument (k to
// 1/2000) and draw only from the rounded value; attributes are written only when they change. Setters on one piece
// combine: each stores its own value and redraws the whole piece, so call every setter you use on every frame of the
// beat (not only inside a time window). Most pieces start finished (built, grown, sorted, filled); a page that reveals
// one calls its setter with 0 at once (charts: .grow(0), .drop(0), .fill(0), .draw(0); threads: .build(0)). Overlays
// (median, mean, ranges, counts, labels, ticks, glows) start hidden: call them with 1 to show. The kit never writes a
// piece's root o or s (fade it freely; to pulse() a piece placed with s ≠ 1, wrap it in a G first: the engine's pulse
// ends at s 1). Text never cross-fades on one spot: swaps (.swap, .relabel) fade fully out, then in; counting readouts
// change in place. No filters, blurs or clips. Every statistic on screen is computed by the s-helpers below from the
// data the piece was given (sample SD and variance with n − 1), so the picture, the narration and the answer agree:
// compute narration numbers with the same helpers. Numbers print in the book's style (sFmt: commas, true minus −).
// Colours: SC, one table from style.json's meanings (SC.mode, SC.median, SC.mean, SC.range, SC.dev, SC.quartile,
// SC.outlier, SC.sample, SC.population, SC.series[0..5], SC.nominal … SC.ratio, SC.independent, SC.dependent,
// SC.confounder, SC.positive, SC.negative, SC.none, SC.numeric, SC.tables, SC.graphs, SC.correlation, SC.selection,
// SC.information, SC.confounding …). Internal helpers start with sk (skK skSet skText …), tables with S_ (S_STATSMAP,
// S_BANDS …), statistics helpers with s + a capital (sMean …): lesson pages must not declare sk…, S_… or s[A-Z]… names.
// Engine and math.js names are avoided (no axes, numberLine, chip, tokens, thermometer, balance, dot, arrow, grid).
//
// STATISTICS (pure; xs = an array of numbers)
//   sSum sMean sMedian sMode (→ array of modes; [] = no mode) sMin sMax sRange sSorted sDevs sSS sVar(xs, pop=false)
//   sSD(xs, pop=false) sCV(xs) sCVof(sd, mean) (%) · sQuartiles(xs, 'halves' | 'positions' | 'interp') → {q1, q2, q3, iqr,
//   pos}: halves = slide 7 (median of each half, the middle value left out when n is odd); positions = slide 9
//   ((n+1)/4 and 3(n+1)/4; a whole position is that value, a .5 position averages, any other fraction rounds: 20
//   tumours → 5th and 16th); interp = the same positions interpolated · sAtPosition(sorted, pos) sPercentile(xs, pct,
//   method) sAtOrBelow(xs, v) (%) · sFreq(values, order) → [{value, f, rel %, cum, cumRel %}] · sEdges(start, width, n)
//   sBins(values, edges) (classes [a, b), the last closed) sClassFreq(values, start, width, n, unit=1) → rows with label
//   "20–29" and mid · sFreqMean(xs, fs) (Σfx/Σf) sGroupedMean([[lo, hi] …], fs) (class midpoints) · sPie(values) →
//   [{pct, deg (= pct × 3.6), a0, a1}] · sRanks (ties averaged) sPearson sSpearman sFit → {slope, intercept} sR2
//   sDirection(r) sStrength(r, bands = S_BANDS [.3, .7]) → 'none' | 'weak' | 'moderate' | 'strong' | 'perfect' ·
//   sPofR(r, n) (two-sided p, t with n − 2 df) sTwoSidedT(t, df) sChiSquare(table) → {chi2, df, p, expected}
//   sChi2P sCrossTab(a, b) sNormCdf sNormPdf sLnGamma sBetaInc sGammaP · sRound(v, dp) sFmt(v, dp = null, {commas,
//   plus}) sFmtP(p) ("p = 0.032", "p < 0.001") · sHash(i, k) a deterministic random number in [0, 1)
//
// PIECES (full signatures and setters in the comment above each function; "parent" = the group you passed as p)
//   CAST: personToken(p, {h, color, prop}) .tint .look('faint'|'cream'|'gold'|'red'…) .glow .ring .lift .pt
//     labelChip(p, text, {color, solid}) .lit .dim .dash .tick .cross .strike · readout(p, {label, value, dp, unit}) .set
//     noteCard(p, {title, lines, color, num, icon}) .dim .glow .tick · stepTrack(p, {labels, vertical}) .build .lit .done
//     .focus .pt · frameList(p, {items, cols, title}) .build .mark .scan .pt · cvBadge(p, {sd, mean}) .glow
//     statIcon(p, kind) (≈ 50 kinds) · graphIcon(p, kind) (bar clustered component pie histogram polygon smooth line box
//     stem scatter cartogram table dot exploratory)
//   POPULATIONS (chapter 4): personField(p, {n, layout 'ellipse'|'grid'|'row'|'clusters', bands + groupOf, clusters,
//     core, numbers, label}) .pick .mark .ring .dim .group .counts .blocks .hops .sampleTo .grow .outline .numbers .pt
//     .picked · stageChain(p, {stages}) (multistage) .stage .focus
//   THREADS (all flowDiagram: .build .show .focus .glow (lit) .tick (done) .strike .dash .note .items .states .pt .node)
//     flowDiagram(p, {nodes, edges}) a page's own tree · statsMap (chapter 1) · pipeline (chapter 2) · variableTree
//     (chapter 3; chapter 5's types) · samplingTree (chapter 4) · summaryMap (chapters 5–11) · levelLadder (chapter 5)
//     · tableMap (chapter 8) · graphGallery (chapter 9) · biasTree (chapter 12, association types under it)
//     studyTriangle(p, {labels, links}) (chapter 3 lesson 2, chapter 12 lesson 2, chapter 11 X/Y/Z) .show .glow .cross
//     .relabel .pt
//   NUMBERS ON A LINE: dotPlot(p, {values, min, max, bin}) .drop .tint .outlier .mode .median .mean .tilt .devs
//     .devLabels .squares .range .sd .ranks .move .stats .xOf · orderedStrip(p, {values, look 'card'|'token'|'dot'|'bar',
//     method}) .order .ranks .lit .median .halves .quartiles .iqr .range .groups .ruler .atOrBelow .value .pt .slotX
//     boxPlot(p, {groups, method, fences}) .grow .labels .iqr .outliers .guide .focus .five
//   TABLES: dataTable(p, {cols, rows, total}) .rows .col .hiRow .hiCol .ring .text .swap .strike .rowOut .pt
//     freqTable(p, {values | classes, cols ['f','rel','cum','cumRel']}) (+ .tally) · dotStacks(p, {values, cats |
//     classes}) .drop .counts .bars .chips .lit · numberTiles(p, {values, cols}) .fly .tint .fade .lit .pt
//   CHARTS: barChart(p, {cats, values | series}) .grow .mode (0 simple, 1 clustered, 2 component) .values .legend .lit
//     riskBars(p, {values, labels}) .grow .ratio .value · histogram(p, {values, start, width, widths}) .grow .width
//     .counts .hi .fadeBars .polygon .closing .curve .table · skewCurve(p, {kind 'sym'|'pos'|'neg'}) .draw .fill .lines
//     .sep .quarters .cuts .midHalf .at · pieChart(p, {values, labels}) .fill .pct .legend .angles .lit .ring .reading
//     stemLeaf(p, {values}) .list .drop .sort .shape .row .key .rows · lineChart(p, {labels, series}) .draw .values .hi
//     .legend .pt
//   CORRELATION: scatterPlot(p, {xs, ys, extra}) .show .fit .r .r2 .dim .only .extra .ring .band .swap .residuals .stats
//     .pt · scatterR(p, {n, r}) .r .show .fit .readout .oval .residuals · rGauge(p, {value}) .set .words .verdict .zero
//     .glow · biasTarget(p, {kind 'systematic'|'random'}) .show .centre .mean .bias
//   BACKDROPS: ward(p, {beds, rows}) .fill .light .dim .pt .chart · clinicWall(p, {chart, scale, ruler, cabinet}) .pt ·
//     filingCabinet(p, {drawers}) .open .files · clipboard(p, {rows, title, stamp}) .fill .hiRow .tag .stamp .row ·
//     weighScale(p, {max, unit, baby}) .read · growthChart(p) .curves .band .labels .dot .pctOf
//
// PLAN NAMES → KIT NAMES: see "Kit notes" at the end of books/biostatistics/chapters/BRIEF.md.

/* ---------- colours (style.json "meaning", one table) ---------- */
const SC = {
  // board and ink
  board: '#0f1e33', ink: '#f2efe6', cream: '#f2efe6', dim: '#9fb0c6', faint: '#4b6180', card: '#14233a', cardEdge: '#3a5578',
  header: '#152a45', rule: '#2c4568', good: '#8fd6b0', bad: '#e5533d', glow: '#fff6d8', shadow: '#0a1526',
  // people and samples
  data: '#f2efe6', population: '#4b6180', sample: '#ffd27a', frame: '#f2efe6', flag: '#e5533d',
  series: ['#f3c95c', '#5fd3e8', '#ff7aa8', '#8fd6b0', '#bba8ee', '#f39a2b'],
  // kinds of data and levels of measurement
  qualitative: '#ff8fa3', quantitative: '#79b8f0', nominal: '#ff7aa8', ordinal: '#f4a48c', discrete: '#6c8cff', continuous: '#5fd3e8',
  interval: '#86c9e8', ratio: '#5fd3e8',
  // summaries
  mode: '#f3c95c', median: '#8fd6b0', mean: '#f39a2b', range: '#f07a6a', dev: '#bba8ee', sd: '#bba8ee', cv: '#bba8ee',
  quartile: '#4fa3a5', iqr: '#4fa3a5', ruler: '#f2efe6', outlier: '#e5533d',
  // variables in a study
  independent: '#6c8cff', dependent: '#ff7aa8', confounder: '#f0b45a',
  // correlation and significance
  positive: '#f39a2b', negative: '#6c8cff', none: '#9aa3ad', fit: '#f2efe6', sig: '#8fd6b0', ns: '#9aa3ad',
  // bias
  truth: '#f2efe6', systematic: '#f0b45a', random: '#5fd3e8', selection: '#ff7aa8', information: '#5fd3e8', confounding: '#f0b45a',
  chance: '#9aa3ad', spurious: '#9aa3ad', indirect: '#f0b45a', causal: '#8fd6b0',
  // the summarisation map (chapters 5–11) and the chapter 1 map
  numeric: '#f39a2b', tables: '#5fd3e8', graphs: '#ff7aa8', correlation: '#8fd6b0',
  descriptive: '#7fd1c4', inferential: '#ffd27a', probability: '#ffd27a',
  // things in the backdrops
  wall: '#14253d', wallLow: '#11203a', floor: '#0c1829', wood: '#8a6a4a', metal: '#7d8aa0', sheet: '#e9e4d6', paper: '#f4f0e4',
  bed: '#c9d3e0', blanket: '#5f7fa8', pillow: '#eef1f5', window: '#1e3a5c',
};

/* ---------- statistics (pure helpers, prefix s; pages and narration use these) ---------- */
const sNums = xs => (xs || []).map(Number).filter(v => Number.isFinite(v));
const sSum = xs => sNums(xs).reduce((a, b) => a + b, 0);
const sSorted = xs => sNums(xs).slice().sort((a, b) => a - b);
const sMean = xs => { const v = sNums(xs); return v.length ? sSum(v) / v.length : NaN; };
const sMin = xs => Math.min(...sNums(xs));
const sMax = xs => Math.max(...sNums(xs));
const sRange = xs => sMax(xs) - sMin(xs);
// the median: middle of the ordered values; the average of the two middle ones when n is even
function sMedian(xs) {
  const v = sSorted(xs), n = v.length;
  if (!n) return NaN;
  return n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2;
}
// the modes: every value with the top count (bimodal → two); [] when every value occurs equally often (no mode)
function sMode(xs) {
  const c = new Map();
  for (const x of xs || []) c.set(x, (c.get(x) || 0) + 1);
  const top = Math.max(0, ...c.values());
  const m = [...c.keys()].filter(k => c.get(k) === top);
  if (c.size > 1 && m.length === c.size) return [];
  return m.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : 0));
}
const sDevs = xs => { const m = sMean(xs); return sNums(xs).map(v => v - m); };
const sSS = xs => sDevs(xs).reduce((a, d) => a + d * d, 0);
// variance and SD of a sample divide by n − 1 (pop: true divides by n)
const sVar = (xs, pop = false) => { const n = sNums(xs).length; return n > (pop ? 0 : 1) ? sSS(xs) / (pop ? n : n - 1) : NaN; };
const sSD = (xs, pop = false) => Math.sqrt(sVar(xs, pop));
// coefficient of variation in % (SD ÷ mean × 100); also sCVof(sd, mean)
const sCVof = (sd, mean) => sd / mean * 100;
const sCV = xs => sCVof(sSD(xs), sMean(xs));
// value at a 1-based position in the ordered data, the lecture's way: a whole position is that value, a half position
// averages the two neighbours, any other fraction rounds to the nearest position (5.25 → 5th, 15.75 → 16th)
function sAtPosition(v, pos) {
  const n = v.length, f = pos - Math.floor(pos);
  const at = i => v[Math.max(0, Math.min(n - 1, i - 1))];
  if (Math.abs(f) < 1e-9) return at(Math.round(pos));
  if (Math.abs(f - .5) < 1e-9) return (at(Math.floor(pos)) + at(Math.ceil(pos))) / 2;
  return at(Math.round(pos));
}
// linear interpolation at a 1-based position
function sAtInterp(v, pos) {
  const n = v.length, lo = Math.max(1, Math.min(n, Math.floor(pos))), hi = Math.max(1, Math.min(n, Math.ceil(pos)));
  return v[lo - 1] + (v[hi - 1] - v[lo - 1]) * (pos - Math.floor(pos));
}
// quartiles: method 'halves' (slide 7: the median of each half, the middle value left out when n is odd), 'positions'
// (slide 9: positions (n+1)/4 and 3(n+1)/4, see sAtPosition), 'interp' (the same positions, interpolated).
// → { q1, q2, q3, iqr, method, pos: [p1, p2, p3] } (pos: 1-based positions; for halves the middle of each half)
function sQuartiles(xs, method = 'halves') {
  const v = sSorted(xs), n = v.length, q2 = sMedian(v);
  let q1, q3, p1, p3;
  if (method === 'halves') {
    const h = Math.floor(n / 2), lo = v.slice(0, h), hi = v.slice(n - h);
    q1 = sMedian(lo); q3 = sMedian(hi); p1 = (h + 1) / 2; p3 = n - h + (h + 1) / 2;
  } else {
    p1 = (n + 1) / 4; p3 = 3 * (n + 1) / 4;
    const f = method === 'interp' ? sAtInterp : sAtPosition;
    q1 = f(v, p1); q3 = f(v, p3);
  }
  return { q1, q2, q3, iqr: q3 - q1, method, pos: [p1, (n + 1) / 2, p3] };
}
// the pct-th percentile: position pct/100 × (n + 1), read as sAtPosition ('positions') or interpolated ('interp')
const sPercentile = (xs, pct, method = 'positions') => { const v = sSorted(xs); const pos = pct / 100 * (v.length + 1); return (method === 'interp' ? sAtInterp : sAtPosition)(v, pos); };
// the share (%) of the observations at or below v
const sAtOrBelow = (xs, v) => { const a = sNums(xs); return a.filter(x => x <= v).length / a.length * 100; };
// frequency table rows: [{ value, f, rel (%), cum, cumRel (%) }] in the given order (default: first appearance, or
// ascending for numbers); n = the total
function sFreq(values, order) {
  const c = new Map();
  for (const x of values) c.set(x, (c.get(x) || 0) + 1);
  let keys = order ? order.slice() : [...c.keys()];
  if (!order && keys.every(k => typeof k === 'number')) keys.sort((a, b) => a - b);
  const n = values.length; let cum = 0;
  return keys.map(value => { const f = c.get(value) || 0; cum += f; return { value, f, rel: f / n * 100, cum, cumRel: cum / n * 100 }; });
}
// class edges start, start+width, … (n classes → n + 1 edges)
const sEdges = (start, width, n) => Array.from({ length: n + 1 }, (_, i) => +(start + i * width).toFixed(10));
// counts per class [edge_i, edge_i+1): the last class also takes its upper edge
function sBins(values, edges) {
  const k = edges.length - 1, c = new Array(k).fill(0);
  for (const v of sNums(values)) {
    for (let i = 0; i < k; i++) if (v >= edges[i] && (v < edges[i + 1] || (i === k - 1 && v === edges[k]))) { c[i]++; break; }
  }
  return c;
}
// class-interval frequency rows for whole-number data: labels "20–29" (upper = next start − unit), midpoints
// (lower + upper) / 2 as the lecture writes them; [{ lo, hi, label, mid, f, rel, cum, cumRel }]
function sClassFreq(values, start, width, n, unit = 1) {
  const edges = sEdges(start, width, n), counts = sBins(values, edges), N = sNums(values).length; let cum = 0;
  return counts.map((f, i) => { const lo = edges[i], hi = +(edges[i + 1] - unit).toFixed(10); cum += f; return { lo, hi, label: sFmt(lo) + '–' + sFmt(hi), mid: (lo + hi) / 2, f, rel: f / N * 100, cum, cumRel: cum / N * 100 }; });
}
// mean of a frequency table Σfx / Σf; of grouped data from class midpoints
const sFreqMean = (xs, fs) => xs.reduce((a, x, i) => a + x * fs[i], 0) / fs.reduce((a, b) => a + b, 0);
const sGroupedMean = (classes, fs) => sFreqMean(classes.map(([lo, hi]) => (lo + hi) / 2), fs);
// pie: each value's share and angle (1 % = 3.6°), from 12 o'clock clockwise: [{ pct, deg, a0, a1 }]
function sPie(values) {
  const t = sSum(values); let a = 0;
  return values.map(v => { const pct = v / t * 100, deg = pct * 3.6, r = { pct, deg, a0: a, a1: a + deg }; a += deg; return r; });
}
// ranks with ties averaged (1 = smallest)
function sRanks(xs) {
  const idx = xs.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]), r = new Array(xs.length);
  for (let i = 0; i < idx.length;) { let j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; for (let k = i; k <= j; k++) r[idx[k][1]] = (i + j) / 2 + 1; i = j + 1; }
  return r;
}
// Pearson's r, Spearman's rank r (Pearson on averaged ranks), the least-squares line y = intercept + slope·x, r²
function sPearson(xs, ys) {
  const n = Math.min(xs.length, ys.length), mx = sMean(xs.slice(0, n)), my = sMean(ys.slice(0, n));
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { const dx = xs[i] - mx, dy = ys[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
}
const sSpearman = (xs, ys) => sPearson(sRanks(xs), sRanks(ys));
function sFit(xs, ys) {
  const n = Math.min(xs.length, ys.length), mx = sMean(xs.slice(0, n)), my = sMean(ys.slice(0, n));
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; }
  const slope = sxx ? sxy / sxx : 0;
  return { slope, intercept: my - slope * mx };
}
const sR2 = (xs, ys) => sPearson(xs, ys) ** 2;
// words for r: direction and strength (bands: |r| below .3 weak, below .7 moderate, else strong; 1 perfect; 0 none)
const S_BANDS = [.3, .7];
const sDirection = r => (Math.abs(r) < 1e-9 ? 'none' : r > 0 ? 'positive' : 'negative');
function sStrength(r, bands = S_BANDS) {
  const a = Math.abs(r);
  if (a < 1e-9) return 'none';
  if (a > 1 - 1e-9) return 'perfect';
  return a < bands[0] ? 'weak' : a < bands[1] ? 'moderate' : 'strong';
}
// distributions: ln Γ, regularised incomplete beta and gamma, Student t and chi-square tails
function sLnGamma(z) {
  const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < .5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - sLnGamma(1 - z);
  z -= 1; let x = 0.99999999999980993; for (let i = 0; i < 8; i++) x += g[i] / (z + i + 1);
  const t = z + 7.5; return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(x);
}
function skBetaCF(a, b, x) {
  let c = 1, d = 1 - (a + b) * x / (a + 1); if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m; let aa = m * (b - m) * x / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c;
    aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d;
    const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-12) break;
  }
  return h;
}
function sBetaInc(a, b, x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(sLnGamma(a + b) - sLnGamma(a) - sLnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * skBetaCF(a, b, x) / a : 1 - bt * skBetaCF(b, a, 1 - x) / b;
}
function sGammaP(a, x) {
  if (x <= 0) return 0;
  if (x < a + 1) { let s = 1 / a, d = s; for (let n = 1; n < 500; n++) { d *= x / (a + n); s += d; if (Math.abs(d) < Math.abs(s) * 1e-14) break; } return s * Math.exp(-x + a * Math.log(x) - sLnGamma(a)); }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 500; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-14) break; }
  return 1 - Math.exp(-x + a * Math.log(x) - sLnGamma(a)) * h;
}
// two-sided p of Student's t with df degrees of freedom
const sTwoSidedT = (t, df) => sBetaInc(df / 2, .5, df / (df + t * t));
// p for Pearson's r from n pairs (H0: ρ = 0): t = r √(n − 2) / √(1 − r²), df n − 2, two-sided
function sPofR(r, n) {
  if (n < 3) return 1; if (Math.abs(r) >= 1) return 0;
  return sTwoSidedT(Math.abs(r) * Math.sqrt((n - 2) / (1 - r * r)), n - 2);
}
const sChi2P = (x, df) => 1 - sGammaP(df / 2, x / 2);
// chi-square test of a contingency table (rows of counts) → { chi2, df, p, expected }
function sChiSquare(tab) {
  const R = tab.map(r => sSum(r)), C = tab[0].map((_, j) => sSum(tab.map(r => r[j]))), N = sSum(R);
  const expected = tab.map((r, i) => r.map((_, j) => R[i] * C[j] / N));
  let chi2 = 0; tab.forEach((r, i) => r.forEach((o, j) => { const e = expected[i][j]; chi2 += (o - e) ** 2 / e; }));
  const df = (tab.length - 1) * (tab[0].length - 1);
  return { chi2, df, p: sChi2P(chi2, df), expected };
}
// cross-tabulate two parallel lists → { rows: [[count …] …], aCats, bCats, rowTotals, colTotals, n }
function sCrossTab(a, b, aCats, bCats) {
  aCats = aCats || [...new Set(a)]; bCats = bCats || [...new Set(b)];
  const rows = aCats.map(x => bCats.map(y => a.filter((v, i) => v === x && b[i] === y).length));
  return { rows, aCats, bCats, rowTotals: rows.map(r => sSum(r)), colTotals: bCats.map((_, j) => sSum(rows.map(r => r[j]))), n: a.length };
}
// standard normal cdf and density (for curves and growth-chart percentiles)
const sNormCdf = z => (z >= 0 ? 1 - .5 * sErfc(z / Math.SQRT2) : .5 * sErfc(-z / Math.SQRT2));
function sErfc(x) { const t = 1 / (1 + .5 * x), r = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (.37409196 + t * (.09678418 + t * (-.18628806 + t * (.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-.82215223 + t * .17087277))))))))); return r; }
const sNormPdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
// rounding and the book's number style: thousands with commas (commas: false for years), minus sign − (U+2212);
// dp null → up to 2 decimals, trimmed; plus: true writes + on positives (r = +0.67)
const sRound = (v, dp = 0) => { const f = 10 ** dp; return Math.round((v + Math.sign(v) * 1e-12) * f) / f; };
function sFmt(v, dp = null, { commas = true, plus = false } = {}) {
  if (v === null || v === undefined || Number.isNaN(+v)) return String(v);
  if (typeof v !== 'number') return String(v);
  let s;
  if (dp === null) { s = String(sRound(v, 2)); if (s.includes('e')) s = v.toFixed(2); }
  else s = sRound(v, dp).toFixed(dp);
  let neg = s.startsWith('-'); if (neg) s = s.slice(1);
  if (/^0(\.0*)?$/.test(s)) neg = false;
  if (commas) { const [i, d] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d !== undefined ? '.' + d : ''); }
  return (neg ? '−' : plus && v > 0 ? '+' : '') + s;
}
// a p-value for the screen: "p < 0.001" or "p = 0.032"
const sFmtP = p => (p < .001 ? 'p < 0.001' : 'p = ' + sFmt(p, 3));
// a deterministic pseudo-random number in [0, 1) from integers (layouts, scatter clouds)
const sHash = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 17.3) * 43758.5453; return v - Math.floor(v); };

/* ---------- drawing helpers (prefix sk; tables S_) ---------- */
const skClamp = v => Math.max(0, Math.min(1, +v || 0));
const skRamp = (k, a, b) => skClamp((k - a) / (b - a));
const skK = k => Math.round(skClamp(k) * 2000) / 2000;                       // a progress, clamped and rounded
const skV = v => Math.round((+v || 0) * 1000) / 1000;                         // a value, rounded
const skL = (a, b, k) => a + (b - a) * k;
const skSS = v => { const c = skClamp(v); return c * c * (3 - 2 * c); };
const skE = (k, a, b) => skSS(skRamp(k, a, b));                              // eased ramp 0 → 1 between a and b
const skMix = (a, b, k) => (k <= 0 ? a : k >= 1 ? b : mix(a, b, Math.round(skClamp(k) * 20) / 20));
const skRad = a => a * Math.PI / 180;
const skF = v => (Math.round(v * 10) / 10).toString();
const skP = ([x, y]) => skF(x) + ' ' + skF(y);
const skBump = (k, a, b) => { const u = (k - a) / (b - a); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u); };
// stagger: item i of n reveals over its own window inside 0..1 (spread: how much the windows overlap)
const skStag = (k, i, n, w = .35) => (n <= 1 ? skSS(k) : skE(k, i / n * (1 - w), i / n * (1 - w) + w));
const skRoundState = (k, v) => (k === 'o' || k === 's' ? Math.round(v * 1000) / 1000 : Math.round(v * 10) / 10);
// put only what changed, rounded; a moved element never falls back to the identity transform (the engine would drop its
// transform attribute and add it back after opacity, and a played and a seeked frame would differ in markup)
function skSet(e, v) {
  const s0 = st(e), nv = {};
  for (const k in v) nv[k] = skRoundState(k, v[k]);
  const x = 'x' in nv ? nv.x : s0.x, y = 'y' in nv ? nv.y : s0.y, s = 's' in nv ? nv.s : s0.s, r = 'r' in nv ? nv.r : s0.r;
  if (('x' in nv || 'y' in nv || 's' in nv || 'r' in nv) && !x && !y && s === 1 && !r) { nv.s = .999; e._skg = 1; }
  else if (e._skg && !('s' in nv) && (x || y || r)) { nv.s = 1; e._skg = 0; }
  let ch = false; for (const k in nv) if (s0[k] !== nv[k]) { ch = true; break; }
  if (ch) put(e, nv);
  return e;
}
const skO = (e, o) => { const O1 = Math.round(skClamp(o) * 1000) / 1000; if (st(e).o !== O1) put(e, { o: O1 }); return e; };
function skD(e, d) { if (e._skd !== d) { e.setAttribute('d', d); e._skd = d; } return e; }
function skA(e, name, val) { if (e['_sa' + name] !== val) { e.setAttribute(name, val); e['_sa' + name] = val; } return e; }
function skTx(e, str) { str = String(str); if (e._skt !== str) { e.textContent = str; e._skt = str; } return e; }
// text: weight 700 UI by default, centred
function skText(p, str, { x = 0, y = 0, size = 24, fill = SC.ink, anchor = 'middle', weight = 700, o = 1, font = UI } = {}) {
  const t = T(p, String(str), { x, y, size, fill, anchor, weight, o, font });
  t._skt = String(str);
  return t;
}
// a text swap that never cross-fades on one spot: a fades fully out by k = .5, then b fades in
function skSwap(e, a, b, k) { skTx(e, k < .5 ? a : b); return skO(e, k < .5 ? 1 - skRamp(k, .15, .5) : skRamp(k, .5, .85)); }
// a measured text width (canvas, UI font at this weight), rounded to 1 px and cached per string
const S_TW = new Map();
function skMeasure(str, size, weight = 700) {
  const key = weight + '|' + size + '|' + str;
  if (S_TW.has(key)) return S_TW.get(key);
  let w = 0;
  try { ctx2d.font = `${weight} ${size}px ${UI}`; w = ctx2d.measureText(String(str)).width; } catch (e) { w = 0; }
  w = Math.round(w > 0 ? w : String(str).length * size * .56);
  S_TW.set(key, w);
  return w;
}
function skRect(w, h, r, cx = 0, cy = 0) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  const L = cx - w / 2, R = cx + w / 2, Tp = cy - h / 2, B = cy + h / 2;
  if (!r) return `M${skF(L)} ${skF(Tp)}H${skF(R)}V${skF(B)}H${skF(L)}Z`;
  return `M${skF(L + r)} ${skF(Tp)}H${skF(R - r)}Q${skF(R)} ${skF(Tp)} ${skF(R)} ${skF(Tp + r)}V${skF(B - r)}Q${skF(R)} ${skF(B)} ${skF(R - r)} ${skF(B)}H${skF(L + r)}Q${skF(L)} ${skF(B)} ${skF(L)} ${skF(B - r)}V${skF(Tp + r)}Q${skF(L)} ${skF(Tp)} ${skF(L + r)} ${skF(Tp)}Z`;
}
const skCirc = (r, cx = 0, cy = 0) => `M${skF(cx - r)} ${skF(cy)}a${skF(r)} ${skF(r)} 0 1 0 ${skF(2 * r)} 0a${skF(r)} ${skF(r)} 0 1 0 ${skF(-2 * r)} 0Z`;
const skPoly = (pts, close = false) => (pts.length ? 'M' + pts.map(skP).join('L') + (close ? 'Z' : '') : 'M0 0');
// a smooth path through points (quadratic through the midpoints)
function skSmooth(pts, closed = false) {
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = pts.length;
  if (n < 3) return skPoly(pts, closed);
  if (closed) {
    let d = 'M' + skP(mid(pts[n - 1], pts[0]));
    for (let i = 0; i < n; i++) d += 'Q' + skP(pts[i]) + ' ' + skP(mid(pts[i], pts[(i + 1) % n]));
    return d + 'Z';
  }
  let d = 'M' + skP(pts[0]);
  for (let i = 1; i < n - 1; i++) d += 'Q' + skP(pts[i]) + ' ' + skP(mid(pts[i], pts[i + 1]));
  return d + 'L' + skP(pts[n - 1]);
}
// the first k (0..1) of a polyline, by length
function skPartial(pts, k) {
  if (pts.length < 2) return pts.slice();
  const L = []; let tot = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(l); tot += l; }
  let left = tot * skClamp(k); const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (left >= L[i - 1]) { out.push(pts[i]); left -= L[i - 1]; continue; }
    const f = L[i - 1] ? left / L[i - 1] : 0; out.push([skL(pts[i - 1][0], pts[i][0], f), skL(pts[i - 1][1], pts[i][1], f)]); break;
  }
  return out;
}
// a point in group g's frame → its parent's (translate, rotate, scale)
function skOut(g, [lx, ly]) {
  const { x, y, s, r } = st(g), a = (r || 0) * Math.PI / 180;
  return [x + s * (lx * Math.cos(a) - ly * Math.sin(a)), y + s * (lx * Math.sin(a) + ly * Math.cos(a))];
}
// a point in g's parent → g's own frame
function skIn(g, [px, py]) {
  const { x, y, s, r } = st(g), a = -(r || 0) * Math.PI / 180, dx = (px - x) / s, dy = (py - y) / s;
  return [dx * Math.cos(a) - dy * Math.sin(a), dx * Math.sin(a) + dy * Math.cos(a)];
}
// arrow shaft and head as two path strings
function skArrowD(x1, y1, x2, y2, head = 16) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(head, L * .6);
  const bx = x2 - ux * h, by = y2 - uy * h;
  return [`M${skF(x1)} ${skF(y1)}L${skF(x2 - ux * h * .8)} ${skF(y2 - uy * h * .8)}`,
    `M${skF(bx - uy * h * .6)} ${skF(by + ux * h * .6)}L${skF(x2)} ${skF(y2)}L${skF(bx + uy * h * .6)} ${skF(by - ux * h * .6)}Z`];
}
// a movable arrow: .set(x1, y1, x2, y2, k = 1) drawn k of the way; .color(c)
function skArrow(p, { color = SC.ink, w = 4, head = 16, o = 1, dash } = {}) {
  const g = G(p, { o });
  const sh = path(g, 'M0 0', { stroke: color, 'stroke-width': w, ...(dash ? { 'stroke-dasharray': dash, 'stroke-linecap': 'butt' } : {}) });
  const hd = path(g, 'M0 0', { fill: color, stroke: color, 'stroke-width': 2 });
  put(sh, { o: 1 }); put(hd, { o: 1 });
  const a = Object.assign(g, {
    sh, hd,
    set(x1, y1, x2, y2, k = 1) {
      const kk = Math.max(.02, k), ex = x1 + (x2 - x1) * kk, ey = y1 + (y2 - y1) * kk, [s1, s2] = skArrowD(x1, y1, ex, ey, head);
      skD(sh, s1); skD(hd, s2); skO(sh, k > 0 ? 1 : 0); skO(hd, k > .05 ? 1 : 0); return a;
    },
    color(c) { skA(sh, 'stroke', c); skA(hd, 'fill', c); skA(hd, 'stroke', c); return a; },
  });
  return a;
}
// a bracket (a square-ended brace) from x1 to x2 at y, ticks pointing toward the data (dir −1 up, +1 down)
const skBracketD = (x1, x2, y, dir = 1, tick = 12) => `M${skF(x1)} ${skF(y + dir * tick)}V${skF(y)}H${skF(x2)}V${skF(y + dir * tick)}`;
// a vertical bracket from y1 to y2 at x (dir −1 ticks left, +1 right)
const skBracketV = (y1, y2, x, dir = 1, tick = 12) => `M${skF(x + dir * tick)} ${skF(y1)}H${skF(x)}V${skF(y2)}H${skF(x + dir * tick)}`;
// a green tick badge and a red cross badge at (x, y), o 0
function skTick(p, { x = 0, y = 0, r = 16 } = {}) {
  const g = G(p, { x, y, o: 0 });
  mk('circle', { r, fill: SC.good, stroke: '#3f8a6a', 'stroke-width': 2.5 }, g);
  path(g, `M${-r * .45} 0L${-r * .1} ${r * .4}L${r * .5} ${-r * .4}`, { stroke: SC.board, 'stroke-width': Math.max(3, r * .26) });
  return g;
}
function skCross(p, { x = 0, y = 0, r = 16 } = {}) {
  const g = G(p, { x, y, o: 0 });
  mk('circle', { r, fill: SC.bad, stroke: '#8f2a1e', 'stroke-width': 2.5 }, g);
  const q = r * .42;
  path(g, `M${-q} ${-q}L${q} ${q}M${q} ${-q}L${-q} ${q}`, { stroke: '#fff', 'stroke-width': Math.max(3, r * .24) });
  return g;
}
// a pill (rounded chip) with text; returns { g, bg, tx, w, h }
function skPill(p, str, { x = 0, y = 0, h = 40, size = 22, fill = SC.card, edge = SC.cardEdge, ink = SC.ink, w, pad = 16, sw = 2.5, weight = 700, r, dash } = {}) {
  const g = G(p, { x, y }), W = w ?? Math.max(h, skMeasure(str, size, weight) + 2 * pad);
  const bg = path(g, skRect(W, h, r ?? h / 2), { fill, stroke: edge, 'stroke-width': sw, ...(dash ? { 'stroke-dasharray': dash } : {}) });
  const tx = skText(g, str, { y: size * .36, size, fill: ink, weight });
  return { g, bg, tx, w: W, h };
}
// nice axis ticks between lo and hi (about n of them) → { lo, hi, step, ticks }
function skNice(lo, hi, n = 5) {
  const span = Math.max(1e-9, hi - lo), raw = span / n, mag = 10 ** Math.floor(Math.log10(raw)), f = raw / mag;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * mag;
  const a = Math.floor(lo / step + 1e-9) * step, b = Math.ceil(hi / step - 1e-9) * step, ticks = [];
  for (let v = a; v <= b + step * 1e-6; v += step) ticks.push(+v.toFixed(10));
  return { lo: a, hi: b, step, ticks };
}
// a person token's outline (round head, rounded body) of height h centred at (cx, cy), as one path
function skPersonD(h, cx = 0, cy = 0) {
  const hr = h * .19, hy = cy - h * .3, bw = h * .62, bt = cy - h * .06, bb = cy + h * .5, rr = h * .2;
  const L = cx - bw / 2, R = cx + bw / 2;
  return skCirc(hr, cx, hy) + `M${skF(L)} ${skF(bb)}V${skF(bt + rr)}Q${skF(L)} ${skF(bt)} ${skF(L + rr)} ${skF(bt)}H${skF(R - rr)}Q${skF(R)} ${skF(bt)} ${skF(R)} ${skF(bt + rr)}V${skF(bb)}Z`;
}
// names → list (string, array, 'all', aliases)
function skNames(names, all, aliases = {}) {
  if (names == null) return [];
  const L = Array.isArray(names) ? names : [names];
  return L.flatMap(n => (n === 'all' ? all : aliases[n] ? skNames(aliases[n], all, aliases) : [n]));
}
// a 1-px-rounded data → px scale
const skScale = (lo, hi, a, b) => v => a + (v - lo) / ((hi - lo) || 1) * (b - a);

/* ---------- the cast: person tokens, chips, cards, readouts, steps, icons ---------- */
// personToken(p, {x, y, s, o, h = 44, color = cream, prop}): a faceless flat person (round head, rounded body), origin at
// its centre, h tall. prop: 'clipboard' | 'tablet' | 'baby' (a small token held in front).
//   .tint(color, k) mixes the body to color; .look(state, k) state 'faint' | 'cream' | 'gold' (sampled: gold + glow) |
//   'red' (flagged) | 'indigo' | 'pink' | any colour; .glow(k) soft gold halo; .ring(k, color = outlier red); .lift(k, dy = 22)
//   (raises the figure, not the root); .pt() its centre in the parent
const S_LOOK = { faint: SC.population, cream: SC.data, gold: SC.sample, red: SC.outlier, indigo: SC.independent, pink: SC.dependent, amber: SC.confounder };
function personToken(p, { x = 0, y = 0, s = 1, o = 1, h = 44, color = SC.data, prop } = {}) {
  const g = G(p, { x, y, s, o }), inner = G(g);
  const halo = mk('circle', { r: skF(h * .62), fill: SC.sample, 'fill-opacity': .28, stroke: SC.sample, 'stroke-width': 3, 'stroke-opacity': .7 }, inner); put(halo, { o: 0 });
  const ring = mk('circle', { r: skF(h * .64), fill: 'none', stroke: SC.outlier, 'stroke-width': 3.5 }, inner); put(ring, { o: 0 });
  const body = path(inner, skPersonD(h), { fill: color, stroke: 'none' });
  if (prop === 'clipboard' || prop === 'tablet') {
    const pg = G(inner, { x: h * .3, y: h * .2 });
    path(pg, skRect(h * .34, h * .44, 3), { fill: prop === 'tablet' ? '#2d3f5c' : SC.wood, stroke: SC.board, 'stroke-width': 2 });
    path(pg, skRect(h * .26, h * .32, 2, 0, h * .03), { fill: prop === 'tablet' ? SC.continuous : SC.paper });
  } else if (prop === 'baby') {
    path(inner, skPersonD(h * .45, h * .05, h * .18), { fill: SC.sheet, stroke: SC.board, 'stroke-width': 1.5 });
  }
  const S0 = { tc: color, tk: 0, gk: 0, rk: 0, rc: SC.outlier, lk: 0, dy: 22 };
  const redraw = () => {
    skA(body, 'fill', skMix(color, S0.tc, S0.tk)); skO(halo, S0.gk); skO(ring, S0.rk); skA(ring, 'stroke', S0.rc);
    skSet(inner, { y: -S0.dy * S0.lk });
  };
  return Object.assign(g, {
    h, body,
    tint(c, k = 1) { S0.tc = c; S0.tk = skK(k); redraw(); return g; },
    look(state, k = 1) { const c = S_LOOK[state] || state; S0.tc = c; S0.tk = skK(k); if (state === 'gold') S0.gk = skK(k); redraw(); return g; },
    glow(k) { S0.gk = skK(k); redraw(); return g; },
    ring(k, c = SC.outlier) { S0.rk = skK(k); S0.rc = c; redraw(); return g; },
    lift(k, dy = 22) { S0.lk = skK(k); S0.dy = dy; redraw(); return g; },
    pt() { return skOut(g, [0, 0]); },
  });
}

// labelChip(p, text, {x, y, s, o, color = cream, size = 22, h, w, solid}): a rounded name chip with a coloured edge
// (solid: filled in its colour from the start). .lit(k) fills it with its colour (dark ink); .dim(k) to .35;
// .dash(k) dashed edge (k ≥ .5); .tick(k) / .cross(k) a badge on its right end; .strike(k) a line through; .w its width
function labelChip(p, text, { x = 0, y = 0, s = 1, o = 1, color = SC.cream, size = 22, h, w, solid = false } = {}) {
  const H = h ?? Math.round(size * 1.8), g = G(p, { x, y, s, o }), body = G(g);
  const pl = skPill(body, text, { h: H, size, w, edge: color, fill: SC.card, ink: SC.ink });
  skA(pl.bg, 'stroke-dasharray', 'none');
  const W = pl.w;
  const strike = path(g, `M${skF(-W / 2 + 8)} 0H${skF(W / 2 - 8)}`, { stroke: SC.bad, 'stroke-width': 4 }); put(strike, { o: 0 });
  const tk = skTick(g, { x: W / 2, y: -H / 2 + 2, r: Math.max(11, H * .3) }), cr = skCross(g, { x: W / 2, y: -H / 2 + 2, r: Math.max(11, H * .3) });
  const S0 = { lit: solid ? 1 : 0, dim: 0, dash: 0, tick: 0, cross: 0, strike: 0 };
  const redraw = () => {
    skA(pl.bg, 'fill', skMix(SC.card, color, S0.lit)); skA(pl.tx, 'fill', skMix(SC.ink, SC.board, S0.lit));
    skA(pl.bg, 'stroke-dasharray', S0.dash >= .5 ? '8 6' : 'none');
    skO(body, 1 - .65 * S0.dim); skO(tk, S0.tick); skO(cr, S0.cross); skO(strike, S0.strike);
  };
  redraw();
  const set = key => function (k) { S0[key] = skK(k); redraw(); return g; };
  return Object.assign(g, { w: W, h: H, lit: set('lit'), dim: set('dim'), dash: set('dash'), tick: set('tick'), cross: set('cross'), strike: set('strike') });
}

// readout(p, {x, y, s, o, label = '', value = 0, dp = null, unit = '', size = 30, color = cream, anchor = 'middle',
// plus = false, weight = 800}): one line "label value unit" (sFmt: commas, true minus). .set(v) (rounds, writes on change)
function readout(p, { x = 0, y = 0, s = 1, o = 1, label = '', value = 0, dp = null, unit = '', size = 30, color = SC.ink, anchor = 'middle', plus = false, weight = 800 } = {}) {
  const g = G(p, { x, y, s, o });
  const tx = skText(g, '', { size, fill: color, anchor, weight });
  const r = Object.assign(g, {
    tx,
    set(v) { const val = typeof v === 'number' ? sFmt(v, dp, { plus }) : String(v); skTx(tx, label + val + unit); return r; },
  });
  return r.set(value);
}

// noteCard(p, {x, y, s, o, title, lines = [], w = 320, color = cream, num, icon, size = 24}): a rounded card with a coloured
// left stripe, an optional number disc or statIcon, a bold title and dim lines. .dim(k) to .45; .glow(k) bright edge
// and halo; .tick(k); .h its height
function noteCard(p, { x = 0, y = 0, s = 1, o = 1, title = '', lines = [], w = 320, color = SC.cream, num, icon, size = 24 } = {}) {
  const lh = Math.round(size * .9), hasHead = num != null || icon, top = 22;
  const H = Math.round(top + size + (lines.length ? 12 + lines.length * lh : 0) + 20 + (hasHead ? 0 : 0));
  const g = G(p, { x, y, s, o }), body = G(g);
  const halo = path(body, skRect(w + 14, H + 14, 22), { fill: color, 'fill-opacity': .14, stroke: color, 'stroke-width': 3, 'stroke-opacity': .6 }); put(halo, { o: 0 });
  const bg = path(body, skRect(w, H, 16), { fill: SC.card, stroke: SC.cardEdge, 'stroke-width': 2.5 });
  path(body, skRect(10, H - 20, 5, -w / 2 + 12, 0), { fill: color });
  let tx = -w / 2 + 34;
  if (num != null) { mk('circle', { cx: skF(tx + 18), cy: skF(-H / 2 + top + size * .5), r: skF(size * .78), fill: color }, body); skText(body, String(num), { x: tx + 18, y: -H / 2 + top + size * .86, size: size * .95, fill: SC.board, weight: 800 }); tx += size * 1.9; }
  else if (icon) { statIcon(body, icon, { x: tx + 20, y: -H / 2 + top + size * .5, size: size * 1.7, color }); tx += size * 2; }
  skText(body, title, { x: tx, y: -H / 2 + top + size * .85, size, anchor: 'start', weight: 800 });
  lines.forEach((ln, i) => skText(body, ln, { x: -w / 2 + 34, y: -H / 2 + top + size + 12 + (i + .8) * lh, size: size * .78, fill: SC.dim, anchor: 'start', weight: 600 }));
  const tk = skTick(g, { x: w / 2 - 6, y: -H / 2 + 6, r: 17 });
  const S0 = { dim: 0, glow: 0, tick: 0 };
  const redraw = () => { skO(body, 1 - .55 * S0.dim); skO(halo, S0.glow); skA(bg, 'stroke', skMix(SC.cardEdge, color, S0.glow)); skO(tk, S0.tick); };
  const set = key => function (k) { S0[key] = skK(k); redraw(); return g; };
  return Object.assign(g, { h: H, w, dim: set('dim'), glow: set('glow'), tick: set('tick') });
}

// stepTrack(p, {x, y, s, o, labels, vertical = false, gap = 210, r = 26, color = cream, size = 20}): numbered circles
// joined by arrows, a label under each (right of each when vertical); origin at the middle of the track.
//   .build(k) reveals them in order; .lit(i, k) the current step (filled, haloed); .done(n) the first n steps (n may be
//   fractional) turn green with a tick; .focus(i, k) dims the others to .3; .pt(i) a circle's centre in the parent
function stepTrack(p, { x = 0, y = 0, s = 1, o = 1, labels = [], vertical = false, gap = 210, r = 26, color = SC.cream, size = 20 } = {}) {
  const g = G(p, { x, y, s, o }), n = labels.length, c0 = -(n - 1) * gap / 2;
  const at = i => (vertical ? [0, c0 + i * gap] : [c0 + i * gap, 0]);
  const arrows = [], steps = [];
  for (let i = 0; i < n - 1; i++) {
    const [ax, ay] = at(i), [bx, by] = at(i + 1);
    const a = skArrow(g, { color: SC.dim, w: 3, head: 12 });
    a.set(vertical ? ax : ax + r + 8, vertical ? ay + r + 8 : ay, vertical ? bx : bx - r - 8, vertical ? by - r - 8 : by, 1);
    arrows.push(a);
  }
  labels.forEach((lb, i) => {
    const [cx, cy] = at(i), sg = G(g, { x: cx, y: cy });
    const halo = mk('circle', { r: skF(r + 10), fill: color, 'fill-opacity': .25 }, sg); put(halo, { o: 0 });
    const disc = mk('circle', { r, fill: SC.card, stroke: color, 'stroke-width': 3 }, sg);
    const num = skText(sg, String(i + 1), { y: r * .36, size: r * .95, fill: SC.ink, weight: 800 });
    const tk = skTick(sg, { x: r * .8, y: -r * .8, r: 12 });
    const lines = String(lb).split('|');
    lines.forEach((ln, j) => (vertical
      ? skText(sg, ln, { x: r + 16, y: size * .36 + (j - (lines.length - 1) / 2) * size * 1.15, size, anchor: 'start', weight: 700 })
      : skText(sg, ln, { y: r + 12 + size + j * size * 1.15, size, weight: 700 })));
    steps.push({ sg, halo, disc, num, tk });
  });
  const S0 = { build: 1, lit: {}, done: 0, fi: -1, fk: 0 };
  const redraw = () => {
    steps.forEach((st0, i) => {
      const b = skRamp(S0.build * n - i, 0, 1), lk = S0.lit[i] || 0, dk = skClamp(S0.done - i);
      const f = S0.fi < 0 || S0.fi === i ? 1 : 1 - .7 * S0.fk;
      skO(st0.sg, b * f); skO(st0.halo, lk);
      skA(st0.disc, 'fill', dk > 0 ? skMix(SC.card, SC.good, dk) : skMix(SC.card, color, lk));
      skA(st0.num, 'fill', skMix(SC.ink, SC.board, Math.max(lk, dk))); skO(st0.tk, dk);
    });
    arrows.forEach((a, i) => skO(a, skRamp(S0.build * n - i - 1, 0, 1) * (S0.fi < 0 ? 1 : 1 - .7 * S0.fk)));
  };
  redraw();
  return Object.assign(g, {
    build(k) { S0.build = skK(k); redraw(); return g; },
    lit(i, k) { S0.lit[i] = skK(k); redraw(); return g; },
    done(nn) { S0.done = Math.round(Math.max(0, +nn || 0) * 1000) / 1000; redraw(); return g; },
    focus(i, k) { S0.fi = i; S0.fk = skK(k); redraw(); return g; },
    pt(i) { return skOut(g, at(i)); },
  });
}

// frameList(p, {x, y, s, o, items, cols = 1, rowH = 34, colW = 190, title = 'Sampling frame', size = 19}): the sampling
// frame, a dashed cream list of numbered entries (origin at its centre). .build(k) lists the rows in order;
// .mark(indices, k, color = gold) highlights entries; .scan(k) a pointer runs down the list (0 first row, 1 last);
// .pt(i) an entry's left end in the parent
function frameList(p, { x = 0, y = 0, s = 1, o = 1, items = [], cols = 1, rowH = 34, colW = 190, title = 'Sampling frame', size = 19 } = {}) {
  const n = items.length, rows = Math.ceil(n / cols), W = cols * colW + 30, H = rows * rowH + 70;
  const g = G(p, { x, y, s, o });
  path(g, skRect(W, H, 14), { fill: SC.card, 'fill-opacity': .85, stroke: SC.frame, 'stroke-width': 2.5, 'stroke-dasharray': '10 7' });
  skText(g, title, { y: -H / 2 + 34, size: size + 3, weight: 800 });
  const pos = i => [-W / 2 + 15 + Math.floor(i / rows) * colW, -H / 2 + 60 + (i % rows) * rowH + rowH / 2];
  const ents = items.map((it, i) => {
    const [ex, ey] = pos(i), eg = G(g, { x: ex, y: ey });
    const hl = path(eg, skRect(colW - 8, rowH - 6, 6, colW / 2 - 4, 0), { fill: SC.sample, 'fill-opacity': .3, stroke: SC.sample, 'stroke-width': 2 }); put(hl, { o: 0 });
    const num = String(i + 1).padStart(String(n).length, '0');
    skText(eg, num, { x: 10, y: size * .36, size: size * .9, fill: SC.dim, anchor: 'start', weight: 700, font: MATH });
    skText(eg, String(it), { x: 14 + size * 1.6, y: size * .36, size, anchor: 'start', weight: 600 });
    return { eg, hl };
  });
  const ptr = G(g); path(ptr, 'M-26 -9L-8 0L-26 9Z', { fill: SC.sample }); put(ptr, { o: 0 });
  const S0 = { build: 1, marks: {}, scan: -1 };
  const redraw = () => {
    ents.forEach((e, i) => { skO(e.eg, skRamp(S0.build * n - i, 0, 1)); let mk1 = 0, col = SC.sample; for (const c in S0.marks) { const m = S0.marks[c]; if (m.set.has(i) && m.k > mk1) { mk1 = m.k; col = c; } } skO(e.hl, mk1); skA(e.hl, 'fill', col); skA(e.hl, 'stroke', col); });
    if (S0.scan < 0) skO(ptr, 0);
    else { const f = S0.scan * (n - 1), i0 = Math.floor(f), [ax, ay] = pos(Math.min(n - 1, i0)), [bx, by] = pos(Math.min(n - 1, i0 + 1)), u = f - i0; skO(ptr, 1); skSet(ptr, { x: skL(ax, bx, u), y: skL(ay, by, u) }); }
  };
  redraw();
  return Object.assign(g, {
    w: W, h: H,
    build(k) { S0.build = skK(k); redraw(); return g; },
    mark(indices, k, color = SC.sample) { S0.marks[color] = { set: new Set(indices), k: skK(k) }; redraw(); return g; },
    scan(k) { S0.scan = k == null || k < 0 ? -1 : skK(k); redraw(); return g; },
    pt(i) { return skOut(g, pos(i)); },
  });
}

// cvBadge(p, {x, y, s, o, sd, mean, dp = 1, full = true, label}): "CV = SD ÷ mean × 100 = 7.0 %" computed (sCVof);
// full: false gives "CV = 7.0 %". .glow(k); .value the CV in %
function cvBadge(p, { x = 0, y = 0, s = 1, o = 1, sd, mean, dp = 1, full = true, label = 'CV', size = 24 } = {}) {
  const cv = sCVof(sd, mean), str = full ? `${label} = ${sFmt(sd)} ÷ ${sFmt(mean)} × 100 = ${sFmt(cv, dp)} %` : `${label} = ${sFmt(cv, dp)} %`;
  const g = G(p, { x, y, s, o });
  const halo = path(g, skRect(skMeasure(str, size, 800) + 50, size * 2.4, size * 1.2), { fill: SC.cv, 'fill-opacity': .22 }); put(halo, { o: 0 });
  skPill(g, str, { h: size * 1.9, size, edge: SC.cv, weight: 800 });
  return Object.assign(g, { value: cv, glow(k) { skO(halo, skK(k)); return g; } });
}

/* ---------- icons ---------- */
// statIcon(p, kind, {x, y, s, o, size = 56, color}): a flat glyph about size px across, centred. Kinds: pill flask bed
// phone magnifier clipboard coin clock gauge shield bulb cap checklist target speech list stethoscope scale thermometer
// syringe heart cigarette cup dumbbell runner sofa drop cuff sun gear computer house school globe family calendar map
// file tablet strip book ruler microscope eye pen census gavel chart cabinet
const S_ICONS = {
  pill: c => [['M-36 12L12 -36Q24 -48 36 -36Q48 -24 36 -12L-12 36Q-24 48 -36 36Q-48 24 -36 12Z', c], ['M-12 -12L12 12', SC.board, 5]],
  flask: c => [['M-12 -42H12M-8 -42V-12L-36 34Q-38 42 -30 42H30Q38 42 36 34L8 -12V-42', 'none', 6, SC.ink], ['M-26 22H26L36 36Q36 40 30 40H-30Q-36 40 -34 36Z', c]],
  bed: c => [['M-46 -24V30M46 6V30M-46 14H46', 'none', 6, SC.metal], ['M-40 -4H42V12H-40Z', SC.bed], ['M-40 -18H-14V-4H-40Z', SC.pillow], ['M-12 -6H40V8H-12Z', c]],
  phone: c => [['M-22 -44H22Q30 -44 30 -36V36Q30 44 22 44H-22Q-30 44 -30 36V-36Q-30 -44 -22 -44Z', c], ['M-22 -32H22V26H-22Z', SC.board], ['M-6 35H6', SC.board, 5]],
  magnifier: c => [[skCirc(24, -10, -10), 'none', 8, c], ['M8 8L38 38', 'none', 11, c]],
  clipboard: c => [['M-32 -36H32V44H-32Z', SC.wood], ['M-24 -28H24V36H-24Z', SC.paper], ['M-12 -44H12V-30H-12Z', SC.metal], ['M-16 -12H16M-16 2H16M-16 16H8', 'none', 4, SC.faint]],
  coin: c => [[skCirc(38), c], [skCirc(27), 'none', 4, SC.board], [skCirc(9), SC.board]],
  clock: c => [[skCirc(40), SC.paper, 6, c], ['M0 -26V0L18 12', 'none', 6, SC.board]],
  gauge: c => [['M-42 18A42 42 0 0 1 42 18', 'none', 10, c], ['M0 18L24 -16', 'none', 6, SC.ink], [skCirc(7, 0, 18), SC.ink]],
  shield: c => [['M0 -44L36 -30V0Q36 28 0 44Q-36 28 -36 0V-30Z', c], ['M-16 0L-4 14L18 -14', 'none', 7, SC.board]],
  bulb: c => [['M0 -44Q30 -44 30 -14Q30 4 14 16V26H-14V16Q-30 4 -30 -14Q-30 -44 0 -44Z', c], ['M-12 34H12M-8 42H8', 'none', 5, SC.metal]],
  cap: c => [['M0 -30L48 -10L0 10L-48 -10Z', c], ['M-26 0V22Q0 36 26 22V0', c], ['M40 -6V24', 'none', 4, SC.sample]],
  checklist: c => [['M-34 -40H34V44H-34Z', SC.paper], ['M-24 -22L-18 -16L-8 -28M-24 0L-18 6L-8 -6M-24 22L-18 28L-8 16', 'none', 4, c], ['M2 -20H24M2 2H24M2 24H24', 'none', 4, SC.faint]],
  target: c => [[skCirc(40), SC.paper], [skCirc(28), c], [skCirc(16), SC.paper], [skCirc(6), c]],
  speech: c => [['M-40 -30Q-40 -40 -30 -40H30Q40 -40 40 -30V10Q40 20 30 20H-6L-26 38V20H-30Q-40 20 -40 10Z', c], ['M-22 -16H22M-22 0H10', 'none', 5, SC.board]],
  list: c => [['M-16 -26H36M-16 0H36M-16 26H36', 'none', 7, c], [skCirc(6, -30, -26) + skCirc(6, -30, 0) + skCirc(6, -30, 26), c]],
  stethoscope: c => [['M-24 -40V-6Q-24 16 -2 16Q20 16 20 -6V-40', 'none', 6, c], ['M-2 16V24Q-2 38 14 38Q30 38 30 22V12', 'none', 6, c], [skCirc(10, 30, 4), SC.metal, 4, c]],
  scale: c => [['M-40 30H40L32 44H-32Z', SC.metal], ['M-34 -6H34V30H-34Z', c], [skCirc(14, 0, 12), SC.paper], ['M0 12L6 2', 'none', 3, SC.board], ['M-40 -14H40', 'none', 6, SC.metal]],
  thermometer: c => [['M-8 -42Q-8 -48 0 -48Q8 -48 8 -42V14A16 16 0 1 1 -8 14Z', SC.paper], ['M-3 -20V20', 'none', 7, c], [skCirc(10, 0, 28), c]],
  syringe: c => [['M-30 30L18 -18', 'none', 16, SC.paper], ['M-26 26L6 -6', 'none', 9, c], ['M18 -18L36 -36M28 -46L46 -28M-30 30L-42 42', 'none', 5, SC.metal]],
  heart: c => [['M0 38L-34 4Q-48 -14 -34 -30Q-18 -44 0 -24Q18 -44 34 -30Q48 -14 34 4Z', c]],
  cigarette: c => [['M-46 4H30V18H-46Z', SC.paper], ['M14 4H30V18H14Z', c], ['M38 0Q30 -12 40 -24Q48 -34 42 -44', 'none', 4, SC.dim]],
  cup: c => [['M-32 -16H24V18Q24 34 8 34H-16Q-32 34 -32 18Z', c], ['M24 -8Q42 -8 42 6Q42 20 24 18', 'none', 6, c], ['M-16 -26Q-10 -34 -16 -42M0 -26Q6 -34 0 -42', 'none', 4, SC.dim]],
  dumbbell: c => [['M-28 0H28', 'none', 8, SC.metal], ['M-44 -20H-28V20H-44Z', c], ['M28 -20H44V20H28Z', c]],
  runner: c => [[skCirc(9, 8, -36), c], ['M4 -22L-6 6L10 22L4 44M-6 6L-28 30M2 -16L22 -4L34 -14M2 -16L-18 -6L-26 -20', 'none', 8, c]],
  sofa: c => [['M-40 -12H40V20H-40Z', c], ['M-48 -2H-36V30H-48ZM36 -2H48V30H36Z', c], ['M-38 30V40M38 30V40', 'none', 6, SC.wood]],
  drop: c => [['M0 -44Q34 0 30 16Q26 40 0 40Q-26 40 -30 16Q-34 0 0 -44Z', c]],
  cuff: c => [['M-44 -14H10V18H-44Z', c], [skCirc(18, 28, 4), SC.paper, 4, SC.metal], ['M28 4L36 -6', 'none', 3, SC.board], ['M-10 18Q-10 36 6 40', 'none', 4, SC.metal]],
  sun: c => [[skCirc(20), c], ['M0 -44V-30M0 30V44M-44 0H-30M30 0H44M-31 -31L-21 -21M21 21L31 31M-31 31L-21 21M21 -21L31 -31', 'none', 6, c]],
  gear: c => [['M-6 -44H6L9 -32L20 -27L31 -34L39 -25L32 -15L36 -4L48 0V6L36 9L31 20L38 31L29 39L19 32L8 36L6 48H-6L-9 36L-20 31L-30 38L-39 29L-32 19L-36 8L-48 6V-6L-36 -9L-31 -20L-38 -30L-29 -38L-19 -32L-8 -36Z', c], [skCirc(13), SC.board]],
  computer: c => [['M-44 -36H44V20H-44Z', SC.metal], ['M-38 -30H38V14H-38Z', c], ['M-14 20L-20 38H20L14 20', SC.metal]],
  house: c => [['M-38 -4L0 -40L38 -4', 'none', 7, c], ['M-30 -6H30V40H-30Z', c], ['M-8 14H8V40H-8Z', SC.board]],
  school: c => [['M-44 -10L0 -36L44 -10Z', c], ['M-38 -10H38V40H-38Z', c], ['M-26 2H-12V16H-26ZM12 2H26V16H12ZM-8 22H8V40H-8Z', SC.board], ['M0 -36V-48H14V-42H0', 'none', 3, SC.sample]],
  globe: c => [[skCirc(40), c], ['M-40 0H40M0 -40Q-24 0 0 40M0 -40Q24 0 0 40M-34 -20H34M-34 20H34', 'none', 3, SC.board]],
  family: c => [[skPersonD(56, -24, 0), c], [skPersonD(56, 20, 0), c], [skPersonD(32, 0, 14), SC.sample]],
  calendar: c => [['M-38 -30H38V40H-38Z', SC.paper], ['M-38 -30H38V-12H-38Z', c], ['M-22 -40V-24M22 -40V-24', 'none', 6, SC.metal], ['M-24 0H-12M-6 0H6M12 0H24M-24 18H-12M-6 18H6', 'none', 6, SC.faint]],
  map: c => [['M-44 -30L-14 -40L14 -30L44 -40V30L14 40L-14 30L-44 40Z', c], ['M-14 -40V30M14 -30V40', 'none', 3, SC.board], [skCirc(7, 0, -6), SC.outlier]],
  file: c => [['M-28 -42H14L32 -24V42H-28Z', SC.paper], ['M14 -42V-24H32', 'none', 3, SC.faint], ['M-16 -10H20M-16 6H20M-16 22H8', 'none', 4, c]],
  tablet: c => [['M-30 -42H30V42H-30Z', '#2d3f5c'], ['M-24 -34H24V30H-24Z', c], [skCirc(3, 0, 36), SC.metal]],
  strip: c => [['M-12 -44H12V44H-12Z', SC.paper], ['M-12 -26H12V-16H-12ZM-12 -4H12V6H-12Z', c], ['M-12 18H12V28H-12Z', SC.sample]],
  book: c => [['M-40 -32Q-20 -40 0 -30Q20 -40 40 -32V36Q20 28 0 38Q-20 28 -40 36Z', c], ['M0 -30V38', 'none', 4, SC.board]],
  ruler: c => [['M-46 -14H46V14H-46Z', c], ['M-36 -14V0M-24 -14V-4M-12 -14V0M0 -14V-4M12 -14V0M24 -14V-4M36 -14V0', 'none', 3, SC.board]],
  microscope: c => [['M-8 -44L12 -40L2 0L-16 -4Z', c], ['M-30 40H34M2 40V30Q30 20 22 -6', 'none', 7, SC.metal], ['M-20 10H20', 'none', 6, SC.metal]],
  eye: c => [['M-46 0Q0 -40 46 0Q0 40 -46 0Z', SC.paper], [skCirc(16), c], [skCirc(7), SC.board]],
  pen: c => [['M-34 34L-28 16L22 -34L34 -22L-16 28Z', c], ['M-34 34L-28 16L-16 28Z', SC.paper]],
  census: c => [['M-34 -42H34V42H-34Z', SC.paper], ['M-24 -26H-14V-16H-24ZM-24 -4H-14V6H-24ZM-24 18H-14V28H-24Z', 'none', 3, c], ['M-6 -21H24M-6 1H24M-6 23H24', 'none', 4, SC.faint]],
  gavel: c => [['M-10 -30L18 -2', 'none', 16, c], ['M4 -16L-34 22', 'none', 7, SC.wood], ['M-44 40H6', 'none', 7, SC.metal]],
  chart: c => [['M-40 -40V40H44', 'none', 5, SC.ink], ['M-28 20L-10 0L8 10L36 -26', 'none', 6, c]],
  cabinet: c => [['M-32 -44H32V44H-32Z', SC.metal], ['M-26 -38H26V-12H-26ZM-26 -8H26V18H-26ZM-26 22H26V40H-26Z', c], ['M-8 -26H8M-8 4H8M-8 30H8', 'none', 4, SC.board]],
};
function statIcon(p, kind, { x = 0, y = 0, s = 1, o = 1, size = 56, color = SC.series[1] } = {}) {
  const g = G(p, { x, y, s, o }), inner = G(g, { s: size / 100 });
  const f = S_ICONS[kind];
  if (!f) throw new Error('statIcon: no icon "' + kind + '" (kinds: ' + Object.keys(S_ICONS).join(' ') + ')');
  for (const [d, fill, sw, stroke] of f(color)) path(inner, d, { fill, ...(sw ? { stroke: stroke || fill, 'stroke-width': sw } : {}), ...(fill === 'none' && sw ? { stroke: stroke || color } : {}) });
  return g;
}

// graphIcon(p, kind, {x, y, s, o, w = 120, h = 84, color}): a small picture of a graph type, on a dark tile. Kinds: bar
// clustered component pie histogram polygon smooth line box stem scatter cartogram table dot exploratory
function graphIcon(p, kind, { x = 0, y = 0, s = 1, o = 1, w = 120, h = 84, color } = {}) {
  const g = G(p, { x, y, s, o }), c = color || SC.graphs, S6 = SC.series;
  const L = -w / 2 + 12, R = w / 2 - 10, B = h / 2 - 12, Tp = -h / 2 + 10, iw = R - L, ih = B - Tp;
  const axes = () => path(g, `M${L} ${Tp}V${B}H${R}`, { stroke: SC.dim, 'stroke-width': 2.5 });
  const bars = (hs, cols, gapF = .35, touch = false) => {
    const n = hs.length, bw = iw / n * (touch ? 1 : 1 - gapF);
    hs.forEach((v, i) => { const bx = L + iw * (i + .5) / n - bw / 2; path(g, `M${skF(bx)} ${B}V${skF(B - v * ih)}H${skF(bx + bw)}V${B}`, { fill: cols[i % cols.length], stroke: touch ? SC.board : 'none', 'stroke-width': 1.5 }); });
  };
  const pts = (fx, n = 24) => Array.from({ length: n }, (_, i) => [L + iw * i / (n - 1), B - fx(i / (n - 1)) * ih]);
  switch (kind) {
    case 'bar': axes(); bars([.55, .9, .4, .7], [c]); break;
    case 'clustered': axes(); { const n = 3, gw = iw / n; for (let i = 0; i < n; i++) [[.5 + i * .12, S6[1]], [.75 - i * .1, S6[2]]].forEach(([v, col], j) => { const bx = L + gw * i + gw * .18 + j * gw * .32; path(g, `M${skF(bx)} ${B}V${skF(B - v * ih)}H${skF(bx + gw * .3)}V${B}`, { fill: col }); }); } break;
    case 'component': axes(); { const n = 3, gw = iw / n; for (let i = 0; i < n; i++) { const a = .35 + i * .1, b = .3; const bx = L + gw * i + gw * .22; path(g, `M${skF(bx)} ${B}V${skF(B - a * ih)}H${skF(bx + gw * .56)}V${B}`, { fill: S6[1] }); path(g, `M${skF(bx)} ${skF(B - a * ih)}V${skF(B - (a + b) * ih)}H${skF(bx + gw * .56)}V${skF(B - a * ih)}`, { fill: S6[2] }); } } break;
    case 'histogram': axes(); bars([.25, .55, .95, .7, .35, .15], [c], 0, true); break;
    case 'polygon': axes(); bars([.25, .55, .95, .7, .35, .15], [SC.faint], 0, true); path(g, skPoly([[L, B], ...[.25, .55, .95, .7, .35, .15].map((v, i) => [L + iw * (i + .5) / 6, B - v * ih]), [R, B]]), { stroke: c, 'stroke-width': 3.5 }); break;
    case 'smooth': axes(); path(g, skSmooth(pts(u => .92 * Math.exp(-((u - .4) ** 2) / .03) + .03, 30)), { stroke: c, 'stroke-width': 4 }); break;
    case 'line': axes(); path(g, skPoly(pts(u => .2 + .6 * u + .15 * Math.sin(u * 9), 7)), { stroke: c, 'stroke-width': 3.5 }); pts(u => .2 + .6 * u + .15 * Math.sin(u * 9), 7).forEach(q => mk('circle', { cx: skF(q[0]), cy: skF(q[1]), r: 3.5, fill: c }, g)); break;
    case 'box': { const ym = 0, bh = ih * .5; path(g, `M${L} ${ym}H${L + iw * .3}M${L + iw * .68} ${ym}H${R}M${L} ${ym - 10}V${ym + 10}M${R} ${ym - 10}V${ym + 10}`, { stroke: SC.ink, 'stroke-width': 2.5 }); path(g, skRect(iw * .38, bh, 3, L + iw * .49, ym), { fill: SC.iqr, stroke: SC.ink, 'stroke-width': 2.5 }); path(g, `M${skF(L + iw * .45)} ${skF(ym - bh / 2)}V${skF(ym + bh / 2)}`, { stroke: SC.median, 'stroke-width': 4 }); break; }
    case 'stem': { path(g, `M${skF(L + iw * .25)} ${Tp}V${B}`, { stroke: SC.ink, 'stroke-width': 2.5 }); [3, 5, 4, 2].forEach((n, i) => { const yy = Tp + 8 + i * ih / 4; mk('rect', { x: skF(L + 2), y: skF(yy), width: 12, height: 9, fill: SC.dim }, g); for (let j = 0; j < n; j++) mk('rect', { x: skF(L + iw * .3 + j * 13), y: skF(yy), width: 9, height: 9, fill: c }, g); }); break; }
    case 'scatter': axes(); for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, v = .15 + .7 * u + (sHash(i, 3) - .5) * .25; mk('circle', { cx: skF(L + u * iw), cy: skF(B - v * ih), r: 3.8, fill: c }, g); } break;
    case 'pie': { const r = Math.min(w, h) * .4; let a = -90; [[.4, S6[0]], [.3, S6[1]], [.2, S6[2]], [.1, S6[3]]].forEach(([f, col]) => { const a1 = a + f * 360, p0 = [r * Math.cos(skRad(a)), r * Math.sin(skRad(a))], p1 = [r * Math.cos(skRad(a1)), r * Math.sin(skRad(a1))]; path(g, `M0 0L${skP(p0)}A${skF(r)} ${skF(r)} 0 ${f > .5 ? 1 : 0} 1 ${skP(p1)}Z`, { fill: col, stroke: SC.board, 'stroke-width': 2 }); a = a1; }); break; }
    case 'cartogram': { const cells = [[-40, -22, 0], [-14, -26, 2], [12, -20, 1], [36, -18, 3], [-34, 4, 1], [-8, 2, 3], [18, 6, 2], [-20, 26, 2], [8, 26, 0]]; cells.forEach(([cx, cy, b]) => path(g, skRect(24, 22, 5, cx * w / 120, cy * h / 84), { fill: skMix('#3a5578', c, b / 3), stroke: SC.board, 'stroke-width': 2 })); break; }
    case 'table': { const cw = w * .8, rh = h * .2; path(g, skRect(cw, rh, 3, 0, -h / 2 + 10 + rh / 2), { fill: SC.header, stroke: SC.rule }); for (let i = 1; i < 4; i++) path(g, `M${skF(-cw / 2)} ${skF(-h / 2 + 10 + rh * (i + 1))}H${skF(cw / 2)}`, { stroke: SC.rule, 'stroke-width': 2 }); path(g, `M${skF(-cw / 2 + cw * .45)} ${skF(-h / 2 + 10)}V${skF(-h / 2 + 10 + rh * 4)}`, { stroke: SC.rule, 'stroke-width': 2 }); break; }
    case 'dot': { path(g, `M${L} ${B}H${R}`, { stroke: SC.dim, 'stroke-width': 2.5 }); [1, 3, 4, 2, 1].forEach((n, i) => { for (let j = 0; j < n; j++) mk('circle', { cx: skF(L + iw * (i + .5) / 5), cy: skF(B - 8 - j * 13), r: 5.5, fill: c }, g); }); break; }
    case 'exploratory': { graphIcon(g, 'stem', { x: -w * .26, w: w * .44, h, color: c }); graphIcon(g, 'box', { x: w * .27, w: w * .42, h }); break; }
    default: throw new Error('graphIcon: no kind "' + kind + '"');
  }
  return g;
}

/* ---------- populations and samples (chapter 4's thread) ---------- */
// personField(p, {x, y, s, o, n = 60, layout = 'ellipse' | 'grid' | 'row' | 'clusters', cols, w = 900, h = 480, size = 34,
//   color = population faint, core = n, bands, groupOf, clusters: {count, size, cols}, numbers = false, label}):
//   a population of n faceless tokens at fixed (deterministic) places, origin at the centre. 'ellipse' packs them
//   sunflower-style from the centre out (token 0 in the middle; .grow reveals tokens core … n − 1, the outer ones);
//   'grid' in rows of cols; 'row' one line (with .numbers and .hops for a systematic sample); 'clusters' count blocks
//   of size tokens each, numbered (n = count × size). bands: [{label, color}] with groupOf(i) → band index: .group(k)
//   glides the tokens into labelled strata bands.
//   .pick(indices, k) the sample: gold with a glow; .mark(indices, color, k) tints (one set per colour);
//   .ring(indices, k, color = red) rings; .dim(k) fades every token not picked, marked, ringed or hopped to .3;
//   .group(k) strata bands (needs bands); .counts(k) each band's "picked of size" counter;
//   .blocks(list, k) (clusters) rings the chosen blocks and turns all their members gold;
//   .hops(start, step, k) systematic: a gold marker hops start, start + step, … (0-based) and each token it reaches turns
//   gold; .sampleTo(indices, [x, y], k, cols = 6) the chosen tokens fly (staggered, in an arc) to a block centred on
//   (x, y) in the PARENT's coordinates; .grow(k) shows tokens core … n − 1; .outline(k) dashed outline with label;
//   .numbers(k) index numbers (1-based) under the tokens; .pt(i) a token's centre in the parent; .picked() the indices
//   picked by .pick, .hops and .blocks together
function personField(p, opts = {}) {
  const { x = 0, y = 0, s = 1, o = 1, layout = 'ellipse', w = 900, h = 480, size = 34, color = SC.population, bands = null, groupOf = null, numbers = false, label = '' } = opts;
  const cl = opts.clusters || {}, nBlocks = cl.count || 10, perBlock = cl.size || 8;
  const n = layout === 'clusters' ? nBlocks * perBlock : (opts.n ?? 60), core = Math.min(n, opts.core ?? n);
  const g = G(p, { x, y, s, o });
  // base places
  const base = [], blockBox = [];
  if (layout === 'grid' || layout === 'row') {
    const cols = layout === 'row' ? n : (opts.cols || Math.max(1, Math.ceil(Math.sqrt(n * w / h))));
    const rows = Math.ceil(n / cols), sx = w / cols, sy = layout === 'row' ? 0 : h / rows;
    for (let i = 0; i < n; i++) base.push([-w / 2 + sx * (i % cols + .5), layout === 'row' ? 0 : -h / 2 + sy * (Math.floor(i / cols) + .5)]);
  } else if (layout === 'clusters') {
    const bc = cl.cols || Math.ceil(Math.sqrt(nBlocks * 1.8)), br = Math.ceil(nBlocks / bc), bw = w / bc, bh = h / br;
    const ic = Math.ceil(Math.sqrt(perBlock * 1.5)), ir = Math.ceil(perBlock / ic);
    for (let b = 0; b < nBlocks; b++) {
      const cx = -w / 2 + bw * (b % bc + .5), cy = -h / 2 + bh * (Math.floor(b / bc) + .5), iw = bw * .74, ih = bh * .64;
      blockBox.push([cx, cy, bw * .9, bh * .86]);
      for (let j = 0; j < perBlock; j++) base.push([cx - iw / 2 + iw * ((j % ic) + .5) / ic, cy + 8 - ih / 2 + ih * (Math.floor(j / ic) + .5) / ir]);
    }
  } else {
    for (let i = 0; i < n; i++) {
      const r = Math.sqrt((i + .5) / n), a = i * 2.39996323 + (opts.seed || 0);
      base.push([r * Math.cos(a) * w / 2 * .9 + (sHash(i, 1) - .5) * size * .25, r * Math.sin(a) * h / 2 * .86 + (sHash(i, 2) - .5) * size * .25]);
    }
  }
  // strata places
  let band = null, bandEls = [];
  if (bands && groupOf) {
    band = new Array(n); const B = bands.length, members = bands.map(() => []);
    for (let i = 0; i < n; i++) members[Math.max(0, Math.min(B - 1, groupOf(i)))].push(i);
    const sh = h / B, left = -w / 2 + 190;
    members.forEach((list, j) => {
      const avail = w / 2 - 10 - left;
      const cols = Math.max(1, Math.min(list.length, Math.floor(avail / (size * 1.08))));
      const sp = Math.min(size * 1.08, avail / cols), r0 = Math.ceil(list.length / cols);
      list.forEach((i, q) => { band[i] = [left + sp * (q % cols + .5), -h / 2 + sh * j + sh / 2 + (Math.floor(q / cols) - (r0 - 1) / 2) * size * 1.12]; });
      const bg = G(g, { o: 0 });
      path(bg, skRect(w + 20, sh - 8, 14, 0, -h / 2 + sh * j + sh / 2), { fill: bands[j].color, 'fill-opacity': .12, stroke: bands[j].color, 'stroke-width': 2.5 });
      skText(bg, bands[j].label, { x: -w / 2 + 14, y: -h / 2 + sh * j + sh / 2 - 4, size: 24, anchor: 'start', fill: bands[j].color, weight: 800 });
      const cnt = skText(bg, '', { x: -w / 2 + 14, y: -h / 2 + sh * j + sh / 2 + 26, size: 20, anchor: 'start', fill: SC.ink, weight: 700 }); put(cnt, { x: -w / 2 + 14, y: -h / 2 + sh * j + sh / 2 + 26, o: 0 });
      bandEls.push({ bg, cnt, list });
    });
  }
  // outline and blocks under the tokens
  const outline = G(g, { o: 0 });
  const olPath = path(outline, 'M0 0', { fill: 'none', stroke: SC.frame, 'stroke-width': 2.5, 'stroke-dasharray': '12 9' });
  const olText = skText(outline, label, { y: 0, size: 24, weight: 800 });
  const blocks = blockBox.map(([cx, cy, bw, bh], b) => {
    const bgb = G(g, { x: cx, y: cy });
    const fr = path(bgb, skRect(bw, bh, 14), { fill: SC.card, 'fill-opacity': .5, stroke: SC.cardEdge, 'stroke-width': 2.5 });
    skText(bgb, String(b + 1), { x: -bw / 2 + 18, y: -bh / 2 + 24, size: 18, fill: SC.dim, weight: 800 });
    return { bgb, fr };
  });
  // tokens
  const toks = base.map(([bx, by], i) => {
    const tg = G(g, { x: bx, y: by });
    const halo = mk('circle', { r: skF(size * .6), fill: SC.sample, 'fill-opacity': .3 }, tg); put(halo, { o: 0 });
    const ring = mk('circle', { r: skF(size * .62), fill: 'none', stroke: SC.outlier, 'stroke-width': 3 }, tg); put(ring, { o: 0 });
    const body = path(tg, skPersonD(size), { fill: color });
    const num = numbers ? skText(tg, String(i + 1), { y: size * .5 + 20, size: Math.max(14, size * .45), fill: SC.dim, weight: 700, o: 0 }) : null;
    return { tg, halo, ring, body, num };
  });
  const hop = G(g, { o: 0 }); path(hop, `M-10 ${-size * .78 - 14}L10 ${-size * .78 - 14}L0 ${-size * .78}Z`, { fill: SC.sample });
  const hopArc = path(g, 'M0 0', { stroke: SC.sample, 'stroke-width': 3, 'stroke-dasharray': '6 6', fill: 'none' }); put(hopArc, { o: 0 });
  const S0 = { pick: new Set(), pk: 0, marks: {}, ring: new Set(), rk: 0, rc: SC.outlier, dim: 0, group: 0, counts: 0, blocks: new Set(), bk: 0,
    hop: null, sample: null, grow: 1, outline: 0, numbers: 0 };
  const hopList = () => { const L = []; if (!S0.hop) return L; for (let i = S0.hop.start; i < n; i += Math.max(1, S0.hop.step)) L.push(i); return L; };
  const olD = gk => {
    const f = layout === 'ellipse' ? skL(Math.sqrt(core / n), 1, gk) : 1;
    if (layout === 'ellipse') { const rx = w / 2 * f + size * .6, ry = h / 2 * f + size * .6; return [`M${skF(-rx)} 0A${skF(rx)} ${skF(ry)} 0 1 0 ${skF(rx)} 0A${skF(rx)} ${skF(ry)} 0 1 0 ${skF(-rx)} 0Z`, -ry - 14]; }
    return [skRect(w + size, h + size * 1.2, 22), -(h + size * 1.2) / 2 - 14];
  };
  const redraw = () => {
    const gk = S0.group, hl = hopList(), nh = hl.length, hu = S0.hop ? S0.hop.k * nh : 0;
    const hopPicked = new Set(hl.filter((_, j) => hu >= j + .5));
    const inBlock = i => (layout === 'clusters' && S0.blocks.has(Math.floor(i / perBlock) + 1));
    const sTarget = S0.sample ? skIn(g, S0.sample.at) : null, sIdx = S0.sample ? S0.sample.list : [];
    for (let i = 0; i < n; i++) {
      const t = toks[i];
      let [px, py] = base[i];
      if (band && gk > 0) { const e = skSS(skStag(gk, i % 23, 23, .6)); px = skL(px, band[i][0], e); py = skL(py, band[i][1], e); }
      const si = sIdx.indexOf(i);
      if (si >= 0 && S0.sample.k > 0) {
        const cols = S0.sample.cols, m = sIdx.length, rows = Math.ceil(m / cols), sp = size * 1.15;
        const tx = sTarget[0] + (si % cols - (Math.min(cols, m) - 1) / 2) * sp, ty = sTarget[1] + (Math.floor(si / cols) - (rows - 1) / 2) * sp * 1.1;
        const e = skSS(skStag(S0.sample.k, si, m, .5));
        px = skL(px, tx, e); py = skL(py, ty, e) - Math.sin(Math.PI * e) * 60;
      }
      skSet(t.tg, { x: px, y: py });
      let c = color;
      if (band) c = skMix(c, bands[groupOf(i)]?.color || color, gk);
      let mkK = 0;
      for (const mc in S0.marks) { const m = S0.marks[mc]; if (m.set.has(i) && m.k > 0) { c = skMix(c, mc, m.k); mkK = Math.max(mkK, m.k); } }
      const pk = Math.max(S0.pick.has(i) ? S0.pk : 0, hopPicked.has(i) ? 1 : 0, inBlock(i) ? S0.bk : 0);
      c = skMix(c, SC.sample, pk);
      skA(t.body, 'fill', c); skO(t.halo, pk);
      const rk = S0.ring.has(i) ? S0.rk : 0; skO(t.ring, rk); skA(t.ring, 'stroke', S0.rc);
      const chosen = Math.max(pk, mkK, rk);
      const vis = i < core ? 1 : skStag(S0.grow, i - core, Math.max(1, n - core), .5);
      skO(t.tg, vis * (1 - .7 * S0.dim * (1 - chosen)));
      if (t.num) skO(t.num, S0.numbers);
    }
    // hop marker and its trail
    if (S0.hop && nh) {
      const j = Math.min(nh - 1, Math.floor(hu)), u = Math.min(1, hu - j), a = toks[hl[j]].tg, b = toks[hl[Math.min(nh - 1, j + 1)]].tg;
      const ax = st(a).x, ay = st(a).y, bx = st(b).x, by = st(b).y, e = j + 1 < nh ? skSS(u) : 0;
      skSet(hop, { x: skL(ax, bx, e), y: skL(ay, by, e) - Math.sin(Math.PI * e) * 40 }); skO(hop, S0.hop.k > 0 ? 1 : 0);
      const pts = []; for (let q = 0; q <= Math.min(nh - 1, Math.floor(hu)); q++) { const tq = toks[hl[q]].tg; pts.push([st(tq).x, st(tq).y - size * .78 - 18]); }
      skD(hopArc, pts.length > 1 ? skPoly(pts) : 'M0 0'); skO(hopArc, pts.length > 1 ? 1 : 0);
    } else { skO(hop, 0); skO(hopArc, 0); }
    // bands, blocks, outline
    bandEls.forEach(({ bg, cnt, list }) => {
      skO(bg, gk);
      const allPicked = new Set([...(S0.pk > .5 ? S0.pick : []), ...hopPicked]);
      skTx(cnt, `${list.filter(i => allPicked.has(i)).length} of ${list.length}`); skO(cnt, S0.counts);
    });
    blocks.forEach(({ bgb, fr }, b) => { const on = S0.blocks.has(b + 1) ? S0.bk : 0; skA(fr, 'stroke', skMix(SC.cardEdge, SC.sample, on)); skA(fr, 'stroke-width', on > .5 ? 5 : 2.5); skO(bgb, 1 - .6 * S0.dim * (1 - on)); });
    const [od, oy] = olD(S0.grow); skD(olPath, od); skSet(olText, { x: 0, y: oy }); skO(outline, S0.outline);
  };
  redraw();
  const self = Object.assign(g, {
    n, size, base,
    pick(indices, k) { S0.pick = new Set(indices); S0.pk = skK(k); redraw(); return self; },
    mark(indices, c, k) { S0.marks[c] = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    ring(indices, k, c = SC.outlier) { S0.ring = new Set(indices); S0.rk = skK(k); S0.rc = c; redraw(); return self; },
    dim(k) { S0.dim = skK(k); redraw(); return self; },
    group(k) { S0.group = skK(k); redraw(); return self; },
    counts(k) { S0.counts = skK(k); redraw(); return self; },
    blocks(list, k) { S0.blocks = new Set(list); S0.bk = skK(k); redraw(); return self; },
    hops(start, step, k) { S0.hop = { start, step, k: skK(k) }; redraw(); return self; },
    sampleTo(indices, at, k, cols = 6) { S0.sample = { list: indices.slice(), at: [at[0], at[1]], k: skK(k), cols }; redraw(); return self; },
    grow(k) { S0.grow = skK(k); redraw(); return self; },
    outline(k) { S0.outline = skK(k); redraw(); return self; },
    numbers(k) { S0.numbers = skK(k); redraw(); return self; },
    pt(i) { const t = st(toks[i].tg); return skOut(g, [t.x, t.y]); },
    picked() { const hl = hopList(), nh = hl.length, hu = S0.hop ? S0.hop.k * nh : 0; const r = new Set(S0.pk > .5 ? S0.pick : []); hl.forEach((i, j) => { if (hu >= j + .5) r.add(i); }); if (S0.bk > .5) for (let i = 0; i < n; i++) if (S0.blocks.has(Math.floor(i / perBlock) + 1)) r.add(i); return [...r].sort((a, b) => a - b); },
  });
  if (core < n) self.grow(0);
  return self;
}

// stageChain(p, {x, y, s, o, stages: [{label, n, pick: [indices], kind: 'region' | 'tile' | 'house' | 'person'}], w = 1400,
//   h = 300}): multistage sampling as panels left to right; each panel a grid of n units with the picked ones gold and
//   dashed red zoom lines from the first picked unit to the next panel. .stage(k) reveals panel by panel (k × stages:
//   a panel, then its picks); .focus(i, k) dims the other panels to .3
function stageChain(p, { x = 0, y = 0, s = 1, o = 1, stages = [], w = 1400, h = 300 } = {}) {
  const g = G(p, { x, y, s, o }), N = stages.length, gap = 60, pw = (w - gap * (N - 1)) / N, ph = h;
  const panels = stages.map((sg, j) => {
    const cx = -w / 2 + pw / 2 + j * (pw + gap), pg = G(g, { x: cx, y: 0 });
    path(pg, skRect(pw, ph, 16), { fill: SC.card, stroke: SC.cardEdge, 'stroke-width': 2.5 });
    skText(pg, sg.label, { y: -ph / 2 - 16, size: 22, weight: 800 });
    const n = sg.n, cols = Math.ceil(Math.sqrt(n * pw / ph)), rows = Math.ceil(n / cols), cw = (pw - 30) / cols, ch = (ph - 30) / rows, u = Math.min(cw, ch) * .78;
    const units = [];
    for (let i = 0; i < n; i++) {
      const ux = -pw / 2 + 15 + cw * (i % cols + .5), uy = -ph / 2 + 15 + ch * (Math.floor(i / cols) + .5), ug = G(pg, { x: ux, y: uy });
      let el;
      if (sg.kind === 'person') el = path(ug, skPersonD(u), { fill: SC.population });
      else if (sg.kind === 'house') el = path(ug, `M${skF(-u * .4)} ${skF(-u * .05)}L0 ${skF(-u * .45)}L${skF(u * .4)} ${skF(-u * .05)}V${skF(u * .4)}H${skF(-u * .4)}Z`, { fill: SC.population });
      else if (sg.kind === 'region') el = path(ug, skRect(u * .95, u * .8, u * .25), { fill: SC.population, stroke: SC.board, 'stroke-width': 2 });
      else el = path(ug, skRect(u * .85, u * .85, 6), { fill: SC.population });
      units.push({ ug, el, at: [cx + ux, uy], u });
    }
    return { pg, units, cx };
  });
  const zooms = [];
  for (let j = 0; j < N - 1; j++) {
    const f = (stages[j].pick || [])[0] ?? 0, un = panels[j].units[f], nx = panels[j + 1].cx - pw / 2;
    const z = path(g, `M${skF(un.at[0] + un.u * .4)} ${skF(un.at[1] - un.u * .4)}L${skF(nx)} ${skF(-ph / 2)}M${skF(un.at[0] + un.u * .4)} ${skF(un.at[1] + un.u * .4)}L${skF(nx)} ${skF(ph / 2)}`, { stroke: SC.outlier, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' });
    put(z, { o: 0 }); zooms.push(z);
  }
  const S0 = { k: 1, fi: -1, fk: 0 };
  const redraw = () => {
    const u = S0.k * N;
    panels.forEach((pn, j) => {
      const f = S0.fi < 0 || S0.fi === j ? 1 : 1 - .7 * S0.fk;
      skO(pn.pg, skRamp(u - j, 0, .5) * f);
      const pk = skRamp(u - j, .5, 1), picks = new Set(stages[j].pick || []);
      pn.units.forEach((un, i) => skA(un.el, 'fill', picks.has(i) ? skMix(SC.population, SC.sample, pk) : SC.population));
    });
    zooms.forEach((z, j) => skO(z, skRamp(u - j - 1, 0, .4)));
  };
  redraw();
  return Object.assign(g, {
    stage(k) { S0.k = skK(k); redraw(); return g; },
    focus(i, k) { S0.fi = i; S0.fk = skK(k); redraw(); return g; },
  });
}

/* ---------- diagrams: the threads ---------- */
// flowDiagram(p, {x, y, s, o, nodes, edges, order, aliases, dimTo = .25}): boxes joined by lines, the engine of every
// thread (pages may build their own small trees with it). nodes: [{id, label ('|' breaks lines), sub, x, y, w = 220,
// h = 80, color, icon (statIcon kind), graph (graphIcon kind, kind 'tile'), kind 'box' | 'tile' | 'pill' | 'text',
// size = 26, note (a caption under it), items (chips listed under it)}]; edges: [{a, b, kind 'tree' (down, elbow) |
// 'arrow' (straight, head) | 'elbowH' (right, across, right) | 'spine' (down a's left edge, then right), dash, color,
// head}]. Build order = order or the nodes' order.
//   .build(k) reveals nodes in order, each edge with its lower node; .show(names, k) reveals named nodes on their own
//   (visible = the larger of the two); .focus(names, k) dims every other node to dimTo; .glow(names, k) bright edge,
//   tint and halo (lit); .tick(names, k) green tick (done); .strike(names, k) red cross; .dash(names, k) dashed outline
//   (k ≥ .5); .note(names, k) shows the node's note; .items(name, k) lists its chips one by one (k × count);
//   .states({name: 'hidden' | 'dim' | 'lit' | 'done'}, k, rest) sets several at once (rest: the state of every node
//   not named, e.g. 'dim'); .pt(name, side = 'c' | 't' | 'b' | 'l' | 'r') a node's point in the parent; .node(name) its group.
//   names: an id, a list, 'all', or an alias (each thread lists its own)
function flowDiagram(p, { x = 0, y = 0, s = 1, o = 1, nodes = [], edges = [], order, aliases = {}, dimTo = .25 } = {}) {
  const g = G(p, { x, y, s, o }), eg = G(g), byId = {};
  const ids = nodes.map(n => n.id), ord = order || ids, N = ord.length;
  // edges first (under the boxes)
  const E1 = edges.map(e => (Array.isArray(e) ? { a: e[0], b: e[1], kind: e[2] || 'tree', ...(e[3] || {}) } : { kind: 'tree', ...e }));
  nodes.forEach(nd => { byId[nd.id] = { ...nd, w: nd.w ?? (nd.kind === 'tile' ? 290 : nd.kind === 'pill' ? 180 : 220), h: nd.h ?? (nd.kind === 'tile' ? 180 : nd.kind === 'pill' ? 50 : 80), color: nd.color || SC.cream, size: nd.size || (nd.kind === 'pill' ? 21 : 26) }; });
  const clipPt = (b, dx, dy, gap) => { const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, t = Math.min(Math.abs(ux) > 1e-6 ? b.w / 2 / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? b.h / 2 / Math.abs(uy) : 1e9); return [b.x + ux * (t + gap), b.y + uy * (t + gap)]; };
  const edgePts = e => {
    const A = byId[e.a], B = byId[e.b];
    if (e.kind === 'arrow' || e.kind === 'line') return [clipPt(A, B.x - A.x, B.y - A.y, 6), clipPt(B, A.x - B.x, A.y - B.y, 8)];
    if (e.kind === 'elbowH') { const x1 = A.x + A.w / 2 + 4, x2 = B.x - B.w / 2 - 8, mx = (x1 + x2) / 2; return [[x1, A.y], [mx, A.y], [mx, B.y], [x2, B.y]]; }
    if (e.kind === 'spine') { const sx = A.x - A.w / 2 + 22; return [[sx, A.y + A.h / 2], [sx, B.y], [B.x - B.w / 2 - 6, B.y]]; }
    const y1 = A.y + A.h / 2 + 2, y2 = B.y - B.h / 2 - 6, my = (y1 + y2) / 2; return [[A.x, y1], [A.x, my], [B.x, my], [B.x, y2]];
  };
  const eds = E1.map(e => {
    const col = e.color || SC.dim, pts = edgePts(e), head = e.head ?? (e.kind !== 'tree' && e.kind !== 'line' && e.kind !== 'spine');
    const ln = path(eg, 'M0 0', { stroke: col, 'stroke-width': 3.5, ...(e.dash ? { 'stroke-dasharray': '10 8', 'stroke-linecap': 'butt' } : {}) });
    const hd = path(eg, 'M0 0', { fill: col }); put(ln, { o: 1 }); put(hd, { o: 0 });
    return { ...e, pts, head, ln, hd };
  });
  // nodes
  for (const id of ids) {
    const b = byId[id], ng = G(g, { x: b.x, y: b.y }), sz = b.size;
    b.ng = ng;
    b.halo = path(ng, skRect(b.w + 18, b.h + 18, b.kind === 'pill' ? (b.h + 18) / 2 : 22), { fill: b.color, 'fill-opacity': .18, stroke: b.color, 'stroke-width': 3, 'stroke-opacity': .6 }); put(b.halo, { o: 0 });
    if (b.kind !== 'text') {
      b.bg = path(ng, skRect(b.w, b.h, b.kind === 'pill' ? b.h / 2 : 16), { fill: SC.card, stroke: b.color, 'stroke-width': 3, 'stroke-dasharray': 'none' });
    }
    const lines = String(b.label ?? '').split('|'), subs = b.sub ? String(b.sub).split('|') : [];
    let top = 0;
    if (b.kind === 'tile') { b.icon2 = graphIcon(ng, b.graph || 'bar', { y: -b.h / 2 + 18 + 52, w: b.w * .58, h: 96, color: b.color }); top = 40; }
    else if (b.icon) { statIcon(ng, b.icon, { y: -b.h / 2 + 38, size: 52, color: b.color }); top = 28; }
    const tot = lines.length * sz * 1.08 + subs.length * sz * .74;
    let ty = top - tot / 2 + sz * .8;
    b.texts = lines.map(ln => { const t = skText(ng, ln, { y: ty, size: sz, weight: 800, fill: b.kind === 'text' ? b.color : SC.ink }); ty += sz * 1.08; return t; });
    ty += sz * .04;
    b.subT = subs.map(ln => { const t = skText(ng, ln, { y: ty, size: sz * .66, weight: 600, fill: SC.dim }); ty += sz * .74; return t; });
    b.tk = skTick(ng, { x: b.w / 2 - 4, y: -b.h / 2 + 4, r: 16 });
    b.cr = skCross(ng, { x: b.w / 2 - 4, y: -b.h / 2 + 4, r: 16 });
    let below = b.h / 2 + 12;
    if (b.note) { b.noteT = skText(ng, b.note, { y: below + 20, size: 19, weight: 700, fill: b.color, o: 0 }); below += 34; }
    b.chips = (b.items || []).map((it, i) => { const c = labelChip(ng, it, { y: below + 20 + i * 46, size: 18, color: b.color }); put(c, { y: below + 20 + i * 46, o: 0 }); return c; });
  }
  const S0 = { build: 1, show: {}, focus: null, fk: 0, glow: {}, tick: {}, strike: {}, dash: {}, note: {}, items: {}, states: null };
  const names = n => skNames(n, ids, aliases);
  const bvis = id => { const i = ord.indexOf(id); return i < 0 ? 1 : skRamp(S0.build * N - i, 0, 1); };
  const vis = id => Math.max(bvis(id), S0.show[id] || 0);
  const stOf = id => { if (!S0.states) return null; const m = S0.states.map; return m[id] || S0.states.rest || null; };
  const stMul = id => { const s1 = stOf(id), k = S0.states ? S0.states.k : 0; return s1 === 'hidden' ? 1 - k : s1 === 'dim' ? 1 - (1 - dimTo) * k : 1; };
  const fOf = id => (S0.focus ? (S0.focus.has(id) ? 1 : 1 - (1 - dimTo) * S0.fk) : 1);
  const redraw = () => {
    for (const id of ids) {
      const b = byId[id], sk = S0.states ? S0.states.k : 0, s1 = stOf(id);
      const glow = Math.max(S0.glow[id] || 0, s1 === 'lit' || s1 === 'done' ? sk : 0), tick = Math.max(S0.tick[id] || 0, s1 === 'done' ? sk : 0);
      skO(b.ng, vis(id) * fOf(id) * stMul(id));
      skO(b.halo, glow);
      if (b.bg) { skA(b.bg, 'fill', skMix(SC.card, skMix(SC.card, b.color, .3), glow)); skA(b.bg, 'stroke-width', glow > .5 ? 4.5 : 3); skA(b.bg, 'stroke-dasharray', (S0.dash[id] || 0) >= .5 ? '10 7' : 'none'); }
      skO(b.tk, tick); skO(b.cr, S0.strike[id] || 0);
      if (b.noteT) skO(b.noteT, S0.note[id] || 0);
      const ik = (S0.items[id] ?? 0) * b.chips.length;
      b.chips.forEach((c, i) => skO(c, skRamp(ik - i, 0, 1)));
    }
    for (const e of eds) {
      const k = Math.min(vis(e.b), Math.max(vis(e.a), S0.show[e.b] || 0)), f = Math.min(fOf(e.a), fOf(e.b)) * Math.min(stMul(e.a), stMul(e.b));
      const pts = skPartial(e.pts, k);
      skD(e.ln, k > .002 ? skPoly(pts) : 'M0 0'); skO(e.ln, k > .002 ? f : 0);
      if (e.head) { const n1 = pts.length, a = pts[n1 - 2] || pts[0], c = pts[n1 - 1]; skD(e.hd, skArrowD(a[0], a[1], c[0], c[1], 16)[1]); skO(e.hd, skRamp(k, .85, 1) * f); }
    }
  };
  redraw();
  const setMap = key => function (nm, k) { const v = skK(k); for (const id of names(nm)) S0[key][id] = v; redraw(); return self; };
  const self = Object.assign(g, {
    ids, byId,
    build(k) { S0.build = skK(k); redraw(); return self; },
    show: setMap('show'), glow: setMap('glow'), tick: setMap('tick'), strike: setMap('strike'), dash: setMap('dash'), note: setMap('note'),
    focus(nm, k) { const L = names(nm); S0.focus = L.length ? new Set(L) : null; S0.fk = skK(k); redraw(); return self; },
    items(nm, k) { for (const id of names(nm)) S0.items[id] = skK(k); redraw(); return self; },
    states(map, k = 1, rest = null) { const m = {}; for (const key in map) for (const id of names(key)) m[id] = map[key]; S0.states = { map: m, k: skK(k), rest }; redraw(); return self; },
    pt(id, side = 'c') { const b = byId[id], d = { c: [0, 0], t: [0, -b.h / 2], b: [0, b.h / 2], l: [-b.w / 2, 0], r: [b.w / 2, 0] }[side]; return skOut(g, [b.x + d[0], b.y + d[1]]); },
    node(id) { return byId[id].ng; },
  });
  return self;
}
// thread specs (tables S_…): a page may pass its own nodes/edges to flowDiagram for a variant
const S_STATSMAP = {
  nodes: [
    { id: 'patients', label: 'Patients', sub: 'the people we study', x: -560, y: 0, w: 210, h: 130, icon: 'family', color: SC.cream },
    { id: 'data', label: 'Data', sub: 'recorded values', x: -265, y: 0, w: 200, h: 130, icon: 'clipboard', color: SC.cream },
    { id: 'descriptive', label: 'Descriptive', sub: 'describes the data at hand', x: 70, y: -150, w: 280, h: 86, color: SC.descriptive },
    { id: 'tables', label: 'Tables', x: 420, y: -228, kind: 'pill', w: 160, color: SC.descriptive },
    { id: 'graphs', label: 'Graphs', x: 420, y: -150, kind: 'pill', w: 160, color: SC.descriptive },
    { id: 'numbers', label: 'Numbers', x: 420, y: -72, kind: 'pill', w: 160, color: SC.descriptive },
    { id: 'inferential', label: 'Inferential', sub: 'from a sample to the population', x: 70, y: 150, w: 280, h: 86, color: SC.inferential },
    { id: 'sample', label: 'Sample', x: 390, y: 150, w: 160, h: 64, color: SC.sample },
    { id: 'population', label: 'Population', x: 610, y: 150, w: 190, h: 64, color: SC.dim },
    { id: 'probability', label: 'probability', x: 500, y: 238, kind: 'pill', w: 410, h: 44, color: SC.probability },
  ],
  edges: [['patients', 'data', 'arrow'], ['data', 'descriptive', 'elbowH'], ['data', 'inferential', 'elbowH'],
    ['descriptive', 'tables', 'elbowH'], ['descriptive', 'graphs', 'elbowH'], ['descriptive', 'numbers', 'elbowH'],
    ['inferential', 'sample', 'arrow'], ['sample', 'population', 'arrow', { color: SC.sample }]],
  aliases: { desc: ['descriptive', 'tables', 'graphs', 'numbers'], inf: ['inferential', 'sample', 'population', 'probability'], trunk: ['patients', 'data'] },
};
// statsMap(p, opts): THE CHAPTER 1 THREAD, patients → data → descriptive (tables, graphs, numbers) and inferential
// (sample → population, on a probability bar). Ids: patients data descriptive tables graphs numbers inferential sample
// population probability; aliases desc, inf, trunk. About 1450 × 520 at s 1. All flowDiagram setters.
const statsMap = (p, opts = {}) => flowDiagram(p, { ...S_STATSMAP, ...opts });
const S_PIPELINE = (() => {
  const L = [['sources', 'Sources', 'cabinet'], ['collection', 'Collection', 'clipboard'], ['cleaning', 'Cleaning', 'checklist'], ['analysis', 'Analysis', 'computer'], ['information', 'Information', 'bulb'], ['decisions', 'Decisions', 'gavel']];
  return {
    nodes: L.map(([id, label, icon], i) => ({ id, label, icon, x: -590 + i * 236, y: 0, w: 184, h: 124, size: 23, color: SC.series[i] })),
    edges: L.slice(1).map(([id], i) => [L[i][0], id, 'arrow']),
    aliases: { process: ['collection', 'cleaning', 'analysis'] },
  };
})();
// pipeline(p, opts): THE CHAPTER 2 THREAD, six boxes with icons and arrows: sources collection cleaning analysis
// information decisions (alias process = collection … analysis). About 1370 × 124 (boxes 184 wide, 236 apart). All flowDiagram setters
// (lit = .glow, done = .tick, dashed = .dash, hidden = .states({x: 'hidden'})).
const pipeline = (p, opts = {}) => flowDiagram(p, { ...S_PIPELINE, ...opts });
const S_VARTREE = {
  nodes: [
    { id: 'variable', label: 'Variable', x: 0, y: -170, w: 240, h: 72, color: SC.cream },
    { id: 'qualitative', label: 'Qualitative', sub: 'categorical', x: -330, y: -30, w: 270, h: 82, color: SC.qualitative },
    { id: 'quantitative', label: 'Quantitative', sub: 'numerical', x: 330, y: -30, w: 270, h: 82, color: SC.quantitative },
    { id: 'nominal', label: 'Nominal', sub: 'no natural order', x: -490, y: 120, w: 230, h: 82, color: SC.nominal },
    { id: 'ordinal', label: 'Ordinal', sub: 'a natural order', x: -180, y: 120, w: 230, h: 82, color: SC.ordinal },
    { id: 'discrete', label: 'Discrete', sub: 'counted: whole numbers', x: 180, y: 120, w: 250, h: 82, color: SC.discrete },
    { id: 'continuous', label: 'Continuous', sub: 'measured: any value', x: 490, y: 120, w: 250, h: 82, color: SC.continuous },
  ],
  edges: [['variable', 'qualitative'], ['variable', 'quantitative'], ['qualitative', 'nominal'], ['qualitative', 'ordinal'], ['quantitative', 'discrete'], ['quantitative', 'continuous']],
  aliases: { qual: ['qualitative', 'nominal', 'ordinal'], quant: ['quantitative', 'discrete', 'continuous'], root: ['variable'] },
};
// variableTree(p, opts): THE CHAPTER 3 THREAD (also chapter 5's types of data): variable → qualitative (nominal,
// ordinal) / quantitative (discrete, continuous); aliases qual, quant, root. Example chips: pass items, e.g.
// variableTree(p, { nodes: S_VARTREE.nodes.map(n => n.id === 'nominal' ? { ...n, items: ['blood group'] } : n) }) or
// use opts.items {id: [...]}. About 1230 × 420 (+ chips). All flowDiagram setters.
function variableTree(p, opts = {}) { return flowDiagram(p, { ...S_VARTREE, ...opts, nodes: (opts.nodes || S_VARTREE.nodes).map(n => (opts.items && opts.items[n.id] ? { ...n, items: opts.items[n.id] } : n)) }); }
const S_SAMPTREE = (() => {
  const P = [['simple', 'Simple|random'], ['systematic', 'Systematic'], ['stratified', 'Stratified'], ['cluster', 'Cluster'], ['multistage', 'Multistage']];
  const Q = [['judgement', 'Judgement'], ['quota', 'Quota'], ['convenience', 'Convenience'], ['snowball', 'Snowball']];
  return {
    nodes: [
      { id: 'sampling', label: 'Sampling', x: 0, y: -170, w: 240, h: 68, color: SC.cream },
      { id: 'probability', label: 'Probability', sub: 'random: every unit has a chance', x: -400, y: -40, w: 330, h: 82, color: SC.sample },
      { id: 'nonprobability', label: 'Non-probability', sub: 'chosen, not random', x: 400, y: -40, w: 330, h: 82, color: SC.dev },
      ...P.map(([id, label], j) => ({ id, label, x: -400 + (j - 2) * 156, y: 110, w: 146, h: 76, size: 19, color: SC.sample })),
      ...Q.map(([id, label], j) => ({ id, label, x: 400 + (j - 1.5) * 156, y: 110, w: 146, h: 76, size: 19, color: SC.dev })),
    ],
    edges: [['sampling', 'probability'], ['sampling', 'nonprobability'], ...P.map(([id]) => ['probability', id]), ...Q.map(([id]) => ['nonprobability', id])],
    aliases: { prob: ['probability', 'simple', 'systematic', 'stratified', 'cluster', 'multistage'], nonprob: ['nonprobability', 'judgement', 'quota', 'convenience', 'snowball'], probLeaves: ['simple', 'systematic', 'stratified', 'cluster', 'multistage'], nonprobLeaves: ['judgement', 'quota', 'convenience', 'snowball'] },
  };
})();
// samplingTree(p, opts): THE CHAPTER 4 TREE: sampling → probability (simple, systematic, stratified, cluster,
// multistage) / non-probability (judgement, quota, convenience, snowball); aliases prob, nonprob, probLeaves,
// nonprobLeaves. About 1520 × 360. All flowDiagram setters (.strike for "not this one").
const samplingTree = (p, opts = {}) => flowDiagram(p, { ...S_SAMPTREE, ...opts });
const S_SUMMAP = {
  nodes: [
    { id: 'summary', label: 'Data summarization', x: 0, y: -190, w: 380, h: 70, color: SC.cream },
    { id: 'numeric', label: 'Numeric measures', x: -500, y: -40, w: 300, h: 76, color: SC.numeric },
    { id: 'central', label: 'Central tendency', x: -470, y: 82, w: 250, h: 48, kind: 'pill', size: 20, color: SC.numeric },
    { id: 'dispersion', label: 'Dispersion (spread)', x: -470, y: 144, w: 250, h: 48, kind: 'pill', size: 20, color: SC.numeric },
    { id: 'location', label: 'Location', x: -470, y: 206, w: 250, h: 48, kind: 'pill', size: 20, color: SC.numeric },
    { id: 'tables', label: 'Tables', x: -150, y: -40, w: 210, h: 76, icon: null, color: SC.tables },
    { id: 'graphs', label: 'Graphs', x: 150, y: -40, w: 210, h: 76, color: SC.graphs },
    { id: 'correlation', label: 'Correlation', x: 470, y: -40, w: 250, h: 76, color: SC.correlation },
  ],
  edges: [['summary', 'numeric'], ['summary', 'tables'], ['summary', 'graphs'], ['summary', 'correlation'],
    ['numeric', 'central', 'spine', { color: SC.numeric }], ['numeric', 'dispersion', 'spine', { color: SC.numeric }], ['numeric', 'location', 'spine', { color: SC.numeric }]],
  order: ['summary', 'numeric', 'central', 'dispersion', 'location', 'tables', 'graphs', 'correlation'],
  aliases: { measures: ['numeric', 'central', 'dispersion', 'location'] },
};
// summaryMap(p, opts): THE CHAPTERS 5–11 THREAD (slide 6): data summarization → numeric measures (central tendency,
// dispersion, location), tables, graphs, correlation. Ids: summary numeric central dispersion location tables graphs
// correlation; alias measures. A lesson lights its branch: .states({numeric: 'lit', central: 'lit'}, k, 'dim').
// About 1250 × 470. All flowDiagram setters. (Not statsMap, which is chapter 1's.)
const summaryMap = (p, opts = {}) => flowDiagram(p, { ...S_SUMMAP, ...opts });
function S_BIASTREE(chance) {
  const X = chance ? { chance: -600, selection: -330, information: -40, confounding: 250, spurious: -330, indirect: 250, causal: 560 }
    : { selection: -520, information: -200, confounding: 140, spurious: -360, indirect: 140, causal: 520 };
  const nodes = [{ id: 'bias', label: 'Bias', sub: 'systematic deviation from the truth', x: 0, y: -190, w: 380, h: 82, color: SC.cream }];
  if (chance) nodes.push({ id: 'chance', label: 'Chance', sub: 'random error', x: X.chance, y: -30, w: 240, h: 82, color: SC.chance });
  nodes.push({ id: 'selection', label: 'Selection', sub: 'groups not comparable', x: X.selection, y: -30, w: 260, h: 82, color: SC.selection },
    { id: 'information', label: 'Information', sub: 'wrong exposure or outcome', x: X.information, y: -30, w: 280, h: 82, color: SC.information },
    { id: 'confounding', label: 'Confounding', sub: 'a third variable', x: X.confounding, y: -30, w: 260, h: 82, color: SC.confounding },
    { id: 'spurious', label: 'Spurious', sub: 'bias or chance', x: X.spurious, y: 170, w: 250, h: 82, color: SC.spurious },
    { id: 'indirect', label: 'Indirect', sub: 'through a confounder', x: X.indirect, y: 170, w: 250, h: 82, color: SC.indirect },
    { id: 'causal', label: 'Causal', sub: 'real', x: X.causal, y: 170, w: 250, h: 82, color: SC.causal });
  const edges = [['bias', 'selection'], ['bias', 'information'], ['bias', 'confounding'],
    ['selection', 'spurious', 'tree', { dash: true, color: SC.spurious }], ['information', 'spurious', 'tree', { dash: true, color: SC.spurious }],
    ['confounding', 'indirect', 'tree', { color: SC.indirect }]];
  if (chance) edges.push(['bias', 'chance', 'tree', { dash: true }], ['chance', 'spurious', 'tree', { dash: true, color: SC.spurious }]);
  return { nodes, edges, aliases: { classes: ['selection', 'information', 'confounding'], association: ['spurious', 'indirect', 'causal'] } };
}
// biasTree(p, {chance = false, items, …}): THE CHAPTER 12 THREAD: bias → selection / information / confounding (+ chance
// with chance: true), then the association types spurious (dashed, from selection and information [and chance]),
// indirect (from confounding), causal. Aliases classes, association. Chips under a leaf: items {selection: [...]}
// then .items('selection', k); chips hang under a node, so hide the association row while they show:
// .states({association: 'hidden'}, 1). About 1300 × 440 (1450 with chance). All flowDiagram setters.
function biasTree(p, opts = {}) { const sp = S_BIASTREE(!!opts.chance); return flowDiagram(p, { ...sp, ...opts, nodes: (opts.nodes || sp.nodes).map(n => (opts.items && opts.items[n.id] ? { ...n, items: opts.items[n.id] } : n)) }); }
const S_GALLERY = {
  nodes: [['pie', 'Pie chart'], ['cartogram', 'Cartogram'], ['scatter', 'Scatter diagram'], ['bar', 'Bar chart'], ['histogram', 'Histogram'], ['polygon', 'Frequency polygon'], ['smooth', 'Smooth curve'], ['exploratory', 'Stem-and-leaf · box']]
    .map(([id, label], i) => ({ id, label, kind: 'tile', graph: id, x: -495 + (i % 4) * 330, y: i < 4 ? -110 : 110, w: 300, h: 196, size: 23, color: SC.series[i % 6] })),
  edges: [],
};
// graphGallery(p, opts): THE CHAPTER 9 THREAD: eight tiles (4 × 2), each a small graph and its name: pie cartogram scatter
// bar histogram polygon smooth exploratory. A data-type tag under a tile: pass notes via nodes, e.g.
// graphGallery(p, { nodes: S_GALLERY.nodes.map(n => ({ ...n, note: 'discrete' })) }) and .note(id, k). About 1290 × 420.
const graphGallery = (p, opts = {}) => flowDiagram(p, { ...S_GALLERY, ...opts, nodes: (opts.nodes || S_GALLERY.nodes).map(n => (opts.notes && opts.notes[n.id] ? { ...n, note: opts.notes[n.id] } : n)) });
const S_LADDER = {
  nodes: [['nominal', 'Nominal', 'categories only'], ['ordinal', 'Ordinal', '+ order'], ['interval', 'Interval', '+ equal intervals'], ['ratio', 'Ratio', '+ a true zero']]
    .map(([id, label, sub], i) => ({ id, label, sub, x: -450 + i * 300, y: 120 - i * 80, w: 270, h: 88, color: SC[id] })),
  edges: [['nominal', 'ordinal', 'arrow'], ['ordinal', 'interval', 'arrow'], ['interval', 'ratio', 'arrow']],
};
// levelLadder(p, opts): the four levels of measurement as rising steps, nominal (lowest) → ordinal → interval → ratio,
// each saying what it adds (each keeps the lower ones). About 1170 × 330. All flowDiagram setters. The tick table
// (categorise / order / equal intervals / true zero × the four levels) is a dataTable of '✓' cells.
const levelLadder = (p, opts = {}) => flowDiagram(p, { ...S_LADDER, ...opts });
const S_TABLEMAP = {
  nodes: [
    { id: 'tables', label: 'Tables', x: 0, y: -150, w: 220, h: 66, color: SC.tables },
    { id: 'frequency', label: 'Frequency tables', sub: 'one variable', x: -255, y: -20, w: 300, h: 80, color: SC.tables },
    { id: 'contingency', label: 'Contingency table', sub: 'two variables, groups compared', x: 420, y: -20, w: 330, h: 80, color: SC.series[3] },
    ...[['raw', 'Raw (listed)'], ['simple', 'Simple'], ['relative', 'Relative'], ['cumulative', 'Cumulative']].map(([id, label], j) => ({ id, label, x: -600 + j * 230, y: 120, w: 210, h: 64, size: 22, color: SC.tables })),
  ],
  edges: [['tables', 'frequency'], ['tables', 'contingency'], ['frequency', 'raw'], ['frequency', 'simple'], ['frequency', 'relative'], ['frequency', 'cumulative']],
};
// tableMap(p, opts): chapter 8's map of tables: tables → frequency tables (raw, simple, relative, cumulative) and the
// contingency table. About 1300 × 340. All flowDiagram setters.
const tableMap = (p, opts = {}) => flowDiagram(p, { ...S_TABLEMAP, ...opts });

// studyTriangle(p, {x, y, s, o, labels: {a: [title, sub], b: [...], c: [...]}, w = 940, h = 430, links, colors}):
//   variables in a study: a (left, independent / exposure, indigo), b (right, dependent / outcome, pink), c (bottom
//   centre, confounder, amber). Links: 'assoc' (dashed a – b, the association seen), 'ab' (a → b), 'ba' (b → a), 'ca',
//   'cb' (c → a, c → b), 'ac' (a → c, a mediator), 'cb'. links: the ones drawn at the start (default assoc, ca, cb).
//   .show(part, k) a node 'a' | 'b' | 'c' or a link draws in; .glow(part, k); .cross(link, k) red cross on a link;
//   .relabel(node, from, to, k) swaps a node's [title, sub] (fades out, then in); .pt(node, side) for icons beside it
function studyTriangle(p, { x = 0, y = 0, s = 1, o = 1, labels = {}, w = 940, h = 430, links = ['assoc', 'ca', 'cb'], colors = {} } = {}) {
  const g = G(p, { x, y, s, o }), lg = G(g);
  const col = { a: colors.a || SC.independent, b: colors.b || SC.dependent, c: colors.c || SC.confounder };
  const L0 = { a: ['Independent', 'exposure'], b: ['Dependent', 'outcome'], c: ['Confounder', 'linked to both'], ...labels };
  const bw = 270, bh = 96, P0 = { a: [-w / 2 + bw / 2, -h / 2 + bh / 2], b: [w / 2 - bw / 2, -h / 2 + bh / 2], c: [0, h / 2 - bh / 2] };
  const clip = (from, to, gap) => { const [fx, fy] = P0[from], [tx, ty] = P0[to], dx = tx - fx, dy = ty - fy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; const t = Math.min(Math.abs(ux) > 1e-6 ? bw / 2 / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? bh / 2 / Math.abs(uy) : 1e9); return [fx + ux * (t + gap), fy + uy * (t + gap)]; };
  const LK = {
    assoc: { pts: [[P0.a[0] + bw / 2 + 10, P0.a[1]], [P0.b[0] - bw / 2 - 10, P0.b[1]]], dash: true, color: SC.cream, head: false },
    ab: { pts: [[P0.a[0] + bw / 2 + 10, P0.a[1] - 22], [P0.b[0] - bw / 2 - 12, P0.b[1] - 22]], color: SC.cream },
    ba: { pts: [[P0.b[0] - bw / 2 - 10, P0.b[1] + 22], [P0.a[0] + bw / 2 + 12, P0.a[1] + 22]], color: SC.cream },
    ca: { pts: [clip('c', 'a', 8), clip('a', 'c', 10)], color: col.c },
    cb: { pts: [clip('c', 'b', 8), clip('b', 'c', 10)], color: col.c },
    ac: { pts: [clip('a', 'c', 8), clip('c', 'a', 10)].map(q => [q[0] + 18, q[1] + 10]), color: col.a },
  };
  const lks = {};
  for (const id in LK) {
    const d = LK[id], ln = path(lg, 'M0 0', { stroke: d.color, 'stroke-width': 5, ...(d.dash ? { 'stroke-dasharray': '14 10', 'stroke-linecap': 'butt' } : {}) });
    const hd = path(lg, 'M0 0', { fill: d.color }); put(ln, { o: 0 }); put(hd, { o: 0 });
    const [m0, m1] = d.pts, cx = (m0[0] + m1[0]) / 2, cy = (m0[1] + m1[1]) / 2;
    lks[id] = { ...d, ln, hd, cr: skCross(lg, { x: cx, y: cy, r: 20 }), mid: [cx, cy] };
  }
  const nds = {};
  for (const id of ['a', 'b', 'c']) {
    const ng = G(g, { x: P0[id][0], y: P0[id][1] });
    const halo = path(ng, skRect(bw + 20, bh + 20, 24), { fill: col[id], 'fill-opacity': .2 }); put(halo, { o: 0 });
    const bg = path(ng, skRect(bw, bh, 18), { fill: SC.card, stroke: col[id], 'stroke-width': 3.5 });
    const t1 = skText(ng, L0[id][0], { y: L0[id][1] ? -6 : 9, size: 27, weight: 800 }), t2 = skText(ng, L0[id][1] || '', { y: 26, size: 19, weight: 600, fill: SC.dim });
    nds[id] = { ng, halo, bg, t1, t2 };
  }
  const S0 = { show: Object.fromEntries([...links.map(l => [l, 1]), ['a', 1], ['b', 1], ['c', 1]]), glow: {}, cross: {}, relabel: {} };
  const redraw = () => {
    for (const id in nds) {
      const n1 = nds[id], gk = S0.glow[id] || 0;
      skO(n1.ng, S0.show[id] ?? 0); skO(n1.halo, gk); skA(n1.bg, 'fill', skMix(SC.card, skMix(SC.card, col[id], .3), gk));
      const r = S0.relabel[id];
      if (r) { const A = [].concat(r.from), B = [].concat(r.to), cur = r.k < .5 ? A : B; skSwap(n1.t1, A[0], B[0], r.k); skSwap(n1.t2, A[1] || '', B[1] || '', r.k); skSet(n1.t1, { x: 0, y: cur[1] ? -6 : 9 }); }
    }
    for (const id in lks) {
      const l = lks[id], k = S0.show[id] || 0, pts = skPartial(l.pts, k), gk = S0.glow[id] || 0;
      skD(l.ln, skPoly(pts)); skO(l.ln, k > .002 ? 1 : 0); skA(l.ln, 'stroke-width', gk > .5 ? 8 : 5);
      if (l.head !== false) { const [a, c] = [pts[0], pts[pts.length - 1]]; skD(l.hd, skArrowD(a[0], a[1], c[0], c[1], 22)[1]); skO(l.hd, skRamp(k, .8, 1)); }
      skO(l.cr, S0.cross[id] || 0);
    }
  };
  redraw();
  const self = Object.assign(g, {
    show(part, k) { S0.show[part] = skK(k); redraw(); return self; },
    glow(part, k) { S0.glow[part] = skK(k); redraw(); return self; },
    cross(link, k) { S0.cross[link] = skK(k); redraw(); return self; },
    relabel(node, from, to, k) { S0.relabel[node] = { from, to, k: skK(k) }; redraw(); return self; },
    pt(node, side = 'c') { const d = { c: [0, 0], t: [0, -bh / 2], b: [0, bh / 2], l: [-bw / 2, 0], r: [bw / 2, 0] }[side]; return skOut(g, [P0[node][0] + d[0], P0[node][1] + d[1]]); },
  });
  return self;
}

/* ---------- number lines, dot plots, ordered strips, box plots ---------- */
// a number axis from -w/2 to w/2 at y = 0: line, ticks and labels; → { px, ticks }
function skAxis(p, { min, max, w, step, unit = '', label = '', size = 20, color = SC.ink, ticksAt, fmt = v => sFmt(v) } = {}) {
  const px = skScale(min, max, -w / 2, w / 2);
  const ticks = ticksAt || (() => { const L = []; const st0 = step || skNice(min, max, 8).step; for (let v = Math.ceil(min / st0 - 1e-9) * st0; v <= max + 1e-9; v += st0) L.push(+v.toFixed(10)); return L; })();
  path(p, `M${skF(-w / 2 - 14)} 0H${skF(w / 2 + 14)}`, { stroke: color, 'stroke-width': 3 });
  path(p, ticks.map(v => `M${skF(px(v))} 0V10`).join(''), { stroke: color, 'stroke-width': 2.5 });
  ticks.forEach(v => skText(p, fmt(v), { x: px(v), y: 34, size, weight: 600, fill: SC.dim }));
  if (unit || label) skText(p, label + (label && unit ? ' (' + unit + ')' : unit), { x: w / 2 + 24, y: 6, size: size, anchor: 'start', weight: 700, fill: SC.dim });
  return { px, ticks };
}

// dotPlot(p, {x, y, s, o, values, min, max, step, w = 1100, r = 13, unit, label, color = cream, bin, dp}): dots on a
// number line, equal values stacked (bin: stack values that round to the same multiple of bin). Origin: the axis at
// y = 0, centred; dots stand above it. Every number shown is computed from the current values (sMean, sMedian, sMode,
// sSD, sRange; dp: decimals shown, default up to 2).
//   .drop(k) dots fall in, in the order given; .tint(indices, color, k); .outlier(i, k) red with a ring;
//   .mode(k) modal stacks gold, "mode = 8" over each ("no mode" when all counts tie); .median(k, v) green line and
//   "median = 6" (v: draw it at v instead); .mean(k, v) orange fulcrum under the axis and "mean = 36";
//   .tilt(k) the plank (axis and dots) tilts about the fulcrum by the data's turning effect (balanced at the mean);
//   .devs(k) lavender arms from each dot to the mean; .devLabels(k) their signed values; .squares(k) squared deviations
//   (squares standing on the arms, side = arm); .range(k) coral span under the axis, "range = 13 − 3 = 10";
//   .sd(k) lavender bracket mean ± SD above, "SD = 3.32"; .ranks(k) order positions under the dots;
//   .move(i, v, k) dot i slides to value v (all numbers follow); .stats() the current numbers; .xOf(v) axis x in the parent
function dotPlot(p, { x = 0, y = 0, s = 1, o = 1, values = [], min, max, step, w = 1100, r = 13, unit = '', label = '', color = SC.data, bin, dp = null } = {}) {
  const n = values.length, lo = min ?? Math.min(...values), hi = max ?? Math.max(...values);
  const g = G(p, { x, y, s, o }), plank = G(g), ax = G(plank);
  const { px } = skAxis(ax, { min: lo, max: hi, w, step, unit, label });
  const fmt = v => sFmt(v, dp);
  const devG = G(plank), sqG = G(plank), dotG = G(plank), topG = G(plank), lowG = G(g);
  const dots = values.map(() => {
    const sq = path(sqG, 'M0 0', { fill: SC.dev, 'fill-opacity': .22, stroke: SC.dev, 'stroke-width': 2 }); put(sq, { o: 0 });
    const arm = path(devG, 'M0 0', { stroke: SC.dev, 'stroke-width': 4 }); put(arm, { o: 0 });
    const dl = skText(devG, '', { size: 17, fill: SC.dev, weight: 800, o: 0 });
    const dg = G(dotG, { x: 0, y: -r });
    const ring = mk('circle', { r: skF(r + 7), fill: 'none', stroke: SC.outlier, 'stroke-width': 3.5 }, dg); put(ring, { o: 0 });
    const c = mk('circle', { r, fill: color, stroke: SC.board, 'stroke-width': 2 }, dg);
    const rk = skText(lowG, '', { size: 16, fill: SC.dim, weight: 700, o: 0 });
    return { sq, arm, dl, dg, ring, c, rk };
  });
  const medLine = path(topG, 'M0 0', { stroke: SC.median, 'stroke-width': 4 }); put(medLine, { o: 0 });
  const medT = skText(topG, '', { size: 22, fill: SC.median, weight: 800, o: 0 });
  const modeTs = values.map(() => skText(topG, '', { size: 20, fill: SC.mode, weight: 800, anchor: 'start', o: 0 }));
  const noMode = skText(topG, 'no mode', { size: 22, fill: SC.mode, weight: 800, o: 0 });
  const sdB = path(topG, 'M0 0', { stroke: SC.sd, 'stroke-width': 3.5 }); put(sdB, { o: 0 });
  const sdT = skText(topG, '', { size: 22, fill: SC.sd, weight: 800, o: 0 });
  const ful = G(g, { o: 0 }); path(ful, 'M0 2L-22 40H22Z', { fill: SC.mean, stroke: SC.board, 'stroke-width': 2 });
  const meanT = skText(g, '', { size: 22, fill: SC.mean, weight: 800, o: 0 });
  const rngB = path(lowG, 'M0 0', { stroke: SC.range, 'stroke-width': 4 }); put(rngB, { o: 0 });
  const rngT = skText(lowG, '', { size: 22, fill: SC.range, weight: 800, o: 0 });
  const S0 = { drop: 1, tints: {}, out: {}, mode: 0, med: 0, medV: null, mean: 0, meanV: null, tilt: 0, devs: 0, devL: 0, sq: 0, range: 0, sd: 0, ranks: 0, moves: {} };
  const cur = () => values.map((v, i) => { const m = S0.moves[i]; return m ? skV(skL(v, m.v, m.k)) : v; });
  const keyOf = v => (bin ? Math.round(v / bin) * bin : Math.round(v * 1e6) / 1e6);
  const stats = () => { const V = cur(); return { n, values: V, mean: sMean(V), median: sMedian(V), modes: sMode(V.map(keyOf)), sd: sSD(V), variance: sVar(V), min: Math.min(...V), max: Math.max(...V), range: sRange(V) }; };
  const redraw = () => {
    const V = cur(), sts = stats(), lv = new Array(n), seen = new Map();
    V.forEach((v, i) => { const kk = keyOf(v); const j = seen.get(kk) || 0; lv[i] = j; seen.set(kk, j + 1); });
    const top = Math.max(1, ...seen.values()), topY = -2 * r * top - 4 * top - 8;
    const modes = new Set(sts.modes), meanV = S0.meanV ?? sts.mean, mx = px(meanV);
    const ranks = sRanks(V);
    V.forEach((v, i) => {
      const d = dots[i], e = skStag(S0.drop, i, n, .3), cx = px(bin ? keyOf(v) : v), cy = -r - 2 - lv[i] * (2 * r + 4), isTop = lv[i] === seen.get(keyOf(v)) - 1;
      skSet(d.dg, { x: cx, y: cy - (1 - e) * 240 }); skO(d.dg, skRamp(e, 0, .25));
      let c = color; for (const tc in S0.tints) { const t = S0.tints[tc]; if (t.set.has(i)) c = skMix(c, tc, t.k); }
      c = skMix(c, SC.mode, modes.has(keyOf(v)) ? S0.mode : 0); c = skMix(c, SC.outlier, S0.out[i] || 0);
      skA(d.c, 'fill', c); skO(d.ring, S0.out[i] || 0);
      const dv = v - meanV, ak = S0.devs * e;
      skD(d.arm, `M${skF(mx)} ${skF(cy)}H${skF(skL(mx, cx, 1))}`); skO(d.arm, ak);
      skTx(d.dl, sFmt(dv, dp, { plus: true })); skSet(d.dl, { x: cx, y: cy - r - 10 }); skO(d.dl, isTop ? S0.devL * e : 0);
      const side = Math.abs(cx - mx) * S0.sq, x0 = Math.min(cx, mx);
      skD(d.sq, side > .5 ? `M${skF(x0)} ${skF(cy)}H${skF(x0 + Math.abs(cx - mx))}V${skF(cy - side)}H${skF(x0)}Z` : 'M0 0'); skO(d.sq, S0.sq > 0 ? e : 0);
      skTx(d.rk, sFmt(ranks[i])); skSet(d.rk, { x: cx, y: 62 + (lv[i] % 2) * 20 }); skO(d.rk, S0.ranks * e);
    });
    // mode labels over the modal stacks
    const placed = [...modes].filter(m => V.some(v => keyOf(v) === m));
    modeTs.forEach((t, j) => { const m = placed[j]; if (m === undefined) { skO(t, 0); return; } skTx(t, 'mode = ' + fmt(m)); skSet(t, { x: px(m) + r + 8, y: -r - 2 - (seen.get(m) - 1) * (2 * r + 4) + 7 }); skO(t, S0.mode); });
    skSet(noMode, { x: 0, y: topY - 14 }); skO(noMode, placed.length ? 0 : S0.mode);
    const medV = S0.medV ?? sts.median, mdx = px(medV);
    skD(medLine, `M${skF(mdx)} 8V${skF(topY - 44)}`); skO(medLine, S0.med);
    skTx(medT, 'median = ' + fmt(medV)); skSet(medT, { x: mdx, y: topY - 54 }); skO(medT, S0.med);
    const sdv = sts.sd, sy = topY - 96;
    skD(sdB, skBracketD(px(meanV - sdv), px(meanV + sdv), sy, 1, 14)); skO(sdB, S0.sd);
    skTx(sdT, 'SD = ' + sFmt(sdv, dp ?? 2)); skSet(sdT, { x: mx, y: sy - 14 }); skO(sdT, S0.sd);
    skSet(ful, { x: mx, y: 0 }); skO(ful, S0.mean);
    skTx(meanT, 'mean = ' + fmt(meanV)); skSet(meanT, { x: mx, y: 70 }); skO(meanT, S0.mean);
    const ry = 104;
    skD(rngB, skBracketD(px(sts.min), px(sts.max), ry, -1, 14)); skO(rngB, S0.range);
    skTx(rngT, `range = ${fmt(sts.max)} − ${fmt(sts.min)} = ${fmt(sts.range)}`); skSet(rngT, { x: (px(sts.min) + px(sts.max)) / 2, y: ry + 32 }); skO(rngT, S0.range);
    // the plank's tilt about the fulcrum: torque Σ(x − f), clamped to ±9°
    const torque = V.reduce((a, v) => a + (v - meanV), 0) / ((hi - lo) || 1);
    const ang = Math.max(-9, Math.min(9, torque * 6)) * S0.tilt, a = skRad(ang);
    skSet(plank, { x: mx * (1 - Math.cos(a)), y: -mx * Math.sin(a), r: ang });
  };
  redraw();
  const self = Object.assign(g, {
    drop(k) { S0.drop = skK(k); redraw(); return self; },
    tint(indices, c, k) { S0.tints[c] = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    outlier(i, k) { S0.out[i] = skK(k); redraw(); return self; },
    mode(k) { S0.mode = skK(k); redraw(); return self; },
    median(k, v = null) { S0.med = skK(k); S0.medV = v == null ? null : skV(v); redraw(); return self; },
    mean(k, v = null) { S0.mean = skK(k); S0.meanV = v == null ? null : skV(v); redraw(); return self; },
    tilt(k) { S0.tilt = skK(k); redraw(); return self; },
    devs(k) { S0.devs = skK(k); redraw(); return self; },
    devLabels(k) { S0.devL = skK(k); redraw(); return self; },
    squares(k) { S0.sq = skK(k); redraw(); return self; },
    range(k) { S0.range = skK(k); redraw(); return self; },
    sd(k) { S0.sd = skK(k); redraw(); return self; },
    ranks(k) { S0.ranks = skK(k); redraw(); return self; },
    move(i, v, k) { S0.moves[i] = { v, k: skK(k) }; redraw(); return self; },
    stats,
    xOf(v) { return skOut(g, [px(v), 0]); },
  });
  return self;
}

// orderedStrip(p, {x, y, s, o, values, look = 'card' | 'token' | 'dot' | 'bar', w = 1200, size = 64, h = 260, unit = '',
//   color = cream, dp, method = 'halves'}): n items evenly spaced in slots (not to scale), starting SORTED; origin at the
//   strip's centre (bars stand on y = 0). Every number is computed from the values (sMedian, sQuartiles(method)).
//   .order(k) 0 = the data's order, 1 = sorted (items hop to their places); .ranks(k) positions 1 … n under the slots;
//   .lit(indices, k, color = gold) (data indices); .median(k) the middle item(s) green, "median = 23";
//   .halves(k) brackets under the lower and upper halves (the middle value left out when n is odd);
//   .quartiles(k) teal cuts at Q1, Q2, Q3 with "Q1 = 10" tags (positions from sQuartiles); .iqr(k) teal bracket Q1 → Q3,
//   "IQR = 34 − 10 = 24"; .range(k) coral bracket over all, "range = 37 − 8 = 29"; .groups(k) four quarter washes;
//   .ruler(k) a 0–100 % percentile ruler under the strip (ticks every 10 %); .atOrBelow(j, k) the first j items
//   bracketed, "j of n at or below = x %"; .value(i, v, k) item i's value changes (labels, bar, numbers follow; places
//   stay those of the first values); .pt(i) an item's centre in the parent; .slotX(j) a slot's x
function orderedStrip(p, { x = 0, y = 0, s = 1, o = 1, values = [], look = 'card', w = 1200, size = 64, h = 260, unit = '', color = SC.data, dp = null, method = 'halves' } = {}) {
  const n = values.length, g = G(p, { x, y, s, o }), slotX = j => -w / 2 + w * (j + .5) / n;
  const rank0 = values.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), rankOf = new Array(n);
  rank0.forEach(([, i], j) => { rankOf[i] = j; });
  const fmt = v => sFmt(v, dp) + (unit ? ' ' + unit : '');
  const washG = G(g), cutG = G(g), itemG = G(g), overG = G(g), lowG = G(g);
  const bw = Math.min(size, w / n * .72);
  const washes = [0, 1, 2, 3].map(q => { const e = path(washG, 'M0 0', { fill: SC.series[q], 'fill-opacity': .09, stroke: 'none' }); put(e, { o: 0 }); return e; });
  const itemTop = look === 'bar' ? -h - 40 : -size * .75;
  const items = values.map((v, i) => {
    const ig = G(itemG, { x: slotX(i), y: 0 });
    const halo = path(ig, look === 'bar' ? 'M0 0' : skRect(size * 1.05, size * 1.3, 16), { fill: SC.sample, 'fill-opacity': .3, stroke: SC.sample, 'stroke-width': 3 }); put(halo, { o: 0 });
    let body, tx;
    if (look === 'card') { body = path(ig, skRect(size * .86, size * 1.12, 10), { fill: SC.card, stroke: color, 'stroke-width': 3 }); tx = skText(ig, '', { y: size * .17, size: size * .42, weight: 800 }); }
    else if (look === 'token') { body = path(ig, skPersonD(size * .9, 0, -size * .1), { fill: color }); tx = skText(ig, '', { y: size * .72, size: size * .34, weight: 800 }); }
    else if (look === 'dot') { body = mk('circle', { r: skF(size * .28), fill: color }, ig); tx = skText(ig, '', { y: size * .7, size: size * .34, weight: 800 }); }
    else { body = path(ig, 'M0 0', { fill: color, stroke: SC.board, 'stroke-width': 2 }); tx = skText(ig, '', { y: -20, size: Math.min(26, bw * .5), weight: 800 }); }
    return { ig, halo, body, tx };
  });
  const rankTs = values.map((_, j) => skText(lowG, String(j + 1), { x: slotX(j), y: (look === 'bar' ? 34 : size * (look === 'card' ? .95 : 1.15)), size: 17, fill: SC.dim, weight: 700, o: 0 }));
  const baseY = look === 'bar' ? 50 : size * (look === 'card' ? 1.05 : 1.25);
  const halfB = [0, 1].map(() => path(lowG, 'M0 0', { stroke: SC.dim, 'stroke-width': 3 })), halfT = ['lower half', 'upper half'].map(t => skText(lowG, t, { size: 19, fill: SC.dim, weight: 700 }));
  halfB.forEach(e => put(e, { o: 0 })); halfT.forEach(e => put(e, { o: 0 }));
  const medT = skText(overG, '', { size: 23, fill: SC.median, weight: 800, o: 0 });
  const cuts = [0, 1, 2].map(() => path(cutG, 'M0 0', { stroke: SC.quartile, 'stroke-width': 4, 'stroke-dasharray': '10 6' })), cutT = [0, 1, 2].map(() => skText(overG, '', { size: 20, fill: SC.quartile, weight: 800 }));
  cuts.forEach(e => put(e, { o: 0 })); cutT.forEach(e => put(e, { o: 0 }));
  const iqrB = path(overG, 'M0 0', { stroke: SC.iqr, 'stroke-width': 4 }), iqrT = skText(overG, '', { size: 22, fill: SC.iqr, weight: 800 });
  const rngB = path(overG, 'M0 0', { stroke: SC.range, 'stroke-width': 4 }), rngT = skText(overG, '', { size: 22, fill: SC.range, weight: 800 });
  [iqrB, iqrT, rngB, rngT].forEach(e => put(e, { o: 0 }));
  const ruler = G(lowG, { y: baseY + 40, o: 0 });
  path(ruler, `M${skF(-w / 2)} 0H${skF(w / 2)}`, { stroke: SC.ruler, 'stroke-width': 3 });
  for (let q = 0; q <= 10; q++) { const xx = -w / 2 + w * q / 10; path(ruler, `M${skF(xx)} 0V${q % 5 ? 10 : 16}`, { stroke: SC.ruler, 'stroke-width': 2.5 }); skText(ruler, q * 10 + ' %', { x: xx, y: 36, size: 16, fill: SC.dim, weight: 700 }); }
  const aobB = path(lowG, 'M0 0', { stroke: SC.sample, 'stroke-width': 4 }), aobT = skText(lowG, '', { size: 21, fill: SC.sample, weight: 800 });
  put(aobB, { o: 0 }); put(aobT, { o: 0 });
  const S0 = { order: 1, ranks: 0, lit: {}, med: 0, halves: 0, q: 0, iqr: 0, range: 0, groups: 0, ruler: 0, aob: null, vals: {} };
  const cur = () => values.map((v, i) => { const m = S0.vals[i]; return m ? skV(skL(v, m.v, m.k)) : v; });
  const posX = pos => { const f = pos - 1, j = Math.floor(f), u = f - j; return skL(slotX(Math.max(0, Math.min(n - 1, j))), slotX(Math.max(0, Math.min(n - 1, j + 1))), u); };
  const redraw = () => {
    const V = cur(), sv = sSorted(V), qs = sQuartiles(V, method), med = sMedian(V), vmax = Math.max(...V.map(Math.abs)) || 1;
    const midSlots = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
    items.forEach((it, i) => {
      const e = skSS(skStag(S0.order, i, n, .5)), a = slotX(i), b = slotX(rankOf[i]), up = rankOf[i] > i ? -1 : 1;
      skSet(it.ig, { x: skL(a, b, e), y: (a === b ? 0 : up * Math.sin(Math.PI * e) * size * 1.1) });
      skTx(it.tx, sFmt(V[i], dp));
      if (look === 'bar') { const hh = Math.max(2, V[i] / vmax * h); skD(it.body, `M${skF(-bw / 2)} 0V${skF(-hh)}H${skF(bw / 2)}V0Z`); skSet(it.tx, { x: 0, y: -hh - 12 }); skD(it.halo, skRect(bw + 14, hh + 14, 8, 0, -hh / 2)); }
      let lk = 0, lc = SC.sample; for (const c in S0.lit) { const L = S0.lit[c]; if (L.set.has(i) && L.k > lk) { lk = L.k; lc = c; } }
      const isMid = S0.order > .99 && midSlots.includes(rankOf[i]);
      const hk = Math.max(lk, isMid ? S0.med : 0), hc = lk >= (isMid ? S0.med : 0) && lk > 0 ? lc : SC.median;
      skO(it.halo, hk); skA(it.halo, 'fill', hc); skA(it.halo, 'stroke', hc);
      if (look === 'bar') skA(it.body, 'fill', skMix(color, hc, hk * .6));
    });
    rankTs.forEach(t => skO(t, S0.ranks));
    const topY = look === 'bar' ? -Math.max(...V.map(v => Math.max(2, v / vmax * h))) - 50 : itemTop - 20;
    skTx(medT, 'median = ' + fmt(med)); skSet(medT, { x: (slotX(midSlots[0]) + slotX(midSlots[midSlots.length - 1])) / 2, y: topY }); skO(medT, S0.med);
    // halves
    const hn = Math.floor(n / 2), hy = baseY + 4;
    [[0, hn - 1], [n - hn, n - 1]].forEach(([a, b], j) => { skD(halfB[j], skBracketD(slotX(a) - bw / 2, slotX(b) + bw / 2, hy, -1, 10)); skO(halfB[j], S0.halves); skSet(halfT[j], { x: (slotX(a) + slotX(b)) / 2, y: hy + 26 }); skO(halfT[j], S0.halves); });
    // quartiles
    const qv = [qs.q1, qs.q2, qs.q3], qp = qs.pos;
    cuts.forEach((c, j) => { const cx = posX(qp[j]), ty = topY - 40 - (j % 2) * 28; skD(c, (Number.isInteger(qp[j]) ? '' : `M${skF(cx)} ${skF(baseY - 6)}V${skF(look === 'bar' ? -6 : itemTop - 6)}`) + `M${skF(cx)} ${skF(topY - 22)}V${skF(ty + 6)}`); skO(c, S0.q); skTx(cutT[j], `Q${j + 1} = ${sFmt(qv[j], dp)}`); skSet(cutT[j], { x: cx, y: ty }); skO(cutT[j], S0.q); });
    const iy = topY - 112, x1 = posX(qp[0]), x3 = posX(qp[2]);
    skD(iqrB, skBracketD(x1, x3, iy, 1, 14)); skO(iqrB, S0.iqr);
    skTx(iqrT, `IQR = ${sFmt(qs.q3, dp)} − ${sFmt(qs.q1, dp)} = ${sFmt(qs.iqr, dp)}`); skSet(iqrT, { x: (x1 + x3) / 2, y: iy - 14 }); skO(iqrT, S0.iqr);
    const ry = topY - 172;
    skD(rngB, skBracketD(slotX(0) - bw / 2, slotX(n - 1) + bw / 2, ry, 1, 14)); skO(rngB, S0.range);
    skTx(rngT, `range = ${sFmt(sv[n - 1], dp)} − ${sFmt(sv[0], dp)} = ${sFmt(sv[n - 1] - sv[0], dp)}`); skSet(rngT, { x: 0, y: ry - 14 }); skO(rngT, S0.range);
    const bounds = [-w / 2, posX(qp[0]), posX(qp[1]), posX(qp[2]), w / 2];
    washes.forEach((e, q) => { skD(e, `M${skF(bounds[q])} ${skF(topY + 10)}H${skF(bounds[q + 1])}V${skF(baseY - 8)}H${skF(bounds[q])}Z`); skO(e, S0.groups); });
    skO(ruler, S0.ruler);
    if (S0.aob) { const j = Math.max(1, Math.min(n, S0.aob.j)), ay = baseY + 100, xr = -w / 2 + w * j / n; skD(aobB, skBracketD(-w / 2, xr, ay, -1, 12)); skO(aobB, S0.aob.k); skTx(aobT, `${j} of ${n} at or below = ${sFmt(j / n * 100, 1)} %`); skSet(aobT, { x: Math.max(-w / 2 + 170, xr / 2 - w / 4), y: ay + 30 }); skO(aobT, S0.aob.k); }
    else { skO(aobB, 0); skO(aobT, 0); }
  };
  redraw();
  const self = Object.assign(g, {
    order(k) { S0.order = skK(k); redraw(); return self; },
    ranks(k) { S0.ranks = skK(k); redraw(); return self; },
    lit(indices, k, c = SC.sample) { S0.lit[c] = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    median(k) { S0.med = skK(k); redraw(); return self; },
    halves(k) { S0.halves = skK(k); redraw(); return self; },
    quartiles(k) { S0.q = skK(k); redraw(); return self; },
    iqr(k) { S0.iqr = skK(k); redraw(); return self; },
    range(k) { S0.range = skK(k); redraw(); return self; },
    groups(k) { S0.groups = skK(k); redraw(); return self; },
    ruler(k) { S0.ruler = skK(k); redraw(); return self; },
    atOrBelow(j, k) { S0.aob = { j, k: skK(k) }; redraw(); return self; },
    value(i, v, k) { S0.vals[i] = { v, k: skK(k) }; redraw(); return self; },
    pt(i) { const t = st(items[i].ig); return skOut(g, [t.x, t.y]); },
    slotX,
  });
  return self;
}

// boxPlot(p, {x, y, s, o, groups: [{label, values | five: {min, q1, med, q3, max}, out: [values], color}], min, max, w = 1000,
//   bh = 70, gap = 46, method = 'halves', fences = false, unit, step, dp}): horizontal box-and-whisker plots over one
//   axis (at the bottom), groups top to bottom; origin at the plot's centre. From values: quartiles by method,
//   whiskers to the smallest and largest values (the lecture's plot; fences: true ends them at 1.5 IQR and draws what
//   lies beyond as outliers). Group labels sit left of the plot.
//   .grow(k) the parts in order: the five marks, the box (from the median out), the median line, the whiskers;
//   .labels(k) the five numbers over each box; .iqr(k) teal bracket under the box, "IQR = 4"; .outliers(k) red ringed
//   dots; .guide(v, k) a dashed vertical line at v across all groups; .focus(i, k) dims the other groups; .five(i)
function boxPlot(p, { x = 0, y = 0, s = 1, o = 1, groups = [], min, max, w = 1000, bh = 70, gap = 46, method = 'halves', fences = false, unit = '', step, dp = null } = {}) {
  const fiveOf = gr => {
    if (gr.five) return { ...gr.five, out: gr.out || [] };
    const q = sQuartiles(gr.values, method), v = sSorted(gr.values);
    if (!fences) return { min: v[0], q1: q.q1, med: q.q2, q3: q.q3, max: v[v.length - 1], out: gr.out || [] };
    const loF = q.q1 - 1.5 * q.iqr, hiF = q.q3 + 1.5 * q.iqr, inside = v.filter(t => t >= loF && t <= hiF);
    return { min: inside[0], q1: q.q1, med: q.q2, q3: q.q3, max: inside[inside.length - 1], out: v.filter(t => t < loF || t > hiF) };
  };
  const F5 = groups.map(fiveOf), all = F5.flatMap(f => [f.min, f.max, ...f.out]);
  const lo = min ?? Math.min(...all), hi = max ?? Math.max(...all), H = groups.length * bh + (groups.length - 1) * gap;
  const g = G(p, { x, y, s, o }), axG = G(g, { y: H / 2 + 70 });
  const { px } = skAxis(axG, { min: lo, max: hi, w, step, unit });
  const guide = path(g, 'M0 0', { stroke: SC.ink, 'stroke-width': 2.5, 'stroke-dasharray': '8 8' }); put(guide, { o: 0 });
  const rows = groups.map((gr, i) => {
    const f = F5[i], cy = -H / 2 + bh / 2 + i * (bh + gap), rg = G(g, { x: 0, y: cy }), c = gr.color || SC.iqr;
    skText(rg, gr.label || '', { x: -w / 2 - 30, y: 8, size: 22, anchor: 'end', weight: 800 });
    const marks = path(rg, [f.min, f.q1, f.med, f.q3, f.max].map(v => `M${skF(px(v))} ${skF(-bh / 2 - 6)}V${skF(-bh / 2 + 4)}`).join(''), { stroke: SC.dim, 'stroke-width': 3 });
    const wh = path(rg, 'M0 0', { stroke: SC.ink, 'stroke-width': 3.5 }), box = path(rg, 'M0 0', { fill: c, 'fill-opacity': .45, stroke: SC.ink, 'stroke-width': 3 }), med = path(rg, 'M0 0', { stroke: SC.median, 'stroke-width': 5 });
    const lab = G(rg, { o: 0 });
    [['min', f.min], ['Q1', f.q1], ['median', f.med], ['Q3', f.q3], ['max', f.max]].forEach(([, v], j) => skText(lab, sFmt(v, dp), { x: px(v), y: -bh / 2 - 12 - (j % 2) * 22, size: 18, weight: 800, fill: j === 2 ? SC.median : SC.ink }));
    const iqB = path(rg, skBracketD(px(f.q1), px(f.q3), bh / 2 + 10, -1, 10), { stroke: SC.iqr, 'stroke-width': 3.5 }), iqT = skText(rg, 'IQR = ' + sFmt(f.q3 - f.q1, dp), { x: (px(f.q1) + px(f.q3)) / 2, y: bh / 2 + 34, size: 19, fill: SC.iqr, weight: 800 });
    put(iqB, { o: 0 }); put(iqT, { o: 0 });
    const outs = f.out.map(v => { const og = G(rg, { x: px(v), y: 0 }); mk('circle', { r: 9, fill: SC.outlier }, og); mk('circle', { r: 15, fill: 'none', stroke: SC.outlier, 'stroke-width': 3 }, og); put(og, { x: px(v), y: 0, o: 0 }); return og; });
    return { rg, f, marks, wh, box, med, lab, iqB, iqT, outs };
  });
  const S0 = { grow: 1, labels: 0, iqr: 0, out: 0, guide: null, fi: -1, fk: 0 };
  const redraw = () => {
    const k = S0.grow;
    rows.forEach((r1, i) => {
      const f = r1.f, km = skRamp(k, 0, .25), kb = skE(k, .25, .5), kd = skRamp(k, .5, .7), kw = skE(k, .7, 1), m = px(f.med);
      skO(r1.marks, km);
      const bl = skL(m, px(f.q1), kb), br = skL(m, px(f.q3), kb);
      skD(r1.box, kb > 0 ? `M${skF(bl)} ${skF(-bh / 2)}H${skF(br)}V${skF(bh / 2)}H${skF(bl)}Z` : 'M0 0'); skO(r1.box, kb > 0 ? 1 : 0);
      skD(r1.med, `M${skF(m)} ${skF(-bh / 2 - 6)}V${skF(skL(-bh / 2 - 6, bh / 2 + 6, kd))}`); skO(r1.med, kd > 0 ? 1 : 0);
      const wl = skL(px(f.q1), px(f.min), kw), wr = skL(px(f.q3), px(f.max), kw);
      skD(r1.wh, kw > 0 ? `M${skF(px(f.q1))} 0H${skF(wl)}M${skF(wl)} ${skF(-bh / 4)}V${skF(bh / 4)}M${skF(px(f.q3))} 0H${skF(wr)}M${skF(wr)} ${skF(-bh / 4)}V${skF(bh / 4)}` : 'M0 0'); skO(r1.wh, kw > 0 ? 1 : 0);
      skO(r1.lab, S0.labels); skO(r1.iqB, S0.iqr); skO(r1.iqT, S0.iqr); r1.outs.forEach(e => skO(e, S0.out));
      skO(r1.rg, S0.fi < 0 || S0.fi === i ? 1 : 1 - .7 * S0.fk);
    });
    if (S0.guide) { const gx = px(S0.guide.v); skD(guide, `M${skF(gx)} ${skF(-H / 2 - 30)}V${skF(H / 2 + 66)}`); skO(guide, S0.guide.k); } else skO(guide, 0);
  };
  redraw();
  const self = Object.assign(g, {
    grow(k) { S0.grow = skK(k); redraw(); return self; },
    labels(k) { S0.labels = skK(k); redraw(); return self; },
    iqr(k) { S0.iqr = skK(k); redraw(); return self; },
    outliers(k) { S0.out = skK(k); redraw(); return self; },
    guide(v, k) { S0.guide = { v, k: skK(k) }; redraw(); return self; },
    focus(i, k) { S0.fi = i; S0.fk = skK(k); redraw(); return self; },
    five(i) { return { ...rows[i].f }; },
  });
  return self;
}

/* ---------- tables, tiles and stacks ---------- */
// dataTable(p, {x, y, s, o, cols: [{title, w = 160, align = 'middle' | 'start', color}] | titles, rows: [[cell …] …],
//   total: [cell …], rowH = 44, headH = 52, size = 21}): a header row on a #152a45 panel (a coloured underline per
//   column with a color), rules #2c4568, a bold total row; origin at the table's centre. Cells are strings or numbers
//   (numbers in the book's style, sFmt).
//   .rows(k) reveals the rows in order (the total last); .col(c, k) shows column c's body cells (default all 1);
//   .hiRow(r, k, color = gold) and .hiCol(c, k, color) highlight bars; .ring(r, c, k, color = gold) a ring round a cell;
//   .text(r, c, str) sets a cell's text (immediate); .swap(r, c, from, to, k) fades from out, then to in;
//   .strike(r, k) a red line through a row; .rowOut(r, k) the row slides right and fades;
//   .pt(r, c) a cell's centre in the parent (r = -1 the header, r = 'total'); .w .h the size
function dataTable(p, { x = 0, y = 0, s = 1, o = 1, cols = [], rows = [], total = null, rowH = 44, headH = 52, size = 21 } = {}) {
  const C = cols.map(c => (typeof c === 'string' ? { title: c } : c)).map(c => ({ w: 160, align: 'middle', ...c }));
  const W = C.reduce((a, c) => a + c.w, 0), nr = rows.length + (total ? 1 : 0), H = headH + nr * rowH;
  const g = G(p, { x, y, s, o }), left = -W / 2, top = -H / 2;
  const colX = []; { let xx = left; for (const c of C) { colX.push(xx); xx += c.w; } }
  const cx = (c, align) => (align === 'start' ? colX[c] + 14 : align === 'end' ? colX[c] + C[c].w - 14 : colX[c] + C[c].w / 2);
  const rowY = r => (r === 'total' ? top + headH + rows.length * rowH + rowH / 2 : r < 0 ? top + headH / 2 : top + headH + r * rowH + rowH / 2);
  path(g, skRect(W, H, 10), { fill: SC.card, stroke: SC.rule, 'stroke-width': 2.5 });
  const colHi = C.map((c, j) => { const e = path(g, `M${skF(colX[j] + 2)} ${skF(top + headH)}h${skF(c.w - 4)}v${skF(nr * rowH - 2)}h${skF(-c.w + 4)}Z`, { fill: SC.sample, 'fill-opacity': .16, stroke: 'none' }); put(e, { o: 0 }); return e; });
  path(g, `M${skF(left + 10)} ${skF(top)}H${skF(-left - 10)}Q${skF(-left)} ${skF(top)} ${skF(-left)} ${skF(top + 10)}V${skF(top + headH)}H${skF(left)}V${skF(top + 10)}Q${skF(left)} ${skF(top)} ${skF(left + 10)} ${skF(top)}Z`, { fill: SC.header, stroke: 'none' });
  C.forEach((c, j) => {
    skText(g, c.title, { x: cx(j, c.align), y: top + headH / 2 + size * .36, size, anchor: c.align, weight: 800 });
    if (c.color) path(g, `M${skF(colX[j] + 8)} ${skF(top + headH - 4)}h${skF(c.w - 16)}`, { stroke: c.color, 'stroke-width': 4 });
  });
  let rules = ''; for (let r = 1; r < rows.length; r++) rules += `M${skF(left)} ${skF(top + headH + r * rowH)}H${skF(-left)}`;
  for (let j = 1; j < C.length; j++) rules += `M${skF(colX[j])} ${skF(top)}V${skF(top + H)}`;
  path(g, rules, { stroke: SC.rule, 'stroke-width': 2 });
  if (total) path(g, `M${skF(left)} ${skF(top + headH + rows.length * rowH - 3)}H${skF(-left)}M${skF(left)} ${skF(top + headH + rows.length * rowH + 2)}H${skF(-left)}`, { stroke: SC.dim, 'stroke-width': 2 });
  const fmtCell = v => (typeof v === 'number' ? sFmt(v) : String(v ?? ''));
  const all = [...rows, ...(total ? [total] : [])];
  const R = all.map((row, r) => {
    const yy = r === rows.length ? rowY('total') : rowY(r), rg = G(g, { x: 0, y: yy });
    const hi = path(rg, skRect(W - 6, rowH - 6, 6), { fill: SC.sample, 'fill-opacity': .22, stroke: SC.sample, 'stroke-width': 2 }); put(hi, { o: 0 });
    const cells = C.map((c, j) => skText(rg, fmtCell(row[j]), { x: cx(j, c.align), y: size * .36, size, anchor: c.align, weight: r === rows.length ? 800 : 600 }));
    const rings = C.map((c, j) => { const e = path(rg, skRect(c.w - 8, rowH - 8, 8, colX[j] + c.w / 2, 0), { fill: 'none', stroke: SC.sample, 'stroke-width': 3.5 }); put(e, { o: 0 }); return e; });
    const strike = path(rg, `M${skF(left + 8)} 0H${skF(-left - 8)}`, { stroke: SC.bad, 'stroke-width': 4 }); put(strike, { o: 0 });
    return { rg, yy, hi, cells, rings, strike };
  });
  const S0 = { rows: 1, col: {}, hiRow: {}, hiCol: {}, ring: {}, text: {}, swap: {}, strike: {}, out: {} };
  const redraw = () => {
    const N = R.length;
    R.forEach((row, r) => {
      const ok = S0.out[r] || 0;
      skSet(row.rg, { x: ok * 260, y: row.yy }); skO(row.rg, skRamp(S0.rows * N - r, 0, 1) * (1 - ok));
      const h1 = S0.hiRow[r]; skO(row.hi, h1 ? h1.k : 0); if (h1) { skA(row.hi, 'fill', h1.c); skA(row.hi, 'stroke', h1.c); }
      row.cells.forEach((t, j) => {
        const key = r + ',' + j, sw = S0.swap[key];
        if (sw) skSwap(t, fmtCell(sw.from), fmtCell(sw.to), sw.k);
        else { if (key in S0.text) skTx(t, S0.text[key]); skO(t, S0.col[j] ?? 1); }
        const rg1 = S0.ring[key]; skO(row.rings[j], rg1 ? rg1.k : 0); if (rg1) skA(row.rings[j], 'stroke', rg1.c);
      });
      skO(row.strike, S0.strike[r] || 0);
    });
    colHi.forEach((e, j) => { const h1 = S0.hiCol[j]; skO(e, h1 ? h1.k : 0); if (h1) skA(e, 'fill', h1.c); });
  };
  redraw();
  const rIdx = r => (r === 'total' ? rows.length : r);
  const self = Object.assign(g, {
    w: W, h: H,
    rows(k) { S0.rows = skK(k); redraw(); return self; },
    col(c, k) { S0.col[c] = skK(k); redraw(); return self; },
    hiRow(r, k, c = SC.sample) { S0.hiRow[rIdx(r)] = { k: skK(k), c }; redraw(); return self; },
    hiCol(c, k, col = SC.sample) { S0.hiCol[c] = { k: skK(k), c: col }; redraw(); return self; },
    ring(r, c, k, col = SC.sample) { S0.ring[rIdx(r) + ',' + c] = { k: skK(k), c: col }; redraw(); return self; },
    text(r, c, str) { S0.text[rIdx(r) + ',' + c] = fmtCell(str); redraw(); return self; },
    swap(r, c, from, to, k) { S0.swap[rIdx(r) + ',' + c] = { from, to, k: skK(k) }; redraw(); return self; },
    strike(r, k) { S0.strike[rIdx(r)] = skK(k); redraw(); return self; },
    rowOut(r, k) { S0.out[rIdx(r)] = skK(k); redraw(); return self; },
    pt(r, c) { return skOut(g, [cx(c, 'middle'), rowY(r)]); },
  });
  return self;
}

// freqTable(p, {x, y, s, o, values, order, classes: {start, width, n, unit = 1}, label = 'Value', cols = ['f', 'rel',
//   'cum', 'cumRel'], dp = 1, total = true, colW, …dataTable options}): a frequency table COMPUTED from the raw values
//   (sFreq, or sClassFreq for class intervals "20–29"): f, relative %, cumulative f, cumulative %, and a total row
//   (n, 100 %). Column titles: f "Frequency (f)", rel "Relative (%)", cum "Cumulative f", cumRel "Cumulative (%)".
//   All dataTable setters, plus .tally(k): the f cells count up the first k × n values as they come (a page reveals
//   the other columns with .col(c, k)); .table the computed rows
const S_FCOL = { f: ['Frequency (f)', 180], rel: ['Relative (%)', 170], cum: ['Cumulative f', 170], cumRel: ['Cumulative (%)', 190] };
function freqTable(p, { values = [], order, classes, label = 'Value', cols = ['f', 'rel', 'cum', 'cumRel'], dp = 1, total = true, colW = 200, ...rest } = {}) {
  const tab = classes ? sClassFreq(values, classes.start, classes.width, classes.n, classes.unit ?? 1) : sFreq(values, order);
  const N = values.length;
  const cell = (row, c) => (c === 'f' ? row.f : c === 'rel' ? sFmt(row.rel, dp) : c === 'cum' ? row.cum : sFmt(row.cumRel, dp));
  const rows = tab.map(row => [classes ? row.label : row.value, ...cols.map(c => cell(row, c))]);
  const tot = total ? ['Total', ...cols.map(c => (c === 'f' ? N : c === 'rel' ? sFmt(100, dp) : '—'))] : null;
  const t = dataTable(p, { cols: [{ title: label, w: colW }, ...cols.map(c => ({ title: S_FCOL[c][0], w: S_FCOL[c][1] }))], rows, total: tot, ...rest });
  const fc = cols.indexOf('f') + 1, keys = tab.map(r => (classes ? r : r.value));
  const binOf = v => (classes ? tab.findIndex(r => v >= r.lo && v <= r.hi + (classes.unit ?? 1) - 1e-9) : keys.indexOf(v));
  return Object.assign(t, {
    table: tab,
    tally(k) {
      const m = Math.round(skK(k) * N), cnt = new Array(tab.length).fill(0);
      for (let i = 0; i < m; i++) { const b = binOf(values[i]); if (b >= 0) cnt[b]++; }
      if (fc > 0) { cnt.forEach((c, r) => t.text(r, fc, c)); if (total) t.text('total', fc, m); }
      return t;
    },
  });
}

// dotStacks(p, {x, y, s, o, values, cats | classes: {start, width, n, unit}, w = 1000, h = 340, r = 11, colors, perRow = 20,
//   chipW = 50, label}): the raw values as chips in rows on top (in the data's order); each sends a dot down into its
//   category's stack (or class interval's). Counts are computed (sFreq / sBins). Origin at the centre; the base line
//   at y = h/2. .drop(k) dots fly down in the data's order (a landed chip dims); .counts(k) a count over each stack;
//   .bars(k) a bar round each stack (dots → bar chart); .chips(k) the source chips (default 1); .lit(j, k) one stack;
//   .counts() → the counts
function dotStacks(p, { x = 0, y = 0, s = 1, o = 1, values = [], cats, classes, w = 1000, h = 340, r = 11, colors, perRow = 20, chipW = 50, label = '' } = {}) {
  const g = G(p, { x, y, s, o });
  const tab = classes ? sClassFreq(values, classes.start, classes.width, classes.n, classes.unit ?? 1) : null;
  const C = tab ? tab.map(t => t.label) : (cats || sFreq(values).map(t => t.value));
  const K = C.length, colOf = v => (tab ? tab.findIndex(t => v >= t.lo && v <= t.hi + (classes.unit ?? 1) - 1e-9) : C.indexOf(v));
  const colX = j => -w / 2 + w * (j + .5) / K, base = h / 2, sp = 2 * r + 3, perCol = Math.max(1, Math.floor((h - 50) / sp));
  path(g, `M${skF(-w / 2 - 10)} ${skF(base)}H${skF(w / 2 + 10)}`, { stroke: SC.ink, 'stroke-width': 3 });
  C.forEach((c, j) => skText(g, String(c), { x: colX(j), y: base + 32, size: 20, weight: 700, fill: SC.dim }));
  if (label) skText(g, label, { y: base + 66, size: 21, weight: 700, fill: SC.dim });
  const counts = new Array(K).fill(0), slot = values.map(v => { const j = colOf(v); const q = counts[j]++; return [j, q]; });
  const barEls = C.map((_, j) => { const e = path(g, 'M0 0', { fill: (colors || SC.series)[j % (colors || SC.series).length], 'fill-opacity': .3, stroke: SC.ink, 'stroke-width': 2.5 }); put(e, { o: 0 }); return e; });
  const hiEls = C.map(() => { const e = path(g, 'M0 0', { fill: SC.sample, 'fill-opacity': .15, stroke: SC.sample, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }); put(e, { o: 0 }); return e; });
  const chipG = G(g), rowsN = Math.ceil(values.length / perRow), cw = Math.min(chipW, (w + 100) / perRow - 6);
  const chipAt = i => [(i % perRow - (Math.min(perRow, values.length) - 1) / 2) * (cw + 6), -h / 2 - 40 - (rowsN - 1 - Math.floor(i / perRow)) * 42];
  const chips = values.map((v, i) => { const [cx, cy] = chipAt(i), cg = G(chipG, { x: cx, y: cy }); path(cg, skRect(cw, 34, 8), { fill: SC.card, stroke: SC.cardEdge, 'stroke-width': 2 }); skText(cg, sFmt(v), { y: 7, size: Math.min(19, cw * .4), weight: 700 }); return cg; });
  const dotEls = values.map((v, i) => { const [j] = slot[i]; const c = mk('circle', { r, fill: (colors || SC.series)[j % (colors || SC.series).length], stroke: SC.board, 'stroke-width': 1.5 }, g); const d = G(g); d.appendChild(c); put(d, { o: 0 }); return d; });
  const cntT = C.map((_, j) => skText(g, String(counts[j]), { x: colX(j), y: 0, size: 24, weight: 800, fill: SC.ink, o: 0 }));
  const ncol = j => Math.max(1, Math.ceil(counts[j] / perCol));
  const dotAt = i => { const [j, q] = slot[i]; return [colX(j) + (Math.floor(q / perCol) - (ncol(j) - 1) / 2) * sp, base - r - 3 - (q % perCol) * sp]; };
  const topOf = j => base - Math.min(perCol, counts[j]) * sp;
  const S0 = { drop: 1, counts: 0, bars: 0, chips: 1, lit: {} };
  const redraw = () => {
    const n = values.length;
    values.forEach((v, i) => {
      const e = skSS(skStag(S0.drop, i, n, .25)), [ax, ay] = chipAt(i), [bx, by] = dotAt(i);
      skSet(dotEls[i], { x: skL(ax, bx, e), y: skL(ay, by, e) - Math.sin(Math.PI * e) * 40 }); skO(dotEls[i], e > 0 ? 1 : 0);
      skO(chips[i], S0.chips * (1 - .6 * skRamp(e, .6, 1)));
    });
    C.forEach((_, j) => {
      const L = colX(j) - ncol(j) * sp / 2 - 10, Rr = colX(j) + ncol(j) * sp / 2 + 10, tp = topOf(j) - 6;
      skD(barEls[j], counts[j] ? `M${skF(L)} ${skF(base)}V${skF(tp)}H${skF(Rr)}V${skF(base)}Z` : 'M0 0'); skO(barEls[j], S0.bars);
      skD(hiEls[j], skRect(Math.max(60, Rr - L + 16), base - tp + 26, 12, colX(j), (base + tp) / 2 - 4)); skO(hiEls[j], S0.lit[j] || 0);
      skSet(cntT[j], { x: colX(j), y: tp - 14 }); skO(cntT[j], S0.counts);
    });
  };
  redraw();
  const self = Object.assign(g, {
    drop(k) { S0.drop = skK(k); redraw(); return self; },
    counts(k) { if (k === undefined) return counts.slice(); S0.counts = skK(k); redraw(); return self; },
    bars(k) { S0.bars = skK(k); redraw(); return self; },
    chips(k) { S0.chips = skK(k); redraw(); return self; },
    lit(j, k) { S0.lit[j] = skK(k); redraw(); return self; },
  });
  return self;
}

// numberTiles(p, {x, y, s, o, values, cols = 10, size = 46, gap = 8, color = cream, dp}): the raw numbers as rounded tiles
// in a grid (origin at its centre). .fly(fn, k, spread = .4) tile i flies (staggered, in an arc) to fn(i) = [x, y] in the
// PARENT's coordinates (null: stays); .tint(indices, color, k); .fade(indices, k) to .2; .lit(indices, k) gold edge;
// .pt(i) a tile's home in the parent
function numberTiles(p, { x = 0, y = 0, s = 1, o = 1, values = [], cols = 10, size = 46, gap = 8, color = SC.data, dp = null } = {}) {
  const g = G(p, { x, y, s, o }), n = values.length, rows = Math.ceil(n / cols), tw0 = Math.max(size, ...values.map(v => skMeasure(sFmt(v, dp), size * .44, 800) + 16));
  const home = i => [(i % cols - (Math.min(cols, n) - 1) / 2) * (tw0 + gap), (Math.floor(i / cols) - (rows - 1) / 2) * (size + gap)];
  const tiles = values.map((v, i) => {
    const [hx, hy] = home(i), tg = G(g, { x: hx, y: hy });
    const bg = path(tg, skRect(tw0, size, 9), { fill: SC.card, stroke: SC.cardEdge, 'stroke-width': 2.5 });
    skText(tg, sFmt(v, dp), { y: size * .16, size: size * .44, weight: 800, fill: color });
    return { tg, bg };
  });
  const S0 = { fly: null, tints: {}, fade: { set: new Set(), k: 0 }, lit: { set: new Set(), k: 0 } };
  const redraw = () => {
    tiles.forEach((t, i) => {
      const [hx, hy] = home(i); let px = hx, py = hy;
      if (S0.fly) { const tgt = S0.fly.fn(i); if (tgt) { const [lx, ly] = skIn(g, tgt), e = skSS(skStag(S0.fly.k, i, n, S0.fly.spread)); px = skL(hx, lx, e); py = skL(hy, ly, e) - Math.sin(Math.PI * e) * 50; } }
      skSet(t.tg, { x: px, y: py });
      let c = SC.card; for (const tc in S0.tints) { const tt = S0.tints[tc]; if (tt.set.has(i)) c = skMix(c, tc, tt.k * .7); }
      skA(t.bg, 'fill', c);
      const lk = S0.lit.set.has(i) ? S0.lit.k : 0; skA(t.bg, 'stroke', skMix(SC.cardEdge, SC.sample, lk)); skA(t.bg, 'stroke-width', lk > .5 ? 4 : 2.5);
      skO(t.tg, 1 - .8 * (S0.fade.set.has(i) ? S0.fade.k : 0));
    });
  };
  redraw();
  const self = Object.assign(g, {
    fly(fn, k, spread = .4) { S0.fly = { fn, k: skK(k), spread }; redraw(); return self; },
    tint(indices, c, k) { S0.tints[c] = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    fade(indices, k) { S0.fade = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    lit(indices, k) { S0.lit = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    pt(i) { return skOut(g, home(i)); },
  });
  return self;
}

/* ---------- charts ---------- */
// a plot frame centred at the origin: y axis with nice ticks and faint grid lines, x base line; → py(v)
function skFrame(p, { w, h, ymin = 0, ymax, ylab = '', xlab = '', yStep, size = 19, fmt = v => sFmt(v) } = {}) {
  const nice = yStep ? { ticks: (() => { const L = []; for (let v = ymin; v <= ymax + 1e-9; v += yStep) L.push(+v.toFixed(10)); return L; })(), hi: ymax } : skNice(ymin, ymax, 5);
  const top = nice.hi, py = skScale(ymin, top, h / 2, -h / 2);
  path(p, nice.ticks.filter(v => v > ymin).map(v => `M${skF(-w / 2)} ${skF(py(v))}H${skF(w / 2)}`).join('') || 'M0 0', { stroke: SC.rule, 'stroke-width': 1.5 });
  path(p, `M${skF(-w / 2)} ${skF(-h / 2 - 16)}V${skF(h / 2)}H${skF(w / 2 + 16)}`, { stroke: SC.ink, 'stroke-width': 3 });
  nice.ticks.forEach(v => { path(p, `M${skF(-w / 2 - 8)} ${skF(py(v))}H${skF(-w / 2)}`, { stroke: SC.ink, 'stroke-width': 2.5 }); skText(p, fmt(v), { x: -w / 2 - 14, y: py(v) + 7, size, anchor: 'end', weight: 600, fill: SC.dim }); });
  if (ylab) { const t = skText(p, ylab, { size: size + 1, weight: 700, fill: SC.dim }); put(t, { x: -w / 2 - 92, y: 0, r: -90 }); }
  if (xlab) skText(p, xlab, { y: h / 2 + 70, size: size + 1, weight: 700, fill: SC.dim });
  return { py, top };
}
// a dense polyline along skSmooth's curve (for partial drawing)
function skSmoothPts(pts, steps = 8) {
  const n = pts.length; if (n < 3) return pts.slice();
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], out = [pts[0]];
  let cur = pts[0];
  for (let i = 1; i < n - 1; i++) {
    const c = pts[i], e = mid(pts[i], pts[i + 1]);
    for (let q = 1; q <= steps; q++) { const t = q / steps; out.push([(1 - t) ** 2 * cur[0] + 2 * (1 - t) * t * c[0] + t * t * e[0], (1 - t) ** 2 * cur[1] + 2 * (1 - t) * t * c[1] + t * t * e[1]]); }
    cur = e;
  }
  out.push(pts[n - 1]);
  return out;
}

// barChart(p, {x, y, s, o, cats, values, color, series: [{name, values, color}], w = 900, h = 420, max, ylab, xlab,
//   totalColor = cream, gap = .35, dp}): bars of equal width with gaps, heights = the values (a frequency, a count);
//   origin at the plot's centre. With several series: .mode(m) morphs 0 = simple (one bar per category, the total),
//   1 = clustered (side by side), 2 = component (stacked, coloured).
//   .grow(k) bars rise left to right; .values(k) value labels (totals in simple mode, each bar's when clustered, each
//   part's when stacked); .legend(k); .lit(c, k) dims the other categories to .3; .pt(c) the top of category c's bar
function barChart(p, { x = 0, y = 0, s = 1, o = 1, cats = [], values, color = SC.graphs, series, w = 900, h = 420, max, ylab = '', xlab = '', totalColor = SC.data, gap = .35, dp = null } = {}) {
  const SR = series || [{ name: '', values, color }], K = cats.length, NS = SR.length;
  const totals = cats.map((_, c) => SR.reduce((a, sr) => a + (sr.values[c] || 0), 0));
  const g = G(p, { x, y, s, o }), fg = G(g);
  const { py } = skFrame(fg, { w, h, ymax: max ?? Math.max(...totals), ylab, xlab });
  const slotW = w / K, bw = slotW * (1 - gap), cx = c => -w / 2 + slotW * (c + .5);
  cats.forEach((c, j) => skText(g, String(c), { x: cx(j), y: h / 2 + 34, size: 20, weight: 700 }));
  const rects = SR.map(sr => cats.map(() => path(g, 'M0 0', { fill: sr.color || color, stroke: SC.board, 'stroke-width': 2 })));
  const valT = SR.map(() => cats.map(() => skText(g, '', { size: 18, weight: 800, o: 0 })));
  const totT = cats.map(() => skText(g, '', { size: 20, weight: 800, o: 0 }));
  const leg = G(g, { x: w / 2 + 40, y: -h / 2 + 10, o: 0 });
  if (NS > 1) SR.forEach((sr, i) => { path(leg, skRect(24, 24, 5, 12, i * 38), { fill: sr.color }); skText(leg, sr.name, { x: 34, y: i * 38 + 8, size: 20, anchor: 'start', weight: 700 }); });
  const S0 = { grow: 1, mode: 0, values: 0, legend: 0, lit: null, lk: 0 };
  const redraw = () => {
    const m = NS > 1 ? S0.mode : 2;
    cats.forEach((_, c) => {
      const gk = skSS(skStag(S0.grow, c, K, .4)), f = S0.lit == null || S0.lit === c ? 1 : 1 - .7 * S0.lk;
      let cum = 0;
      SR.forEach((sr, si) => {
        const v = sr.values[c] || 0;
        const st0 = { x0: cx(c) - bw / 2, x1: cx(c) + bw / 2, y0: cum, y1: cum + v };
        const sub = bw / NS, cl = { x0: cx(c) - bw / 2 + si * sub + sub * .04, x1: cx(c) - bw / 2 + (si + 1) * sub - sub * .04, y0: 0, y1: v };
        const u = m <= 1 ? skSS(m) : skSS(2 - m), G0 = {}; for (const key in st0) G0[key] = skL(st0[key], cl[key], u);
        cum += v;
        const y0 = py(G0.y0 * gk), y1 = py(G0.y1 * gk);
        skD(rects[si][c], Math.abs(y1 - y0) > .3 ? `M${skF(G0.x0)} ${skF(y0)}V${skF(y1)}H${skF(G0.x1)}V${skF(y0)}Z` : 'M0 0');
        skA(rects[si][c], 'fill', NS > 1 ? skMix(totalColor, sr.color || color, Math.min(1, m)) : (sr.color || color)); skO(rects[si][c], f);
        const showEach = NS > 1 ? Math.max(skBump(m, .4, 1.6) > .7 ? 1 : 0, 0) : 0, inside = NS > 1 && m >= 1.6 && (G0.y1 - G0.y0) > 0;
        const vt = valT[si][c]; skTx(vt, sFmt(v, dp));
        if (NS === 1) { skSet(vt, { x: (G0.x0 + G0.x1) / 2, y: y1 - 12 }); skO(vt, S0.values * gk * f); }
        else { skSet(vt, { x: (G0.x0 + G0.x1) / 2, y: inside ? (y0 + y1) / 2 + 7 : y1 - 12 }); skA(vt, 'fill', inside ? SC.board : SC.ink); skO(vt, S0.values * gk * f * (showEach || (inside && Math.abs(y1 - y0) > 26) ? 1 : 0)); }
      });
      const tt = totT[c]; skTx(tt, sFmt(totals[c], dp)); skSet(tt, { x: cx(c), y: py(totals[c] * gk) - 12 });
      skO(tt, NS > 1 ? S0.values * gk * f * (m < .4 || m >= 1.6 ? 1 : 0) : 0);
    });
    skO(leg, S0.legend);
  };
  redraw();
  const self = Object.assign(g, {
    grow(k) { S0.grow = skK(k); redraw(); return self; },
    mode(m) { S0.mode = Math.round(Math.max(0, Math.min(2, +m || 0)) * 1000) / 1000; redraw(); return self; },
    values(k) { S0.values = skK(k); redraw(); return self; },
    legend(k) { S0.legend = skK(k); redraw(); return self; },
    lit(c, k) { S0.lit = c; S0.lk = skK(k); redraw(); return self; },
    pt(c) { return skOut(g, [cx(c), py(totals[c])]); },
  });
  return self;
}

// riskBars(p, {x, y, s, o, values: [a, b] (%), labels, colors, h = 300, bw = 130, gap = 150, dp = 0, ratio = 'b/a',
//   ratioLabel = 'risk ratio'}): two bars with % labels and a ratio badge between them, computed from the current values
//   ("risk ratio = 2.0"); origin at the base line's centre. .grow(k); .ratio(k) the badge; .value(i, v, k) a bar's value
//   changes (reported vs true), labels and ratio follow
function riskBars(p, { x = 0, y = 0, s = 1, o = 1, values = [10, 20], labels = ['', ''], colors = [SC.independent, SC.dependent], h = 300, bw = 130, gap = 150, dp = 0, ratio = 'b/a', ratioLabel = 'risk ratio' } = {}) {
  const g = G(p, { x, y, s, o }), vmax = Math.max(...values, 1) * 1.15;
  path(g, `M${skF(-gap / 2 - bw - 40)} 0H${skF(gap / 2 + bw + 40)}`, { stroke: SC.ink, 'stroke-width': 3 });
  const xs = [-gap / 2 - bw / 2, gap / 2 + bw / 2];
  const bars = xs.map((bx, i) => { const r = path(g, 'M0 0', { fill: colors[i] }); const t = skText(g, '', { x: bx, y: 0, size: 26, weight: 800 }); skText(g, labels[i], { x: bx, y: 36, size: 21, weight: 700, fill: SC.dim }); return { r, t, bx }; });
  const badge = G(g, { x: 0, y: -h - 50, o: 0 }); path(badge, skRect(260, 50, 25), { fill: SC.card, stroke: SC.sample, 'stroke-width': 3 }); const bt = skText(badge, '', { y: 8, size: 23, weight: 800, fill: SC.sample });
  const S0 = { grow: 1, ratio: 0, vals: {} };
  const cur = () => values.map((v, i) => { const m = S0.vals[i]; return m ? skV(skL(v, m.v, m.k)) : v; });
  const redraw = () => {
    const V = cur();
    bars.forEach((b, i) => { const hh = V[i] / vmax * h * skSS(skStag(S0.grow, i, 2, .6)); skD(b.r, hh > .3 ? `M${skF(b.bx - bw / 2)} 0V${skF(-hh)}H${skF(b.bx + bw / 2)}V0Z` : 'M0 0'); skTx(b.t, sFmt(V[i], dp) + ' %'); skSet(b.t, { x: b.bx, y: -hh - 14 }); skO(b.t, skRamp(S0.grow, .5, 1)); });
    const rv = ratio === 'b/a' ? V[1] / V[0] : V[0] / V[1];
    skTx(bt, `${ratioLabel} = ${sFmt(rv, 1)}`); skO(badge, S0.ratio);
  };
  redraw();
  const self = Object.assign(g, {
    grow(k) { S0.grow = skK(k); redraw(); return self; },
    ratio(k) { S0.ratio = skK(k); redraw(); return self; },
    value(i, v, k) { S0.vals[i] = { v, k: skK(k) }; redraw(); return self; },
  });
  return self;
}

// histogram(p, {x, y, s, o, values | counts, start, width, bins, widths, w = 900, h = 400, max, xlab, ylab, color,
//   dp}): touching bars, width = the class interval, heights COMPUTED from the raw values (sBins, classes [a, a + width),
//   the last one closed). widths: other class widths to compare (.width(i) moves between them). The x axis keeps one
//   empty class at each end for the polygon to close on. Origin at the plot's centre.
//   .grow(k) bars rise left to right; .width(i) shows the bins of widths[i] (fractional i cross-fades two layers);
//   .counts(k) the count over each bar; .hi(bins, k, color = gold); .fadeBars(k) to .25; .polygon(k) the frequency
//   polygon through the bar tops' midpoints (dots, solid line); .closing(k) its dashed ends down to the midpoints of
//   the empty classes; .curve(k) a smooth curve through the same points; .table() the classes and counts
function histogram(p, { x = 0, y = 0, s = 1, o = 1, values, counts, start = 0, width = 1, bins, widths, w = 900, h = 400, max, xlab = '', ylab = '', color = SC.graphs, dp = null } = {}) {
  const WS = widths || [width];
  const layers = WS.map(wd => {
    let n = bins && wd === WS[0] ? bins : null;
    if (!n) n = counts && wd === WS[0] ? counts.length : Math.max(1, Math.ceil(((values ? Math.max(...values) : start + wd) - start) / wd + 1e-9));
    if (values && start + n * wd <= Math.max(...values) - 1e-9) n++;
    const edges = sEdges(start, wd, n), c = counts && wd === WS[0] ? counts.slice() : sBins(values, edges);
    return { wd, edges, c };
  });
  const L0 = layers[0], xmin = start - L0.wd, xmax = Math.max(...layers.map(l => l.edges[l.edges.length - 1])) + L0.wd;
  const g = G(p, { x, y, s, o }), fg = G(g);
  const { py } = skFrame(fg, { w, h, ymax: max ?? Math.max(...layers.flatMap(l => l.c)), ylab, xlab });
  const px = skScale(xmin, xmax, -w / 2, w / 2);
  L0.edges.forEach(e => { path(g, `M${skF(px(e))} ${skF(h / 2)}V${skF(h / 2 + 8)}`, { stroke: SC.ink, 'stroke-width': 2.5 }); skText(g, sFmt(e, dp), { x: px(e), y: h / 2 + 32, size: 18, weight: 600, fill: SC.dim }); });
  const LG = layers.map(l => {
    const lg = G(g);
    const bars = l.c.map(() => path(lg, 'M0 0', { fill: color, stroke: SC.board, 'stroke-width': 2.5 }));
    const cts = l.c.map(c => skText(lg, String(c), { size: 19, weight: 800, o: 0 }));
    return { lg, bars, cts };
  });
  const pts = L0.c.map((c, i) => [px((L0.edges[i] + L0.edges[i + 1]) / 2), py(c)]);
  const e0 = [px(start - L0.wd / 2), py(0)], e1 = [px(L0.edges[L0.edges.length - 1] + L0.wd / 2), py(0)];
  const curve = path(g, 'M0 0', { stroke: SC.sample, 'stroke-width': 4.5 }); put(curve, { o: 0 });
  const poly = path(g, 'M0 0', { stroke: SC.ink, 'stroke-width': 4 }); put(poly, { o: 0 });
  const close = path(g, 'M0 0', { stroke: SC.ink, 'stroke-width': 3.5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'butt' }); put(close, { o: 0 });
  const pdots = [...pts, e0, e1].map(([qx, qy], i) => { const d = G(g, { x: qx, y: qy }); mk('circle', { r: 7, fill: i < pts.length ? SC.ink : SC.board, stroke: SC.ink, 'stroke-width': 3 }, d); put(d, { x: qx, y: qy, o: 0 }); return d; });
  const smoothPts = skSmoothPts([e0, ...pts, e1], 10);
  const S0 = { grow: 1, width: 0, counts: 0, hi: { set: new Set(), k: 0, c: SC.sample }, fade: 0, poly: 0, close: 0, curve: 0 };
  const redraw = () => {
    const wi = Math.max(0, Math.min(layers.length - 1, S0.width)), a = Math.floor(wi), b = Math.min(layers.length - 1, a + 1), u = wi - a;
    layers.forEach((l, li) => {
      const lo = li === a ? (a === b ? 1 : 1 - u) : li === b ? u : 0, el = LG[li];
      skO(el.lg, lo);
      l.c.forEach((c, i) => {
        const gk = skSS(skStag(S0.grow, i, l.c.length, .35)), x0 = px(l.edges[i]), x1 = px(l.edges[i + 1]), yt = py(c * gk);
        skD(el.bars[i], c * gk > 0 ? `M${skF(x0)} ${skF(py(0))}V${skF(yt)}H${skF(x1)}V${skF(py(0))}Z` : 'M0 0');
        const hk = li === 0 && S0.hi.set.has(i) ? S0.hi.k : 0;
        skA(el.bars[i], 'fill', skMix(color, S0.hi.c, hk)); skO(el.bars[i], 1 - .75 * S0.fade);
        skSet(el.cts[i], { x: (x0 + x1) / 2, y: yt - 16 }); skO(el.cts[i], S0.counts * gk);
      });
    });
    skD(poly, skPoly(skPartial(pts, S0.poly))); skO(poly, S0.poly > 0 ? 1 : 0);
    pts.forEach((_, i) => skO(pdots[i], skRamp(S0.poly * (pts.length - 1) - i + 1, 0, .3) * (S0.poly > 0 ? 1 : 0)));
    const ck = S0.close; skD(close, ck > 0 ? skPoly(skPartial([pts[0], e0], ck)) + skPoly(skPartial([pts[pts.length - 1], e1], ck)) : 'M0 0'); skO(close, ck > 0 ? 1 : 0);
    skO(pdots[pts.length], skRamp(ck, .8, 1)); skO(pdots[pts.length + 1], skRamp(ck, .8, 1));
    skD(curve, skPoly(skPartial(smoothPts, S0.curve))); skO(curve, S0.curve > 0 ? 1 : 0);
  };
  redraw();
  const self = Object.assign(g, {
    grow(k) { S0.grow = skK(k); redraw(); return self; },
    width(i) { S0.width = Math.round((+i || 0) * 1000) / 1000; redraw(); return self; },
    counts(k) { S0.counts = skK(k); redraw(); return self; },
    hi(list, k, c = SC.sample) { S0.hi = { set: new Set(list), k: skK(k), c }; redraw(); return self; },
    fadeBars(k) { S0.fade = skK(k); redraw(); return self; },
    polygon(k) { S0.poly = skK(k); redraw(); return self; },
    closing(k) { S0.close = skK(k); redraw(); return self; },
    curve(k) { S0.curve = skK(k); redraw(); return self; },
    table() { return layers.map(l => ({ width: l.wd, edges: l.edges.slice(), counts: l.c.slice() })); },
  });
  return self;
}

// skewCurve(p, {x, y, s, o, kind = 'sym' | 'pos' | 'neg', w = 760, h = 300, color = graphs}): a smooth frequency curve
// (symmetrical, positively skewed = tail to the right, negatively skewed = tail to the left) on a base line; its mode,
// median and mean are COMPUTED from the drawn curve (mode < median < mean for 'pos'). Origin at the base line's centre.
//   .draw(k) the curve; .fill(k) the area under it; .lines(k) dashed mode (gold), median (green), mean (orange) lines with
//   their names below the base line; .sep(k) the three lines slide from one place (the median) to their own;
//   .quarters(k) the four 25 % areas fill in turn (cut at the quartiles); .cuts(k) teal Q1 Q2 Q3 lines with tags;
//   .midHalf(k) the middle 50 % glows; .at() → {mode, median, mean, q1, q3} as x positions
function skewCurve(p, { x = 0, y = 0, s = 1, o = 1, kind = 'sym', w = 760, h = 300, color = SC.graphs } = {}) {
  const N = 240, X = Array.from({ length: N + 1 }, (_, i) => i / N);
  const f = u => { if (kind === 'sym') return Math.exp(-((u - .5) ** 2) / (2 * .13 * .13)); const xx = (kind === 'pos' ? u : 1 - u) - .02; return xx <= 0 ? 0 : Math.exp(-((Math.log(xx / .3)) ** 2) / (2 * .36)) / xx; };
  const F = X.map(f), top = Math.max(...F), cdf = []; let acc = 0;
  F.forEach((v, i) => { if (i) acc += (F[i - 1] + v) / 2; cdf.push(acc); });
  const tot = acc, q = pp => { const tg = pp * tot; let i = 1; while (i < N && cdf[i] < tg) i++; const a = cdf[i - 1], b = cdf[i]; return (i - 1 + (b > a ? (tg - a) / (b - a) : 0)) / N; };
  const modeU = X[F.indexOf(top)], medU = q(.5), meanU = X.reduce((a2, u, i) => a2 + u * F[i], 0) / F.reduce((a2, v) => a2 + v, 0), q1U = q(.25), q3U = q(.75);
  const px = u => -w / 2 + u * w, pyv = v => -v / top * h, pts = X.map((u, i) => [px(u), pyv(F[i])]);
  const g = G(p, { x, y, s, o });
  path(g, `M${skF(-w / 2 - 20)} 0H${skF(w / 2 + 20)}`, { stroke: SC.ink, 'stroke-width': 3 });
  const area = path(g, skPoly([[px(0), 0], ...pts, [px(1), 0]], true), { fill: color, 'fill-opacity': .25, stroke: 'none' }); put(area, { o: 0 });
  const areaD = (a, b) => { const L = [[px(a), 0]]; for (let i = 0; i <= N; i++) if (X[i] > a && X[i] < b) L.push(pts[i]); L.push([px(b), pyv(f(b))], [px(b), 0]); L.splice(1, 0, [px(a), pyv(f(a))]); return skPoly(L, true); };
  const qb = [0, q1U, medU, q3U, 1];
  const quarts = [0, 1, 2, 3].map(j => { const e = path(g, areaD(qb[j], qb[j + 1]), { fill: SC.series[j], 'fill-opacity': .55, stroke: SC.board, 'stroke-width': 1.5 }); put(e, { o: 0 }); return e; });
  const qT = [0, 1, 2, 3].map(j => { const mu = (qb[j] + qb[j + 1]) / 2, inner = j === 1 || j === 2; return skText(g, '25 %', { x: inner ? px(mu) : px(j ? qb[3] + .06 : qb[1] - .06), y: inner ? pyv(f(mu)) / 2 + 8 : 30, size: 19, weight: 800, o: 0 }); });
  const mid = path(g, areaD(q1U, q3U), { fill: SC.iqr, 'fill-opacity': .4, stroke: SC.iqr, 'stroke-width': 3 }); put(mid, { o: 0 });
  const curve = path(g, 'M0 0', { stroke: color, 'stroke-width': 5 });
  const L3 = [['mode', modeU, SC.mode], ['median', medU, SC.median], ['mean', meanU, SC.mean]];
  const order = L3.map((l, i) => [l[1], i]).sort((a, b) => a[0] - b[0]).map(r => r[1]);
  const lines = L3.map(([name, , c]) => ({ ln: path(g, 'M0 0', { stroke: c, 'stroke-width': 3.5, 'stroke-dasharray': '9 7', 'stroke-linecap': 'butt' }), t: skText(g, name, { size: 20, weight: 800, fill: c }) }));
  lines.forEach(l => { put(l.ln, { o: 0 }); put(l.t, { o: 0 }); });
  const cuts = [q1U, medU, q3U].map((u, j) => { const cg = G(g, { o: 0 }); path(cg, `M${skF(px(u))} 4V${skF(pyv(f(u)) - 30)}`, { stroke: SC.quartile, 'stroke-width': 3.5 }); skText(cg, 'Q' + (j + 1), { x: px(u), y: pyv(f(u)) - 40, size: 20, weight: 800, fill: SC.quartile }); return cg; });
  const S0 = { draw: 1, fill: 0, lines: 0, sep: 1, quarters: 0, cuts: 0, mid: 0 };
  const redraw = () => {
    skD(curve, skPoly(skPartial(pts, S0.draw))); skO(curve, S0.draw > 0 ? 1 : 0);
    skO(area, S0.fill);
    L3.forEach(([, u], i) => { const uu = skL(medU, u, skSS(S0.sep)), lx = px(uu); skD(lines[i].ln, `M${skF(lx)} 4V${skF(pyv(f(uu)))}`); skO(lines[i].ln, S0.lines); skSet(lines[i].t, { x: lx, y: 30 + order.indexOf(i) * 25 }); skO(lines[i].t, S0.lines); });
    quarts.forEach((e, j) => { const k = skRamp(S0.quarters * 4 - j, 0, 1); skO(e, k); skO(qT[j], k); });
    cuts.forEach(c => skO(c, S0.cuts)); skO(mid, S0.mid);
  };
  redraw();
  const self = Object.assign(g, {
    draw(k) { S0.draw = skK(k); redraw(); return self; },
    fill(k) { S0.fill = skK(k); redraw(); return self; },
    lines(k) { S0.lines = skK(k); redraw(); return self; },
    sep(k) { S0.sep = skK(k); redraw(); return self; },
    quarters(k) { S0.quarters = skK(k); redraw(); return self; },
    cuts(k) { S0.cuts = skK(k); redraw(); return self; },
    midHalf(k) { S0.mid = skK(k); redraw(); return self; },
    at() { return { mode: px(modeU), median: px(medU), mean: px(meanU), q1: px(q1U), q3: px(q3U) }; },
  });
  return self;
}

// pieChart(p, {x, y, s, o, values, labels, colors, r = 200, dp = 0, legendX}): slices COMPUTED from the values (sPie: share
// × 3.6°), read from 12 o'clock clockwise; origin at the centre, the legend to the right.
//   .fill(k) slices sweep in clockwise; .pct(k) "40 %" on each slice (outside when thin); .legend(k) swatch, label, %;
//   .angles(k) the legend adds "× 3.6 = 144°"; .lit(i, k) slice i slides out and the others dim; .ring(k) a protractor
//   ring with a tick every 10°; .reading(k) a curved arrow from 12 o'clock showing the reading direction
function pieChart(p, { x = 0, y = 0, s = 1, o = 1, values = [], labels = [], colors, r = 200, dp = 0, legendX } = {}) {
  const pie = sPie(values), n = values.length, C = colors || SC.series, g = G(p, { x, y, s, o });
  const at = (deg, rr) => [rr * Math.sin(skRad(deg)), -rr * Math.cos(skRad(deg))];
  const ringG = G(g, { o: 0 });
  path(ringG, skCirc(r + 22) + skCirc(r + 10), { fill: 'none', stroke: SC.dim, 'stroke-width': 2 });
  let tk = ''; for (let a = 0; a < 360; a += 10) { const [x1, y1] = at(a, r + 10), [x2, y2] = at(a, r + (a % 90 ? 20 : 30)); tk += `M${skP([x1, y1])}L${skP([x2, y2])}`; }
  path(ringG, tk, { stroke: SC.ink, 'stroke-width': 2 });
  [0, 90, 180, 270].forEach(a => { const [lx, ly] = at(a, r + 50); skText(ringG, a + '°', { x: lx, y: ly + 7, size: 18, weight: 700, fill: SC.dim }); });
  const sl = pie.map((q, i) => { const sg = G(g); const e = path(sg, 'M0 0', { fill: C[i % C.length], stroke: SC.board, 'stroke-width': 3 }); return { sg, e, q }; });
  const pctT = pie.map(q => { const thin = q.deg < 22, [lx, ly] = at((q.a0 + q.a1) / 2, thin ? r + 36 : r * .64); return skText(g, sFmt(q.pct, dp) + ' %', { x: lx, y: ly + 8, size: thin ? 20 : 24, weight: 800, fill: thin ? SC.ink : SC.board, o: 0 }); });
  const lx0 = legendX ?? r + 90, leg = G(g, { o: 0 }), angT = [];
  pie.forEach((q, i) => {
    const ly = (i - (n - 1) / 2) * 44;
    path(leg, skRect(26, 26, 6, lx0 + 13, ly - 7), { fill: C[i % C.length] });
    skText(leg, `${labels[i] ?? ''}  ${sFmt(q.pct, dp)} %`, { x: lx0 + 38, y: ly + 1, size: 21, anchor: 'start', weight: 700 });
    angT.push(skText(g, `× 3.6 = ${sFmt(q.deg, 1)}°`, { x: lx0 + 46 + skMeasure(`${labels[i] ?? ''}  ${sFmt(q.pct, dp)} %`, 21, 700), y: ly + 1, size: 21, anchor: 'start', weight: 800, fill: SC.sample, o: 0 }));
  });
  const rd = path(g, 'M0 0', { stroke: SC.sample, 'stroke-width': 4 }), rdH = path(g, 'M0 0', { fill: SC.sample }); put(rd, { o: 0 }); put(rdH, { o: 0 });
  const S0 = { fill: 1, pct: 0, legend: 0, angles: 0, lit: null, lk: 0, ring: 0, reading: 0 };
  const redraw = () => {
    const sweep = S0.fill * 360;
    sl.forEach((sv, i) => {
      const a0 = sv.q.a0, a1 = Math.min(sv.q.a1, sweep);
      if (a1 <= a0 + .05) skD(sv.e, 'M0 0');
      else if (a1 - a0 >= 359.9) skD(sv.e, skCirc(r));
      else { const p0 = at(a0, r), p1 = at(a1, r); skD(sv.e, `M0 0L${skP(p0)}A${skF(r)} ${skF(r)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${skP(p1)}Z`); }
      const lk = S0.lit === i ? S0.lk : 0, [ox, oy] = at((sv.q.a0 + sv.q.a1) / 2, 20 * lk);
      skSet(sv.sg, { x: ox, y: oy }); skO(sv.sg, S0.lit == null || S0.lit === i ? 1 : 1 - .6 * S0.lk);
      skO(pctT[i], S0.pct * (sweep >= sv.q.a1 - .1 ? 1 : 0)); skSet(pctT[i], { x: st(pctT[i]).x, y: st(pctT[i]).y });
      skO(angT[i], S0.angles * S0.legend);
    });
    skO(leg, S0.legend); skO(ringG, S0.ring);
    const ra = Math.max(.5, S0.reading * 80), pts = []; for (let a = 0; a <= ra; a += 4) pts.push(at(a, r + 46)); pts.push(at(ra, r + 46));
    skD(rd, skPoly(pts)); skO(rd, S0.reading > 0 ? 1 : 0);
    const [hx, hy] = at(ra, r + 46), [bx, by] = at(ra - 6, r + 46); skD(rdH, skArrowD(bx, by, hx, hy, 18)[1]); skO(rdH, S0.reading > .1 ? 1 : 0);
  };
  redraw();
  const self = Object.assign(g, {
    fill(k) { S0.fill = skK(k); redraw(); return self; },
    pct(k) { S0.pct = skK(k); redraw(); return self; },
    legend(k) { S0.legend = skK(k); redraw(); return self; },
    angles(k) { S0.angles = skK(k); redraw(); return self; },
    lit(i, k) { S0.lit = i; S0.lk = skK(k); redraw(); return self; },
    ring(k) { S0.ring = skK(k); redraw(); return self; },
    reading(k) { S0.reading = skK(k); redraw(); return self; },
    slices: pie,
  });
  return self;
}

// stemLeaf(p, {x, y, s, o, values, leafW = 34, rowH = 46, size = 28, listCols = 10, keyValue, unit = ''}): a
// stem-and-leaf plot COMPUTED from whole-number data (stem = all digits but the last, leaf = the last; empty stems kept),
// with the raw list above it. Origin at the stem bar's top.
//   .list(k) the raw numbers (default 1); .drop(k) each leaf flies from its number into its row, in the data's order;
//   .sort(k) the leaves of each row slide into ascending order; .shape(k) a band behind each row's leaves (the shape);
//   .row(stem, k) highlights a row; .key(k) "Key: 3 | 7 = 37"; .rows() the stems and sorted leaves
function stemLeaf(p, { x = 0, y = 0, s = 1, o = 1, values = [], leafW = 34, rowH = 46, size = 28, listCols = 10, keyValue, unit = '' } = {}) {
  const V = values.map(v => Math.round(v)), stemOf = v => Math.floor(v / 10), leafOf = v => v - 10 * Math.floor(v / 10);
  const s0 = Math.min(...V.map(stemOf)), s1 = Math.max(...V.map(stemOf)), stems = []; for (let st1 = s0; st1 <= s1; st1++) stems.push(st1);
  const g = G(p, { x, y, s, o }), n = V.length, H = stems.length * rowH;
  const rowY = st1 => (stems.indexOf(st1) + .5) * rowH, arrive = new Array(n), sorted = new Array(n), cnt = {};
  V.forEach((v, i) => { const st1 = stemOf(v); arrive[i] = cnt[st1] = (cnt[st1] || 0); cnt[st1]++; });
  stems.forEach(st1 => { const idx = V.map((v, i) => [v, i]).filter(([v]) => stemOf(v) === st1).sort((a, b) => leafOf(a[0]) - leafOf(b[0]) || a[1] - b[1]); idx.forEach(([, i], j) => { sorted[i] = j; }); });
  const bands = stems.map(st1 => { const e = path(g, 'M0 0', { fill: SC.graphs, 'fill-opacity': .22 }); put(e, { o: 0 }); return e; });
  const rowHi = stems.map(st1 => { const e = path(g, skRect(Math.max(4, ...Object.values(cnt)) * leafW + 120, rowH - 4, 8, (Math.max(4, ...Object.values(cnt)) * leafW + 120) / 2 - 60, rowY(st1)), { fill: SC.sample, 'fill-opacity': .18, stroke: SC.sample, 'stroke-width': 2.5 }); put(e, { o: 0 }); return e; });
  path(g, `M0 0V${skF(H)}`, { stroke: SC.ink, 'stroke-width': 3.5 });
  stems.forEach(st1 => skText(g, String(st1), { x: -18, y: rowY(st1) + size * .36, size, anchor: 'end', weight: 800 }));
  const rows = Math.ceil(n / listCols), cw = 64;
  const listAt = i => [(i % listCols - (Math.min(listCols, n) - 1) / 2) * cw + leafW * 2, -60 - (rows - 1 - Math.floor(i / listCols)) * 46];
  const listG = G(g);
  const chips = V.map((v, i) => { const [cx, cy] = listAt(i), cg = G(listG, { x: cx, y: cy }); path(cg, skRect(56, 38, 8), { fill: SC.card, stroke: SC.cardEdge, 'stroke-width': 2 }); skText(cg, String(v), { y: 8, size: 22, weight: 700 }); return cg; });
  const leaves = V.map(v => skText(g, String(leafOf(v)), { size, weight: 700, fill: SC.graphs }));
  const kv = keyValue ?? V[0], key = G(g, { x: 0, y: H + 40, o: 0 });
  skText(key, `Key: ${stemOf(kv)} | ${leafOf(kv)} = ${kv}${unit ? ' ' + unit : ''}`, { x: 0, y: 8, size: 22, anchor: 'start', weight: 700, fill: SC.dim });
  const S0 = { list: 1, drop: 1, sort: 1, shape: 0, row: {}, key: 0 };
  const redraw = () => {
    V.forEach((v, i) => {
      const e = skSS(skStag(S0.drop, i, n, .25)), [ax, ay] = listAt(i), slot = skL(arrive[i], sorted[i], skSS(S0.sort));
      const bx = 26 + leafW * (slot + .5), by = rowY(stemOf(v)) + size * .36;
      skSet(leaves[i], { x: skL(ax + 12, bx, e), y: skL(ay + 8, by, e) - Math.sin(Math.PI * e) * 40 }); skO(leaves[i], e > 0 ? 1 : 0);
      skO(chips[i], S0.list * (1 - .6 * skRamp(e, .5, 1)));
    });
    stems.forEach((st1, j) => { const c = cnt[st1] || 0; skD(bands[j], c ? skRect(c * leafW + 8, rowH - 12, 6, 26 + c * leafW / 2, rowY(st1)) : 'M0 0'); skO(bands[j], S0.shape); skO(rowHi[j], S0.row[st1] || 0); });
    skO(key, S0.key);
  };
  redraw();
  const self = Object.assign(g, {
    list(k) { S0.list = skK(k); redraw(); return self; },
    drop(k) { S0.drop = skK(k); redraw(); return self; },
    sort(k) { S0.sort = skK(k); redraw(); return self; },
    shape(k) { S0.shape = skK(k); redraw(); return self; },
    row(st1, k) { S0.row[st1] = skK(k); redraw(); return self; },
    key(k) { S0.key = skK(k); redraw(); return self; },
    rows() { return stems.map(st1 => ({ stem: st1, leaves: V.filter(v => stemOf(v) === st1).map(leafOf).sort((a, b) => a - b) })); },
  });
  return self;
}

// lineChart(p, {x, y, s, o, labels, series: [{name, values, color}] | values, color, w = 900, h = 400, min = 0, max, ylab,
//   xlab, dp}): points joined left to right over evenly spaced labels (time); origin at the plot's centre.
//   .draw(k) the lines draw left to right, markers as the line reaches them; .values(k) value labels; .hi(i, k) point i
//   ringed with a guide line; .legend(k); .pt(si, i) a point in the parent
function lineChart(p, { x = 0, y = 0, s = 1, o = 1, labels = [], series, values, color = SC.series[1], w = 900, h = 400, min = 0, max, ylab = '', xlab = '', dp = null } = {}) {
  const SR = series || [{ name: '', values, color }], n = labels.length, g = G(p, { x, y, s, o });
  const { py } = skFrame(G(g), { w, h, ymin: min, ymax: max ?? Math.max(...SR.flatMap(sr => sr.values)), ylab, xlab });
  const px = i => -w / 2 + w * (i + .5) / n;
  labels.forEach((lb, i) => skText(g, String(lb), { x: px(i), y: h / 2 + 32, size: 18, weight: 600, fill: SC.dim }));
  const guide = path(g, 'M0 0', { stroke: SC.sample, 'stroke-width': 2.5, 'stroke-dasharray': '7 7' }); put(guide, { o: 0 });
  const L = SR.map(sr => {
    const c = sr.color || color, ln = path(g, 'M0 0', { stroke: c, 'stroke-width': 4.5 });
    const pts = sr.values.map((v, i) => [px(i), py(v)]);
    const mks = pts.map(([qx, qy]) => { const m = G(g, { x: qx, y: qy }); mk('circle', { r: 7, fill: c, stroke: SC.board, 'stroke-width': 2 }, m); put(m, { x: qx, y: qy, o: 0 }); return m; });
    const vt = sr.values.map((v, i) => skText(g, sFmt(v, dp), { x: pts[i][0], y: pts[i][1] - 16, size: 17, weight: 800, fill: c, o: 0 }));
    const ring = mk('circle', { r: 15, fill: 'none', stroke: SC.sample, 'stroke-width': 3.5 }, g); put(ring, { o: 0 });
    return { ln, pts, mks, vt, ring };
  });
  const leg = G(g, { x: w / 2 + 40, y: -h / 2 + 10, o: 0 });
  if (SR.length > 1) SR.forEach((sr, i) => { path(leg, `M0 ${i * 38}H30`, { stroke: sr.color, 'stroke-width': 5 }); skText(leg, sr.name, { x: 42, y: i * 38 + 7, size: 20, anchor: 'start', weight: 700 }); });
  const S0 = { draw: 1, values: 0, hi: null, hk: 0, legend: 0 };
  const redraw = () => {
    const u = S0.draw * (n - 1);
    L.forEach(l => {
      const j = Math.floor(u), f = u - j, pts = l.pts.slice(0, j + 1);
      if (j < n - 1) pts.push([skL(l.pts[j][0], l.pts[j + 1][0], f), skL(l.pts[j][1], l.pts[j + 1][1], f)]);
      skD(l.ln, skPoly(pts)); skO(l.ln, S0.draw > 0 ? 1 : 0);
      l.mks.forEach((m, i) => skO(m, S0.draw > 0 && u >= i - .001 ? 1 : 0));
      l.vt.forEach((t, i) => skO(t, S0.values * (u >= i - .001 ? 1 : 0)));
      if (S0.hi != null) { skSet(l.ring, { x: l.pts[S0.hi][0], y: l.pts[S0.hi][1] }); skO(l.ring, S0.hk); } else skO(l.ring, 0);
    });
    if (S0.hi != null) { skD(guide, `M${skF(px(S0.hi))} ${skF(h / 2)}V${skF(-h / 2)}`); skO(guide, S0.hk); } else skO(guide, 0);
    skO(leg, S0.legend);
  };
  redraw();
  const self = Object.assign(g, {
    draw(k) { S0.draw = skK(k); redraw(); return self; },
    values(k) { S0.values = skK(k); redraw(); return self; },
    hi(i, k) { S0.hi = i; S0.hk = skK(k); redraw(); return self; },
    legend(k) { S0.legend = skK(k); redraw(); return self; },
    pt(si, i) { return skOut(g, L[si].pts[i]); },
  });
  return self;
}

/* ---------- correlation: scatter plots and the r gauge; the bias target ---------- */
// weighted least squares and r (weights 0..1; all 1 gives sFit and sPearson)
function skWFit(xs, ys, ws) {
  let W = 0, mx = 0, my = 0;
  xs.forEach((x, i) => { W += ws[i]; mx += ws[i] * x; my += ws[i] * ys[i]; });
  if (W <= 0) return { slope: 0, intercept: 0, r: 0, n: 0 };
  mx /= W; my /= W; let sxy = 0, sxx = 0, syy = 0;
  xs.forEach((x, i) => { const dx = x - mx, dy = ys[i] - my; sxy += ws[i] * dx * dy; sxx += ws[i] * dx * dx; syy += ws[i] * dy * dy; });
  const slope = sxx ? sxy / sxx : 0;
  return { slope, intercept: my - slope * mx, r: sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0, n: W };
}
const skRColor = r => (r > .05 ? SC.positive : r < -.05 ? SC.negative : SC.none);
// scatterPlot(p, {x, y, s, o, xs, ys, xmin, xmax, ymin, ymax, w = 760, h = 520, r = 10, color = 'auto', xlab, ylab,
//   xColor, yColor, extra: [[x, y] …], dp = 2, rAt}): each pair one dot; origin at the plot's centre. r, r² and the
//   least-squares line are COMPUTED from the dots in use (sPearson, sFit); color 'auto' = orange when r > 0, blue when
//   r < 0, grey near 0. Dots i ≥ n are the extra points.
//   .show(k) dots appear in order; .fit(k) the dashed cream best-fit line draws; .r(k) "r = 0.94" readout (top left, or
//   rAt [x, y]); .r2(k) "r² = 0.88 (88 %)"; .dim(indices, k) to .25; .only(indices, k) the stats use only these dots
//   (the rest dim; restricted range) — r and the line move smoothly; .extra(j, k) extra point j falls in and joins
//   the stats; .ring(i, k, label) red ring (an outlier) with a label; .band(lo, hi, k) shades x from lo to hi;
//   .swap(k) the axes swap (dots move, labels fade out and back swapped); .residuals(k) lavender lines from dots to the
//   line; .stats() → {r, r2, slope, intercept, n, p}; .pt(i) a dot in the parent
function scatterPlot(p, { x = 0, y = 0, s = 1, o = 1, xs = [], ys = [], xmin, xmax, ymin, ymax, w = 760, h = 520, r = 10, color = 'auto', xlab = '', ylab = '', xColor = SC.independent, yColor = SC.dependent, extra = [], dp = 2, rAt } = {}) {
  const n = xs.length, AX = [...xs, ...extra.map(e => e[0])], AY = [...ys, ...extra.map(e => e[1])], NA = AX.length;
  const nx = skNice(xmin ?? Math.min(...AX), xmax ?? Math.max(...AX), 6), ny = skNice(ymin ?? Math.min(...AY), ymax ?? Math.max(...AY), 5);
  const X0 = xmin ?? nx.lo, X1 = xmax ?? nx.hi, Y0 = ymin ?? ny.lo, Y1 = ymax ?? ny.hi;
  const g = G(p, { x, y, s, o });
  const bandEl = path(g, 'M0 0', { fill: SC.sample, 'fill-opacity': .14, stroke: SC.sample, 'stroke-width': 2, 'stroke-dasharray': '8 6' }); put(bandEl, { o: 0 });
  path(g, `M${skF(-w / 2)} ${skF(-h / 2 - 20)}V${skF(h / 2)}H${skF(w / 2 + 20)}`, { stroke: SC.ink, 'stroke-width': 3 });
  path(g, `M${skF(-w / 2 - 8)} ${skF(-h / 2 - 16)}L${skF(-w / 2)} ${skF(-h / 2 - 32)}L${skF(-w / 2 + 8)} ${skF(-h / 2 - 16)}ZM${skF(w / 2 + 16)} ${skF(h / 2 - 8)}L${skF(w / 2 + 32)} ${skF(h / 2)}L${skF(w / 2 + 16)} ${skF(h / 2 + 8)}Z`, { fill: SC.ink });
  const U = v => (v - X0) / (X1 - X0), V = v => (v - Y0) / (Y1 - Y0);
  const scr = (u, v) => [-w / 2 + u * w, h / 2 - v * h];
  const ticks = (lo, hi, nn) => skNice(lo, hi, nn).ticks.filter(t => t >= lo - 1e-9 && t <= hi + 1e-9);
  const tx = ticks(X0, X1, 6), ty = ticks(Y0, Y1, 5);
  const labA = G(g), labB = G(g);   // normal axes labels / swapped
  const axisLabels = (grp, xt, yt, xl, yl, xc, yc, ulo, uhi, vlo, vhi) => {
    xt.forEach(t => { const [px] = scr((t - ulo) / (uhi - ulo), 0); path(grp, `M${skF(px)} ${skF(h / 2)}V${skF(h / 2 + 8)}`, { stroke: SC.ink, 'stroke-width': 2.5 }); skText(grp, sFmt(t), { x: px, y: h / 2 + 32, size: 18, weight: 600, fill: SC.dim }); });
    yt.forEach(t => { const [, py] = scr(0, (t - vlo) / (vhi - vlo)); path(grp, `M${skF(-w / 2 - 8)} ${skF(py)}H${skF(-w / 2)}`, { stroke: SC.ink, 'stroke-width': 2.5 }); skText(grp, sFmt(t), { x: -w / 2 - 14, y: py + 6, size: 18, anchor: 'end', weight: 600, fill: SC.dim }); });
    if (xl) skText(grp, xl, { y: h / 2 + 66, size: 22, weight: 800, fill: xc });
    if (yl) { const t = skText(grp, yl, { size: 22, weight: 800, fill: yc }); put(t, { x: -w / 2 - 80, y: 0, r: -90 }); }
  };
  axisLabels(labA, tx, ty, xlab, ylab, xColor, yColor, X0, X1, Y0, Y1);
  axisLabels(labB, ty, tx, ylab, xlab, yColor, xColor, Y0, Y1, X0, X1);
  put(labB, { o: 0 });
  const resG = G(g), fitEl = path(g, 'M0 0', { stroke: SC.fit, 'stroke-width': 3.5, 'stroke-dasharray': '14 9', 'stroke-linecap': 'butt' }); put(fitEl, { o: 0 });
  const res = AX.map(() => { const e = path(resG, 'M0 0', { stroke: SC.dev, 'stroke-width': 2.5 }); put(e, { o: 0 }); return e; });
  const dots = AX.map((_, i) => { const dg = G(g, { x: 0, y: 0 }); const ring = mk('circle', { r: r + 9, fill: 'none', stroke: SC.outlier, 'stroke-width': 3.5 }, dg); put(ring, { o: 0 }); const c = mk('circle', { r, fill: SC.data, stroke: SC.board, 'stroke-width': 2 }, dg); const lb = skText(dg, '', { x: r + 14, y: -r - 6, size: 19, anchor: 'start', weight: 800, fill: SC.outlier, o: 0 }); return { dg, ring, c, lb }; });
  const [rx, ry] = rAt || [-w / 2 + 24, -h / 2 + 10];
  const rT = skText(g, '', { x: rx, y: ry, size: 28, anchor: 'start', weight: 800, o: 0 }), r2T = skText(g, '', { x: rx, y: ry + 36, size: 24, anchor: 'start', weight: 800, o: 0 });
  const S0 = { show: 1, fit: 0, r: 0, r2: 0, dim: { set: new Set(), k: 0 }, only: { set: null, k: 0 }, extra: {}, ring: {}, band: null, swap: 0, res: 0 };
  const weights = () => AX.map((_, i) => { if (i >= n) return skRamp(S0.extra[i - n] || 0, .5, 1); const on = S0.only.set ? (S0.only.set.has(i) ? 1 : 1 - S0.only.k) : 1; return on * skRamp(S0.show * n - i, 0, 1); });
  const stats = () => { const sw = S0.swap >= .5, f = skWFit(sw ? AY : AX, sw ? AX : AY, weights()); const nn = Math.round(f.n); return { r: f.r, r2: f.r * f.r, slope: f.slope, intercept: f.intercept, n: nn, p: sPofR(f.r, nn) }; };
  const redraw = () => {
    const sw = skSS(S0.swap), stt = stats(), col = color === 'auto' ? skRColor(stt.r) : color;
    skO(labA, 1 - skRamp(S0.swap, .1, .5)); skO(labB, skRamp(S0.swap, .5, .9));
    const wts = weights();
    AX.forEach((ax, i) => {
      const d = dots[i], u = skL(U(ax), V(AY[i]), sw), v = skL(V(AY[i]), U(ax), sw);
      let [px, py] = scr(u, v), op;
      if (i < n) op = skRamp(S0.show * n - i, 0, 1);
      else { const ek = S0.extra[i - n] || 0; py -= (1 - skSS(ek)) * 300; op = skRamp(ek, 0, .2); }
      skSet(d.dg, { x: px, y: py });
      const dimk = Math.max(S0.dim.set.has(i) ? S0.dim.k : 0, S0.only.set && i < n && !S0.only.set.has(i) ? S0.only.k : 0);
      skO(d.dg, op * (1 - .75 * dimk)); skA(d.c, 'fill', col);
      const rg = S0.ring[i]; skO(d.ring, rg ? rg.k : 0); skO(d.lb, rg ? rg.k : 0); if (rg) skTx(d.lb, rg.label || '');
    });
    // the fit line across the x range (in the swapped frame when swapped)
    const lo = sw >= .5 ? Y0 : X0, hi = sw >= .5 ? Y1 : X1, vlo = sw >= .5 ? X0 : Y0, vhi = sw >= .5 ? X1 : Y1;
    const fy = xx => stt.intercept + stt.slope * xx, A = scr(0, (fy(lo) - vlo) / (vhi - vlo)), B = scr(1, (fy(hi) - vlo) / (vhi - vlo));
    const fk = S0.fit, swapDip = 1 - skBump(S0.swap, 0, 1);
    skD(fitEl, `M${skP(A)}L${skP([skL(A[0], B[0], fk), skL(A[1], B[1], fk)])}`); skO(fitEl, fk > 0 ? swapDip : 0);
    AX.forEach((ax, i) => { const d = st(dots[i].dg), xx = sw >= .5 ? AY[i] : ax, [, ly] = scr(0, (fy(xx) - vlo) / (vhi - vlo)); skD(res[i], `M${skF(d.x)} ${skF(d.y)}V${skF(ly)}`); skO(res[i], S0.res * wts[i] * swapDip); });
    skTx(rT, 'r = ' + sFmt(stt.r, dp)); skA(rT, 'fill', color === 'auto' ? col : SC.ink); skO(rT, S0.r);
    skTx(r2T, `r² = ${sFmt(stt.r2, dp)} (${sFmt(stt.r2 * 100, 0)} %)`); skO(r2T, S0.r2);
    if (S0.band) { const [bx0] = scr(U(S0.band.lo), 0), [bx1] = scr(U(S0.band.hi), 0); skD(bandEl, `M${skF(bx0)} ${skF(-h / 2)}H${skF(bx1)}V${skF(h / 2)}H${skF(bx0)}Z`); skO(bandEl, S0.band.k); } else skO(bandEl, 0);
  };
  redraw();
  const self = Object.assign(g, {
    show(k) { S0.show = skK(k); redraw(); return self; },
    fit(k) { S0.fit = skK(k); redraw(); return self; },
    r(k) { S0.r = skK(k); redraw(); return self; },
    r2(k) { S0.r2 = skK(k); redraw(); return self; },
    dim(indices, k) { S0.dim = { set: new Set(indices), k: skK(k) }; redraw(); return self; },
    only(indices, k) { S0.only = { set: indices ? new Set(indices) : null, k: skK(k) }; redraw(); return self; },
    extra(j, k) { S0.extra[j] = skK(k); redraw(); return self; },
    ring(i, k, label = '') { S0.ring[i] = { k: skK(k), label }; redraw(); return self; },
    band(lo, hi, k) { S0.band = { lo, hi, k: skK(k) }; redraw(); return self; },
    swap(k) { S0.swap = skK(k); redraw(); return self; },
    residuals(k) { S0.res = skK(k); redraw(); return self; },
    stats,
    pt(i) { const d = st(dots[i].dg); return skOut(g, [d.x, d.y]); },
  });
  return self;
}

// scatterR(p, {x, y, s, o, n = 20, seed = 3, w = 560, h = 420, r = 0, dot = 9, frame = true}): a cloud of n points whose
// sample r is EXACTLY the value set (standardised x and an orthogonal noise: y = r·x + √(1 − r²)·e), so one cloud
// morphs smoothly from −1 to +1; coloured by sign. Origin at the frame's centre.
//   .r(v) the correlation (points, line, colour, readout follow); .show(k) dots appear; .fit(k) the best-fit line;
//   .readout(k) "r = 0.70"; .oval(k) the cloud's ellipse (slim when strong, round when none); .residuals(k) lines from
//   each dot to the line; .value() the current r
function scatterR(p, { x = 0, y = 0, s = 1, o = 1, n = 20, seed = 3, w = 560, h = 420, r = 0, dot = 9, frame = true } = {}) {
  const gauss = (i, k) => { const u1 = Math.max(1e-6, sHash(i + seed * 101, k)), u2 = sHash(i + seed * 101, k + 7); return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); };
  const std = a => { const m = sMean(a), sd = Math.sqrt(a.reduce((q, v) => q + (v - m) ** 2, 0) / a.length); return a.map(v => (v - m) / sd); };
  const zx = std(Array.from({ length: n }, (_, i) => (i + .5) / n - .5 + (sHash(i + seed * 101, 5) - .5) * .6 / n));
  let e = Array.from({ length: n }, (_, i) => gauss(i, 2)); const me = sMean(e); e = e.map(v => v - me);
  const pr = e.reduce((q, v, i) => q + v * zx[i], 0) / n; e = std(e.map((v, i) => v - pr * zx[i]));
  const R = 2.9, g = G(p, { x, y, s, o });
  if (frame) { path(g, skRect(w, h, 14), { fill: SC.card, 'fill-opacity': .6, stroke: SC.cardEdge, 'stroke-width': 2.5 }); path(g, `M${skF(-w / 2 + 30)} ${skF(h / 2 - 30)}H${skF(w / 2 - 20)}M${skF(-w / 2 + 30)} ${skF(h / 2 - 30)}V${skF(-h / 2 + 20)}`, { stroke: SC.dim, 'stroke-width': 2.5 }); }
  const px = z => z / R * (w / 2 - 34), py = z => -z / R * (h / 2 - 34);
  const oval = path(g, 'M0 0', { fill: SC.sample, 'fill-opacity': .1, stroke: SC.sample, 'stroke-width': 3 }); put(oval, { o: 0 });
  const resG = G(g), res = zx.map(() => { const e1 = path(resG, 'M0 0', { stroke: SC.dev, 'stroke-width': 2 }); put(e1, { o: 0 }); return e1; });
  const fitEl = path(g, 'M0 0', { stroke: SC.fit, 'stroke-width': 3.5, 'stroke-dasharray': '12 8', 'stroke-linecap': 'butt' }); put(fitEl, { o: 0 });
  const dots = zx.map(() => put(mk('circle', { r: dot, cx: 0, cy: 0, fill: SC.none, stroke: SC.board, 'stroke-width': 1.5 }, g), { o: 1 }));
  const rT = skText(g, '', { x: -w / 2 + 40, y: -h / 2 + 44, size: 28, anchor: 'start', weight: 800, o: 0 });
  const S0 = { r: Math.max(-1, Math.min(1, r)), show: 1, fit: 0, readout: 0, oval: 0, res: 0 };
  const redraw = () => {
    const v = S0.r, c = skRColor(v), q = Math.sqrt(Math.max(0, 1 - v * v));
    zx.forEach((zxi, i) => {
      const zy = v * zxi + q * e[i], X1 = px(zxi), Y1 = py(zy);
      skA(dots[i], 'cx', skF(X1)); skA(dots[i], 'cy', skF(Y1)); skA(dots[i], 'fill', c);
      skO(dots[i], skRamp(S0.show * n - i, 0, 1));
      skD(res[i], `M${skF(X1)} ${skF(Y1)}V${skF(py(v * zxi))}`); skO(res[i], S0.res);
    });
    skD(fitEl, `M${skF(px(-R * .9))} ${skF(py(-R * .9 * v))}L${skF(skL(px(-R * .9), px(R * .9), S0.fit))} ${skF(py(skL(-R * .9, R * .9, S0.fit) * v))}`); skO(fitEl, S0.fit > 0 ? 1 : 0);
    // the 2-SD ellipse of a standard bivariate normal with correlation v: axes along ±45°, radii 2√(1 ± v)
    const a1 = 2 * Math.sqrt(1 + Math.abs(v)), a2 = Math.max(.12, 2 * Math.sqrt(1 - Math.abs(v))), d1 = v >= 0 ? [1, 1] : [1, -1], d2 = v >= 0 ? [-1, 1] : [1, 1], pts = [];
    for (let t = 0; t < 48; t++) { const th = t / 48 * 2 * Math.PI, ux = a1 * Math.cos(th), uy = a2 * Math.sin(th); pts.push([px((ux * d1[0] + uy * d2[0]) / Math.SQRT2), py((ux * d1[1] + uy * d2[1]) / Math.SQRT2)]); }
    skD(oval, skPoly(pts, true)); skO(oval, S0.oval);
    skTx(rT, 'r = ' + sFmt(v, 2)); skA(rT, 'fill', c); skO(rT, S0.readout);
  };
  redraw();
  const self = Object.assign(g, {
    r(v) { S0.r = Math.round(Math.max(-1, Math.min(1, +v || 0)) * 1000) / 1000; redraw(); return self; },
    show(k) { S0.show = skK(k); redraw(); return self; },
    fit(k) { S0.fit = skK(k); redraw(); return self; },
    readout(k) { S0.readout = skK(k); redraw(); return self; },
    oval(k) { S0.oval = skK(k); redraw(); return self; },
    residuals(k) { S0.res = skK(k); redraw(); return self; },
    value() { return S0.r; },
  });
  return self;
}

// rGauge(p, {x, y, s, o, w = 900, value = 0, dp = 2, bands = S_BANDS}): the −1 … +1 scale, blue (negative) through grey
// (none) to orange (positive), ticks at −1, −0.5, 0, +0.5, +1; a needle with "r = +0.67" above it. Origin at the bar's
// centre. .set(v) the needle; .words(k) strength words under the bar (perfect, strong, moderate, weak, none, …);
// .verdict(k) "strong positive" over the needle's readout (sStrength, sDirection); .zero(k, half = .2) a grey band round 0
// ("not different from zero"); .glow(k)
function rGauge(p, { x = 0, y = 0, s = 1, o = 1, w = 900, value = 0, dp = 2, bands = S_BANDS } = {}) {
  const g = G(p, { x, y, s, o }), px = v => v * w / 2, H = 28, N = 40;
  const halo = path(g, skRect(w + 30, H + 30, 22), { fill: SC.sample, 'fill-opacity': .14, stroke: SC.sample, 'stroke-width': 3 }); put(halo, { o: 0 });
  for (let i = 0; i < N; i++) { const v0 = -1 + 2 * i / N, v1 = v0 + 2 / N, vm = (v0 + v1) / 2; path(g, `M${skF(px(v0))} ${-H / 2}H${skF(px(v1) + .6)}V${H / 2}H${skF(px(v0))}Z`, { fill: vm < 0 ? skMix(SC.none, SC.negative, Math.min(1, -vm * 1.4)) : skMix(SC.none, SC.positive, Math.min(1, vm * 1.4)) }); }
  path(g, skRect(w, H, 6), { fill: 'none', stroke: SC.ink, 'stroke-width': 2.5 });
  [-1, -.5, 0, .5, 1].forEach(v => { path(g, `M${skF(px(v))} ${H / 2}V${H / 2 + 12}`, { stroke: SC.ink, 'stroke-width': 3 }); skText(g, sFmt(v, null, { plus: true }), { x: px(v), y: H / 2 + 38, size: 21, weight: 700, fill: SC.dim }); });
  const zb = path(g, 'M0 0', { fill: SC.none, 'fill-opacity': .35, stroke: SC.ink, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); put(zb, { o: 0 });
  const zt = skText(g, 'not different from zero', { y: H / 2 + 128, size: 19, weight: 700, fill: SC.dim, o: 0 });
  const words = G(g, { o: 0 }), wy = H / 2 + 70;
  const edges = [-1, -bands[1], -bands[0], 0, bands[0], bands[1], 1], wl = ['strong', 'moderate', 'weak', 'weak', 'moderate', 'strong'];
  for (let i = 0; i < 6; i++) { const mid = (edges[i] + edges[i + 1]) / 2; skText(words, wl[i], { x: px(mid), y: wy, size: 18, weight: 700, fill: SC.dim }); if (i > 0 && i !== 3) path(words, `M${skF(px(edges[i]))} ${H / 2 + 50}V${H / 2 + 78}`, { stroke: SC.faint, 'stroke-width': 2 }); }
  skText(words, 'perfect', { x: px(-1), y: wy + 26, size: 17, weight: 700, fill: SC.dim }); skText(words, 'perfect', { x: px(1), y: wy + 26, size: 17, weight: 700, fill: SC.dim }); skText(words, 'none', { x: 0, y: wy + 26, size: 17, weight: 700, fill: SC.dim });
  const needle = G(g, { x: 0, y: 0 }); path(needle, `M0 ${-H / 2 + 4}L-14 ${-H / 2 - 22}H14Z`, { fill: SC.ink, stroke: SC.board, 'stroke-width': 2 });
  const nt = skText(needle, '', { y: -H / 2 - 34, size: 26, weight: 800 });
  const vt = skText(needle, '', { y: -H / 2 - 66, size: 21, weight: 800, o: 0 });
  const S0 = { v: Math.max(-1, Math.min(1, value)), words: 0, verdict: 0, zero: 0, half: .2, glow: 0 };
  const redraw = () => {
    skSet(needle, { x: px(S0.v), y: 0 }); skTx(nt, 'r = ' + sFmt(S0.v, dp, { plus: true })); skA(nt, 'fill', skRColor(S0.v));
    skTx(vt, sStrength(S0.v, bands) === 'none' ? 'no correlation' : sStrength(S0.v, bands) + ' ' + sDirection(S0.v)); skO(vt, S0.verdict);
    skO(words, S0.words);
    skD(zb, skRect(px(S0.half) * 2, H + 26, 8)); skO(zb, S0.zero); skO(zt, S0.zero); skO(halo, S0.glow);
  };
  redraw();
  const self = Object.assign(g, {
    set(v) { S0.v = Math.round(Math.max(-1, Math.min(1, +v || 0)) * 1000) / 1000; redraw(); return self; },
    words(k) { S0.words = skK(k); redraw(); return self; },
    verdict(k) { S0.verdict = skK(k); redraw(); return self; },
    zero(k, half = .2) { S0.zero = skK(k); S0.half = half; redraw(); return self; },
    glow(k) { S0.glow = skK(k); redraw(); return self; },
  });
  return self;
}

// biasTarget(p, {x, y, s, o, kind = 'systematic' | 'random', n = 12, r = 150, seed = 1, offset = [.45, -.32],
//   spread}): the truth as a cream target; the hits are darts: off centre in a tight amber cluster (systematic error,
//   bias) or scattered round the centre in cyan (random error). Origin at the centre.
//   .show(k) darts land one by one; .centre(k) the bullseye glows, "truth"; .mean(k) a cross at the darts' average
//   (computed); .bias(k) an amber arrow from the truth to that average, "bias"
function biasTarget(p, { x = 0, y = 0, s = 1, o = 1, kind = 'systematic', n = 12, r = 150, seed = 1, offset = [.45, -.32], spread } = {}) {
  const g = G(p, { x, y, s, o }), sys = kind === 'systematic', col = sys ? SC.systematic : SC.random;
  [1, .78, .56, .34, .14].forEach((f, i) => mk('circle', { r: skF(r * f), fill: i % 2 ? SC.board : '#22344f', stroke: SC.truth, 'stroke-width': 2.5 }, g));
  const bull = mk('circle', { r: skF(r * .14), fill: SC.truth }, g); put(bull, { o: .35 });
  const cT = skText(g, 'truth', { y: r + 36, size: 22, weight: 800, fill: SC.truth, o: 0 });
  const sp = spread ?? (sys ? .17 : .55), cx = sys ? offset[0] * r : 0, cy = sys ? offset[1] * r : 0;
  const hits = Array.from({ length: n }, (_, i) => { const a = sHash(i + seed * 13, 1) * 2 * Math.PI, d = Math.sqrt(sHash(i + seed * 13, 2)) * sp * r; return [cx + d * Math.cos(a), cy + d * Math.sin(a)]; });
  const darts = hits.map(() => { const dg = G(g, { o: 0 }); path(dg, 'M0 0L16 -16', { stroke: SC.ink, 'stroke-width': 3 }); mk('circle', { r: 7, fill: col, stroke: SC.board, 'stroke-width': 2 }, dg); return dg; });
  const m = [sMean(hits.map(h1 => h1[0])), sMean(hits.map(h1 => h1[1]))];
  const mc = G(g, { x: m[0], y: m[1], o: 0 }); path(mc, 'M-14 -14L14 14M14 -14L-14 14', { stroke: SC.ink, 'stroke-width': 5 }); skText(mc, 'average', { x: 18, y: 36, size: 19, anchor: 'start', weight: 800 });
  const mL = Math.hypot(m[0], m[1]) || 1, ar = skArrow(g, { color: SC.systematic, w: 5, head: 18 }), aT = skText(g, 'bias', { x: m[0] / 2 - m[1] / mL * 34, y: m[1] / 2 + m[0] / mL * 34 + 8, size: 22, weight: 800, fill: SC.systematic, o: 0 });
  const S0 = { show: 1, centre: 0, mean: 0, bias: 0 };
  const redraw = () => {
    hits.forEach(([hx, hy], i) => { const e = skSS(skStag(S0.show, i, n, .3)); skSet(darts[i], { x: skL(hx + 260, hx, e), y: skL(hy - 260, hy, e) }); skO(darts[i], skRamp(e, 0, .3)); });
    skO(bull, .35 + .65 * S0.centre); skO(cT, S0.centre); skO(mc, S0.mean);
    ar.set(0, 0, m[0], m[1], S0.bias); skO(ar, S0.bias > 0 ? 1 : 0); skO(aT, S0.bias);
  };
  redraw();
  const self = Object.assign(g, {
    show(k) { S0.show = skK(k); redraw(); return self; },
    centre(k) { S0.centre = skK(k); redraw(); return self; },
    mean(k) { S0.mean = skK(k); redraw(); return self; },
    bias(k) { S0.bias = skK(k); redraw(); return self; },
    hits,
  });
  return self;
}

/* ---------- backdrops (everyday medical settings) ---------- */
// one bed seen from the side, w wide (about w × .5 tall), origin at the floor under its middle
function skBed(p, w) {
  const u = w / 200, g = G(p);
  path(g, `M${-92 * u} 0V${-98 * u}M${92 * u} 0V${-52 * u}M${-92 * u} ${-40 * u}H${92 * u}`, { stroke: SC.metal, 'stroke-width': Math.max(2, 6 * u) });
  path(g, skRect(180 * u, 22 * u, 6 * u, 0, -50 * u), { fill: SC.bed });
  path(g, skRect(44 * u, 18 * u, 8 * u, -62 * u, -68 * u), { fill: SC.pillow });
  path(g, skRect(118 * u, 20 * u, 6 * u, 26 * u, -66 * u), { fill: SC.blanket });
  return g;
}
// ward(p, {x, y, s, o, beds = 6, rows = 1, w = 1600, h = 900, tokens = true, charts = true, windows = 3}): a hospital ward
// filling a w × h stage (origin at its centre): wall with windows, floor, rows of beds, each with a faceless patient
// token sitting up and a chart clipboard at its foot. Beds number left to right, front row first.
//   .fill(k) beds slide in from the right, staggered; .light(indices, k, color = gold) patients glow; .dim(k) fades the
//   room (not the lit patients) to .35; .pt(i) a patient's centre and .chart(i) a bed's clipboard, in the parent
function ward(p, { x = 0, y = 0, s = 1, o = 1, beds = 6, rows = 1, w = 1600, h = 900, tokens = true, charts = true, windows = 3 } = {}) {
  const g = G(p, { x, y, s, o }), room = G(g), floorY = -h / 2 + h * .52;
  path(room, `M${-w / 2} ${-h / 2}H${w / 2}V${floorY}H${-w / 2}Z`, { fill: SC.wall });
  path(room, `M${-w / 2} ${floorY}H${w / 2}V${h / 2}H${-w / 2}Z`, { fill: SC.floor });
  path(room, `M${-w / 2} ${floorY}H${w / 2}`, { stroke: SC.cardEdge, 'stroke-width': 4 });
  for (let i = 0; i < windows; i++) { const wx = -w / 2 + w * (i + .5) / windows; path(room, skRect(170, 150, 8, wx, -h / 2 + h * .2), { fill: SC.window, stroke: SC.cardEdge, 'stroke-width': 5 }); path(room, `M${wx} ${-h / 2 + h * .2 - 75}V${-h / 2 + h * .2 + 75}M${wx - 85} ${-h / 2 + h * .2}H${wx + 85}`, { stroke: SC.cardEdge, 'stroke-width': 4 }); }
  const per = Math.ceil(beds / rows), bw = Math.min(300, (w - 120) / per * .86), rowGap = (h / 2 - floorY) / (rows + .3);
  const B = [];
  for (let i = 0; i < beds; i++) {
    const r = Math.floor(i / per), j = i % per, bx = -w / 2 + 60 + (w - 120) * (j + .5) / per, by = h / 2 - 30 - r * rowGap - (rows - 1 - r) * 0;
    const yy = rows > 1 ? by : floorY + (h / 2 - floorY) * .62, bg = G(g, { x: bx, y: yy });
    skBed(bg, bw);
    const u = bw / 200, tok = G(bg, { x: -50 * u, y: -96 * u });
    const halo = mk('circle', { r: skF(46 * u), fill: SC.sample, 'fill-opacity': .35 }, tok); put(halo, { o: 0 });
    const body = tokens ? path(tok, skPersonD(70 * u), { fill: SC.data }) : null;
    let clip = null;
    if (charts) { clip = G(bg, { x: 96 * u, y: -38 * u }); path(clip, skRect(26 * u, 34 * u, 3 * u), { fill: SC.wood }); path(clip, skRect(20 * u, 26 * u, 2 * u, 0, 2 * u), { fill: SC.paper }); }
    B.push({ bg, x: bx, y: yy, tok, halo, body, clip, u });
  }
  B.sort((a, b) => a.y - b.y).forEach(b => g.appendChild(b.bg));   // back rows behind front rows
  const S0 = { fill: 1, light: { set: new Set(), k: 0, c: SC.sample }, dim: 0 };
  const redraw = () => {
    B.forEach((b, i) => {
      const e = skSS(skStag(S0.fill, i, beds, .3)), lk = S0.light.set.has(i) ? S0.light.k : 0;
      skSet(b.bg, { x: b.x + (1 - e) * 400, y: b.y }); skO(b.bg, skRamp(e, 0, .4) * (1 - .65 * S0.dim * (1 - lk)));
      skO(b.halo, lk); skA(b.halo, 'fill', S0.light.c); if (b.body) skA(b.body, 'fill', skMix(SC.data, S0.light.c, lk));
    });
    skO(room, 1 - .5 * S0.dim);
  };
  redraw();
  const self = Object.assign(g, {
    fill(k) { S0.fill = skK(k); redraw(); return self; },
    light(indices, k, c = SC.sample) { S0.light = { set: new Set(indices), k: skK(k), c }; redraw(); return self; },
    dim(k) { S0.dim = skK(k); redraw(); return self; },
    pt(i) { const b = B[i], t = st(b.tok); return skOut(g, [b.x + t.x, b.y + t.y]); },
    chart(i) { const b = B[i]; return skOut(g, [b.x + 96 * b.u, b.y - 38 * b.u]); },
  });
  return self;
}

// clinicWall(p, {x, y, s, o, w = 1600, h = 900, chart = 'growth' | 'line' | 'bars' | null, scale = true, ruler = true,
//   cabinet = false, poster = true}): a clinic room filling the stage (origin at its centre): wall, floor, a framed
//   chart on the wall, a height ruler, a weighing scale, an optional filing cabinet and poster. Static.
//   .pt(name) 'chart' | 'scale' | 'cabinet' | 'ruler' | 'poster' in the parent (centres)
function clinicWall(p, { x = 0, y = 0, s = 1, o = 1, w = 1600, h = 900, chart = 'growth', scale = true, ruler = true, cabinet = false, poster = true } = {}) {
  const g = G(p, { x, y, s, o }), floorY = h / 2 - 170, P0 = {};
  path(g, `M${-w / 2} ${-h / 2}H${w / 2}V${floorY}H${-w / 2}Z`, { fill: SC.wall });
  path(g, `M${-w / 2} ${floorY - 40}H${w / 2}V${floorY}H${-w / 2}Z`, { fill: SC.wallLow });
  path(g, `M${-w / 2} ${floorY}H${w / 2}V${h / 2}H${-w / 2}Z`, { fill: SC.floor });
  path(g, `M${-w / 2} ${floorY}H${w / 2}`, { stroke: SC.cardEdge, 'stroke-width': 4 });
  if (chart) {
    const cx = -120, cy = -80, cg = G(g, { x: cx, y: cy }); P0.chart = [cx, cy];
    path(cg, skRect(560, 400, 10), { fill: SC.paper, stroke: SC.wood, 'stroke-width': 12 });
    path(cg, 'M-240 -160V160H250', { stroke: '#4a5a70', 'stroke-width': 3 });
    if (chart === 'growth') [[.7, '#5fa8c8'], [1, '#2f7f8f'], [1.3, '#5fa8c8']].forEach(([f]) => path(cg, skSmooth(Array.from({ length: 9 }, (_, i) => [-240 + i * 60, 150 - (1 - Math.exp(-i / 3)) * 230 * f - i * 6])), { stroke: '#4fa3a5', 'stroke-width': 4 }));
    else if (chart === 'line') path(cg, skPoly(Array.from({ length: 9 }, (_, i) => [-230 + i * 58, 60 - Math.sin(i * 1.1) * 60 - i * 10])), { stroke: SC.outlier, 'stroke-width': 4 });
    else [.4, .7, .55, .9, .3].forEach((v, i) => path(cg, skRect(60, v * 280, 3, -180 + i * 90, 160 - v * 140), { fill: SC.series[i] }));
  }
  if (poster) { const px0 = 360, py0 = -170; P0.poster = [px0, py0]; path(g, skRect(170, 220, 8, px0, py0), { fill: '#24405f', stroke: SC.cardEdge, 'stroke-width': 4 }); statIcon(g, 'heart', { x: px0, y: py0 - 40, size: 70, color: SC.nominal }); path(g, `M${px0 - 55} ${py0 + 30}H${px0 + 55}M${px0 - 55} ${py0 + 55}H${px0 + 35}`, { stroke: SC.dim, 'stroke-width': 6 }); }
  if (ruler) { const rx = 600; P0.ruler = [rx, floorY - 300]; path(g, `M${rx - 20} ${floorY - 620}H${rx + 20}V${floorY}H${rx - 20}Z`, { fill: SC.sheet }); let t = ''; for (let i = 0; i < 31; i++) t += `M${rx - 20} ${floorY - i * 20}h${i % 5 ? 12 : 22}`; path(g, t, { stroke: SC.board, 'stroke-width': 2 }); }
  if (scale) { const sx = 470, sy = floorY + 60; P0.scale = [sx, sy]; path(g, skRect(170, 30, 8, sx, sy), { fill: SC.metal }); path(g, skRect(70, 50, 8, sx, sy - 40), { fill: '#2d3f5c', stroke: SC.metal, 'stroke-width': 3 }); skText(g, '00.0', { x: sx, y: sy - 32, size: 22, weight: 800, fill: SC.continuous, font: MATH }); }
  if (cabinet) { const fx = -600, fy = floorY - 170; P0.cabinet = [fx, fy]; filingCabinet(g, { x: fx, y: fy }); }
  return Object.assign(g, { pt(name) { return skOut(g, P0[name] || [0, 0]); } });
}

// filingCabinet(p, {x, y, s, o, drawers = 3, w = 220, h = 340, labels}): a metal cabinet, origin at its centre.
//   .open(i, k) drawer i (top = 0) slides out showing file tabs; .files(k) a stack of folders appears on top
function filingCabinet(p, { x = 0, y = 0, s = 1, o = 1, drawers = 3, w = 220, h = 340, labels = [] } = {}) {
  const g = G(p, { x, y, s, o }), dh = (h - 20) / drawers;
  const stack = G(g, { o: 0 });
  for (let i = 0; i < 4; i++) path(stack, skRect(w * .7, 14, 3, (i % 2 ? 6 : -6), -h / 2 - 10 - i * 15), { fill: ['#f3c95c', '#e9e4d6', '#5fd3e8', '#f4a48c'][i], stroke: SC.board, 'stroke-width': 2 });
  path(g, skRect(w, h, 8), { fill: '#5d6b82', stroke: '#3c475a', 'stroke-width': 4 });
  const dr = Array.from({ length: drawers }, (_, i) => {
    const dy = -h / 2 + 10 + dh * (i + .5), d = G(g, { x: 0, y: dy });
    const tabs = G(d, { o: 0 }); for (let j = 0; j < 5; j++) path(tabs, skRect(18, 30, 3, -w / 2 + 40 + j * 34, -dh / 2 - 6), { fill: ['#f3c95c', '#e9e4d6', '#5fd3e8', '#ff7aa8', '#8fd6b0'][j] });
    path(d, skRect(w - 20, dh - 12, 6), { fill: SC.metal, stroke: '#3c475a', 'stroke-width': 3 });
    path(d, skRect(54, 12, 6, 0, 0), { fill: '#3c475a' });
    if (labels[i]) skText(d, labels[i], { y: -dh / 2 + 34, size: 18, weight: 800, fill: SC.board });
    return { d, dy, tabs };
  });
  const S0 = { open: {}, files: 0 };
  const redraw = () => { dr.forEach((d, i) => { const k = skSS(S0.open[i] || 0); skSet(d.d, { x: k * w * .45, y: d.dy }); skO(d.tabs, k); }); skO(stack, S0.files); };
  redraw();
  const self = Object.assign(g, {
    open(i, k) { S0.open[i] = skK(k); redraw(); return self; },
    files(k) { S0.files = skK(k); redraw(); return self; },
  });
  return self;
}

// clipboard(p, {x, y, s, o, rows: [[label, value] …], title = '', w (fits the rows), size = 22, stamp = ''}): a patient chart on a
// clipboard (a bed chart, a ward sheet); origin at its centre.
//   .fill(k) the values write in row by row; .hiRow(r, k, color = gold); .tag(r, text, color, k) a tag beside row r
//   (one per row: observation, measurement …); .stamp(k) the rotated stamp (stamp text, e.g. 'RECORDED');
//   .row(r) a row's right end in the parent
function clipboard(p, { x = 0, y = 0, s = 1, o = 1, rows = [], title = '', w, size = 22, stamp = '' } = {}) {
  w = w ?? Math.max(300, ...rows.map(([a, b]) => skMeasure(String(a), size, 700) + skMeasure(String(b), size, 800) + 100));
  const rh = size * 1.9, H = (title ? 70 : 34) + rows.length * rh + 40 + (stamp ? 64 : 0), g = G(p, { x, y, s, o });
  path(g, skRect(w, H, 14), { fill: SC.wood, stroke: '#5e452e', 'stroke-width': 3 });
  path(g, skRect(w - 28, H - 36, 6, 0, 8), { fill: SC.paper });
  path(g, skRect(w * .38, 30, 8, 0, -H / 2 + 6), { fill: SC.metal, stroke: '#3c475a', 'stroke-width': 3 });
  if (title) skText(g, title, { y: -H / 2 + 62, size: size + 2, weight: 800, fill: SC.board });
  const y0 = -H / 2 + (title ? 76 : 40);
  const R = rows.map(([lab, val], r) => {
    const ry = y0 + rh * (r + .5);
    const hi = path(g, skRect(w - 40, rh - 6, 6, 0, ry), { fill: SC.sample, 'fill-opacity': .45 }); put(hi, { o: 0 });
    skText(g, lab, { x: -w / 2 + 30, y: ry + size * .36, size, anchor: 'start', weight: 700, fill: '#4a5a70' });
    const v = skText(g, String(val), { x: w / 2 - 30, y: ry + size * .36, size, anchor: 'end', weight: 800, fill: SC.board });
    if (r < rows.length - 1) path(g, `M${-w / 2 + 26} ${skF(ry + rh / 2)}H${w / 2 - 26}`, { stroke: '#c9c2b0', 'stroke-width': 1.5 });
    const tg = G(g, { x: w / 2 + 20, y: ry, o: 0 }), tbg = path(tg, 'M0 0', { fill: SC.card, stroke: SC.sample, 'stroke-width': 2.5 }), tt = skText(tg, '', { x: 18, y: 7, size: 19, anchor: 'start', weight: 800, fill: SC.sample });
    return { ry, hi, v, tg, tbg, tt };
  });
  const st1 = G(g, { x: w * .12, y: H / 2 - 52, r: -8, o: 0 });
  if (stamp) { const sw = skMeasure(stamp, 30, 900) + 36; path(st1, skRect(sw, 54, 8), { fill: 'none', stroke: SC.outlier, 'stroke-width': 5 }); skText(st1, stamp, { y: 11, size: 30, weight: 900, fill: SC.outlier }); }
  const S0 = { fill: 1, hi: {}, tag: {}, stamp: 0 };
  const redraw = () => {
    R.forEach((r1, i) => {
      skO(r1.v, skRamp(S0.fill * R.length - i, 0, 1)); const h1 = S0.hi[i]; skO(r1.hi, h1 ? h1.k : 0); if (h1) skA(r1.hi, 'fill', h1.c);
      const t = S0.tag[i]; if (t) { skTx(r1.tt, t.text); skD(r1.tbg, skRect(skMeasure(t.text, 19, 800) + 36, 34, 17, (skMeasure(t.text, 19, 800) + 36) / 2, 0)); skA(r1.tbg, 'stroke', t.c); skA(r1.tt, 'fill', t.c); skO(r1.tg, t.k); } else skO(r1.tg, 0);
    });
    skO(st1, S0.stamp);
  };
  redraw();
  const self = Object.assign(g, {
    fill(k) { S0.fill = skK(k); redraw(); return self; },
    hiRow(r, k, c = SC.sample) { S0.hi[r] = { k: skK(k), c }; redraw(); return self; },
    tag(r, text, c, k) { S0.tag[r] = { text: String(text), c: c || SC.sample, k: skK(k) }; redraw(); return self; },
    stamp(k) { S0.stamp = skK(k); redraw(); return self; },
    row(r) { return skOut(g, [w / 2, R[r].ry]); },
  });
  return self;
}

// weighScale(p, {x, y, s, o, max = 20, step = 1, unit = 'kg', value = 0, baby = false, dp = 1}): a dial scale (a baby
// tray with baby: true); origin at the platform's centre. .read(v) the needle and the readout "8.4 kg"
function weighScale(p, { x = 0, y = 0, s = 1, o = 1, max = 20, step = 1, unit = 'kg', value = 0, baby = false, dp = 1 } = {}) {
  const g = G(p, { x, y, s, o });
  path(g, skRect(280, 40, 10, 0, 0), { fill: SC.metal, stroke: '#3c475a', 'stroke-width': 3 });
  path(g, 'M-60 -20L-40 -70H40L60 -20Z', { fill: '#5d6b82' });
  if (baby) { path(g, 'M-12 -240V-262', { stroke: SC.metal, 'stroke-width': 10 }); path(g, 'M-160 -296Q0 -220 160 -296', { fill: SC.sheet, stroke: SC.metal, 'stroke-width': 4 }); }
  const dg = G(g, { x: 0, y: -150 });
  mk('circle', { r: 92, fill: SC.paper, stroke: SC.metal, 'stroke-width': 10 }, dg);
  const A = v => skRad(-130 + v / max * 260);
  let t = ''; for (let v = 0; v <= max + 1e-9; v += step) { const a = A(v), r1 = 78, r2 = (Math.round(v / step) % 5 ? 70 : 62); t += `M${skF(r1 * Math.sin(a))} ${skF(-r1 * Math.cos(a))}L${skF(r2 * Math.sin(a))} ${skF(-r2 * Math.cos(a))}`; }
  path(dg, t, { stroke: SC.board, 'stroke-width': 2.5 });
  [0, max / 2, max].forEach(v => { const a = A(v); skText(dg, sFmt(v), { x: 48 * Math.sin(a), y: -48 * Math.cos(a) + 7, size: 18, weight: 800, fill: SC.board }); });
  const nd = G(dg, { x: 0, y: 0 }); path(nd, 'M-5 10L0 -74L5 10Z', { fill: SC.outlier }); mk('circle', { r: 8, fill: SC.board }, dg);
  const rd = skText(g, '', { y: -24, size: 24, weight: 800, fill: SC.continuous, font: MATH });
  const self = Object.assign(g, { read(v) { const vv = Math.max(0, Math.min(max, skV(v))); skSet(nd, { r: -130 + vv / max * 260 }); skTx(rd, sFmt(vv, dp) + ' ' + unit); return self; } });
  return self.read(value);
}

// growthChart(p, {x, y, s, o, w = 760, h = 460, months = 24, wmin = 2, wmax = 16, frame = true}): weight-for-age with
// the 25th, 50th and 75th percentile curves (an illustrative model: median 3.3 → 12.3 kg over 24 months, SD 11 %),
// origin at the plot's centre. .curves(k) the three curves draw; .band(k) the 25th–75th band (the middle half);
// .labels(k) curve names; .dot(age, weight, k, color = gold) a child's point; .pctOf(age, weight) that point's
// percentile under the model (sNormCdf)
function growthChart(p, { x = 0, y = 0, s = 1, o = 1, w = 760, h = 460, months = 24, wmin = 2, wmax = 16, frame = true } = {}) {
  const W50 = a => 3.3 + 5.4 * (1 - Math.exp(-a / 4.5)) + .15 * a, SDf = a => .11 * W50(a);
  const curveAt = (a, z) => W50(a) + z * SDf(a), Z = { 25: -.6745, 50: 0, 75: .6745 };
  const g = G(p, { x, y, s, o });
  if (frame) path(g, skRect(w + 160, h + 130, 12, -5, 10), { fill: SC.paper, stroke: SC.wood, 'stroke-width': 12 });
  const px = a => -w / 2 + a / months * w, py = v => h / 2 - (v - wmin) / (wmax - wmin) * h, ink = '#33445c';
  let grid = ''; for (let a = 0; a <= months; a += 3) grid += `M${skF(px(a))} ${skF(-h / 2)}V${skF(h / 2)}`; for (let v = wmin; v <= wmax; v += 2) grid += `M${skF(-w / 2)} ${skF(py(v))}H${skF(w / 2)}`;
  path(g, grid, { stroke: '#d8d0bc', 'stroke-width': 1.5 });
  path(g, `M${-w / 2} ${-h / 2}V${h / 2}H${w / 2}`, { stroke: ink, 'stroke-width': 3 });
  for (let a = 0; a <= months; a += 6) skText(g, String(a), { x: px(a), y: h / 2 + 26, size: 18, weight: 700, fill: ink });
  for (let v = wmin; v <= wmax; v += 2) skText(g, String(v), { x: -w / 2 - 12, y: py(v) + 6, size: 18, anchor: 'end', weight: 700, fill: ink });
  skText(g, 'age (months)', { y: h / 2 + 54, size: 19, weight: 800, fill: ink });
  const yl = skText(g, 'weight (kg)', { size: 19, weight: 800, fill: ink }); put(yl, { x: -w / 2 - 56, y: 0, r: -90 });
  const A = Array.from({ length: 49 }, (_, i) => i / 48 * months);
  const bandEl = path(g, skPoly([...A.map(a => [px(a), py(curveAt(a, Z[75]))]), ...A.slice().reverse().map(a => [px(a), py(curveAt(a, Z[25]))])], true), { fill: SC.iqr, 'fill-opacity': .3 }); put(bandEl, { o: 0 });
  const C = [25, 50, 75].map(q => ({ q, pts: A.map(a => [px(a), py(curveAt(a, Z[q]))]), el: path(g, 'M0 0', { stroke: q === 50 ? SC.median : SC.quartile, 'stroke-width': q === 50 ? 4.5 : 3.5 }) }));
  const labs = C.map(c => skText(g, c.q + 'th', { x: w / 2 + 10, y: c.pts[c.pts.length - 1][1] + 6, size: 18, anchor: 'start', weight: 800, fill: c.q === 50 ? SC.median : SC.quartile, o: 0 }));
  const dotG = G(g, { o: 0 }); const dc = mk('circle', { r: 11, fill: SC.sample, stroke: ink, 'stroke-width': 3 }, dotG);
  const S0 = { curves: 1, band: 0, labels: 0, dot: null };
  const redraw = () => {
    C.forEach(c => { skD(c.el, skPoly(skPartial(c.pts, S0.curves))); skO(c.el, S0.curves > 0 ? 1 : 0); });
    skO(bandEl, S0.band); labs.forEach(l => skO(l, S0.labels));
    if (S0.dot) { skSet(dotG, { x: px(S0.dot.a), y: py(S0.dot.w) }); skO(dotG, S0.dot.k); skA(dc, 'fill', S0.dot.c); } else skO(dotG, 0);
  };
  redraw();
  const self = Object.assign(g, {
    curves(k) { S0.curves = skK(k); redraw(); return self; },
    band(k) { S0.band = skK(k); redraw(); return self; },
    labels(k) { S0.labels = skK(k); redraw(); return self; },
    dot(age, weight, k, c = SC.sample) { S0.dot = { a: skV(age), w: skV(weight), k: skK(k), c }; redraw(); return self; },
    pctOf(age, weight) { return sNormCdf((weight - W50(age)) / SDf(age)) * 100; },
    weightAt(age, pct) { const z = pct === 50 ? 0 : (pct === 25 ? -.6745 : pct === 75 ? .6745 : null); return z === null ? null : curveAt(age, z); },
  });
  return self;
}
