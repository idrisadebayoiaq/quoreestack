/**
 * Shared text-animation variant selection. Kept in a plain module (no
 * "use client") so server components can pick a variant and pass it to
 * the client AnimatedText component. Calling a function exported from a
 * client module on the server throws at runtime.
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
