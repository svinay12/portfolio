"use client";

import { m, type HTMLMotionProps, type Variants } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { fadeUp, reducedMotionVariants } from "@/animations/variants";

interface RevealProps extends HTMLMotionProps<"div"> {
  variants?: Variants;
  delay?: number;
  once?: boolean;
  amount?: number;
}

export function Reveal({
  children,
  variants,
  delay = 0,
  once = true,
  amount = 0.2,
  className,
  ...props
}: RevealProps) {
  const reducedMotion = useReducedMotion();
  const activeVariants = reducedMotion
    ? reducedMotionVariants
    : variants ?? fadeUp;

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={activeVariants}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}
