"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type Props = Omit<HTMLMotionProps<"div">, "ref"> & { delay?: number; y?: number; as?: "div" | "li" };

/** Fades + lifts content in when it enters the viewport. */
export function Reveal({ delay = 0, y = 24, as = "div", children, ...rest }: Props) {
  const reduce = useReducedMotion();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Comp: any = as === "li" ? motion.li : motion.div;
  return (
    <Comp
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
