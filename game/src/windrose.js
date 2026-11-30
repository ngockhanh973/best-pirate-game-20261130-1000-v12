// windrose.js — the true compass. Paint only. The needle points where
// the wind actually blows from: NW on the cover, W in the battle.
import { disc, line, text, sans } from './drawkit.js';

const PARCH = '#F7EBCB';
const BRASS = '#E9B44C';

// Wind direction -> needle angle in canvas radians (0 = east, +y down).
const ANGLES = { N: -Math.PI / 2, NE: -Math.PI / 4, E: 0, SE: Math.PI / 4, S: Math.PI / 2, SW: (3 * Math.PI) / 4, W: Math.PI, NW: (-3 * Math.PI) / 4 };

export function drawCompass(ctx, cx, cy, r, windDir) {
  disc(ctx, cx, cy, r, '#0D2A36', PARCH, 3);
  ctx.beginPath();
  ctx.arc(cx, cy, r - 10, 0, Math.PI * 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(247, 235, 203, 0.5)';
  ctx.stroke();
  for (const [label, ang] of Object.entries(ANGLES)) {
    if (label.length > 1) continue;
    const lx = cx + Math.cos(ang) * (r - 20);
    const ly = cy + Math.sin(ang) * (r - 20) + 5;
    text(ctx, label, lx, ly, sans(true, 15), PARCH, 'center');
  }
  const a = ANGLES[windDir] ?? 0;
  const tipX = cx + Math.cos(a) * (r - 16);
  const tipY = cy + Math.sin(a) * (r - 16);
  const tailX = cx - Math.cos(a) * (r - 26);
  const tailY = cy - Math.sin(a) * (r - 26);
  line(ctx, tailX, tailY, tipX, tipY, BRASS, 6);
  disc(ctx, cx, cy, 6, BRASS);
  // Arrowhead at the tip.
  const ah = 12;
  const left = a + (Math.PI * 5) / 6;
  const right = a - (Math.PI * 5) / 6;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.lineTo(tipX + Math.cos(left) * ah, tipY + Math.sin(left) * ah);
  ctx.lineTo(tipX + Math.cos(right) * ah, tipY + Math.sin(right) * ah);
  ctx.closePath();
  ctx.fillStyle = BRASS;
  ctx.fill();
  return { cx, cy, r, tipX, tipY };
}
