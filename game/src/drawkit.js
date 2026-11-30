// drawkit.js — canvas primitives ONLY. No game state, no numbers from
// the run, no decisions: just shapes, text and fills other files call.
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill, edge, edgeW = 2) {
  rr(ctx, x, y, w, h, 12);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = edgeW;
  ctx.strokeStyle = edge;
  ctx.stroke();
}

export function pill(ctx, x, y, w, h, fill, edge, edgeW = 2) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = edgeW;
  ctx.strokeStyle = edge;
  ctx.stroke();
}

export function text(ctx, s, x, y, font, color, align = 'left') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

export function line(ctx, x1, y1, x2, y2, color, w = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.stroke();
}

export function disc(ctx, x, y, r, fill, edge = null, edgeW = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (edge) {
    ctx.lineWidth = edgeW;
    ctx.strokeStyle = edge;
    ctx.stroke();
  }
}

export function curve(ctx, pts, color, w, dash = null) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  ctx.quadraticCurveTo(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
  ctx.lineWidth = w;
  ctx.strokeStyle = color;
  ctx.setLineDash(dash || []);
  ctx.stroke();
  ctx.setLineDash([]);
}

// Sample a quadratic Bezier into points (for layout + measurement).
export function quadPts(p0, c, p2, n = 41) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = (1 - t) * (1 - t);
    const b = 2 * (1 - t) * t;
    const d = t * t;
    out.push({
      x: a * p0.x + b * c.x + d * p2.x,
      y: a * p0.y + b * c.y + d * p2.y,
    });
  }
  return out;
}

// Perpendicular distance from point p to the chord p0->p2.
export function chordDist(p, p0, p2) {
  const dx = p2.x - p0.x;
  const dy = p2.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  return Math.abs(dy * p.x - dx * p.y + p2.x * p0.y - p2.y * p0.x) / len;
}

export function serif(bold, px) {
  return `${bold ? 'bold ' : ''}${px}px "Palatino Linotype", Palatino, Georgia, serif`;
}

export function sans(bold, px) {
  return `${bold ? 'bold ' : ''}${px}px "Segoe UI", Verdana, sans-serif`;
}
