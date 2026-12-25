export const activities = [
  ['Mostly seated, little exercise', 1.2],
  ['Light activity, 1–3 days a week', 1.375],
  ['Moderate activity, 3–5 days a week', 1.55],
  ['Hard exercise most days', 1.725],
  ['Very active job and intense training', 1.9],
] as const;
export const proteinRanges = [
  ['General health', 0.8, 1],
  ['Active or endurance training', 1.2, 1.6],
  ['Regular strength training', 1.6, 2],
] as const;
export type Body = { kg: number; cm: number; age: number; sex: 'male' | 'female'; activity: number };
export const lbToKg = 0.45359237;
export const inchToCm = 2.54;
const bmi = (kg: number, cm: number) => kg / (cm / 100) ** 2;
export function bodyStats(kg: number, cm: number, fat?: number) {
  const lean = fat == null ? null : kg * (1 - fat / 100);
  return { index: bmi(kg, cm), lean, ffmi: lean == null ? null : bmi(lean, cm) };
}
export type Goal = 'maintain' | 'lose' | 'gain';
export function energy({ kg, cm, age, sex, activity }: Body, goal: Goal) {
  const rest = 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
  const maintenance = Math.round(rest * activities[activity][1]);
  const limited = goal === 'lose' && (bmi(kg, cm) < 20 || maintenance * 0.9 < (sex === 'male' ? 1500 : 1200));
  const factor = goal === 'gain' ? 1.05 : goal === 'lose' && !limited ? 0.9 : 1;
  return { rest: Math.round(rest), maintenance, target: Math.round(maintenance * factor), limited };
}
export function protein(kg: number, level: number, meals: number) {
  const [, a, b] = proteinRanges[level];
  const low = Math.round(kg * a),
    high = Math.round(kg * b);
  return { low, high, perMeal: Math.round((low + high) / (2 * meals)) };
}
export function recomposition(body: Body, days: number) {
  const { maintenance } = energy(body, 'maintain');
  const shift = Math.min(150, Math.round(maintenance * 0.04));
  return {
    training: maintenance + shift,
    rest: Math.round(maintenance - (shift * days) / (7 - days)),
    maintenance,
    protein: protein(body.kg, 2, 4),
  };
}
