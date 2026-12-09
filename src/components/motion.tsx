"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { useEffect, useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
};

/** Fades + slides content in once it scrolls into view. */
export function Reveal({ delay = 0, y = 32, x = 0, scale = 1, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Parent for staggered children (use with <StaggerItem />). */
export function Stagger({
  children,
  gap = 0.1,
  delay = 0,
  ...rest
}: HTMLMotionProps<"div"> & { gap?: number; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, y = 28, ...rest }: HTMLMotionProps<"div"> & { y?: number }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to a formatted number ("13,90,199" keeps its own grouping style). */
export function CountUp({ value, duration = 2 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const target = Number(value.replace(/[^0-9.]/g, ""));
  const indian = /\d,\d{2},\d{3}/.test(value);
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) =>
    Math.round(v).toLocaleString(indian ? "en-IN" : "en-US"),
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, target, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, mv, target, duration]);

  return (
    <motion.span ref={ref} aria-label={value}>
      {text}
    </motion.span>
  );
}

export { motion, ease };
