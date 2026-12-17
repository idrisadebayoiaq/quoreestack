"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-motion";

export const HEADING_ANIMATIONS = [
  "glitch-reveal",
  "slide-mask",
  "typewriter",
  "split-chars-rise",
  "neon-flicker",
] as const;

export type HeadingAnimation = (typeof HEADING_ANIMATIONS)[number];

type SectionHeadingProps = {
  title: string;
  /** Kept for call-site compatibility; every heading now uses the same restrained reveal. */
  animation?: HeadingAnimation;
  index?: 1 | 2 | 3 | 4 | 5;
  eyebrow?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function animationForIndex(index: 1 | 2 | 3 | 4 | 5): HeadingAnimation {
  return HEADING_ANIMATIONS[index - 1];
}

const headingClass =
  "font-display text-4xl sm:text-5xl md:text-[3.5rem] text-balance";
const eyebrowClass =
  "font-mono-label tag-dash mb-5 text-xs uppercase tracking-[0.18em] text-[var(--neon-cyan)]";

export function SectionHeading({
  title,
  eyebrow,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return (
      <div ref={ref} className={cn("mb-10", className)}>
        {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
        <Tag className={`${headingClass} heading-shimmer`}>{title}</Tag>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn("mb-10", className)}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
      <Tag className={headingClass} aria-label={title}>
        {title.split(" ").map((word, i) => (
          <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span className="heading-shimmer inline-block" initial={{ y: "110%" }} animate={inView ? { y: 0 } : {}} transition={{ duration: 0.65, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
              {word}{i < title.split(" ").length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
