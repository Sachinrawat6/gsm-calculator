export const LENGTH_UNITS = [
  { value: "m", label: "Meter (m)", toMeters: 1 },
  { value: "cm", label: "Centimeter (cm)", toMeters: 0.01 },
  { value: "in", label: "Inches (in)", toMeters: 0.0254 },
];

export const WEIGHT_UNITS = [
  { value: "g", label: "Gram (g)", toGrams: 1 },
  { value: "kg", label: "Kilogram (kg)", toGrams: 1000 },
];

export const toMeters = (value, unit) =>
  value * LENGTH_UNITS.find((u) => u.value === unit).toMeters;

export const toGrams = (value, unit) =>
  value * WEIGHT_UNITS.find((u) => u.value === unit).toGrams;
