import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GlowCard } from "@/components/ui/GlowCard";
import { RevealImage } from "@/components/animations/RevealImage";
import { TiltCard } from "@/components/animations/TiltCard";
import { NeonButton } from "@/components/ui/NeonButton";
import type { Blog, Project, Service, Category } from "@/lib/data/content";
import { originLabels, projectOrigin } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const results = Array.isArray(project.results)
    ? (project.results as Array<{ label?: string; value?: string }>)
        .filter((item) => item?.label && item?.value)
        .slice(0, 2)
    : [];

  return (
    <TiltCard className="h-full">
    <GlowCard className="flex h-full flex-col p-0">
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="hover"
        className="block flex-1 focus-visible:outline-none"
      >
        {project.thumbnail_url ? (
          <div className="relative aspect-[16/10] overflow-hidden">
            <RevealImage
              src={project.thumbnail_url}
              alt=""
              fill
              sizes="(min-width: 768px) 30vw, 100vw"
              className="scale-[1.02] object-cover object-top transition duration-700 ease-out group-hover:scale-110 group-focus-within:scale-110 motion-reduce:transform-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-transparent to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition duration-700 group-hover:translate-x-full group-focus-within:translate-x-full motion-reduce:hidden" />
          </div>
        ) : null}
        <div className="p-6 pb-4">
          <span className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
            <span
              className={
                projectOrigin(project) === "client"
                  ? "rounded-full border border-[var(--neon-green)]/40 px-2.5 py-0.5 text-xs font-semibold text-[var(--neon-green)]"
                  : "rounded-full border border-[var(--line-strong)] px-2.5 py-0.5 text-xs font-semibold"
              }
            >
              {originLabels[projectOrigin(project)]}
            </span>
            {project.year ? <span>{project.year}</span> : null}
          </span>
          <h3 className="font-display mb-2 flex items-start justify-between gap-3 text-xl text-[var(--text-strong)]"><span className="transition group-hover:text-[var(--neon-cyan)] group-focus-within:text-[var(--neon-cyan)]">{project.title}</span><ArrowUpRight aria-hidden className="mt-1 size-4 shrink-0 text-[var(--text-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--neon-cyan)] motion-reduce:transform-none" /></h3>
          <p className="mb-4 text-[var(--text-muted)]">
            {project.short_description}
          </p>
          {results.length ? (
            <div className="mb-4 grid grid-cols-2 gap-3">
              {results.map((result) => (
                <div
                  key={`${result.label}-${result.value}`}
                  className="border border-[var(--border-glow)]/60 bg-[var(--bg-secondary)] px-3 py-2"
                >
                  <p className="font-display text-sm text-[var(--neon-cyan)]">
                    {result.value}
                  </p>
                  <p className="font-mono-label mt-1 text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {result.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
          {project.tech_stack?.length ? (
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.slice(0, 4).map((tech, index) => (
                <span
                  key={tech}
                  className="font-mono-label rounded-sm border border-[var(--border-glow)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none" style={{transitionDelay:`${index*40}ms`}}
                >
                  {tech}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </Link>
      {project.live_url ? (
        <div className="mt-auto border-t border-[var(--line)] px-6 py-4">
          <NeonButton
            href={project.live_url}
            variant="secondary"
            className="w-full px-4 py-2 text-xs"
          >
            <ExternalLink className="size-3.5" />
            Preview
          </NeonButton>
        </div>
      ) : null}
    </GlowCard>
    </TiltCard>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <GlowCard href={`/services/${service.slug}`} className="h-full p-0">
      {service.cover_image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={service.cover_image_url}
            alt=""
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="scale-[1.03] object-cover transition duration-700 ease-out group-hover:scale-[1.08] group-focus-visible:scale-[1.08] motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="p-6">
        <h3 className="font-display mb-2 text-xl text-[var(--text-strong)]">{service.name}</h3>
        <p className="mb-4 text-[var(--text-muted)]">
          {service.short_description}
        </p>
        {service.technologies?.length ? (
          <div className="flex flex-wrap gap-2">
            {service.technologies.slice(0, 4).map((tech, index) => (
              <span
                key={tech}
                className="font-mono-label rounded-sm border border-[var(--border-glow)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none" style={{transitionDelay:`${index*40}ms`}}
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </GlowCard>
  );
}

export function CategoryCard({ category }: { category: Category }) {
  return (
    <GlowCard href={`/categories/${category.slug}`} hoverAccent="magenta" className="p-0">
      {category.cover_image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={category.cover_image_url}
            alt=""
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="p-6">
        <div
          className="mb-4 h-1 w-12 rounded-full"
          style={{ backgroundColor: category.color ?? "var(--neon-cyan)" }}
        />
        <h3 className="font-display mb-2 text-xl text-[var(--text-strong)]">{category.name}</h3>
        <p className="text-[var(--text-muted)]">{category.short_description}</p>
      </div>
    </GlowCard>
  );
}

export function BlogCard({ blog }: { blog: Blog }) {
  const dateLabel = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Draft";

  return (
    <GlowCard href={`/blog/${blog.slug}`} className="h-full p-0">
      {blog.cover_image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={blog.cover_image_url}
            alt=""
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-transparent to-transparent" />
        </div>
      ) : null}
      <div className="p-6">
        <span className="font-mono-label mb-3 inline-block text-[10px] uppercase tracking-[0.3em] text-[var(--neon-cyan)]">
          {dateLabel}
          {blog.reading_time_minutes ? ` · ${blog.reading_time_minutes} min` : ""}
        </span>
        <h3 className="font-display mb-2 text-xl text-[var(--text-strong)]">{blog.title}</h3>
        <p className="mb-4 text-[var(--text-muted)]">{blog.short_description}</p>
        {blog.tags?.length ? (
          <div className="flex flex-wrap gap-2">
            {blog.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-mono-label rounded-sm border border-[var(--border-glow)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </GlowCard>
  );
}

export function SectionCta({
  title,
  body,
  href = "/contact",
  button = "Get in touch",
}: {
  title?: string;
  body: string;
  href?: string;
  button?: string;
}) {
  return (
    <div className="text-center">
      {title ? (
        <p className="font-display mb-4 text-2xl text-[var(--text-strong)] md:text-3xl">
          {title}
        </p>
      ) : null}
      <p className="mx-auto mb-8 max-w-xl text-[var(--text-muted)]">{body}</p>
      <NeonButton href={href}>{button}</NeonButton>
    </div>
  );
}
