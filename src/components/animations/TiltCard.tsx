"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

/** Bounded desktop tilt (max ~4deg). Touch, keyboard and reduced-motion
 * users get the untouched card. */
export function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), { stiffness: 180, damping: 24 });

  if (reduced || !fine) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={cn("[transform-style:preserve-3d]", className)}
      style={{ rotateX, rotateY, transformPerspective: 1100, willChange: "transform" }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width);
        py.set((event.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}
