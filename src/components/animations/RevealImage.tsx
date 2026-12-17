"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

type RevealImageProps = Omit<ImageProps, "onLoad" | "onError"> & { wrapperClassName?: string };

/** Skeleton shimmer behind the image, then a clip-path mask reveal on load.
 * The wrapper is layout-neutral (absolute inset by default via parent).
 * Cached images can finish loading before hydration, so onLoad alone can
 * miss them and leave the image hidden forever; check `complete` on mount
 * too, and reveal on error rather than staying blank. */
export function RevealImage({ wrapperClassName, className, alt, ...props }: RevealImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduced = usePrefersReducedMotion();
  const shown = loaded || reduced;

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={cn("image-reveal-mask absolute inset-0 block overflow-hidden", wrapperClassName)} data-loaded={shown}>
      {!shown ? <span aria-hidden className="image-skeleton absolute inset-0" /> : null}
      <Image
        {...props}
        ref={imgRef}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(className, "transition-[opacity,clip-path] duration-700 ease-out", shown ? "opacity-100 [clip-path:inset(0_0_0_0)]" : "opacity-0 [clip-path:inset(0_100%_0_0)]")}
      />
    </span>
  );
}
