"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Delay in seconds. */
  delay?: number;
  /** Initial vertical offset in px. */
  y?: number;
  /** Add a subtle blur-in effect. */
  blur?: boolean;
  className?: string;
};

/**
 * Lightweight scroll-reveal wrapper (fade + slide up, optional blur-in).
 * Respects the user's reduced-motion preference.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  blur = false,
  className = "",
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const from = { opacity: 0, y, ...(blur ? { filter: "blur(8px)" } : {}) };
  const to = { opacity: 1, y: 0, ...(blur ? { filter: "blur(0px)" } : {}) };

  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
