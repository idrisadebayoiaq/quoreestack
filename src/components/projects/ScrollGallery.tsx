"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn, isOptimizableImage } from "@/lib/utils";

/**
 * Large single-image scroll gallery for project detail pages.
 *
 * One big image is pinned in view; as the visitor scrolls down, the current
 * image slides out to the right and the next one is revealed underneath,
 * through every image. Page contents follow after the last image.
 * Reduced motion gets the same large images stacked in normal flow.
 */

function GallerySlide({
  src,
  alt,
  index,
  total,
  progress,
  priority,
}: {
  src: string;
  alt: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  priority?: boolean;
}) {
  const isLast = index === total - 1;
  // Each image owns an equal slice of the scroll track. It sits still for
  // the first part of its slice, then slides right to reveal the next.
  const start = total > 1 ? index / total : 0;
  const end = total > 1 ? (index + 1) / total : 1;
  const slideStart = start + (end - start) * 0.45;

  const x = useTransform(
    progress,
    total === 1 ? [0, 1] : [slideStart, end],
    total === 1 ? ["0%", "-1.5%"] : isLast ? ["0%", "0%"] : ["0%", "108%"],
  );
  const rotate = useTransform(progress, [slideStart, end], isLast ? [0, 0] : [0, 2.5]);
  // Incoming images start slightly scaled/dimmed and settle as they reveal.
  const scale = useTransform(
    progress,
    total === 1 ? [0, 1] : [Math.max(0, start - (end - start)), start],
    total === 1 ? [1.08, 1] : index === 0 ? [1, 1] : [1.06, 1],
  );
  const brightness = useTransform(
    progress,
    [Math.max(0, start - (end - start)), start],
    index === 0 ? [1, 1] : [0.55, 1],
  );
  const filter = useTransform(brightness, (value) => `brightness(${value})`);

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)] shadow-2xl will-change-transform"
      style={{ x, rotate, scale, filter, zIndex: total - index }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        unoptimized={!isOptimizableImage(src)}
        sizes="(min-width: 1152px) 1104px, 100vw"
        className="object-cover object-top"
      />
    </motion.div>
  );
}

export function ScrollGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (total <= 1) return;
    const next = Math.min(total - 1, Math.floor(value * total + 0.55));
    setCurrent((prev) => (prev === next ? prev : next));
  });

  if (!total) return null;

  if (reduced) {
    return (
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:px-6" aria-label={`${title} images`}>
        {images.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="hud-corners relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)]"
          >
            <Image
              src={src}
              alt={`${title} image ${index + 1} of ${total}`}
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : "lazy"}
              unoptimized={!isOptimizableImage(src)}
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <section aria-label={`${title} images`}>
      <div
        ref={trackRef}
        className="relative"
        style={{ height: total > 1 ? `${total * 110}svh` : "150svh" }}
      >
        <div className="sticky top-20 flex h-[calc(100svh-5rem)] flex-col justify-center px-4 md:px-6">
          <div className="relative mx-auto aspect-[16/10] max-h-[72svh] w-full max-w-6xl">
            {images.map((src, index) => (
              <GallerySlide
                key={`${src}-${index}`}
                src={src}
                alt={`${title} image ${index + 1} of ${total}`}
                index={index}
                total={total}
                progress={scrollYProgress}
                priority={index === 0}
              />
            ))}
          </div>

          <div className="mx-auto mt-5 flex w-full max-w-6xl items-center gap-4">
            <p
              aria-hidden
              className="font-mono-label text-xs tracking-[0.3em] text-[var(--text-strong)]"
            >
              {String(current + 1).padStart(2, "0")}
              <span className="text-[var(--text-muted)]">
                {" / "}
                {String(total).padStart(2, "0")}
              </span>
            </p>
            <div
              aria-hidden
              className="relative h-px flex-1 overflow-hidden bg-[var(--border-glow)]"
            >
              <motion.div
                className="absolute inset-0 origin-left bg-[var(--neon-cyan)]"
                style={{ scaleX: scrollYProgress }}
              />
            </div>
            <div aria-hidden className="flex gap-1.5">
              {images.map((src, index) => (
                <span
                  key={`${src}-dot-${index}`}
                  className={cn(
                    "size-1.5 rounded-full transition-colors duration-300",
                    index === current
                      ? "bg-[var(--neon-cyan)]"
                      : "bg-[var(--border-glow)]",
                  )}
                />
              ))}
            </div>
            <p aria-hidden className="font-mono-label hidden text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)] sm:block">
              {current < total - 1 ? "Scroll" : "Keep scrolling"}
            </p>
          </div>
          <p className="sr-only" aria-live="polite">
            Showing image {current + 1} of {total} for {title}. Scroll to see
            the next image; project details follow after the images.
          </p>
        </div>
      </div>
    </section>
  );
}
