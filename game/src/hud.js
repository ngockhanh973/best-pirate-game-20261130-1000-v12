// hud.js — HUD panels, the BALLAST gauge, pills and banners. Paint only:
// every number arrives as an argument, so this file holds no economics.
import { panel, pill, text, serif, sans } from './drawkit.js';
import { fmt } from './treasury.js';

const PARCH = '#F7EBCB';
const EDGE = '#DDBE8C';
const INK = '#14201A';
const TEAL = '#2E8B74';
const CORAL = '#B03A2E';
const BRASS = '#E9B44C';
const DARK = '#0D2A36';

// Left identity panel: name, gold, hull bar, crew/cargo/powder line.
export function drawShipPanel(ctx, x, y, w, h, ship) {
  panel(ctx, x, y, w, h, PARCH, EDGE, 2);
  text(ctx, 'BRINE MERIDIAN', x + 18, y + 42, serif(true, 34), INK);
  text(ctx, `GOLD ${fmt(ship.gold)}`, x + 18, y + 76, serif(true, 24), INK);
  text(ctx, `HULL ${ship.hull}%`, x + 18, y + 108, sans(true, 20), INK);
  const bw = 150;
  const bx = x + 118;
  const by = y + 94;
  ctx.fillStyle = '#E3D3A8';
  ctx.fillRect(bx, by, bw, 16);
  ctx.fillStyle = ship.hull > 50 ? TEAL : CORAL;
  ctx.fillRect(bx, by, (bw * ship.hull) / 100, 16);
  text(
    ctx,
    `CREW ${ship.crew} · CACAO ${ship.cacao} · POWDER ${ship.powder}`,
    x + 18,
    y + 140,
    sans(true, 20),
    INK,
  );
  return { x, y, w, h };
}

// Right numbers panel: heel, speed, wind, reload/kills/ports.
export function drawSailPanel(ctx, x, y, w, h, ship) {
  panel(ctx, x, y, w, h, PARCH, EDGE, 2);
  text(ctx, `HEEL ${ship.heel}°`, x + 18, y + 44, serif(true, 30), INK);
  text(ctx, `SPEED ${ship.speed.toFixed(1)} kn`, x + 18, y + 80, serif(true, 28), INK);
  text(
    ctx,
    `WIND ${ship.windDir} ${ship.windKt} kt`,
    x + 18,
    y + 114,
    serif(true, 26),
    INK,
  );
  text(
    ctx,
    `Reload ${ship.reload.toFixed(1)}s · Kills ${ship.kills} · Ports ${ship.ports}/6`,
    x + 18,
    y + 144,
    sans(false, 18),
    INK,
  );
  return { x, y, w, h };
}

// The BALLAST gauge: solid proportional fill, % text clear of the label.
export function drawBallast(ctx, x, y, w, tons, cap, heel) {
  panel(ctx, x, y, w, 46, PARCH, EDGE, 2);
  text(
    ctx,
    `BALLAST ${tons}t / ${cap}t · HEEL ${heel}°`,
    x + 16,
    y + 20,
    sans(true, 18),
    INK,
  );
  const tx = x + 16;
  const tw = w - 32;
  const ty = y + 26;
  ctx.fillStyle = '#E3D3A8';
  ctx.fillRect(tx, ty, tw, 16);
  const fillW = (tw * tons) / cap;
  ctx.fillStyle = TEAL;
  ctx.fillRect(tx, ty, fillW, 16);
  const pct = `${Math.round((100 * tons) / cap)}%`;
  text(ctx, pct, tx + fillW + 10, ty + 13, sans(true, 15), INK);
  return { track: { x: tx, y: ty, w: tw, h: 16 }, fillW, pct };
}

export function drawPill(ctx, x, y, w, h, label, fill, edge, color) {
  pill(ctx, x, y, w, h, fill, edge, 2);
  text(ctx, label, x + w / 2, y + h / 2 + 6, sans(true, 19), color, 'center');
  return { x, y, w, h };
}

// The red DUMP banner: two lines, both inside.
export function drawDumpBanner(ctx, x, y, w, line1, line2) {
  panel(ctx, x, y, w, 66, CORAL, '#7E2F16', 2);
  text(ctx, line1, x + w / 2, y + 30, serif(true, 27), PARCH, 'center');
  text(ctx, line2, x + w / 2, y + 56, sans(false, 18), PARCH, 'center');
  return { x, y, w, h: 66 };
}

export function drawHint(ctx, x, y) {
  text(ctx, 'WASD HELM · SPACE FIRE · C DUMP', x, y, sans(true, 18), PARCH);
}
