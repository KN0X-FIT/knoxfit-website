// Approximate nutrition per listed edible serving. Mixed dishes use example recipes.
function item(
  name: string,
  serving: string,
  grams: number,
  kcal: number,
  protein: number,
  carbs: number,
  fat: number,
  aliases = '',
) {
  return { name, serving, grams, kcal, protein, carbs, fat, aliases };
}
export const foods = {
  dosa: item('Plain dosa', '1 medium', 80, 135, 3, 24, 3, 'dose dosai'),
  egg: item('Whole egg', '1 large', 50, 72, 6.3, 0.4, 4.8, 'anda muttai'),
  idli: item('Idli', '1 medium', 40, 58, 2, 12, 0.3, 'idly'),
  sambar: item('Sambar', '1 bowl', 150, 100, 4.5, 15, 2.5, 'sambhar'),
  chutney: item('Coconut chutney', '1 tbsp', 15, 45, 0.7, 2, 4),
  poha: item('Vegetable poha', '1 bowl', 150, 225, 4.5, 36, 7, 'avalakki'),
  upma: item('Vegetable upma', '1 bowl', 150, 200, 5, 32, 6, 'uppittu'),
  paratha: item('Aloo paratha', '1 medium', 100, 250, 5, 38, 9),
  chapati: item('Chapati', '1 medium, no oil', 40, 105, 3.6, 21, 0.8, 'roti phulka chapathi'),
  rice: item('White rice, cooked', '1 cup', 158, 205, 4.3, 44.5, 0.4, 'chawal basmati'),
  brownRice: item('Brown rice, cooked', '1 cup', 195, 216, 5, 45, 1.8),
  ragi: item('Ragi mudde', '1 small ball', 150, 165, 3.6, 36, 0.7, 'finger millet'),
  khichdi: item('Moong dal khichdi', '1 bowl', 200, 230, 8, 39, 5),
  pulao: item('Vegetable pulao', '1 bowl', 180, 260, 5, 46, 6),
  biryani: item('Chicken biryani', '1 plate', 300, 540, 25, 65, 20, 'biriyani'),
  dal: item('Dal tadka', '1 bowl', 150, 155, 8, 22, 4, 'lentils dhal'),
  chana: item('Chana, boiled', '1 cup', 164, 269, 14.5, 45, 4.2, 'chickpeas chole'),
  rajma: item('Rajma, boiled', '1 cup', 177, 225, 15.3, 40, 0.9, 'kidney beans'),
  sprouts: item('Moong sprouts', '1 cup', 100, 30, 3, 6, 0.2, 'mung bean'),
  paneer: item('Paneer', '1 portion', 100, 265, 18.3, 1.2, 20.8, 'cottage cheese'),
  palak: item('Palak paneer', '1 bowl', 150, 240, 12, 9, 17, 'spinach'),
  tofu: item('Firm tofu', '1 portion', 100, 144, 17.3, 2.8, 8.7, 'soy'),
  soya: item('Soya chunks, dry', '1 portion', 30, 104, 15.6, 9.9, 0.2, 'soy'),
  chicken: item('Chicken breast, cooked', '1 portion', 100, 165, 31, 0, 3.6, 'grilled'),
  curry: item('Chicken curry', '1 bowl', 150, 245, 23, 7, 14),
  butter: item('Butter chicken', '1 bowl', 150, 300, 22, 10, 19, 'murgh makhani'),
  fish: item('Tilapia, cooked', '1 fillet', 100, 128, 26, 0, 2.7, 'fish'),
  whites: item('Egg white', '1 large', 33, 17, 3.6, 0.2, 0),
  curd: item('Plain curd', '1 bowl', 150, 92, 5.2, 7, 4.9, 'dahi yoghurt yogurt'),
  yogurt: item('Greek yogurt, fat free', '1 tub', 170, 100, 17, 6, 0.7, 'curd yoghurt'),
  milk: item('Milk, 1.5% fat', '1 glass', 200, 92, 6.8, 9.6, 3),
  oats: item('Rolled oats, dry', '1 portion', 40, 152, 5.3, 27, 2.6),
  bread: item('Whole wheat bread', '1 slice', 30, 75, 3.7, 13, 1.2, 'toast'),
  veg: item('Mixed vegetables, steamed', '1 bowl', 150, 75, 3.5, 14, 0.6, 'sabzi carrot beans'),
  salad: item('Cucumber and tomato salad', '1 bowl', 150, 27, 1.2, 6, 0.3, 'kachumber'),
  potato: item('Potato, boiled', '1 medium', 150, 131, 2.8, 30, 0.2, 'aloo'),
  banana: item('Banana', '1 medium, peeled', 118, 105, 1.3, 27, 0.4),
  apple: item('Apple', '1 medium', 182, 95, 0.5, 25, 0.3),
  peanut: item('Peanuts, dry roasted', '1 handful', 28, 166, 6.9, 6, 14, 'groundnut'),
  almond: item('Almonds', '1 handful', 28, 164, 6, 6, 14, 'badam'),
  oil: item('Cooking oil', '1 tsp', 4.5, 40, 0, 0, 4.5),
  ghee: item('Ghee', '1 tsp', 5, 45, 0, 0, 5),
  sugar: item('Sugar', '1 tsp', 4, 16, 0, 4, 0),
  chai: item('Masala chai with sugar', '1 small cup', 120, 70, 2.2, 10, 2.4, 'tea'),
};
export type Food = keyof typeof foods;
export type Plate = Partial<Record<Food, number>>;
export const foodIds = Object.keys(foods) as Food[];
export const dosaPlate = { dosa: 160, egg: 100 };
export function totals(plate: Plate) {
  const sums = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  for (const id of Object.keys(plate) as Food[]) {
    const f = foods[id],
      scale = (plate[id] ?? 0) / f.grams;
    for (const k of Object.keys(sums) as (keyof typeof sums)[]) sums[k] += f[k] * scale;
  }
  return sums;
}
export const preferences = ['Vegetarian', 'Plant-based', 'Vegetarian + eggs', 'Includes meat or fish'];
export type MealChoice = {
  preference: number;
  breakfast: boolean;
  kcal: number;
  grams: number;
  staple: Food;
};
const bases: Food[][] = [
  ['dosa', 'idli', 'chapati', 'bread', 'poha', 'upma'],
  ['rice', 'chapati', 'brownRice', 'ragi', 'dosa', 'potato'],
];
export const staples = (breakfast: boolean) => bases[breakfast ? 0 : 1];
const plants: Food[] = ['tofu', 'soya', 'chana', 'rajma'];
const vegetarian: Food[] = ['paneer', 'yogurt', ...plants];
const options: Food[][] = [
  vegetarian,
  plants,
  ['egg', 'whites', ...vegetarian],
  ['chicken', 'fish', 'egg', ...vegetarian],
];
// Keep one closest fit per protein source for swaps.
export function suggestions({ preference, breakfast, kcal, grams, staple }: MealChoice) {
  const side: Food = breakfast ? (['dosa', 'idli', 'upma'].includes(staple) ? 'sambar' : 'salad') : 'veg';
  return options[preference]
    .map((source) => {
      const candidates: { plate: Plate; source: Food; score: number }[] = [];
      const max = source === 'whites' ? 6 : ['egg', 'soya'].includes(source) ? 3 : 2;
      const step = ['egg', 'whites'].includes(source) ? 1 : 0.25;
      const pieces = ['idli', 'chapati', 'bread', 'dosa'].includes(staple);
      for (let a = pieces ? 1 : 0.5; a <= (pieces ? 4 : 2); a += pieces ? 1 : 0.25) {
        for (let b = step === 1 ? 1 : 0.5; b <= max; b += step) {
          const plate = {
            [staple]: Math.round(foods[staple].grams * a),
            [source]: Math.round(foods[source].grams * b),
            [side]: foods[side].grams,
          };
          const values = totals(plate);
          const score = Math.abs(values.kcal - kcal) / kcal + Math.abs(values.protein - grams) / grams;
          candidates.push({ plate, source, score });
        }
      }
      return candidates.sort((a, b) => a.score - b.score)[0];
    })
    .sort((a, b) => a.score - b.score);
}
