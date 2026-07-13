"use client";

import type { Restriction } from "@/lib/nutrition";
import { OptionCard } from "../ui/OptionCard";

const RESTRICTIONS: { value: Restriction; title: string }[] = [
  { value: "none", title: "No restrictions" },
  { value: "vegetarian", title: "Vegetarian" },
  { value: "vegan", title: "Vegan" },
  { value: "pescatarian", title: "Pescatarian" },
  { value: "keto", title: "Keto" },
  { value: "gluten-free", title: "Gluten-free" },
  { value: "dairy-free", title: "Dairy-free" },
];

interface StepRestrictionProps {
  restriction: Restriction;
  onChange: (restriction: Restriction) => void;
}

export function StepRestriction({ restriction, onChange }: StepRestrictionProps) {
  return (
    <div>
      <h3 className="font-display text-2xl font-light">Any dietary preferences?</h3>
      <p className="mt-2 text-sm text-muted">
        We&apos;ll tailor your sample meals and macro split accordingly.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {RESTRICTIONS.map((r) => (
          <OptionCard
            key={r.value}
            selected={restriction === r.value}
            onClick={() => onChange(r.value)}
            title={r.title}
          />
        ))}
      </div>
    </div>
  );
}
