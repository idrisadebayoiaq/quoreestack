import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import type { Testimonial } from "@/lib/data/content";
import {
  reviewImageUrl,
  type TestimonialProjectRef,
} from "@/lib/testimonial-project";
import { isOptimizableImage } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Generated initials avatars read as placeholders; draw our own instead of showing them. */
function realPhoto(item: Testimonial) {
  const url = item.avatar_url;
  if (!url || url.includes("dicebear.com")) return null;
  return url;
}

export function TestimonialCards({
  testimonials,
  projects = [],
}: {
  testimonials: Testimonial[];
  /** Published projects, used to show the related project image on each review. */
  projects?: TestimonialProjectRef[];
}) {
  if (!testimonials.length) return null;

  return (
    <div
      className={
        testimonials.length >= 3
          ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          : "grid gap-6 md:grid-cols-2"
      }
    >
      {testimonials.map((item, index) => {
        const photo = realPhoto(item);
        const reviewImage = reviewImageUrl(item, projects);
        return (
          <Reveal key={item.id} variant="card" delay={index * 0.08} className="h-full">
          <figure
            className="corner-tick group flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-glass)] transition duration-300 hover:-translate-y-1 hover:border-[rgba(var(--accent-rgb),0.45)] focus-within:border-[rgba(var(--accent-rgb),0.45)] motion-reduce:transform-none"
          >
            {reviewImage ? (
              <div className="relative aspect-[16/9] shrink-0 overflow-hidden border-b border-[var(--line)]">
                <Image
                  src={reviewImage.url}
                  alt={
                    reviewImage.project
                      ? `${reviewImage.project.title} project`
                      : ""
                  }
                  fill
                  loading="lazy"
                  unoptimized={!isOptimizableImage(reviewImage.url)}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top transition duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                />
                {reviewImage.project ? (
                  <Link
                    href={`/projects/${reviewImage.project.slug}`}
                    className="font-mono-label absolute bottom-3 left-3 bg-[var(--bg-primary)]/85 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[var(--text-strong)] backdrop-blur transition hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)]"
                  >
                    {reviewImage.project.title}
                  </Link>
                ) : null}
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-6 sm:p-8">
            <span aria-hidden className="font-display text-6xl leading-[0.6] text-[var(--neon-cyan)]">
              “
            </span>
            <blockquote className="font-display font-display-plain mt-4 flex-1 text-2xl text-[var(--text-strong)]">
              {item.quote}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3 border-t border-[var(--line)] pt-5">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt="" className="size-11 rounded-full object-cover" />
              ) : (
                <span
                  aria-hidden
                  className="grid size-11 place-items-center rounded-full bg-[var(--bg-primary)] text-sm font-semibold text-[var(--text-strong)]"
                >
                  {initials(item.author_name)}
                </span>
              )}
              <div className="min-w-0">
                <p className="font-semibold text-[var(--text-strong)]">{item.author_name}</p>
                <p className="font-mono-label truncate text-[11px] uppercase text-[var(--steel,var(--text-muted))]">
                  {[item.author_title, item.company].filter(Boolean).join(", ")}
                </p>
              </div>
            </figcaption>
            </div>
          </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
