"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { motionTokens } from "@/lib/motion";
import { cn, isOptimizableImage } from "@/lib/utils";

/**
 * Interactive project gallery: one large frame with crossfade, labelled
 * prev/next controls, and thumbnails. Keyboard arrows work when focus is
 * inside the gallery. Reduced motion swaps images instantly.
 */
export function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  const total = images.length;

  const go = useCallback(
    (next: number) => {
      if (!total) return;
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  if (!total) return null;
  const current = images[Math.min(index, total - 1)];

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(index + 1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(index - 1);
        }
      }}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={current}
            initial={reduced ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{
              duration: reduced ? 0 : 0.45,
              ease: motionTokens.ease,
            }}
            className="absolute inset-0"
          >
            <Image
              src={current}
              alt={`${title} screenshot ${index + 1} of ${total}`}
              fill
              unoptimized={!isOptimizableImage(current)}
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label={`Previous screenshot of ${title}`}
              onClick={() => go(index - 1)}
              className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center border border-[var(--line-strong)] bg-[var(--bg-primary)]/85 text-[var(--text-strong)] backdrop-blur transition hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] active:scale-95 motion-reduce:transform-none"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label={`Next screenshot of ${title}`}
              onClick={() => go(index + 1)}
              className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center border border-[var(--line-strong)] bg-[var(--bg-primary)]/85 text-[var(--text-strong)] backdrop-blur transition hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] active:scale-95 motion-reduce:transform-none"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <p
              aria-hidden
              className="font-mono-label absolute bottom-3 right-3 z-10 bg-[var(--bg-primary)]/85 px-2.5 py-1 text-[11px] tracking-widest text-[var(--text-strong)] backdrop-blur"
            >
              {index + 1} / {total}
            </p>
          </>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing screenshot {index + 1} of {total} for {title}
      </p>

      {total > 1 ? (
        <div
          className="mt-4 flex gap-3 overflow-x-auto pb-1"
          role="group"
          aria-label={`Choose a ${title} screenshot`}
        >
          {images.map((image, thumbIndex) => {
            const active = thumbIndex === index;
            return (
              <button
                key={`${image}-${thumbIndex}`}
                type="button"
                aria-label={`Show screenshot ${thumbIndex + 1} of ${total}`}
                aria-current={active ? "true" : undefined}
                onClick={() => go(thumbIndex)}
                className={cn(
                  "relative aspect-[16/10] w-28 shrink-0 overflow-hidden border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] sm:w-36",
                  active
                    ? "border-[var(--neon-cyan)] opacity-100"
                    : "border-[var(--border-glow)] opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  loading="lazy"
                  unoptimized={!isOptimizableImage(image)}
                  sizes="144px"
                  className="object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
