import { Reveal } from "@/components/animations/Reveal";
import type { Testimonial } from "@/lib/data/content";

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

export function TestimonialCards({ testimonials }: { testimonials: Testimonial[] }) {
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
        return (
          <Reveal key={item.id} variant="card" delay={index * 0.08} className="h-full">
          <figure
            className="corner-tick group flex h-full min-w-0 flex-col rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-glass)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[rgba(var(--accent-rgb),0.45)] focus-within:border-[rgba(var(--accent-rgb),0.45)] motion-reduce:transform-none sm:p-8"
          >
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
          </figure>
          </Reveal>
        );
      })}
    </div>
  );
}
