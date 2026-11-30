// ships.js — the two silhouettes. Paint only. The brig is BRINE MERIDIAN
// (two square sails, rail, round windows, lit cabin); the sloop is the
// CRIMSON SLOOP (one lateen sail, gold trim, a small red masthead flag
// so it lifts off the dark sea at thumbnail size).
import { line, disc, text, serif } from './drawkit.js';

const BRASS = '#E9B44C';
const HULL = '#241812';
const SAIL_TOP = '#F6C85C';
const SAIL_BOT = '#A96F22';
const CORAL = '#B03A2E';
const FLAG = '#D43D2A';
const PARCH = '#F7EBCB';

function sail(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, SAIL_TOP);
  g.addColorStop(1, SAIL_BOT);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(36, 24, 18, 0.7)';
  ctx.strokeRect(x, y, w, h);
  line(ctx, x, y + h / 2, x + w, y + h / 2, 'rgba(36, 24, 18, 0.55)', 2);
}

export function drawBrig(ctx, cx, cy, s, heelDeg) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heelDeg * Math.PI) / 180);
  // Masts + square sails, shaded top to bottom.
  line(ctx, -52 * s, -118 * s, -52 * s, 0, HULL, 5 * s);
  line(ctx, 48 * s, -100 * s, 48 * s, 0, HULL, 5 * s);
  sail(ctx, -98 * s, -118 * s, 92 * s, 62 * s);
  sail(ctx, -88 * s, -48 * s, 76 * s, 48 * s);
  sail(ctx, 8 * s, -100 * s, 80 * s, 54 * s);
  sail(ctx, 18 * s, -40 * s, 64 * s, 40 * s);
  // Small red pennant on the main mast.
  ctx.beginPath();
  ctx.moveTo(-52 * s, -118 * s);
  ctx.lineTo(-30 * s, -112 * s);
  ctx.lineTo(-52 * s, -106 * s);
  ctx.closePath();
  ctx.fillStyle = FLAG;
  ctx.fill();
  // Hull: dark, gold rail, round windows, lit stern cabin.
  ctx.beginPath();
  ctx.moveTo(-118 * s, -6 * s);
  ctx.lineTo(118 * s, -6 * s);
  ctx.lineTo(96 * s, 26 * s);
  ctx.lineTo(-96 * s, 26 * s);
  ctx.closePath();
  ctx.fillStyle = HULL;
  ctx.fill();
  ctx.lineWidth = 3 * s;
  ctx.strokeStyle = BRASS;
  ctx.stroke();
  line(ctx, -118 * s, -6 * s, 118 * s, -6 * s, BRASS, 3 * s);
  for (let i = -2; i <= 2; i++) {
    disc(ctx, i * 42 * s, 10 * s, 6 * s, BRASS);
  }
  ctx.fillStyle = '#F2B84B';
  ctx.fillRect(-112 * s, -26 * s, 26 * s, 20 * s);
  ctx.restore();
  const box = { x: cx - 120 * s, y: cy - 120 * s, w: 240 * s, h: 150 * s };
  const bow = { x: cx + 112 * s, y: cy + 4 * s };
  return { box, bow, sailTop: cy - 120 * s };
}

export function drawSloop(ctx, cx, cy, s) {
  const mastTop = cy - 122 * s;
  // Mast.
  line(ctx, cx, mastTop, cx, cy - 6 * s, HULL, 5 * s);
  // Lateen sail: dark lee half, coral weather half, gold edge all round.
  ctx.beginPath();
  ctx.moveTo(cx, mastTop);
  ctx.lineTo(cx - 74 * s, cy - 8 * s);
  ctx.lineTo(cx, cy - 8 * s);
  ctx.closePath();
  ctx.fillStyle = '#1B120C';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, mastTop);
  ctx.lineTo(cx + 74 * s, cy - 8 * s);
  ctx.lineTo(cx, cy - 8 * s);
  ctx.closePath();
  ctx.fillStyle = CORAL;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, mastTop);
  ctx.lineTo(cx - 74 * s, cy - 8 * s);
  ctx.lineTo(cx + 74 * s, cy - 8 * s);
  ctx.closePath();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = BRASS;
  ctx.stroke();
  // Hull with a gold trim so it never melts into the sea.
  ctx.beginPath();
  ctx.moveTo(cx - 82 * s, -8 * s + cy);
  ctx.lineTo(cx + 82 * s, -8 * s + cy);
  ctx.lineTo(cx + 62 * s, 24 * s + cy);
  ctx.lineTo(cx - 62 * s, 24 * s + cy);
  ctx.closePath();
  ctx.fillStyle = HULL;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = BRASS;
  ctx.stroke();
  // Red masthead flag, flying clear of the arc and the X.
  const flag = { x: cx, y: mastTop - 14 * s, w: 26 * s, h: 13 * s };
  ctx.beginPath();
  ctx.moveTo(flag.x, flag.y);
  ctx.lineTo(flag.x + flag.w, flag.y + flag.h / 2);
  ctx.lineTo(flag.x, flag.y + flag.h);
  ctx.closePath();
  ctx.fillStyle = FLAG;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = BRASS;
  ctx.stroke();
  const box = { x: cx - 84 * s, y: mastTop - 16 * s, w: 168 * s, h: 164 * s };
  text(ctx, 'CRIMSON SLOOP', cx, cy + 62 * s, serif(true, 20), PARCH, 'center');
  return { box, flagBox: flag, mastTop };
}
