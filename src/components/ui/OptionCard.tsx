"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface OptionCardProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
}

export function OptionCard({
  selected,
  onClick,
  title,
  subtitle,
  icon,
  className,
}: OptionCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`relative flex flex-col items-start gap-1 rounded-xl border px-5 py-4 text-left transition-colors duration-300 ${
        selected
          ? "border-accent bg-accent-soft"
          : "border-surface-border bg-surface/40 hover:border-surface-border/80 hover:bg-surface/70"
      } ${className ?? ""}`}
    >
      {icon && <span className="text-xl">{icon}</span>}
      <span className={`font-medium ${selected ? "text-accent" : "text-foreground"}`}>
        {title}
      </span>
      {subtitle && <span className="text-xs text-muted">{subtitle}</span>}
      {selected && (
        <motion.span
          className="absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] text-[#0a0a09]"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          ✓
        </motion.span>
      )}
    </motion.button>
  );
}
