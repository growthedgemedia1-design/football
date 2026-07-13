"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  step: number;
  total: number;
  labels: string[];
}

export function ProgressBar({ step, total, labels }: ProgressBarProps) {
  const percent = (step / (total - 1)) * 100;

  return (
    <div className="mb-12">
      <div className="mb-3 flex justify-between text-xs uppercase tracking-wider text-muted">
        {labels.map((label, i) => (
          <span
            key={label}
            className={`transition-colors duration-300 ${
              i <= step ? "text-accent" : "text-muted"
            }`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface">
        <motion.div
          className="h-full rounded-full bg-accent"
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}
