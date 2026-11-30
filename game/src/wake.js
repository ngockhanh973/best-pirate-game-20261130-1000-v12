// wake.js — wake streaks, the heading arrow and the course line.
// Paint only: the visible proof the helm answers at once (C3a) and the
// swell never steals the course (C3c).
import { line, text, sans } from './drawkit.js';

const WAKE = 'rgba(214, 236, 240, 0.55)';
const PARCH = '#F7EBCB';

// Three pale streaks trailing the stern, curving with the heel.
export function drawWake(ctx, sternX, sternY, heelDeg) {
  const bend = heelDeg * 0.9;
  const out = [];
  for (let i = 0; i < 3; i++) {
    const y = sternY + 26 + i * 14;
    const x2 = sternX - 150 - i * 22;
    const y2 = y + bend * 0.22 + i * 5;
    ctx.beginPath();
    ctx.moveTo(sternX - 8, y);
    ctx.quadraticCurveTo(sternX - 80, y + bend * 0.12, x2, y2);
    ctx.lineWidth = 3 - i * 0.5;
    ctx.strokeStyle = WAKE;
    ctx.stroke();
    out.push({ x: sternX - 8, y, x2, y2 });
  }
  return out;
}

// A straight course line ahead of the bow + a heading arrow.
export function drawCourse(ctx, bowX, bowY, len = 120) {
  ctx.setLineDash([8, 8]);
  line(ctx, bowX, bowY, bowX + len, bowY - 8, PARCH, 2);
  ctx.setLineDash([]);
  const hx = bowX + len;
  const hy = bowY - 8;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.lineTo(hx - 14, hy - 6);
  ctx.lineTo(hx - 14, hy + 6);
  ctx.closePath();
  ctx.fillStyle = PARCH;
  ctx.fill();
  return { x: bowX, y: bowY, x2: hx, y2: hy };
}

export function drawShipName(ctx, x, y, name) {
  text(ctx, name, x, y, sans(true, 20), PARCH);
}
