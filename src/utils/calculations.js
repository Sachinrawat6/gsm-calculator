import { toGrams, toMeters } from "./units.js";

const GSM_TO_OZ_YD2 = 0.0294935;

export const parsePositive = (value) => {
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

export const areaInSqm = (length, width, unit) =>
  toMeters(length, unit) * toMeters(width, unit);

/** GSM = weight (g) / area (m²) */
export function calculateGsm({ length, width, unit, weight, weightUnit }) {
  const l = parsePositive(length);
  const w = parsePositive(width);
  const wt = parsePositive(weight);
  if (!l || !w || !wt) return null;

  const area = areaInSqm(l, w, unit);
  const grams = toGrams(wt, weightUnit);
  const gsm = grams / area;
  return { gsm, area, grams, ozPerYd2: gsm * GSM_TO_OZ_YD2 };
}

/** Weight (g) = GSM x area (m²) */
export function calculateWeight({ length, width, unit, gsm }) {
  const l = parsePositive(length);
  const w = parsePositive(width);
  const g = parsePositive(gsm);
  if (!l || !w || !g) return null;

  const area = areaInSqm(l, w, unit);
  const grams = g * area;
  return { grams, kilograms: grams / 1000, area };
}
