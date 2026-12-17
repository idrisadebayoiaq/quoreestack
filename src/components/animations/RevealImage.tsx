"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

type RevealImageProps = Omit<ImageProps, "onLoad"> & { wrapperClassName?: string };

/** Skeleton shimmer behind the image, then a clip-path mask reveal on load.
 * The wrapper is layout-neutral (absolute inset by default via parent). */
export function RevealImage({ wrapperClassName, className, alt, ...props }: RevealImageProps) {
  const [loaded, setLoaded] = useState(false);
  const reduced = usePrefersReducedMotion();
  const shown = loaded || reduced;

  return (
    <span className={cn("image-reveal-mask absolute inset-0 block overflow-hidden", wrapperClassName)} data-loaded={shown}>
      {!shown ? <span aria-hidden className="image-skeleton absolute inset-0" /> : null}
      <Image
        {...props}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={cn(className, "transition-[opacity,clip-path] duration-700 ease-out", shown ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "opacity-0 [clip-path:inset(0_100%_0_0)]")}
      />
    </span>
  );
}
