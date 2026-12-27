"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import { whatsappLink } from "@/data/site";

const HEADLINE_WORDS = ["WE", "MAKE", "YOUR", "DIGITAL", "IDEAS", "ROCK."];

const FLOATING_CHIPS = [
  { label: "Web Development", position: "left-0 top-6 sm:-left-8" },
  { label: "E-commerce", position: "right-0 top-1/3 sm:-right-6" },
  { label: "AI Content", position: "bottom-10 left-2 sm:-left-10" },
];

/**
 * Homepage hero — sky-blue band with word-by-word headline reveal,
 * the brand mascot floating on a parallax scroll and glass service chips.
 */
export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [mascotFailed, setMascotFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mascotY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brand"
    >
      {/* Subtle decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-white/10"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:py-24">
        {/* Copy */}
        <div>
          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70"
          >
            Freelance Digital Creative Agency · India
          </motion.p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.06] text-charcoal sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {HEADLINE_WORDS.map((word, index) => (
              <motion.span
                key={word}
                className="mr-3 inline-block"
                initial={reduceMotion ? undefined : { opacity: 0, y: 30 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + index * 0.09,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/75 sm:text-lg"
          >
            We build modern websites and powerful e-commerce stores — then
            keep your brand growing with social media content, AI videos and
            SEO.
          </motion.p>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.9 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/work"
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-charcoal shadow-sm transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              Explore Our Work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.a
            href={whatsappLink("Hi ROCK BOTTOM! I found your website and would like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.05 }}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-charcoal/70 underline-offset-4 transition-colors hover:text-charcoal hover:underline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Or chat with us on WhatsApp
          </motion.a>
        </div>

        {/* Mascot with scroll parallax */}
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
        >
          <motion.div
            style={reduceMotion ? undefined : { y: mascotY }}
            className="relative"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="relative aspect-[530/415] w-full overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_36px_90px_-45px_rgba(17,24,32,0.55)] sm:p-4">
                {mascotFailed ? (
                  /* Fallback if the mascot file is missing */
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center rounded-[1.5rem] bg-brand"
                  >
                    <span className="font-display text-6xl font-bold text-charcoal/50">
                      RB
                    </span>
                  </div>
                ) : (
                  <Image
                    src="/images/mascot/mascot.png"
                    alt="ROCK BOTTOM mascot — a friendly winking grey rock character"
                    width={1060}
                    height={830}
                    sizes="(min-width: 1024px) 45vw, (min-width: 640px) 420px, 90vw"
                    priority
                    className="h-full w-full rounded-[1.5rem] object-cover"
                    onError={() => setMascotFailed(true)}
                  />
                )}
              </div>

              {/* Floating glass service chips */}
              <motion.div
                style={reduceMotion ? undefined : { y: chipsY }}
                aria-hidden="true"
              >
                {FLOATING_CHIPS.map((chip) => (
                  <span
                    key={chip.label}
                    className={`glass-on-blue absolute ${chip.position} hidden rounded-full px-4 py-2 text-xs font-semibold text-charcoal shadow-[0_16px_40px_-24px_rgba(17,24,32,0.6)] sm:inline-block`}
                  >
                    {chip.label}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
