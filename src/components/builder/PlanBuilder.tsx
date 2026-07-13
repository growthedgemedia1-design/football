"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { calculatePlan, type PlanInputs, type PlanResult } from "@/lib/nutrition";
import { ProgressBar } from "./ProgressBar";
import { StepGoal } from "./StepGoal";
import { StepStats } from "./StepStats";
import { StepActivity } from "./StepActivity";
import { StepRestriction } from "./StepRestriction";
import { Results } from "./Results";

const STEP_LABELS = ["Goal", "Stats", "Activity", "Diet", "Plan"];

const DEFAULT_INPUTS: PlanInputs = {
  sex: "male",
  age: 28,
  heightCm: 175,
  weightKg: 75,
  activity: "moderate",
  goal: "lose",
  rate: "moderate",
  restriction: "none",
};

const slideVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -40 : 40 }),
};

export function PlanBuilder() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [inputs, setInputs] = useState<PlanInputs>(DEFAULT_INPUTS);
  const [result, setResult] = useState<PlanResult | null>(null);

  const goTo = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const handleNext = () => {
    if (step === STEP_LABELS.length - 2) {
      setResult(calculatePlan(inputs));
    }
    goTo(Math.min(step + 1, STEP_LABELS.length - 1));
  };

  const handleBack = () => goTo(Math.max(step - 1, 0));

  const handleRestart = () => {
    setInputs(DEFAULT_INPUTS);
    setResult(null);
    goTo(0);
  };

  const isFinal = step === STEP_LABELS.length - 1;

  return (
    <section id="builder" className="relative px-6 py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-accent">Build your plan</span>
          <h2 className="mt-4 text-balance font-display text-4xl font-light tracking-tight sm:text-5xl">
            Four questions. One precise plan.
          </h2>
        </div>

        <div className="rounded-3xl border border-surface-border bg-background-elevated/60 p-6 backdrop-blur-sm sm:p-10">
          {!isFinal && <ProgressBar step={step} total={STEP_LABELS.length} labels={STEP_LABELS} />}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 && (
                <StepGoal
                  goal={inputs.goal}
                  rate={inputs.rate}
                  onChange={(goal, rate) => setInputs((prev) => ({ ...prev, goal, rate }))}
                />
              )}
              {step === 1 && (
                <StepStats
                  sex={inputs.sex}
                  age={inputs.age}
                  heightCm={inputs.heightCm}
                  weightKg={inputs.weightKg}
                  onChange={(patch) => setInputs((prev) => ({ ...prev, ...patch }))}
                />
              )}
              {step === 2 && (
                <StepActivity
                  activity={inputs.activity}
                  onChange={(activity) => setInputs((prev) => ({ ...prev, activity }))}
                />
              )}
              {step === 3 && (
                <StepRestriction
                  restriction={inputs.restriction}
                  onChange={(restriction) => setInputs((prev) => ({ ...prev, restriction }))}
                />
              )}
              {step === 4 && result && (
                <Results inputs={inputs} result={result} onRestart={handleRestart} />
              )}
            </motion.div>
          </AnimatePresence>

          {!isFinal && (
            <div className="mt-10 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="text-sm text-muted transition-opacity hover:text-foreground disabled:opacity-0"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-[#0a0a09] transition-transform hover:scale-[1.03]"
              >
                {step === STEP_LABELS.length - 2 ? "Reveal my plan" : "Continue"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
