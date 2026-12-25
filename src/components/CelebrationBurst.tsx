"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

const COLORS = [
  "var(--agri-green)",
  "var(--agri-amber)",
  "var(--agri-leaf)",
  "var(--agri-earth)",
];

/**
 * Small confetti burst for milestone moments (quiz passed, badge earned).
 * Pure framer-motion particles, respects reduced-motion, and never blocks
 * pointer events. Render inside a `relative` container.
 */
export function CelebrationBurst({
  show,
  onDone,
  pieces = 24,
}: {
  show: boolean;
  onDone?: () => void;
  pieces?: number;
}) {
  const reduceMotion = useReducedMotion();
  // Deterministic pseudo-random per particle index (pure for render; varies
  // across particles without calling Math.random() during render).
  const rand = (seed: number) => {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const particles = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const angle = (Math.PI * 2 * i) / pieces + rand(i * 4 + 1) * 0.5;
        return {
          id: i,
          x: Math.cos(angle) * (50 + rand(i * 4 + 2) * 90),
          y: Math.sin(angle) * (40 + rand(i * 4 + 3) * 70) + 30,
          rotate: rand(i * 4 + 4) * 360,
          color: COLORS[i % COLORS.length],
          delay: rand(i * 13 + 7) * 0.08,
          size: 4 + rand(i * 7 + 3) * 5,
        };
      }),
    [pieces],
  );

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {show && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
        >
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-[2px]"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: 0,
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.9,
                delay: p.delay,
                ease: "easeOut",
              }}
              onAnimationComplete={p.id === 0 ? onDone : undefined}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
