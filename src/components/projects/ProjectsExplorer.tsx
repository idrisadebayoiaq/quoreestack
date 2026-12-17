"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/cards/ContentCards";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import type { Project } from "@/lib/data/content";
import { motionTokens } from "@/lib/motion";
import { originLabels, projectOrigin, sortByProof, type ProjectOrigin } from "@/lib/projects";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectOrigin;
const filters: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All work" },
  { value: "client", label: originLabels.client },
  { value: "own_product", label: originLabels.own_product },
  { value: "self_initiated", label: originLabels.self_initiated },
  { value: "concept", label: originLabels.concept },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const reduced = usePrefersReducedMotion();
  const ordered = useMemo(() => sortByProof(projects), [projects]);
  const visible = filter === "all" ? ordered : ordered.filter((p) => projectOrigin(p) === filter);
  const countFor = (value: Filter) =>
    value === "all" ? ordered.length : ordered.filter((p) => projectOrigin(p) === value).length;

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects by type">
        {filters.map((item) => {
          const active = filter === item.value;
          const count = countFor(item.value);
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={active}
              disabled={count === 0}
              onClick={() => setFilter(item.value)}
              className={cn(
                "relative min-h-11 overflow-hidden rounded-sm border px-4 py-2.5 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] disabled:cursor-not-allowed disabled:opacity-40",
                active
                  ? "border-[var(--neon-cyan)] text-[var(--on-accent)]"
                  : "border-[var(--border-glow)] text-[var(--text-muted)] hover:-translate-y-0.5 hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] motion-reduce:transform-none",
              )}
            >
              {active && !reduced ? (
                <motion.span layoutId="project-filter-pill" className="absolute inset-0 bg-[var(--neon-cyan)]" transition={{ type: "spring", ...motionTokens.spring }} />
              ) : active ? (
                <span className="absolute inset-0 bg-[var(--neon-cyan)]" />
              ) : null}
              <span className="relative z-10">{item.label} <span className="opacity-70">({count})</span></span>
            </button>
          );
        })}
      </div>

      <p className="font-mono-label mb-6 text-[11px] uppercase tracking-wider text-[var(--text-muted)]" aria-live="polite">
        Showing {visible.length} of {ordered.length} projects
      </p>
      {visible.length ? (
        <motion.div layout={!reduced} className="grid grid-flow-dense gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration: 0.45, delay: reduced ? 0 : Math.min(index, 8) * 0.035, ease: motionTokens.ease }}
                className={index === 0 && visible.length > 2 ? "h-full md:col-span-2" : "h-full"}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="border border-[var(--border-glow)] bg-[var(--bg-glass)] p-8 text-center text-[var(--text-muted)]">
          No projects in this category yet.
        </div>
      )}
    </div>
  );
}
