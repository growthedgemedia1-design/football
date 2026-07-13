"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-6"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav
        className={`mt-4 flex w-full max-w-5xl items-center justify-between rounded-full border px-6 py-3 transition-all duration-500 ${
          scrolled
            ? "border-surface-border bg-background-elevated/80 backdrop-blur-xl shadow-lg shadow-black/20"
            : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="font-display text-lg tracking-tight">
          Nourish
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted sm:flex">
          <a href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#builder" className="transition-colors hover:text-foreground">
            Build your plan
          </a>
        </div>
        <a
          href="#builder"
          className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-[#0a0a09] transition-transform hover:scale-105"
        >
          Get started
        </a>
      </nav>
    </motion.header>
  );
}
