import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  CategoryCard,
  ProjectCard,
  ServiceCard,
} from "@/components/cards/ContentCards";
import { MarkdownBody } from "@/components/content/MarkdownBody";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DetailHero,
  DetailSection,
  MetricGrid,
  TagList,
} from "@/components/details/DetailLayout";
import { ScrollGallery } from "@/components/projects/ScrollGallery";
import { originLabels, projectOrigin, sortByProof } from "@/lib/projects";
import { isOptimizableImage } from "@/lib/utils";
import { NeonButton } from "@/components/ui/NeonButton";
import { createClient } from "@/lib/supabase/server";
import { createStaticClient } from "@/lib/supabase/static";
import { matchTestimonialProject } from "@/lib/testimonial-project";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const supabase = createStaticClient();
  const { data } = await supabase
    .from("projects")
    .select("slug")
    .eq("status", "published");
  return (data ?? []).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: project } = await supabase
    .from("projects")
    .select("title, short_description, meta_title, meta_description, thumbnail_url")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!project) return { title: "Project not found" };

  const title = project.meta_title || project.title;
  const description =
    project.meta_description ||
    project.short_description ||
    `Explore the ${project.title} case study.`;

  return pageMetadata({
    path: `/projects/${slug}`,
    title,
    description,
    image: project.thumbnail_url,
    type: "website",
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!project) notFound();

  const [{ data: categoryLinks }, { data: serviceLinks }] = await Promise.all([
    supabase
      .from("project_categories")
      .select("category_id")
      .eq("project_id", project.id),
    supabase
      .from("project_services")
      .select("service_id")
      .eq("project_id", project.id),
  ]);

  const categoryIds = Array.from(
    new Set([
      ...(project.primary_category_id ? [project.primary_category_id] : []),
      ...(categoryLinks ?? []).map((link) => link.category_id),
    ]),
  );
  const serviceIds = (serviceLinks ?? []).map((link) => link.service_id);

  let relatedQuery = supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .neq("id", project.id)
    .order("featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .limit(3);

  if (project.primary_category_id) {
    relatedQuery = relatedQuery.eq(
      "primary_category_id",
      project.primary_category_id,
    );
  }

  const [
    { data: categories },
    { data: services },
    { data: relatedProjects },
    { data: allProjects },
    { data: testimonialRows },
  ] = await Promise.all([
    categoryIds.length
      ? supabase
          .from("categories")
          .select("*")
          .eq("status", "published")
          .in("id", categoryIds)
          .order("sort_order", { ascending: true })
      : Promise.resolve({ data: [] }),
    serviceIds.length
      ? supabase
          .from("services")
          .select("*")
          .eq("status", "published")
          .in("id", serviceIds)
          .order("sort_order", { ascending: true })
      : Promise.resolve({ data: [] }),
    relatedQuery,
    supabase
      .from("projects")
      .select("id, slug, title, short_description, thumbnail_url, client_type, year")
      .eq("status", "published")
      .order("sort_order", { ascending: true }),
    supabase
      .from("testimonials")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false }),
  ]);

  const orderedProjects = sortByProof(allProjects ?? []);
  const currentIndex = orderedProjects.findIndex((item) => item.id === project.id);
  const nextProject =
    orderedProjects.length > 1 && currentIndex >= 0
      ? orderedProjects[(currentIndex + 1) % orderedProjects.length]
      : null;

  const relatedTestimonial =
    testimonialRows?.find(
      (item) => matchTestimonialProject(item, [project]) !== null,
    ) ?? null;

  const galleryImages = Array.from(
    new Set(
      [project.thumbnail_url, ...(project.gallery_urls ?? [])].filter(
        (url): url is string => Boolean(url),
      ),
    ),
  );

  const results = Array.isArray(project.results)
    ? (project.results as Array<{ label?: string; value?: string }>)
    : [];
  const facts = [
    project.year ? { label: "Year", value: String(project.year) } : null,
    project.role ? { label: "Role", value: project.role } : null,
    project.duration ? { label: "Duration", value: project.duration } : null,
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  return (
    <main>
      <DetailHero
        eyebrow={project.client_type || "Project case study"}
        title={project.title}
        summary={project.short_description}
        showImage={false}
        facts={facts}
        actions={
          <>
            <NeonButton
              href={`/start?project=${encodeURIComponent(project.slug)}`}
            >
              Start a similar project
            </NeonButton>
            {project.live_url ? (
              <NeonButton href={project.live_url} variant="secondary">
                <ExternalLink className="size-4" />
                Preview
              </NeonButton>
            ) : null}
          </>
        }
      />

      {galleryImages.length ? (
        <ScrollGallery images={galleryImages} title={project.title} />
      ) : null}

      <DetailSection eyebrow="The project" title="What was built">
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
          <MarkdownBody
            content={project.long_description}
            fallback="A deeper project narrative is being prepared. The overview above captures the current scope."
          />
          <aside>
            <p className="font-display mb-4 text-lg text-[var(--text-strong)]">Stack</p>
            <TagList
              items={project.tech_stack}
              emptyLabel="Stack details coming soon"
            />
          </aside>
        </div>
      </DetailSection>

      {results.length ? (
        <DetailSection eyebrow="Results" title="Outcomes">
          <MetricGrid metrics={results} />
        </DetailSection>
      ) : null}

      {relatedTestimonial ? (
        <DetailSection eyebrow="Client voice" title="What they said">
          <figure className="grid overflow-hidden border border-[var(--border-glow)] bg-[var(--bg-glass)] md:grid-cols-[minmax(0,0.9fr)_1.1fr]">
            {project.thumbnail_url ? (
              <div className="relative aspect-[16/10] border-b border-[var(--border-glow)] md:aspect-auto md:min-h-64 md:border-b-0 md:border-r">
                <Image
                  src={project.thumbnail_url}
                  alt={`${project.title} project`}
                  fill
                  loading="lazy"
                  unoptimized={!isOptimizableImage(project.thumbnail_url)}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-cover object-top"
                />
                <span className="font-mono-label absolute bottom-3 left-3 bg-[var(--bg-primary)]/85 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[var(--text-strong)] backdrop-blur">
                  {project.title}
                </span>
              </div>
            ) : null}
            <div className="p-6 md:p-8">
              <blockquote className="text-lg leading-8 text-[var(--text-body)]">
                “{relatedTestimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm text-[var(--text-muted)]">
                {relatedTestimonial.author_name}
                {relatedTestimonial.author_title
                  ? ` · ${relatedTestimonial.author_title}`
                  : ""}
                {relatedTestimonial.company ? ` · ${relatedTestimonial.company}` : ""}
              </figcaption>
            </div>
          </figure>
        </DetailSection>
      ) : null}

      {categories?.length || services?.length ? (
        <DetailSection eyebrow="Context" title="Domains and capabilities">
          <div className="grid gap-12 lg:grid-cols-2">
            {categories?.length ? (
              <div>
                <h3 className="font-display mb-5 text-xl text-[var(--text-strong)]">Domains</h3>
                <div className="grid gap-4">
                  {categories.map((category) => (
                    <CategoryCard key={category.id} category={category} />
                  ))}
                </div>
              </div>
            ) : null}
            {services?.length ? (
              <div>
                <h3 className="font-display mb-5 text-xl text-[var(--text-strong)]">Services</h3>
                <div className="grid gap-4">
                  {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </DetailSection>
      ) : null}

      {relatedProjects?.length ? (
        <DetailSection eyebrow="Continue" title="Related projects">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((related) => (
              <ProjectCard key={related.id} project={related} />
            ))}
          </div>
        </DetailSection>
      ) : null}

      {nextProject ? (
        <section aria-label="Next project" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
          <Link
            href={`/projects/${nextProject.slug}`}
            data-cursor="hover"
            className="group grid overflow-hidden border border-[var(--border-glow)] bg-[var(--bg-glass)] transition hover:border-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-72">
              {nextProject.thumbnail_url ? (
                <Image
                  src={nextProject.thumbnail_url}
                  alt=""
                  fill
                  loading="lazy"
                  unoptimized={!isOptimizableImage(nextProject.thumbnail_url)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none"
                />
              ) : null}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[var(--scrim)] via-transparent to-transparent" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="font-mono-label text-xs uppercase tracking-[0.35em] text-[var(--neon-cyan)]">
                Next project
              </p>
              <p className="font-mono-label mt-4 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                {originLabels[projectOrigin(nextProject)]}
                {nextProject.year ? ` · ${nextProject.year}` : ""}
              </p>
              <h2 className="font-display mt-2 text-3xl text-[var(--text-strong)] transition group-hover:text-[var(--neon-cyan)] md:text-4xl">
                {nextProject.title}
              </h2>
              {nextProject.short_description ? (
                <p className="mt-4 line-clamp-3 leading-7 text-[var(--text-muted)]">
                  {nextProject.short_description}
                </p>
              ) : null}
              <span className="font-display mt-6 inline-flex items-center gap-2 text-[17px] font-semibold uppercase tracking-[0.08em] text-[var(--neon-cyan)]">
                View case study
                <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none" />
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      <section className="mx-auto flex max-w-6xl flex-wrap gap-4 px-4 pb-24 md:px-6">
        <NeonButton href={`/start?project=${encodeURIComponent(project.slug)}`}>
          Start a similar project
        </NeonButton>
        {project.live_url ? (
          <NeonButton href={project.live_url} variant="secondary">
            <ExternalLink className="size-4" />
            Preview
          </NeonButton>
        ) : null}
        {project.github_url ? (
          <NeonButton href={project.github_url} variant="ghost">
            View source
          </NeonButton>
        ) : null}
        <NeonButton href="/projects" variant="ghost">
          ← All projects
        </NeonButton>
      </section>
    </main>
  );
}
