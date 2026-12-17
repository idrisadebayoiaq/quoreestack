"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { motionTokens, type RevealVariant } from "@/lib/motion";

export type { RevealVariant };

type MotionState = Record<string, string | number>;
const variants: Record<RevealVariant, { initial: MotionState; animate: MotionState }> = {
  "fade-up": { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } },
  "fade-down": { initial: { opacity: 0, y: -24 }, animate: { opacity: 1, y: 0 } },
  "fade-left": { initial: { opacity: 0, x: -32 }, animate: { opacity: 1, x: 0 } },
  "fade-right": { initial: { opacity: 0, x: 32 }, animate: { opacity: 1, x: 0 } },
  scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } },
  blur: { initial: { opacity: 0, y: 16, filter: "blur(6px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" } },
  text: { initial: { opacity: 0, y: motionTokens.distance.text }, animate: { opacity: 1, y: 0 } },
  card: { initial: { opacity: 0, y: motionTokens.distance.card, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 } },
  project: { initial: { opacity: 0, y: 40, scale: 0.985, clipPath: "inset(6% 3% 6% 3% round 8px)" }, animate: { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 8px)" } },
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.18 });
  const reduced = usePrefersReducedMotion();
  const motionVariant = variants[variant];

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={motionVariant.initial}
      animate={inView ? motionVariant.animate : {}}
      transition={{ duration: variant === "project" ? 0.75 : motionTokens.duration.reveal, delay, ease: motionTokens.ease }}
    >
      {children}
    </motion.div>
  );
}
