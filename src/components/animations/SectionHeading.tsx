"use client";

import { cn } from "@/lib/utils";
import {
  AnimatedText,
  TypingLabel,
  textVariantForSeed,
  type TextAnimationVariant,
} from "@/components/animations/TextAnimations";

export const HEADING_ANIMATIONS = [
  "glitch-reveal",
  "slide-mask",
  "typewriter",
  "split-chars-rise",
  "neon-flicker",
] as const;

export type HeadingAnimation = (typeof HEADING_ANIMATIONS)[number];

const VARIANT_BY_ANIMATION: Record<HeadingAnimation, TextAnimationVariant> = {
  "glitch-reveal": "lightning",
  "slide-mask": "sliding",
  typewriter: "typing",
  "split-chars-rise": "split-chars",
  "neon-flicker": "lightning",
};

const VARIANT_BY_INDEX: Record<1 | 2 | 3 | 4 | 5, TextAnimationVariant> = {
  1: "lightning",
  2: "sliding",
  3: "typing",
  4: "word-mask",
  5: "split-chars",
};

type SectionHeadingProps = {
  title: string;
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

/**
 * Section headings rotate through lightning, sliding, typing, word-mask
 * and split-char reveals (by explicit animation, then index, then a
 * deterministic pick from the title), with a typewriter eyebrow. This
 * applies everywhere SectionHeading is used across the site.
 */
export function SectionHeading({
  title,
  animation,
  index,
  eyebrow,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  const variant = animation
    ? VARIANT_BY_ANIMATION[animation]
    : index
      ? VARIANT_BY_INDEX[index]
      : textVariantForSeed(title);

  return (
    <div className={cn("mb-10", className)}>
      {eyebrow ? <TypingLabel text={eyebrow} className={eyebrowClass} /> : null}
      <Tag className={headingClass}>
        <AnimatedText text={title} variant={variant} className="heading-shimmer" />
      </Tag>
    </div>
  );
}
