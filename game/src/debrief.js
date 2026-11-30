// debrief.js — the tally. Pure arithmetic: rows, totals, profit, the
// heel/wind series for the graphs. No canvas, no DOM, no drawing.
import { ledgerRows, profitOf, fmt, signed } from './treasury.js';

// Everything shot 4 needs, computed once from the finished state.
export function tallyOf(state) {
  const { rows, finalGold } = ledgerRows(state);
  return {
    rows,
    finalGold,
    profit: profitOf(state),
    status: `HULL ${state.hull}% · HEEL 20° → 9° · WIND NW 14 → W 18`,
    heelSeries: [
      { label: '14', value: 14 },
      { label: '20', value: 20 },
      { label: '9', value: 9 },
    ],
    windSeries: [
      { label: '14', value: 14 },
      { label: '14', value: 14 },
      { label: '18', value: 18 },
    ],
    nextVoyages: [
      'SAIL NORTH — ICE & IVORY',
      'SAIL EAST — SPICE & STORM',
      'SAIL SOUTH — WRECK & GOLD',
    ],
  };
}

// A ledger row as painted: label left, amount right (first row unsigned).
export function paintRow(row) {
  const amount = row.first ? fmt(row.amount) : signed(row.amount);
  return { label: row.label, amount };
}
