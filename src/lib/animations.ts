import type { Transition, Variants } from "framer-motion";

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export const scaleIn: Variants = {
  initial: { scale: 0.95, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  transition: { duration: 1.0, ease: "easeOut" }
};

export const progressBar: Variants = {
  initial: { width: "0%" },
  whileInView: { width: "var(--target-width)" },
  viewport: { once: true },
  transition: { duration: 1.5, ease: "easeOut" }
};
