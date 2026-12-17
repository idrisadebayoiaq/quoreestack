export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale"
  | "blur"
  | "text"
  | "card"
  | "project";

export const motionTokens = {
  duration: { micro: 0.15, base: 0.3, reveal: 0.6, hero: 0.8 },
  ease: [0.22, 1, 0.36, 1] as const,
  stagger: 0.06,
  distance: { text: 24, card: 32, mediaScale: 1.04 },
  spring: { stiffness: 260, damping: 30 },
} as const;

const variants: RevealVariant[] = [
  "fade-up",
  "fade-left",
  "scale",
  "fade-right",
  "blur",
  "fade-down",
];

/** Safe to call from Server Components. */
export function revealVariantForIndex(index: number): RevealVariant {
  return variants[index % variants.length];
}
