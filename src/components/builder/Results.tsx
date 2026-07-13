"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { PlanInputs, PlanResult } from "@/lib/nutrition";
import { generateDayPlan, type GeneratedMeal } from "@/lib/mealPlan";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { MacroRing } from "../ui/MacroRing";

interface ResultsProps {
  inputs: PlanInputs;
  result: PlanResult;
  onRestart: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Results({ inputs, result, onRestart }: ResultsProps) {
  const [meals, setMeals] = useState<GeneratedMeal[]>(() =>
    generateDayPlan(result.targetCalories, result.macros, inputs.restriction)
  );

  const goalLabel = useMemo(() => {
    if (inputs.goal === "lose") return "Fat Loss";
    if (inputs.goal === "gain") return "Muscle Gain";
    return "Maintenance";
  }, [inputs.goal]);

  return (
    <div>
      <motion.div
        initial="hidden"
        animate="visible"
        custom={0}
        variants={fadeUp}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-accent">
          Your blueprint · {goalLabel}
        </span>
        <h3 className="mt-3 font-display text-3xl font-light sm:text-4xl">
          <AnimatedCounter value={result.targetCalories} className="text-accent" />
          <span className="ml-2 text-2xl text-muted">calories / day</span>
        </h3>
        <p className="mt-2 text-sm text-muted">
          Maintenance is <AnimatedCounter value={result.tdee} /> cal · BMR is{" "}
          <AnimatedCounter value={result.bmr} /> cal
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        custom={1}
        variants={fadeUp}
        className="mt-10 flex flex-wrap justify-center gap-8 rounded-2xl border border-surface-border bg-surface/40 p-8"
      >
        <MacroRing
          label="Protein"
          grams={result.macros.protein}
          percent={result.macroPercent.protein}
          color="var(--accent)"
          delay={0.1}
        />
        <MacroRing
          label="Carbs"
          grams={result.macros.carbs}
          percent={result.macroPercent.carbs}
          color="var(--gold)"
          delay={0.2}
        />
        <MacroRing
          label="Fat"
          grams={result.macros.fat}
          percent={result.macroPercent.fat}
          color="#e0947a"
          delay={0.3}
        />
      </motion.div>

      <motion.div initial="hidden" animate="visible" custom={2} variants={fadeUp} className="mt-12">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-xl font-light">Sample day of meals</h4>
          <button
            type="button"
            onClick={() =>
              setMeals(generateDayPlan(result.targetCalories, result.macros, inputs.restriction))
            }
            className="text-xs uppercase tracking-wider text-accent transition-opacity hover:opacity-70"
          >
            Shuffle
          </button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {meals.map((meal, i) => (
            <motion.div
              key={`${meal.name}-${i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-xl border border-surface-border bg-surface/40 p-5 transition-colors hover:border-accent/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-accent">{meal.slot}</span>
                <span className="text-xs text-muted">{meal.calories} cal</span>
              </div>
              <h5 className="mt-2 font-medium">{meal.name}</h5>
              <p className="mt-1 text-sm text-muted">{meal.base}</p>
              <div className="mt-3 flex gap-4 text-xs text-muted">
                <span>P {meal.protein}g</span>
                <span>C {meal.carbs}g</span>
                <span>F {meal.fat}g</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        custom={3}
        variants={fadeUp}
        className="mt-10 flex justify-center"
      >
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full border border-surface-border px-6 py-3 text-sm text-muted transition-colors hover:border-accent/40 hover:text-accent"
        >
          Start over
        </button>
      </motion.div>
    </div>
  );
}
