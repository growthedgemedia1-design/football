"use client";

import { useState } from "react";
import type { Sex } from "@/lib/nutrition";
import { ftInToCm, lbToKg } from "@/lib/nutrition";
import { OptionCard } from "../ui/OptionCard";

interface StepStatsProps {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  onChange: (patch: Partial<{ sex: Sex; age: number; heightCm: number; weightKg: number }>) => void;
}

const inputClass =
  "w-full rounded-xl border border-surface-border bg-surface/40 px-4 py-3 text-foreground outline-none transition-colors focus:border-accent/50";

export function StepStats({ sex, age, heightCm, weightKg, onChange }: StepStatsProps) {
  const [units, setUnits] = useState<"metric" | "imperial">("metric");

  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(9);
  const [lb, setLb] = useState(160);

  return (
    <div>
      <h3 className="font-display text-2xl font-light">Tell us about you</h3>
      <p className="mt-2 text-sm text-muted">
        We use these to calculate your metabolic rate.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <OptionCard
          selected={sex === "male"}
          onClick={() => onChange({ sex: "male" })}
          title="Male"
        />
        <OptionCard
          selected={sex === "female"}
          onClick={() => onChange({ sex: "female" })}
          title="Female"
        />
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
        <button
          type="button"
          onClick={() => setUnits("metric")}
          className={`rounded-full px-3 py-1 transition-colors ${
            units === "metric" ? "bg-accent-soft text-accent" : "hover:text-foreground"
          }`}
        >
          Metric
        </button>
        <button
          type="button"
          onClick={() => setUnits("imperial")}
          className={`rounded-full px-3 py-1 transition-colors ${
            units === "imperial" ? "bg-accent-soft text-accent" : "hover:text-foreground"
          }`}
        >
          Imperial
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm text-muted">
          Age
          <input
            type="number"
            min={13}
            max={100}
            value={age}
            onChange={(e) => onChange({ age: Number(e.target.value) })}
            className={inputClass}
          />
        </label>

        {units === "metric" ? (
          <>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Height (cm)
              <input
                type="number"
                min={120}
                max={230}
                value={heightCm}
                onChange={(e) => onChange({ heightCm: Number(e.target.value) })}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Weight (kg)
              <input
                type="number"
                min={30}
                max={250}
                value={weightKg}
                onChange={(e) => onChange({ weightKg: Number(e.target.value) })}
                className={inputClass}
              />
            </label>
          </>
        ) : (
          <>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Height (ft/in)
              <div className="flex gap-2">
                <input
                  type="number"
                  min={3}
                  max={8}
                  value={feet}
                  onChange={(e) => {
                    const f = Number(e.target.value);
                    setFeet(f);
                    onChange({ heightCm: Math.round(ftInToCm(f, inches)) });
                  }}
                  className={inputClass}
                />
                <input
                  type="number"
                  min={0}
                  max={11}
                  value={inches}
                  onChange={(e) => {
                    const i = Number(e.target.value);
                    setInches(i);
                    onChange({ heightCm: Math.round(ftInToCm(feet, i)) });
                  }}
                  className={inputClass}
                />
              </div>
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted">
              Weight (lb)
              <input
                type="number"
                min={60}
                max={550}
                value={lb}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setLb(v);
                  onChange({ weightKg: Math.round(lbToKg(v)) });
                }}
                className={inputClass}
              />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
