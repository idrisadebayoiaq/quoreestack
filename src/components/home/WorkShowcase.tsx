import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/content";
import { originLabels, projectOrigin } from "@/lib/projects";
import { cn, isOptimizableImage } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Parallax";
import { RevealImage } from "@/components/animations/RevealImage";
import { TiltCard } from "@/components/animations/TiltCard";

function OriginTag({ project }: { project: Project }) {
  const origin = projectOrigin(project);
  return (
    <span
      className={cn(
        "font-mono-label inline-flex items-center border px-2 py-0.5 text-[10px] uppercase",
        origin === "client"
          ? "border-[var(--neon-green)]/40 text-[var(--neon-green)]"
          : "border-[var(--line-strong)] text-[var(--text-muted)]",
      )}
    >
      {originLabels[origin]}
    </span>
  );
}

function ShowcaseItem({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <TiltCard>
    <Link href={`/projects/${project.slug}`} className="group block">
      <div
        className={cn(
          "hover-bar relative overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-secondary)] transition group-hover:border-[var(--line-strong)]",
          large ? "aspect-[16/9]" : "aspect-[16/10]",
        )}
      >
        {project.thumbnail_url ? (
          <Parallax amount={large ? 12 : 8} className="absolute -inset-y-4 inset-x-0"><RevealImage
            src={project.thumbnail_url}
            alt={`${project.title} website`}
            fill
            unoptimized={!isOptimizableImage(project.thumbnail_url)}
            sizes={large ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"}
            className="scale-[1.04] object-cover object-top transition duration-700 ease-out group-hover:scale-[1.07] motion-reduce:scale-100"
          /></Parallax>
        ) : null}
        <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition duration-700 group-hover:translate-x-full motion-reduce:hidden" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <div className="font-mono-label flex flex-wrap items-center gap-2 text-[11px] uppercase text-[var(--steel,var(--text-muted))]">
            <OriginTag project={project} />
            {project.client_type && projectOrigin(project) === "client" ? (
              <span>{project.client_type}</span>
            ) : null}
            {project.year ? <span>· {project.year}</span> : null}
          </div>
          <h3
            className={cn(
              "font-display mt-3 text-[var(--text-strong)]",
              large ? "text-3xl md:text-4xl" : "text-2xl",
            )}
          >
            {project.title}
          </h3>
          {project.short_description ? (
            <p className="mt-2 max-w-2xl leading-7 text-[var(--text-muted)]">
              {project.short_description}
            </p>
          ) : null}
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-9 size-5 shrink-0 text-[var(--text-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--neon-cyan)]"
        />
      </div>
    </Link>
    </TiltCard>
  );
}

export function WorkShowcase({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  const [lead, ...rest] = projects;

  return (
    <div className="space-y-16">
      <Reveal variant="project">
        <ShowcaseItem project={lead} large />
      </Reveal>
      {rest.length ? (
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06} variant={index % 2 ? "fade-right" : "fade-left"}>
              <ShowcaseItem project={project} />
            </Reveal>
          ))}
        </div>
      ) : null}
    </div>
  );
}
