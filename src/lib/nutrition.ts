export type Sex = "male" | "female";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "extreme";

export type Goal = "lose" | "maintain" | "gain";

export type Rate = "mild" | "moderate" | "aggressive";

export type Restriction =
  | "none"
  | "vegetarian"
  | "vegan"
  | "pescatarian"
  | "keto"
  | "gluten-free"
  | "dairy-free";

export interface PlanInputs {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
  goal: Goal;
  rate: Rate;
  restriction: Restriction;
}

export interface MacroGrams {
  protein: number;
  carbs: number;
  fat: number;
}

export interface PlanResult {
  bmr: number;
  tdee: number;
  targetCalories: number;
  macros: MacroGrams;
  macroCalories: MacroGrams;
  macroPercent: MacroGrams;
  proteinPerKg: number;
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  extreme: 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Sedentary — desk job, little exercise",
  light: "Lightly active — 1–3 workouts/week",
  moderate: "Moderately active — 3–5 workouts/week",
  active: "Very active — 6–7 workouts/week",
  extreme: "Extremely active — athlete, physical job",
};

const RATE_ADJUSTMENT: Record<Goal, Record<Rate, number>> = {
  lose: { mild: -0.12, moderate: -0.2, aggressive: -0.28 },
  maintain: { mild: 0, moderate: 0, aggressive: 0 },
  gain: { mild: 0.08, moderate: 0.15, aggressive: 0.22 },
};

function calculateBmr(inputs: Pick<PlanInputs, "sex" | "age" | "heightCm" | "weightKg">): number {
  const { sex, age, heightCm, weightKg } = inputs;
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === "male" ? base + 5 : base - 161;
}

function proteinTargetPerKg(goal: Goal, restriction: Restriction): number {
  if (restriction === "keto") return goal === "lose" ? 2.0 : 1.8;
  if (goal === "lose") return 2.2;
  if (goal === "gain") return 1.9;
  return 1.8;
}

function macroSplitForRestriction(restriction: Restriction): { fatPercent: number } {
  if (restriction === "keto") return { fatPercent: 0.72 };
  return { fatPercent: 0.28 };
}

export function calculatePlan(inputs: PlanInputs): PlanResult {
  const bmr = calculateBmr(inputs);
  const tdee = bmr * ACTIVITY_MULTIPLIERS[inputs.activity];
  const adjustment = RATE_ADJUSTMENT[inputs.goal][inputs.rate];
  const targetCalories = Math.round(tdee * (1 + adjustment));

  const proteinPerKg = proteinTargetPerKg(inputs.goal, inputs.restriction);
  const proteinGrams = Math.round(proteinPerKg * inputs.weightKg);
  const proteinCalories = proteinGrams * 4;

  const { fatPercent } = macroSplitForRestriction(inputs.restriction);
  const fatCalories = Math.round(targetCalories * fatPercent);
  const fatGrams = Math.round(fatCalories / 9);

  const remainingCalories = Math.max(targetCalories - proteinCalories - fatCalories, 0);
  const carbGrams = Math.round(remainingCalories / 4);
  const carbCalories = carbGrams * 4;

  const macros: MacroGrams = { protein: proteinGrams, carbs: carbGrams, fat: fatGrams };
  const macroCalories: MacroGrams = {
    protein: proteinCalories,
    carbs: carbCalories,
    fat: fatCalories,
  };
  const totalMacroCalories = proteinCalories + carbCalories + fatCalories || 1;
  const macroPercent: MacroGrams = {
    protein: Math.round((proteinCalories / totalMacroCalories) * 100),
    carbs: Math.round((carbCalories / totalMacroCalories) * 100),
    fat: Math.round((fatCalories / totalMacroCalories) * 100),
  };

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories,
    macros,
    macroCalories,
    macroPercent,
    proteinPerKg,
  };
}

export function lbToKg(lb: number): number {
  return lb * 0.453592;
}

export function ftInToCm(feet: number, inches: number): number {
  return (feet * 12 + inches) * 2.54;
}
