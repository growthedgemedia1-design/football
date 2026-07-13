"use client";

import { motion } from "framer-motion";

export function GradientOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(127,220,164,0.28) 0%, rgba(127,220,164,0.08) 45%, transparent 70%)",
          filter: "blur(40px)",
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute left-[65%] top-[30%] h-[24rem] w-[24rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(217,192,138,0.18) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
