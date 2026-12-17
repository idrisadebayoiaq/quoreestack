"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroStep({
  children,
  className,
  delay = 0,
  visual = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  visual?: boolean;
}) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={
        visual
          ? { opacity: 0, y: 36, scale: 0.985, clipPath: "inset(8% 4% 0% 4% round 24px)" }
          : { opacity: 0, y: 24 }
      }
      animate={
        visual
          ? { opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" }
          : { opacity: 1, y: 0 }
      }
      transition={{ duration: visual ? 0.85 : 0.65, delay, ease: motionTokens.ease }}
    >
      {children}
    </motion.div>
  );
}

export function HeroHeadline({ text, className }: { text: string; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (reduced || !words.length) {
    return <h1 className={className}>{text}</h1>;
  }
  return (
    <h1 className={className} aria-label={text}>
      <span aria-hidden>
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={cn("inline-block will-change-transform", index === words.length - 1 && "text-[var(--neon-cyan)]")}
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 + index * 0.06, ease: motionTokens.ease }}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? "\u00a0" : null}
          </span>
        ))}
      </span>
    </h1>
  );
}
