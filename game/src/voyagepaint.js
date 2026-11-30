// voyagepaint.js — shots 1-3 staging + composition. Paint only: it takes
// a state built by voyage.js and draws it. No economy constants, no
// transitions, no decisions — just positions, colours and calls.
import { panel, pill, text, serif, sans } from './drawkit.js';
import { drawSky, drawSea, drawIsle, drawChart, SEA } from './seachart.js';
import { drawBrig, drawSloop } from './ships.js';
import { drawArc, drawXMark, drawRings, drawFlash, drawSplash, drawCrates } from './gunnery.js';
import { drawShipPanel, drawSailPanel, drawBallast, drawPill, drawDumpBanner, drawHint } from './hud.js';
import { drawCompass } from './windrose.js';
import { drawWake, drawCourse, drawShipName } from './wake.js';
import { fmtGold, ballastOf, offerCards } from './voyage.js';

const PARCH = '#F7EBCB';
const INK = '#14201A';
const BRASS = '#E9B44C';
const CORAL = '#B03A2E';
const GOLD = '#E9B44C';

function baseSea(ctx, sunX, phase) {
  drawSky(ctx, 1280, sunX);
  drawSea(ctx, 1280, 800, phase);
}

function isles13(ctx, L) {
  L.isles = [];
  if (L.shot === 3) {
    // Battle: only the two isles that frame the fight; the rest would
    // sit under the DUMP banner and the BEFORE pill.
    L.isles.push(drawIsle(ctx, 118, 200, 78, 'MARROW CAY'));
    L.marrowLabel = { x: 118 - 78, y: 200 + 30, w: 156, h: 22 };
    drawIsle(ctx, 142, 592, 84, 'COPPERLAW REACH');
    return;
  }
  L.isles.push(drawIsle(ctx, 118, 252, 78, 'MARROW CAY'));
  L.marrowLabel = { x: 118 - 78, y: 252 + 30, w: 156, h: 22 };
  drawIsle(ctx, 492, 132, 76, 'GULLREST');
  drawIsle(ctx, 872, 214, 72, 'SALTPIRE');
  drawIsle(ctx, 142, 592, 84, 'COPPERLAW REACH');
  drawIsle(ctx, 522, 652, 80, 'WRECKBELL SOUND');
}

function hudPair(ctx, s, L) {
  L.shipPanel = drawShipPanel(ctx, 24, 18, 372, 156, s);
  L.sailPanel = drawSailPanel(ctx, 842, 18, 414, 156, s);
}

function ballastBar(ctx, s, L) {
  L.ballast = drawBallast(ctx, 382, 748, 516, ballastOf(s), 120, s.heel);
}

function enemySide(ctx, s, L, pillLabel) {
  L.sloop = drawSloop(ctx, 1058, 318, 1.0);
  L.flag = L.sloop.flagBox;
  L.enemyPill = drawPill(ctx, 836, 452, 200, 40, pillLabel, '#0D2A36', BRASS, PARCH);
  L.compass = drawCompass(ctx, 1128, 452, 58, s.windDir);
}

function paintCover(ctx, s, L, phase) {
  baseSea(ctx, 488, phase);
  isles13(ctx, L);
  hudPair(ctx, s, L);
  L.pill = drawPill(ctx, 150, 196, 340, 36, 'ARC BENDS WITH HEEL — MISS', '#0D2A36', BRASS, PARCH);
  const brig = drawBrig(ctx, 330, 448, 0.92, s.heel);
  L.brig = brig;
  L.xMark = drawXMark(ctx, 700, 168);
  L.beforeArc = drawArc(ctx, brig.bow, { x: 700, y: 168 }, 80, '#C0392B', 7, true);
  enemySide(ctx, s, L, 'ENEMY 2.1 nm');
  L.wake = drawWake(ctx, 227, 448, s.heel);
  drawCourse(ctx, brig.bow.x, brig.bow.y);
  drawShipName(ctx, 210, 540, 'BRINE MERIDIAN');
  L.chart = drawChart(ctx, 798, 532, 458, 210);
  ballastBar(ctx, s, L);
  drawHint(ctx, 24, 778);
}

