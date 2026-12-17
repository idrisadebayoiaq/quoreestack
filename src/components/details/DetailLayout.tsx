import Image from "next/image";
import Link from "next/link";
import { GlowCard } from "@/components/ui/GlowCard";
import { cn, isOptimizableImage } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";
import {
  AnimatedText,
  TypingLabel,
} from "@/components/animations/TextAnimations";
import { textVariantForSeed } from "@/lib/text-animation";

type HeroFact = {
  label: string;
  value: string;
};

export function DetailHero({
  eyebrow,
  title,
  summary,
  imageUrl,
  imageAlt,
  accent = "cyan",
  facts = [],
  actions,
  showImage = true,
}: {
  eyebrow: string;
  title: string;
  summary?: string | null;
  imageUrl?: string | null;
  imageAlt?: string;
  accent?: "cyan" | "magenta";
  facts?: HeroFact[];
  actions?: React.ReactNode;
  /** Set false when a large scroll gallery follows the hero instead. */
  showImage?: boolean;
}) {
  const accentColor =
    accent === "magenta" ? "var(--neon-magenta)" : "var(--neon-cyan)";

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-glow)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 75% 35%, color-mix(in srgb, ${accentColor} 20%, transparent), transparent 42%)`,
        }}
      />
      <div
        className={cn(
          "relative mx-auto grid max-w-6xl gap-10 px-4 py-20 md:px-6 lg:items-center lg:py-28",
          showImage ? "lg:grid-cols-[1.05fr_0.95fr]" : "lg:py-20",
        )}
      >
        <Reveal variant="text"><div>
          <div style={{ color: accentColor }}>
            <TypingLabel
              text={eyebrow}
              className="font-mono-label mb-4 text-xs uppercase tracking-[0.35em]"
            />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-strong)] md:text-6xl">
            <AnimatedText text={title} variant={textVariantForSeed(title)} />
          </h1>
          {summary ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-muted)]">
              {summary}
            </p>
          ) : null}
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {facts.length ? (
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--border-glow)] sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-[var(--bg-primary)] p-4">
                  <dt className="font-mono-label text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--text-strong)]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div></Reveal>
        {showImage ? (
        <Reveal variant="project"><div className="group hud-corners relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt ?? ""}
              fill
              unoptimized={!isOptimizableImage(imageUrl)}
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="scale-[1.03] object-cover object-top transition duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <span
                  aria-hidden
                  className="font-display text-6xl"
                  style={{ color: accentColor }}
                >
                  ◇
                </span>
                <p className="font-mono-label mt-3 text-[10px] uppercase tracking-[0.35em] text-[var(--text-muted)]">
                  Case file
                </p>
              </div>
            </div>
          )}
        </div></Reveal>
        ) : null}
      </div>
    </section>
  );
}

export function DetailSection({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto max-w-6xl px-4 py-16 md:px-6", className)}>
      {eyebrow ? (
        <TypingLabel
          text={eyebrow}
          className="font-mono-label mb-3 text-xs uppercase tracking-[0.35em] text-[var(--neon-cyan)]"
        />
      ) : null}
      <h2 className="font-display mb-8 text-2xl font-bold text-[var(--text-strong)] md:text-4xl">
        <AnimatedText text={title} variant={textVariantForSeed(title)} />
      </h2>
      {children}
    </section>
  );
}

export function ProseText({
  text,
  fallback,
}: {
  text?: string | null;
  fallback: string;
}) {
  const paragraphs = text
    ?.split(/\r?\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs?.length) {
    return <EmptyState title="Details in progress" body={fallback} />;
  }

  return (
    <div className="max-w-3xl space-y-5 text-base leading-8 text-[var(--text-muted)] md:text-lg">
      {paragraphs.map((paragraph, index) => (
        <p key={`${paragraph.slice(0, 24)}-${index}`}>{paragraph}</p>
      ))}
    </div>
  );
}

export function TagList({
  items,
  emptyLabel,
}: {
  items?: string[] | null;
  emptyLabel: string;
}) {
  if (!items?.length) {
    return (
      <p className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-muted)]">
        {emptyLabel}
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="font-mono-label rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)] px-3 py-1.5 text-xs uppercase tracking-wider text-[var(--neon-cyan)]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="hud-corners rounded-sm border border-dashed border-[var(--border-glow)] bg-[var(--bg-glass)] p-8">
      <p className="font-display text-lg text-[var(--text-strong)]">{title}</p>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">
        {body}
      </p>
    </div>
  );
}

export function MediaGallery({
  images,
  title,
}: {
  images?: string[] | null;
  title: string;
}) {
  if (!images?.length) return null;

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {images.map((image, index) => (
        <Reveal key={`${image}-${index}`} variant="project" delay={Math.min(index,4)*0.05} className={cn(index === 0 && images.length % 2 === 1 && "md:col-span-2")}>
        <div
          key={`${image}-${index}`}
          className={cn(
            "hud-corners relative aspect-[16/10] overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)]",
          )}
        >
          <Image
            src={image}
            alt={`${title} gallery image ${index + 1}`}
            fill
            unoptimized={!isOptimizableImage(image)}
            sizes={
              index === 0 && images.length % 2 === 1
                ? "(min-width: 1152px) 1104px, 100vw"
                : "(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw"
            }
            className="scale-[1.02] object-cover object-top transition duration-700 ease-out hover:scale-110 motion-reduce:transform-none"
          />
        </div>
        </Reveal>
      ))}
    </div>
  );
}

export function MetricGrid({
  metrics,
}: {
  metrics: Array<{ label?: string; value?: string }>;
}) {
  if (!metrics.length) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric, index) => (
        <GlowCard key={`${metric.label}-${index}`} className="min-h-32">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)]">
            {metric.label || "Result"}
          </p>
          <p className="font-display mt-3 text-2xl text-[var(--text-strong)]">
            {metric.value || "Outcome documented"}
          </p>
        </GlowCard>
      ))}
    </div>
  );
}

export function InlineLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-mono-label inline-flex min-h-11 items-center text-xs uppercase tracking-wider text-[var(--neon-cyan)] transition hover:text-[var(--text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)]"
    >
      {children} →
    </Link>
  );
}
