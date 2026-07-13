"use client";

import { ACTIVITY_LABELS, type ActivityLevel } from "@/lib/nutrition";
import { OptionCard } from "../ui/OptionCard";

interface StepActivityProps {
  activity: ActivityLevel;
  onChange: (activity: ActivityLevel) => void;
}

export function StepActivity({ activity, onChange }: StepActivityProps) {
  return (
    <div>
      <h3 className="font-display text-2xl font-light">How active are you?</h3>
      <p className="mt-2 text-sm text-muted">
        Be honest — this scales your total daily energy needs.
      </p>
      <div className="mt-6 grid gap-3">
        {(Object.entries(ACTIVITY_LABELS) as [ActivityLevel, string][]).map(([value, label]) => {
          const [title, subtitle] = label.split(" — ");
          return (
            <OptionCard
              key={value}
              selected={activity === value}
              onClick={() => onChange(value)}
              title={title}
              subtitle={subtitle}
            />
          );
        })}
      </div>
    </div>
  );
}
