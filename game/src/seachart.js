// seachart.js — the charted sea. Paint only: sky band + gilt sun, water
// with its chart grid, contour rings, wave texture, sand isles, and the
// 6-port chart inset. Takes positions and a wave phase; decides nothing.
import { line, disc, panel, text, serif, sans } from './drawkit.js';

export const SEA = {
  deep: '#0A2733',
  mid: '#143E4B',
  grid: '#1E5A6E',
  sand: '#E8D9AC',
  sandDot: '#7A5A2E',
  emberTop: '#C85A2E',
  emberBot: '#7E2F16',
  sun: '#F2B84B',
  sunRing: '#E9B44C',
  wave: 'rgba(214, 236, 240, 0.5)',
  contour: 'rgba(120, 180, 195, 0.28)',
  ink: '#14201A',
  parch: '#F7EBCB',
  gold: '#E9B44C',
  coral: '#B03A2E',
};

// Deterministic scatter: same picture every render, no Math.random.
function scatter(seed, n) {
  let s = seed >>> 0;
  const out = [];
  for (let i = 0; i < n; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    out.push(s / 4294967296);
  }
  return out;
}

export function drawSky(ctx, w, sunX) {
  const g = ctx.createLinearGradient(0, 0, 0, 104);
  g.addColorStop(0, SEA.emberTop);
  g.addColorStop(1, SEA.emberBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, 104);
  disc(ctx, sunX, 52, 44, 'rgba(242, 184, 75, 0.25)');
  disc(ctx, sunX, 52, 35, SEA.sun, SEA.sunRing, 2);
  // A thin gilt horizon rule under the band.
  line(ctx, 0, 104, w, 104, SEA.gold, 2);
}

export function drawSea(ctx, w, h, phase) {
  const g = ctx.createLinearGradient(0, 104, 0, h);
  g.addColorStop(0, SEA.mid);
  g.addColorStop(1, SEA.deep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 104, w, h - 104);
  // Chart grid on the water.
  ctx.lineWidth = 1;
  ctx.strokeStyle = SEA.grid;
  ctx.globalAlpha = 0.55;
  for (let x = 80; x < w; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 104);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 184; y < h; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Contour rings: the sea's own look.
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = SEA.contour;
  for (const [cx, cy, rx, ry] of [
    [640, 430, 420, 130],
    [640, 430, 300, 92],
    [1020, 620, 260, 84],
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Wave texture: short pale dashes, drifting with the phase.
  const r = scatter(77, 220);
  ctx.lineWidth = 2;
  ctx.strokeStyle = SEA.wave;
  for (let i = 0; i < 110; i++) {
    const x = 20 + r[i * 2] * (w - 40);
    const y = 130 + r[i * 2 + 1] * (h - 160);
    const drift = Math.sin(phase + i) * 6;
    ctx.beginPath();
    ctx.moveTo(x + drift, y);
    ctx.lineTo(x + drift + 26 + r[i] * 22, y);
    ctx.stroke();
  }
}

export function drawIsle(ctx, x, y, rx, label) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = SEA.sand;
  ctx.fill();
  disc(ctx, x - rx * 0.35, y - 2, 4, SEA.sandDot);
  disc(ctx, x + rx * 0.3, y + 3, 4, SEA.sandDot);
  text(ctx, label, x, y + 48, serif(true, 20), SEA.parch, 'center');
  return { x: x - rx, y: y - 26, w: rx * 2, h: 74 };
}

// Six ports; route is the visited list drawn in gold. The top row sits
// low enough (rel y >= 0.44) that no port label ever touches the title.
const PORT_XY = {
  Marrow: [0.16, 0.52],
  Gullrest: [0.42, 0.44],
  Saltpire: [0.84, 0.44],
  Copperlaw: [0.16, 0.78],
  Wreckbell: [0.44, 0.78],
  Blacktide: [0.84, 0.78],
};
const ROUTE = ['Copperlaw', 'Gullrest', 'Saltpire'];

export function drawChart(ctx, x, y, w, h) {
  panel(ctx, x, y, w, h, '#0D2A36', SEA.coral, 2);
  text(ctx, 'CHART — 6 PORTS', x + 16, y + 30, serif(true, 22), SEA.gold);
  const at = (name) => ({
    x: x + PORT_XY[name][0] * w,
    y: y + PORT_XY[name][1] * h,
  });
  ctx.lineWidth = 3;
  ctx.strokeStyle = SEA.gold;
  ctx.beginPath();
  ROUTE.forEach((name, i) => {
    const p = at(name);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  for (const name of Object.keys(PORT_XY)) {
    const p = at(name);
    const seen = ROUTE.includes(name);
    disc(ctx, p.x, p.y, 7, seen ? SEA.gold : SEA.parch, null);
    text(ctx, name.toUpperCase(), p.x, p.y - 14, sans(true, 15), SEA.parch, 'center');
  }
  return { x, y, w, h };
}
