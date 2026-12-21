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
  const particles = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const angle = (Math.PI * 2 * i) / pieces + Math.random() * 0.5;
        return {
          id: i,
          x: Math.cos(angle) * (50 + Math.random() * 90),
          y: Math.sin(angle) * (40 + Math.random() * 70) + 30,
          rotate: Math.random() * 360,
          color: COLORS[i % COLORS.length],
          delay: Math.random() * 0.08,
          size: 4 + Math.random() * 5,
        };
      }),
    [pieces, show],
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
