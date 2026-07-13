"use client";

import type { Goal, Rate } from "@/lib/nutrition";
import { OptionCard } from "../ui/OptionCard";

const GOALS: { value: Goal; title: string; subtitle: string; icon: string }[] = [
  { value: "lose", title: "Lose fat", subtitle: "Sustainable calorie deficit", icon: "↓" },
  { value: "maintain", title: "Maintain", subtitle: "Hold steady at your current weight", icon: "→" },
  { value: "gain", title: "Build muscle", subtitle: "Lean calorie surplus", icon: "↑" },
];

const RATES: { value: Rate; title: string; subtitle: string }[] = [
  { value: "mild", title: "Gradual", subtitle: "Slow and steady" },
  { value: "moderate", title: "Standard", subtitle: "Balanced pace" },
  { value: "aggressive", title: "Aggressive", subtitle: "Faster results" },
];

interface StepGoalProps {
  goal: Goal;
  rate: Rate;
  onChange: (goal: Goal, rate: Rate) => void;
}

export function StepGoal({ goal, rate, onChange }: StepGoalProps) {
  return (
    <div>
      <h3 className="font-display text-2xl font-light">What&apos;s your goal?</h3>
      <p className="mt-2 text-sm text-muted">This sets the direction of your calorie target.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {GOALS.map((g) => (
          <OptionCard
            key={g.value}
            selected={goal === g.value}
            onClick={() => onChange(g.value, rate)}
            title={g.title}
            subtitle={g.subtitle}
            icon={g.icon}
          />
        ))}
      </div>

      {goal !== "maintain" && (
        <div className="mt-8">
          <h4 className="text-sm font-medium text-muted">How fast?</h4>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {RATES.map((r) => (
              <OptionCard
                key={r.value}
                selected={rate === r.value}
                onClick={() => onChange(goal, r.value)}
                title={r.title}
                subtitle={r.subtitle}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
