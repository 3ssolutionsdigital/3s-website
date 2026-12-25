/* The solar estimate, with no page code in it. */
import { RATES as R, SUBSIDY as S } from '../data/solar-rates.js';

export const subsidyFor = (kw) =>
  Math.min(S.max, Math.min(kw, S.firstKw) * S.firstPerKw + Math.max(0, kw - S.firstKw) * S.nextPerKw);

const half = (kw) => Math.max(R.minKw, Math.round(kw * 2) / 2);

/* units: kWh used in a month. tariff: Rs per unit. roofSqft: 0 when not given.
   The size always follows the electricity used. A small roof is reported beside it and never replaces it. */
export function estimate({ segment, units, tariff, roofSqft = 0, type }) {
  const perKwMonth = R.unitsPerKwPerDay * R.daysPerMonth;
  const kw = half(units / perKwMonth);
  const batteryKwh = type === 'ongrid' ? 0 : Math.max(R.batteryMinKwh, Math.round(kw * R.batteryKwhPerKw * 10) / 10);
  const battery = batteryKwh * R.batteryPerKwh * (type === 'offgrid' ? R.offgridBatteryFactor : 1);
  const cost = kw * R.costPerKw[segment] + battery;
  const eligible = segment === 'residential' && type !== 'offgrid';
  const subsidy = eligible ? subsidyFor(kw) : 0;
  const net = cost - subsidy;
  const generation = kw * perKwMonth;
  const saving = Math.min(generation, units) * tariff;
  const roofNeeded = kw * R.sqftPerKw;
  return {
    segment, type, units, tariff, roofSqft, kw, batteryKwh, cost, eligible, subsidy, net, generation, saving, roofNeeded,
    payback: net / (saving * 12),
    co2: (generation * 12 * R.co2PerUnit) / 1000,
    roofShort: roofSqft > 0 && roofSqft < roofNeeded,
    roofKw: Math.floor((roofSqft / R.sqftPerKw) * 2) / 2,
  };
}
