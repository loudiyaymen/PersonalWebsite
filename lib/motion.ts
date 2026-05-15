import type { Transition, Variants } from "framer-motion";

export const SPRING: Transition = { type: "spring", damping: 24, stiffness: 260 };

export const EASE_OUT: Transition = { ease: "easeOut" as const, duration: 0.6 };

export function fadeUp(reduce: boolean | null): Variants {
  return {
    hidden:  { opacity: 0, y: reduce ? 0 : 22, filter: reduce ? "none" : "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: EASE_OUT },
  };
}

export const STAGGER: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
};
