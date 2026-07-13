"use client";

import { motion, type Variants } from "framer-motion";
import { GradientOrb } from "./ui/GradientOrb";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      <GradientOrb />
      <motion.div
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          variants={item}
          className="mb-6 rounded-full border border-surface-border bg-surface/60 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-accent"
        >
          Precision nutrition, personalized
        </motion.span>
        <motion.h1
          variants={item}
          className="text-balance font-display text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl md:text-7xl"
        >
          Your diet,
          <br />
          <span className="italic text-accent">engineered</span> for your goal.
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-muted"
        >
          Answer a few questions about your body and goals. Get a calorie and
          macro blueprint — plus a sample meal structure — built from real
          science, in under a minute.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#builder"
            className="group relative overflow-hidden rounded-full bg-accent px-8 py-4 text-sm font-medium text-[#0a0a09] transition-transform hover:scale-[1.03]"
          >
            Build my plan
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border border-surface-border px-8 py-4 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
          >
            See how it works
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-6 items-start justify-center rounded-full border border-surface-border p-1.5"
        >
          <div className="h-1.5 w-1 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
