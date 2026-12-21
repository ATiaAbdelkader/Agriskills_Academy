"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type MascotMood = "happy" | "encouraging" | "thinking";

/**
 * Sprouty: the academy's mascot. A small animated sprout that reacts to
 * outcomes (quiz passed = happy, needs another try = encouraging).
 * Decorative only (`aria-hidden`) - the surrounding text carries the meaning.
 */
export function Mascot({
  mood = "happy",
  size = 56,
  className,
}: {
  mood?: MascotMood;
  size?: number;
  className?: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {/* stem */}
      <path
        d="M32 44 V30"
        stroke="var(--agri-green)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* leaves, gently swaying */}
      <motion.path
        d="M32 30 C24 30 18 24 18 16 C27 16 32 22 32 30 Z"
        fill="var(--agri-leaf)"
        style={{ originX: "32px", originY: "30px" }}
        animate={{ rotate: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
      />
      <motion.path
        d="M32 30 C40 30 46 24 46 16 C37 16 32 22 32 30 Z"
        fill="var(--agri-green)"
        style={{ originX: "32px", originY: "30px" }}
        animate={{ rotate: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
      />
      {/* head */}
      <circle
        cx="32"
        cy="44"
        r="13"
        fill="var(--agri-cream)"
        stroke="var(--agri-green)"
        strokeWidth="2.5"
      />
      {/* eyes */}
      <circle cx="27" cy="42" r="1.8" fill="var(--foreground)" />
      <circle cx="37" cy="42" r="1.8" fill="var(--foreground)" />
      {/* mouth by mood */}
      {mood === "happy" && (
        <path
          d="M27 48 Q32 52 37 48"
          stroke="var(--foreground)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {mood === "encouraging" && (
        <path
          d="M27 49 Q32 46 37 49"
          stroke="var(--foreground)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {mood === "thinking" && (
        <circle cx="32" cy="49" r="1.8" fill="var(--foreground)" />
      )}
      {/* cheeks */}
      <circle cx="24" cy="47" r="2" fill="var(--agri-amber)" opacity="0.35" />
      <circle cx="40" cy="47" r="2" fill="var(--agri-amber)" opacity="0.35" />
    </motion.svg>
  );
}
