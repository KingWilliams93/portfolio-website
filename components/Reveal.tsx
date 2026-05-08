"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "h2" | "p" | "span" | "li";
};

export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
}: Props) {
  const prefersReduced = useReducedMotion();
  const Cmp = motion[as] as typeof motion.div;
  return (
    <Cmp
      initial={{ opacity: 0, y: prefersReduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </Cmp>
  );
}
