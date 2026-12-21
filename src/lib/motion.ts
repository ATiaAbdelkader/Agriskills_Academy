/**
 * Shared Framer Motion tokens.
 *
 * Use these instead of ad-hoc animation values so every view moves with the
 * same rhythm:
 *
 *   <motion.div variants={fadeUp} initial="hidden" animate="show" />
 *   <motion.ul variants={staggerContainer} initial="hidden" animate="show">
 *     <motion.li variants={fadeUp} /> ...
 *   </motion.ul>
 */
import type { Transition, Variants } from "framer-motion";

/** Signature easing: fast start, gentle settle. */
export const easeOutExpo: Transition["ease"] = [0.16, 1, 0.3, 1];

export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.6,
} as const;

/** Fade + rise. The default entrance for cards, sections and headings. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: easeOutExpo },
  },
};

/** Plain fade for overlays and backgrounds. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: duration.base, ease: easeOutExpo } },
};

/** Parent that staggers its children when they use a variants prop. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

/** Standard hover/tap feedback for interactive elements. */
export const pressable = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.98 },
  transition: { duration: duration.fast, ease: easeOutExpo },
} as const;
