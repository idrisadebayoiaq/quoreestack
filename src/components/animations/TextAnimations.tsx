"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { motionTokens } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Varied text reveals used across the site (not only project pages):
 * lightning flash, sliding words, typewriter, split-char rise and the
 * existing word-mask. All respect prefers-reduced-motion, keep the full
 * text available to screen readers, and reserve their final layout so
 * nothing shifts while animating.
 */

export type TextAnimationVariant =
  | "lightning"
  | "sliding"
  | "typing"
  | "split-chars"
  | "word-mask";

export const TEXT_ANIMATION_CYCLE: TextAnimationVariant[] = [
  "lightning",
  "sliding",
  "typing",
  "word-mask",
  "split-chars",
];

/** Deterministic pick so different headings get different animations. */
export function textVariantForSeed(seed: string): TextAnimationVariant {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return TEXT_ANIMATION_CYCLE[hash % TEXT_ANIMATION_CYCLE.length];
}

function useReveal() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = usePrefersReducedMotion();
  return { ref, active: inView && !reduced, reduced };
}

const EASE = motionTokens.ease;

/** Words strike in with a brief brightness/glow flicker, like lightning. */
export function LightningText({ text, className }: { text: string; className?: string }) {
  const { ref, active, reduced } = useReveal();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className={cn("inline-block will-change-[filter,opacity]", className)}
            initial={{ opacity: 0, filter: "brightness(2.6)", x: i % 2 ? 6 : -6 }}
            animate={
              active
                ? {
                    opacity: [0, 1, 0.35, 1],
                    filter: [
                      "brightness(2.6)",
                      "brightness(1.9)",
                      "brightness(0.85)",
                      "brightness(1)",
                    ],
                    x: 0,
                  }
                : {}
            }
            transition={{ duration: 0.55, delay: i * 0.09, times: [0, 0.35, 0.6, 1], ease: "easeOut" }}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

/** Words slide in from alternating sides. */
export function SlidingText({ text, className }: { text: string; className?: string }) {
  const { ref, active, reduced } = useReveal();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          >
            <motion.span
              className={cn("inline-block will-change-transform", className)}
              initial={{ x: i % 2 ? "110%" : "-110%", opacity: 0 }}
              animate={active ? { x: 0, opacity: 1 } : {}}
              transition={{ duration: 0.65, delay: i * 0.07, ease: EASE }}
            >
              {word}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Characters rise one by one. */
export function SplitCharsText({ text, className }: { text: string; className?: string }) {
  const { ref, active, reduced } = useReveal();
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden>
        {text.split(" ").map((word, wi, allWords) => (
          <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
            {word.split("").map((char, ci) => (
              <span
                key={`${char}-${ci}`}
                className="inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <motion.span
                  className={cn("inline-block will-change-transform", className)}
                  initial={{ y: "115%", rotate: 4 }}
                  animate={active ? { y: 0, rotate: 0 } : {}}
                  transition={{
                    duration: 0.55,
                    delay: (wi * 4 + ci) * 0.028,
                    ease: EASE,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
            {wi < allWords.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Words rise out of a mask (the original heading reveal). */
export function WordMaskText({ text, className }: { text: string; className?: string }) {
  const { ref, active, reduced } = useReveal();
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (reduced) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          >
            <motion.span
              className={cn("inline-block will-change-transform", className)}
              initial={{ y: "110%" }}
              animate={active ? { y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.06, ease: EASE }}
            >
              {word}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

/**
 * Typewriter reveal. An invisible copy reserves the final layout, the
 * visible copy types over it with a blinking caret, and screen readers
 * get the full text immediately.
 */
export function TypingText({
  text,
  className,
  speedMs = 34,
  caret = true,
  caretAfterDone = false,
}: {
  text: string;
  className?: string;
  speedMs?: number;
  caret?: boolean;
  caretAfterDone?: boolean;
}) {
  const { ref, active, reduced } = useReveal();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (count >= text.length) return;
    const timer = window.setTimeout(
      () => setCount((value) => Math.min(text.length, value + 1)),
      speedMs,
    );
    return () => window.clearTimeout(timer);
  }, [active, count, speedMs, text.length]);

  if (reduced) return <span className={className}>{text}</span>;

  const done = count >= text.length;
  return (
    <span ref={ref} className="relative inline-block" aria-label={text}>
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className={cn("absolute inset-0", className)}>
        {text.slice(0, count)}
        {caret && (!done || caretAfterDone) ? (
          <span
            className={cn(
              "ml-0.5 inline-block h-[0.9em] w-[0.55ch] translate-y-[0.12em] bg-[var(--neon-cyan)]",
              done ? "animate-pulse" : "",
            )}
          />
        ) : null}
      </span>
    </span>
  );
}

export function AnimatedText({
  text,
  variant,
  className,
}: {
  text: string;
  variant: TextAnimationVariant;
  className?: string;
}) {
  switch (variant) {
    case "lightning":
      return <LightningText text={text} className={className} />;
    case "sliding":
      return <SlidingText text={text} className={className} />;
    case "typing":
      return <TypingText text={text} className={className} />;
    case "split-chars":
      return <SplitCharsText text={text} className={className} />;
    default:
      return <WordMaskText text={text} className={className} />;
  }
}

/** Mono eyebrow/label with a typewriter reveal and caret. */
export function TypingLabel({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <TypingText text={text} speedMs={42} caretAfterDone />
    </p>
  );
}
