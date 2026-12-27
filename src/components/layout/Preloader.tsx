"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const INTRO_DURATION_MS = 2600;
const STORAGE_KEY = "rockbottom-intro-seen";

const WORD = "ROCK BOTTOM".split("");

/**
 * Brand intro / loading screen shown on the first visit of each session.
 *
 * Sequence: sky-blue screen → mascot drops in with a bounce →
 * letter-by-letter wordmark reveal → progress bar + counter →
 * overlay wipes upward to reveal the site.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Deferred to a task after hydration so SSR output stays identical
    // and the overlay only appears once the page is interactive.
    const showTimer = window.setTimeout(() => {
      let seen = false;
      try {
        seen = sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        seen = false;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (seen || reduceMotion) return;

      setVisible(true);
      document.body.style.overflow = "hidden";

      hideTimerRef.current = window.setTimeout(() => {
        setVisible(false);
        document.body.style.overflow = "";
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* storage unavailable — intro will replay next visit */
        }
      }, INTRO_DURATION_MS);
    }, 0);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      document.body.style.overflow = "";
    };
  }, []);

  // Progress counter 0 → 100 (runs in an animation-frame callback)
  useEffect(() => {
    if (!visible) return;
    const startedAt = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const ratio = Math.min((now - startedAt) / (INTRO_DURATION_MS - 700), 1);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-brand"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Decorative pebbles */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 top-16 h-56 w-56 rounded-full bg-white/10"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-white/10"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
          />

          {/* Mascot drop-in */}
          <motion.div
            initial={{ y: -140, opacity: 0, rotate: -8 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.1 }}
            className="relative"
          >
            <div className="h-32 w-32 overflow-hidden rounded-[2rem] bg-white p-2 shadow-[0_30px_70px_-35px_rgba(17,24,32,0.6)] sm:h-40 sm:w-40">
              <Image
                src="/images/logo/logo.png"
                alt=""
                width={256}
                height={256}
                priority
                unoptimized
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </motion.div>

          {/* Letter-by-letter wordmark */}
          <div className="mt-7 flex overflow-hidden px-2" aria-hidden="true">
            {WORD.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                className="font-display text-3xl font-bold tracking-tight text-charcoal sm:text-5xl"
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.45 + index * 0.045,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>

          {/* Progress bar + counter */}
          <div className="mt-9 w-56 sm:w-72">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-charcoal/20">
              <motion.div
                className="h-full rounded-full bg-charcoal"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: (INTRO_DURATION_MS - 700) / 1000,
                  ease: "easeInOut",
                }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-xs font-medium uppercase tracking-[0.25em] text-charcoal/70">
              <span>Loading</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