function paintPort(ctx, s, L, phase) {
  baseSea(ctx, 180, phase);
  text(ctx, 'COPPERLAW REACH', 640, 64, serif(true, 44), PARCH, 'center');
  text(ctx, 'Cheap cacao here — load deep, sell far.', 640, 96, 'italic 20px Georgia, serif', BRASS, 'center');
  text(ctx, `PICK 1 OF 3 — GOLD ${fmtGold(s.gold)}`, 640, 132, serif(true, 28), GOLD, 'center');
  const cards = offerCards();
  L.cards = [];
  cards.forEach((card, i) => {
    const x = 100 + i * 390;
    const y = 186;
    const picked = s.picked === card.key;
    panel(ctx, x, y, 300, 344, PARCH, picked ? BRASS : '#DDBE8C', picked ? 4 : 2);
    if (picked) {
      pill(ctx, x + 85, y - 16, 130, 32, BRASS, BRASS, 2);
      text(ctx, '✓ PICKED', x + 150, y + 6, sans(true, 17), INK, 'center');
    }
    text(ctx, card.label, x + 150, y + 58, serif(true, 32), INK, 'center');
    text(ctx, card.gain, x + 150, y + 100, serif(true, 26), CORAL, 'center');
    text(ctx, `−${card.gold}g`, x + 150, y + 138, serif(true, 24), INK, 'center');
    card.lines.forEach((ln, j) => {
      text(ctx, ln, x + 150, y + 192 + j * 32, sans(true, 20), INK, 'center');
    });
    text(ctx, `Press ${i + 1} to select · ENTER to buy`, x + 150, y + 312, 'italic 15px Georgia, serif', '#5A4A2E', 'center');
    L.cards.push({ x, y, w: 300, h: 344, key: card.key, picked });
  });
  drawIsle(ctx, 110, 560, 80, 'COPPERLAW REACH');
  drawIsle(ctx, 1120, 560, 80, 'SALTPIRE');
  const sloop = drawSloop(ctx, 1090, 86, 0.55);
  L.sloop = sloop;
  drawPill(ctx, 975, 132, 210, 38, 'ENEMY 4.5 nm', '#0D2A36', BRASS, PARCH);
  drawBrig(ctx, 150, 700, 0.55, 14);
  drawShipName(ctx, 250, 740, 'BRINE MERIDIAN');
  panel(ctx, 300, 566, 680, 64, PARCH, '#DDBE8C', 2);
  text(ctx, 'BALLAST 14° → 20°', 640, 594, serif(true, 24), INK, 'center');
  text(ctx, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 620, sans(false, 18), INK, 'center');
  pill(ctx, 560, 652, 160, 48, BRASS, BRASS, 2);
  text(ctx, 'SAIL ON', 640, 682, serif(true, 24), INK, 'center');
  drawHint(ctx, 24, 778);
}

function paintBattle(ctx, s, L, phase) {
  baseSea(ctx, 488, phase);
  isles13(ctx, L);
  hudPair(ctx, s, L);
  L.banner = drawDumpBanner(ctx, 400, 150, 460, 'DUMP CARGO TO LEVEL GUNS', 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt');
  L.beforePill = drawPill(ctx, 200, 246, 330, 40, 'BEFORE — HEEL 20° · WIDE', CORAL, '#7E2F16', PARCH);
  const brig = drawBrig(ctx, 330, 452, 0.92, s.heel);
  L.brig = brig;
  text(ctx, '−69', 150, 400, serif(true, 28), CORAL);
  const aim = { x: 880, y: 320 };
  // BEFORE the dump the shot misses: it ends high and left of the aim
  // (800,255), outside the rings. AFTER the dump it runs true to centre.
  L.beforeArc = drawArc(ctx, brig.bow, { x: 800, y: 255 }, 80, '#C0392B', 7, true);
  L.afterArc = drawArc(ctx, brig.bow, aim, 34, GOLD, 8, false);
  L.rings = drawRings(ctx, aim.x, aim.y);
  drawFlash(ctx, brig.bow.x, brig.bow.y);
  drawSplash(ctx, 560, 472);
  text(ctx, '−29', 700, 382, serif(true, 28), CORAL);
  enemySide(ctx, s, L, `ENEMY HULL ${s.enemyHull}%`);
  drawPill(ctx, 836, 544, 150, 40, '−29 ×2', CORAL, '#7E2F16', PARCH);
  L.wake = drawWake(ctx, 227, 452, s.heel);
  drawCourse(ctx, brig.bow.x, brig.bow.y);
  drawShipName(ctx, 210, 540, 'BRINE MERIDIAN');
  drawCrates(ctx, 250, 600, 6);
  L.struck = drawPill(ctx, 40, 690, 300, 44, `STRUCK — PRIZE +${fmtGold(s.prize)}g`, GOLD, BRASS, INK);
  L.afterPill = drawPill(ctx, 380, 500, 400, 40, 'AFTER DUMP — HEEL 9° · ON TARGET', GOLD, BRASS, INK);
  L.chart = drawChart(ctx, 810, 592, 446, 150);
  ballastBar(ctx, s, L);
  drawHint(ctx, 24, 778);
}

export function paintVoyage(ctx, state, shot, phase = 0) {
  const L = { shot };
  if (shot === 1) paintCover(ctx, state, L, phase);
  else if (shot === 2) paintPort(ctx, state, L, phase);
  else paintBattle(ctx, state, L, phase);
  return L;
}
