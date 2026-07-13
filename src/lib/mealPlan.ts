import type { MacroGrams, Restriction } from "./nutrition";

export interface MealTemplate {
  name: string;
  slot: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  base: string;
  proteinSource: string;
  carbSource: string;
  fatSource: string;
  restrictions: Restriction[];
}

const MEAL_LIBRARY: MealTemplate[] = [
  {
    name: "Greek Yogurt Power Bowl",
    slot: "Breakfast",
    base: "Greek yogurt, berries, honey",
    proteinSource: "Greek yogurt",
    carbSource: "oats + berries",
    fatSource: "almond butter",
    restrictions: ["none", "vegetarian", "gluten-free"],
  },
  {
    name: "Tofu Scramble & Greens",
    slot: "Breakfast",
    base: "Turmeric tofu scramble, spinach, avocado",
    proteinSource: "tofu",
    carbSource: "sourdough toast",
    fatSource: "avocado",
    restrictions: ["vegan", "vegetarian", "dairy-free"],
  },
  {
    name: "Egg & Avocado Plate",
    slot: "Breakfast",
    base: "Whole eggs, avocado, sautéed greens",
    proteinSource: "eggs",
    carbSource: "berries",
    fatSource: "avocado + olive oil",
    restrictions: ["keto", "gluten-free", "dairy-free", "none"],
  },
  {
    name: "Grilled Chicken & Rice Bowl",
    slot: "Lunch",
    base: "Grilled chicken breast, jasmine rice, roasted vegetables",
    proteinSource: "chicken breast",
    carbSource: "jasmine rice",
    fatSource: "olive oil drizzle",
    restrictions: ["none", "gluten-free", "dairy-free"],
  },
  {
    name: "Seared Salmon & Quinoa",
    slot: "Lunch",
    base: "Seared salmon, quinoa, lemon greens",
    proteinSource: "salmon",
    carbSource: "quinoa",
    fatSource: "olive oil + salmon fat",
    restrictions: ["pescatarian", "gluten-free", "dairy-free", "none"],
  },
  {
    name: "Lentil & Chickpea Salad",
    slot: "Lunch",
    base: "Lentils, chickpeas, roasted vegetables, tahini",
    proteinSource: "lentils + chickpeas",
    carbSource: "lentils + chickpeas",
    fatSource: "tahini",
    restrictions: ["vegan", "vegetarian", "gluten-free", "dairy-free"],
  },
  {
    name: "Steak & Sweet Potato",
    slot: "Dinner",
    base: "Grass-fed steak, roasted sweet potato, asparagus",
    proteinSource: "steak",
    carbSource: "sweet potato",
    fatSource: "steak fat + butter",
    restrictions: ["none", "gluten-free"],
  },
  {
    name: "Baked Cod & Cauliflower Mash",
    slot: "Dinner",
    base: "Baked cod, cauliflower mash, sautéed greens",
    proteinSource: "cod",
    carbSource: "cauliflower",
    fatSource: "olive oil + butter",
    restrictions: ["pescatarian", "keto", "gluten-free"],
  },
  {
    name: "Tempeh Stir-Fry",
    slot: "Dinner",
    base: "Tempeh, broccoli, brown rice, sesame-ginger sauce",
    proteinSource: "tempeh",
    carbSource: "brown rice",
    fatSource: "sesame oil",
    restrictions: ["vegan", "vegetarian", "dairy-free"],
  },
  {
    name: "Cottage Cheese & Pineapple",
    slot: "Snack",
    base: "Cottage cheese, pineapple, walnuts",
    proteinSource: "cottage cheese",
    carbSource: "pineapple",
    fatSource: "walnuts",
    restrictions: ["vegetarian", "gluten-free", "none"],
  },
  {
    name: "Protein Shake & Almonds",
    slot: "Snack",
    base: "Whey or plant protein shake, almonds",
    proteinSource: "protein powder",
    carbSource: "banana",
    fatSource: "almonds",
    restrictions: ["none", "vegetarian", "vegan", "gluten-free", "dairy-free"],
  },
  {
    name: "Cheese & Olives Plate",
    slot: "Snack",
    base: "Hard cheese, olives, cucumber",
    proteinSource: "cheese",
    carbSource: "cucumber",
    fatSource: "olives + cheese fat",
    restrictions: ["keto", "vegetarian", "gluten-free"],
  },
];

export interface GeneratedMeal extends MealTemplate {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

const SLOT_SPLIT: Record<MealTemplate["slot"], number> = {
  Breakfast: 0.25,
  Lunch: 0.32,
  Dinner: 0.32,
  Snack: 0.11,
};

function pickForSlot(slot: MealTemplate["slot"], restriction: Restriction): MealTemplate {
  const candidates = MEAL_LIBRARY.filter(
    (m) => m.slot === slot && m.restrictions.includes(restriction)
  );
  const pool = candidates.length > 0 ? candidates : MEAL_LIBRARY.filter((m) => m.slot === slot);
  return pool[Math.floor(Math.random() * pool.length)] ?? pool[0];
}

export function generateDayPlan(
  targetCalories: number,
  macros: MacroGrams,
  restriction: Restriction
): GeneratedMeal[] {
  const slots: MealTemplate["slot"][] = ["Breakfast", "Lunch", "Dinner", "Snack"];
  return slots.map((slot) => {
    const template = pickForSlot(slot, restriction);
    const share = SLOT_SPLIT[slot];
    return {
      ...template,
      calories: Math.round(targetCalories * share),
      protein: Math.round(macros.protein * share),
      carbs: Math.round(macros.carbs * share),
      fat: Math.round(macros.fat * share),
    };
  });
}
