// treasury.js — the voyage's money. Pure arithmetic, no canvas, no DOM.
// Every number on screen comes from here or from voyage.js state.
export const START_GOLD = 1240;
export const PRIZE_PER_HULL = 14; // gold per point of enemy hull taken
export const WAGE_PER_HAND = 10; // gold per crew hand, paid at the tally
export const CARGO_PRICE = 35; // gold per crate sold at the tally
export const BONUS_CRATES = 2; // two rare crates fetch a little extra
export const BONUS_EACH = 5;
export const BALLAST_CAP = 120; // tons the brig can carry
export const CACAO_WEIGHT = 3; // tons per cacao crate
export const POWDER_WEIGHT = 1; // tons per powder keg

export const PORTS = [
  'Marrow',
  'Gullrest',
  'Saltpire',
  'Copperlaw',
  'Wreckbell',
  'Blacktide',
];

// What each port offer does to the brig. gold = price, the rest is the
// new state after buying (canon: cacao is the one the run actually buys).
export const OFFERS = {
  cacao: {
    label: 'CACAO',
    gain: '+12 crates',
    gold: 180,
    heel: 20,
    speed: 7.8,
    reload: 3.6,
    note: 'HEEL 14° → 20°',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
  },
  powder: {
    label: 'POWDER',
    gain: '+8 kegs',
    gold: 140,
    heel: 17,
    speed: 9.2,
    reload: 1.6,
    note: 'RELOAD 3.6s → 1.6s',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
  },
  crew: {
    label: 'CREW',
    gain: '+6 hands',
    gold: 200,
    heel: 14,
    speed: 9.8,
    reload: 2.6,
    note: 'RELOAD 3.6s → 2.6s',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
  },
};

export function ballastTons(state) {
  return CACAO_WEIGHT * state.cacao + POWDER_WEIGHT * state.powder;
}

export function ballastPct(state) {
  return Math.round((100 * ballastTons(state)) / BALLAST_CAP);
}

export function cargoGold(crates) {
  return crates * CARGO_PRICE + BONUS_CRATES * BONUS_EACH;
}

export function wagesGold(hands) {
  return hands * WAGE_PER_HAND;
}

export function prizeGold(enemyHullLost) {
  return enemyHullLost * PRIZE_PER_HULL;
}

// Gross takings so far: prize + cargo sold. Never drops along the run.
export function profitOf(state) {
  return state.prize + state.cargoSoldGold;
}

// The tally rows, in order. Amounts are signed numbers; the first row
// carries no sign when painted. Sums to the final gold by construction.
export function ledgerRows(state) {
  const rows = [
    { label: 'START GOLD', amount: START_GOLD, first: true },
    { label: 'PORT: CACAO', amount: -OFFERS.cacao.gold },
    { label: 'PRIZE', amount: state.prize },
    {
      label: `CARGO SOLD ${state.cargoSold} crates`,
      amount: state.cargoSoldGold,
    },
    {
      label: `CREW WAGES ${state.crew} hands`,
      amount: -wagesGold(state.crew),
    },
  ];
  const finalGold =
    START_GOLD -
    OFFERS.cacao.gold +
    state.prize +
    state.cargoSoldGold -
    wagesGold(state.crew);
  return { rows, finalGold };
}

export function fmt(n) {
  return n.toLocaleString('en-US');
}

export function signed(n) {
  return (n < 0 ? '−' : '+') + fmt(Math.abs(n));
}
