import { useRef } from "react";
import { useInView, useReducedMotion, type Transition } from "motion/react";

export const EASE = [0.22, 0.8, 0.24, 1] as const;

/** Tells a figure when to draw. Under reduced motion every transition is instant. */
export function useFigure(amount = 0.35) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion() ?? false;
  const t = (duration: number, delay = 0): Transition => (reduce ? { duration: 0 } : { duration, delay, ease: EASE });
  return { ref, on, reduce, t };
}
