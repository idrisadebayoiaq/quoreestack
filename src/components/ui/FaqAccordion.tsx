"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string };

/** Accessible smooth accordion: real buttons, aria-expanded/controls,
 * height+opacity animation, instant under reduced motion. */
export function FaqAccordion({
  items,
  large = false,
  className,
}: {
  items: FaqItem[];
  large?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div className={cn("divide-y divide-[var(--line)] border-y border-[var(--line)]", className)}>
      {items.map((faq, index) => {
        const expanded = open === index;
        const buttonId = `${baseId}-faq-button-${index}`;
        const panelId = `${baseId}-faq-panel-${index}`;
        return (
          <div key={faq.question} className={large ? "py-2" : "py-1"}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className={cn(
                  "font-display flex min-h-11 w-full items-center justify-between gap-6 py-4 text-left text-[var(--text-strong)] transition hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)]",
                  large ? "text-xl !font-semibold md:text-2xl" : "text-lg",
                )}
              >
                {faq.question}
                <motion.span
                  aria-hidden
                  animate={{ rotate: expanded ? 45 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("shrink-0 font-light text-[var(--neon-cyan)]", large ? "text-3xl" : "font-mono-label text-xl")}
                >
                  +
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={cn("max-w-3xl pb-5 text-[var(--text-muted)]", large ? "leading-8" : "text-sm leading-7")}>
                    {faq.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
