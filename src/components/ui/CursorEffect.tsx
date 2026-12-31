"use client";

import { useEffect, useRef } from "react";

type Surface = "light" | "brand" | "dark";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
};

type Ripple = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
};

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, label';

const SURFACE_PALETTES: Record<
  Surface,
  {
    glow: string;
    glowAlpha: number;
    particles: string[];
    ringBorder: string;
    ringBgHover: string;
    ringShadow: string;
    dotBg: string;
    dotShadow: string;
    ripple: string;
  }
> = {
  light: {
    glow: "26, 178, 254", // --color-brand (#1ab2fe)
    glowAlpha: 0.16,
    particles: ["26, 178, 254", "131, 212, 255", "10, 154, 230"],
    ringBorder: "rgba(26, 178, 254, 0.85)",
    ringBgHover: "rgba(26, 178, 254, 0.14)",
    ringShadow: "0 0 18px rgba(26, 178, 254, 0.28)",
    dotBg: "#1ab2fe",
    dotShadow: "0 0 10px rgba(26, 178, 254, 0.65)",
    ripple: "26, 178, 254",
  },
  brand: {
    glow: "255, 255, 255",
    glowAlpha: 0.24,
    particles: ["255, 255, 255", "233, 247, 255", "17, 24, 32"],
    ringBorder: "rgba(255, 255, 255, 0.92)",
    ringBgHover: "rgba(255, 255, 255, 0.2)",
    ringShadow: "0 0 18px rgba(255, 255, 255, 0.38)",
    dotBg: "#111820",
    dotShadow: "0 0 0 2px rgba(255, 255, 255, 0.7)",
    ripple: "255, 255, 255",
  },
  dark: {
    glow: "26, 178, 254",
    glowAlpha: 0.22,
    particles: ["26, 178, 254", "131, 212, 255", "255, 255, 255"],
    ringBorder: "rgba(131, 212, 255, 0.9)",
    ringBgHover: "rgba(26, 178, 254, 0.2)",
    ringShadow: "0 0 22px rgba(26, 178, 254, 0.45)",
    dotBg: "#83d4ff",
    dotShadow: "0 0 12px rgba(131, 212, 255, 0.85)",
    ripple: "131, 212, 255",
  },
};

function detectSurface(target: EventTarget | null): Surface {
  if (!(target instanceof Element)) return "light";
  const matched = target.closest(
    ".bg-brand, .bg-brand-dark, .bg-charcoal, footer, .bg-white, .bg-cloud, .bg-brand-soft",
  );
  if (!matched) return "light";
  if (matched.classList.contains("bg-charcoal") || matched.tagName === "FOOTER") {
    return "dark";
  }
  if (
    matched.classList.contains("bg-brand") ||
    matched.classList.contains("bg-brand-dark")
  ) {
    return "brand";
  }
  return "light";
}

