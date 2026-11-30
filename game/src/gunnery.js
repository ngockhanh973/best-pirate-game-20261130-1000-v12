// gunnery.js — cannon arcs, target rings, muzzle flash, splashes and
// dumped crates. Paint only. The BEFORE arc bends ~80px (smooth, still
// clearly curved); the AFTER arc bends ~34px and runs flatter and true.
import { curve, quadPts, chordDist, disc, line, text, serif } from './drawkit.js';

const RED = '#C0392B';
const GOLD = '#E9B44C';
const PARCH = '#F7EBCB';
const CRATE = '#8A5A2E';

// A quadratic arc whose bend (max distance from its chord) is the given
// number of pixels. Returns its sampled points and measured bend.
export function drawArc(ctx, p0, p2, bend, color, width, dashed) {
  const mid = { x: (p0.x + p2.x) / 2, y: (p0.y + p2.y) / 2 };
  const dx = p2.x - p0.x;
  const dy = p2.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  // Unit perpendicular, pointing up off the chord.
  const px = dy / len;
  const py = -dx / len;
  const ctrl = { x: mid.x + px * 2 * bend, y: mid.y + py * 2 * bend };
  curve(ctx, [p0, ctrl, p2], color, width, dashed ? [14, 10] : null);
  const pts = quadPts(p0, ctrl, p2, 41);
  let measured = 0;
  let apex = pts[0];
  for (const p of pts) {
    const d = chordDist(p, p0, p2);
    if (d > measured) {
      measured = d;
      apex = p;
    }
  }
  return { pts, bend: measured, apex, ctrl };
}

export function drawXMark(ctx, x, y) {
  disc(ctx, x, y, 26, 'rgba(10, 39, 51, 0.55)', RED, 4);
  line(ctx, x - 13, y - 13, x + 13, y + 13, RED, 5);
  line(ctx, x + 13, y - 13, x - 13, y + 13, RED, 5);
  return { x: x - 26, y: y - 26, w: 52, h: 52 };
}

export function drawRings(ctx, x, y) {
  for (const r of [80, 55, 30]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = PARCH;
    ctx.stroke();
  }
  disc(ctx, x, y, 6, PARCH);
  return { x, y };
}

export function drawFlash(ctx, x, y) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 26 : 10;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = GOLD;
  ctx.fill();
}

export function drawSplash(ctx, x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 14, Math.PI, 0);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(214, 236, 240, 0.85)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y + 6, 9, Math.PI, 0);
  ctx.stroke();
}

export function drawCrates(ctx, x, y, n) {
  for (let i = 0; i < n; i++) {
    const cx = x + i * 62;
    ctx.fillStyle = CRATE;
    ctx.fillRect(cx, y, 48, 48);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#5C3A18';
    ctx.strokeRect(cx, y, 48, 48);
    line(ctx, cx + 4, y + 4, cx + 44, y + 44, '#5C3A18', 2);
    line(ctx, cx + 44, y + 4, cx + 4, y + 44, '#5C3A18', 2);
  }
  text(ctx, '6 CRATES OVERBOARD', x + 10, y + 78, serif(true, 18), PARCH);
}
