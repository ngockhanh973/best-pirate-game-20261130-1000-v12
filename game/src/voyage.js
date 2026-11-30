// voyage.js — the canon state machine. Pure logic: no canvas, no DOM,
// no drawing of any kind. Every staged shot is built by applying the
// same transitions live play uses, so the numbers on screen are the
// numbers the game really produces.
import {
  START_GOLD,
  OFFERS,
  prizeGold,
  cargoGold,
  wagesGold,
  profitOf,
  ballastTons,
} from './treasury.js';

// Number formatting for paint files (they never import treasury).
export function fmtGold(n) {
  return n.toLocaleString('en-US');
}

export function ballastOf(state) {
  return ballastTons(state);
}

// The three port-offer cards, as display data (logic owns the numbers).
export function offerCards() {
  return Object.keys(OFFERS).map((key) => ({
    key,
    label: OFFERS[key].label,
    gain: OFFERS[key].gain,
    gold: OFFERS[key].gold,
    lines: OFFERS[key].lines,
  }));
}

export function freshRun() {
  return {
    mode: 'sail', // sail | port | battle | tally
    gold: START_GOLD,
    cacao: 12,
    powder: 8,
    crew: 24,
    hull: 100,
    heel: 14,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    reload: 3.6,
    kills: 0,
    ports: 1,
    visited: ['Copperlaw Reach'],
    enemyHull: 100,
    dumped: 0,
    prize: 0,
    cargoSold: 0,
    cargoSoldGold: 0,
    wages: 0,
    picked: null,
    bought: false,
    fired: false,
    helmNote: '',
  };
}

// Nudge the heel at the helm; speed answers at once (C3a).
export function helm(state, dir) {
  if (state.mode !== 'sail') return state;
  const next = { ...state };
  next.heel = Math.max(5, Math.min(25, state.heel + dir));
  next.speed = Math.round((9.2 - 0.15 * (next.heel - 14)) * 10) / 10;
  next.helmNote = dir > 0 ? 'HEEL +1°' : 'HEEL −1°';
  return next;
}

export function enterPort(state) {
  if (state.mode !== 'sail') return state;
  return { ...state, mode: 'port', picked: 'cacao' };
}

export function pickOffer(state, key) {
  if (state.mode !== 'port' || !OFFERS[key]) return state;
  return { ...state, picked: key };
}

export function buyPicked(state) {
  if (state.mode !== 'port' || !state.picked || state.bought) return state;
  const offer = OFFERS[state.picked];
  const next = { ...state, bought: true, gold: state.gold - offer.gold };
  if (state.picked === 'cacao') next.cacao += 12;
  if (state.picked === 'powder') next.powder += 8;
  if (state.picked === 'crew') next.crew += 6;
  next.heel = offer.heel;
  next.speed = offer.speed;
  next.reload = offer.reload;
  return next;
}

// Leave port: the sloop is waiting, and it fires first.
export function sailOn(state) {
  if (state.mode !== 'port' || !state.bought) return state;
  return {
    ...state,
    mode: 'battle',
    hull: 31,
    windDir: 'W',
    windKt: 18,
    ports: 2,
    visited: [...state.visited, 'Gullrest'],
  };
}

// Throw cargo over the side to level the guns (C2b).
export function dumpCargo(state) {
  if (state.mode !== 'battle' || state.cacao < 6 || state.dumped > 0) {
    return state;
  }
  return { ...state, cacao: state.cacao - 6, dumped: 6, heel: 9, speed: 8.4 };
}

// A level broadside: two hits, the sloop strikes, the prize is ours.
// The prize is the struck ship's whole hull value (100 x 14g); the
// broadside itself only takes her from 100 to 42.
export function fireBroadside(state) {
  if (state.mode !== 'battle' || state.dumped === 0 || state.fired) {
    return state;
  }
  const prize = prizeGold(100);
  return {
    ...state,
    fired: true,
    enemyHull: 42,
    prize,
    gold: state.gold + prize,
    kills: 1,
    powder: state.powder - 2,
    reload: 4.1,
  };
}

export function finishVoyage(state) {
  if (state.mode !== 'battle' || !state.fired) return state;
  const sold = cargoGold(state.cacao);
  const wages = wagesGold(state.crew);
  return {
    ...state,
    mode: 'tally',
    cargoSold: state.cacao,
    cargoSoldGold: sold,
    wages,
    gold: state.gold + sold - wages,
  };
}

export function profit(state) {
  return profitOf(state);
}

// Build the exact state each staged shot shows, by playing the run.
export function stageForShot(n) {
  let s = freshRun();
  if (n === 1) return s;
  s = enterPort(s);
  if (n === 2) return s;
  s = buyPicked(s);
  s = sailOn(s);
  s = dumpCargo(s);
  s = fireBroadside(s);
  if (n === 3) return s;
  return finishVoyage(s);
}