/**
 * Theme-colored mouse cursor effect for desktop pointers.
 *
 * Adds a soft ambient glow, a smooth trailing ring + dot, subtle motion
 * trail particles, and a click ripple — all tuned to ROCK BOTTOM's
 * sky-blue (#1ab2fe), cloud, and charcoal palette with automatic surface
 * contrast across hero, light, and footer bands.
 *
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export default function CursorEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)",
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isFinePointer || reduceMotion) return;

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!canvas || !ring || !dot) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetX = width / 2;
    let targetY = height / 2;
    let ringX = targetX;
    let ringY = targetY;
    let glowX = targetX;
    let glowY = targetY;
    let lastSpawnX = targetX;
    let lastSpawnY = targetY;

    let visible = false;
    let hovering = false;
    let pressed = false;
    let surface: Surface = "light";
    let currentScale = 1;
    let glowStrength = 0;

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];
    let rafId = 0;

    const applyVisualState = () => {
      const palette = SURFACE_PALETTES[surface];
      ring.style.borderColor = palette.ringBorder;
      ring.style.backgroundColor = hovering ? palette.ringBgHover : "transparent";
      ring.style.boxShadow = palette.ringShadow;
      ring.style.opacity = visible ? "1" : "0";

      dot.style.backgroundColor = palette.dotBg;
      dot.style.boxShadow = palette.dotShadow;
      dot.style.opacity = visible ? "1" : "0";
    };

    const spawnParticles = (x: number, y: number, count: number) => {
      const palette = SURFACE_PALETTES[surface];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.35 + Math.random() * 1.15;
        const color =
          palette.particles[
            Math.floor(Math.random() * palette.particles.length)
          ];
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2 + Math.random() * 3.2,
          alpha: 0.72,
          decay: 0.022 + Math.random() * 0.018,
          color,
        });
      }
      if (particles.length > 60) {
        particles.splice(0, particles.length - 60);
      }
    };

    const render = () => {
      rafId = 0;

      // Smooth spring-like interpolation
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      glowX += (targetX - glowX) * 0.12;
      glowY += (targetY - glowY) * 0.12;

      const targetScale = pressed ? 0.78 : hovering ? 1.55 : 1;
      currentScale += (targetScale - currentScale) * 0.2;

      const targetGlow = visible ? 1 : 0;
      glowStrength += (targetGlow - glowStrength) * 0.12;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${currentScale})`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${pressed ? 1.35 : 1})`;

      ctx.clearRect(0, 0, width, height);

      const palette = SURFACE_PALETTES[surface];

      // Ambient theme-colored radial spotlight glow
      if (glowStrength > 0.01) {
        const radius = hovering ? 150 : 120;
        const grad = ctx.createRadialGradient(
          glowX,
          glowY,
          0,
          glowX,
          glowY,
          radius,
        );
        grad.addColorStop(
          0,
          `rgba(${palette.glow}, ${palette.glowAlpha * glowStrength})`,
        );
        grad.addColorStop(
          0.45,
          `rgba(${palette.glow}, ${palette.glowAlpha * 0.35 * glowStrength})`,
        );
        grad.addColorStop(1, `rgba(${palette.glow}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(glowX, glowY, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.14 + 0.6;
        r.alpha -= 0.032;
        if (r.alpha <= 0.01 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${r.color}, ${r.alpha})`;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Motion trail particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.alpha -= p.decay;
        p.radius *= 0.975;
        if (p.alpha <= 0.02 || p.radius <= 0.35) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const stillMoving =
        Math.abs(targetX - ringX) > 0.25 ||
        Math.abs(targetY - ringY) > 0.25 ||
        Math.abs(targetX - glowX) > 0.25 ||
        Math.abs(targetY - glowY) > 0.25 ||
        Math.abs(targetScale - currentScale) > 0.01 ||
        Math.abs(targetGlow - glowStrength) > 0.01;

      if (stillMoving || particles.length > 0 || ripples.length > 0) {
        rafId = requestAnimationFrame(render);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      targetX = e.clientX;
      targetY = e.clientY;

      const prevVisible = visible;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        glowX = targetX;
        glowY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        visible = true;
      }

      const nextSurface = detectSurface(e.target);
      const nextHovering =
        e.target instanceof Element &&
        Boolean(e.target.closest(INTERACTIVE_SELECTOR));

      if (
        prevVisible !== visible ||
        nextSurface !== surface ||
        nextHovering !== hovering
      ) {
        surface = nextSurface;
        hovering = nextHovering;
        applyVisualState();
      }

      const dx = targetX - lastSpawnX;
      const dy = targetY - lastSpawnY;
      const distance = Math.hypot(dx, dy);
      if (distance >= 10) {
        const count = distance > 35 ? 2 : 1;
        spawnParticles(targetX, targetY, count);
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }

      schedule();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      const palette = SURFACE_PALETTES[surface];
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 56,
        alpha: 0.6,
        color: palette.ripple,
      });
      spawnParticles(e.clientX, e.clientY, 6);
      applyVisualState();
      schedule();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = false;
      schedule();
    };

    const onPointerLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
      applyVisualState();
      schedule();
    };

    const onWindowBlur = () => {
      onPointerLeave();
    };

    // Enable overlay only on supported fine-pointer desktop devices.
    canvas.style.display = "block";
    ring.style.display = "block";
    dot.style.display = "block";
    applyVisualState();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", onWindowBlur);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", onWindowBlur);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55] hidden motion-reduce:hidden"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-9 w-9 rounded-full border-[1.5px] opacity-0 transition-[opacity,background-color,border-color,box-shadow] duration-200 will-change-transform motion-reduce:hidden"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-1.5 w-1.5 rounded-full opacity-0 transition-[opacity,background-color,box-shadow] duration-150 will-change-transform motion-reduce:hidden"
      />
    </>
  );
}
