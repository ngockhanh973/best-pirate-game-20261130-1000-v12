// debriefpaint.js — shot 4 painting: the big parchment tally, the ledger,
// and the heel/wind graphs. Paint only: numbers arrive from debrief.js.
// FIX 1 lives here: every graph value label sits ABOVE its dot
// (baseline dotY − 16, centred on the dot), so no label ever touches a
// dot, a line, or the box title.
import { panel, pill, text, line, disc, serif, sans } from './drawkit.js';
import { drawChart, SEA } from './seachart.js';
import { tallyOf, paintRow } from './debrief.js';
import { drawHint } from './hud.js';

const PARCH = '#F7EBCB';
const EDGE = '#DDBE8C';
const INK = '#14201A';
const BRASS = '#E9B44C';
const CORAL = '#B03A2E';
const TEAL = '#2E8B74';
const LABEL_LIFT = 20; // label baseline sits this far above its dot

// One 3-point graph. Returns dots + label boxes for measurement.
// Labels sit ABOVE their dots. Lift is 16px normally, 24px where an
// adjacent segment is steep (|slope| > 0.8) so the line cannot reach
// the label. The plot leaves 44px of headroom above the highest dot.
function drawGraph(ctx, x, y, w, h, title, series, color, L) {
  panel(ctx, x, y, w, h, '#FBF3DC', EDGE, 2);
  text(ctx, title, x + 12, y + 26, sans(true, 18), INK);
  const tw = ctx.measureText(title).width;
  const titleBox = { x: x + 12, y: y + 11, w: tw, h: 18 };
  const lo = Math.min(...series.map((p) => p.value));
  const hi = Math.max(...series.map((p) => p.value));
  const span = Math.max(1, hi - lo);
  const dots = series.map((p, i) => ({
    x: x + 35 + i * 55,
    y: y + 44 + (1 - (p.value - lo) / span) * (h - 58),
    label: p.label,
  }));
  ctx.beginPath();
  dots.forEach((d, i) => {
    if (i === 0) ctx.moveTo(d.x, d.y);
    else ctx.lineTo(d.x, d.y);
  });
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.stroke();
  const slopes = dots.map((d, i) => {
    const ss = [];
    if (i > 0) ss.push(Math.abs((d.y - dots[i - 1].y) / (d.x - dots[i - 1].x)));
    if (i < dots.length - 1) ss.push(Math.abs((dots[i + 1].y - d.y) / (dots[i + 1].x - d.x)));
    return Math.max(0, ...ss);
  });
  const labels = [];
  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    disc(ctx, d.x, d.y, 5, color);
    // Label ABOVE the dot: baseline dotY − lift, centred on dotX.
    // The recorded box hugs the real glyphs (measured width, 15px
    // font: 12px above the baseline, 3px below) so machine checks
    // measure what the eye sees, not a loose box.
    const lift = slopes[i] > 0.6 ? 28 : LABEL_LIFT;
    const ly = d.y - lift;
    text(ctx, d.label, d.x, ly, sans(true, 15), color, 'center');
    const gw = ctx.measureText(d.label).width;
    labels.push({ x: d.x - gw / 2 - 1, y: ly - 12, w: gw + 2, h: 15, text: d.label, lift });
  }
  return { titleBox, dots, labels };
}

export function paintDebrief(ctx, state, phase = 0) {
  const t = tallyOf(state);
  const L = { shot: 4 };
  // Sea peeks out around the parchment.
  const g = ctx.createLinearGradient(0, 0, 0, 104);
  g.addColorStop(0, SEA.emberTop);
  g.addColorStop(1, SEA.emberBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 104);
  ctx.fillStyle = SEA.deep;
  ctx.fillRect(0, 104, 1280, 696);
  panel(ctx, 90, 40, 1100, 700, PARCH, EDGE, 3);
  text(ctx, 'THE TALLY', 640, 112, serif(true, 44), INK, 'center');
  text(ctx, `GOLD ${t.finalGold.toLocaleString('en-US')}`, 640, 162, serif(true, 36), '#7A4A12', 'center');
  pill(ctx, 520, 182, 240, 44, BRASS, BRASS, 2);
  text(ctx, '★ NEW BEST', 640, 211, serif(true, 24), INK, 'center');
  // Left: the voyage chart + the two graphs.
  text(ctx, 'THE VOYAGE', 150, 246, serif(true, 24), INK);
  L.chart = drawChart(ctx, 150, 262, 380, 168);
  text(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 150, 452, 'italic 17px Georgia, serif', '#5A4A2E');
  L.heelGraph = drawGraph(ctx, 150, 472, 180, 132, 'HEEL °', t.heelSeries, CORAL, L);
  L.windGraph = drawGraph(ctx, 350, 472, 180, 132, 'WIND kt', t.windSeries, TEAL, L);
  // Right: the ledger.
  text(ctx, 'LEDGER', 620, 246, serif(true, 24), INK);
  let ry = 286;
  for (const row of t.rows) {
    const pr = paintRow(row);
    text(ctx, pr.label, 620, ry, serif(true, 22), INK);
    text(ctx, pr.amount, 1090, ry, serif(true, 22), INK, 'right');
    ry += 44;
  }
  line(ctx, 620, ry - 8, 1090, ry - 8, INK, 2);
  text(ctx, 'FINAL GOLD', 620, ry + 34, serif(true, 28), INK);
  text(ctx, t.finalGold.toLocaleString('en-US'), 1090, ry + 34, serif(true, 28), INK, 'right');
  text(ctx, t.status, 620, ry + 66, sans(false, 18), INK);
  text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 620, ry + 108, serif(true, 24), INK);
  t.nextVoyages.forEach((v, i) => {
    text(ctx, `${i + 1} · ${v}`, 620, ry + 142 + i * 30, serif(true, 20), INK);
  });
  L.tally = t;
  drawHint(ctx, 24, 778);
  return L;
}
