"use client";

import { Reveal } from "./ui/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Tell us your goal",
    body: "Cut, maintain, or build — and how aggressively you want to move toward it.",
  },
  {
    number: "02",
    title: "Share your stats",
    body: "Age, height, weight, and activity level feed a proven metabolic formula.",
  },
  {
    number: "03",
    title: "Get your blueprint",
    body: "Precise calorie and macro targets, plus a sample day of meals matched to your restrictions.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.2em] text-accent">
            The process
          </span>
          <h2 className="mt-4 max-w-xl text-balance font-display text-4xl font-light tracking-tight sm:text-5xl">
            Three steps to a plan that fits.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.12}>
              <div className="group relative h-full rounded-2xl border border-surface-border bg-surface/40 p-8 transition-colors hover:border-accent/30">
                <span className="font-display text-4xl font-light text-accent/50 transition-colors group-hover:text-accent">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
