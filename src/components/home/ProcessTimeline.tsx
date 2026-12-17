"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import type { ProcessStep } from "@/lib/process";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const ref=useRef<HTMLOListElement>(null); const reduced=usePrefersReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start 85%","end 55%"]});
  const scaleX=useSpring(scrollYProgress,{stiffness:90,damping:24});
  return (
    <div className="relative">
      <div aria-hidden className="absolute left-0 right-0 top-0 hidden h-px bg-[var(--line)] lg:block" />
      {!reduced && <motion.div aria-hidden className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-[var(--neon-cyan)] lg:block" style={{scaleX}} />}
      <ol ref={ref} className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <motion.li key={step.slug} className="relative border-t border-[var(--line)] before:absolute before:-top-[5px] before:left-0 before:size-[9px] before:bg-[var(--neon-cyan)] lg:border-t-0"
          initial={reduced?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.55,delay:index*.09,ease:[.22,1,.36,1]}}>
          <Link href={`/process/${step.slug}`} className="group flex h-full flex-col py-8 pr-4 transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
            <span aria-hidden className="font-display text-outline text-6xl !font-extrabold leading-none transition group-hover:translate-x-1 motion-reduce:transform-none">0{index + 1}</span>
            <h3 className="font-display mt-4 text-2xl text-[var(--text-strong)]">{step.title}</h3>
            <p className="mt-3 flex-1 text-[15px] leading-7 text-[var(--text-muted)]">{step.short}</p>
            <span className="font-mono-label mt-5 inline-flex items-center gap-1.5 text-xs uppercase text-[var(--neon-cyan)] opacity-80 transition group-hover:opacity-100">Details<ArrowRight className="size-3.5 transition group-hover:translate-x-1 motion-reduce:transform-none" /></span>
          </Link>
        </motion.li>
      ))}
      </ol>
    </div>
  );
}
