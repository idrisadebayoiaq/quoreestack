"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useIsFinePointer, usePrefersReducedMotion } from "@/hooks/use-motion";

/** Fixed, decorative premium layer. All effects are pointer-transparent,
 * transform/opacity-only, and disabled for reduced motion. Cursor glow is
 * additionally limited to fine-pointer desktops. */
export function PremiumEffects() {
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.35 });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const glowX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.5 });
  const glowY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.5 });
  const [showTop, setShowTop] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => scrollY.on("change", (value) => setShowTop(value > 640)), [scrollY]);

  useEffect(() => {
    if (reduced || !fine) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cursorX.set(event.clientX);
        cursorY.set(event.clientY);
        setCursorVisible(true);
      });
    };
    const onLeave = () => setCursorVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [cursorX, cursorY, fine, reduced]);

  return (
    <>
      {!reduced ? (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[var(--neon-cyan)] via-[var(--neon-magenta)] to-[var(--neon-cyan)]"
            style={{ scaleX: progress }}
          />
          <div aria-hidden className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block">
            <motion.div
              className="ambient-orb absolute -right-40 top-[12%] size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.13),transparent_68%)] blur-2xl"
              style={{ y: orbY }}
            />
            <motion.div
              className="ambient-orb ambient-orb-delay absolute -left-48 top-[58%] size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(var(--secondary-rgb),0.09),transparent_68%)] blur-2xl"
              style={{ y: orbY2 }}
            />
          </div>
          {fine ? (
            <motion.div
              aria-hidden
              className="pointer-events-none fixed left-0 top-0 z-[1] hidden size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(var(--accent-rgb),0.10),transparent_65%)] blur-xl lg:block"
              style={{ x: glowX, y: glowY, translateX: "-50%", translateY: "-50%" }}
              animate={{ opacity: cursorVisible ? 1 : 0 }}
              transition={{ duration: 0.35 }}
            />
          ) : null}
        </>
      ) : null}

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            className="fixed bottom-5 left-5 z-40 grid size-11 place-items-center border border-[var(--line-strong)] bg-[var(--bg-glass)] text-[var(--text-strong)] shadow-[var(--glow-md)] backdrop-blur transition hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] md:bottom-6 md:left-6"
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
            whileHover={reduced ? undefined : { y: -3 }}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowUp aria-hidden className="size-5" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
