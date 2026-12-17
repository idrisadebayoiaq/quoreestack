"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Layers, Minimize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-motion";
import { motionTokens } from "@/lib/motion";
import { cn, isOptimizableImage } from "@/lib/utils";

export type ExplodedViewProps = {
  title: string;
  imageUrl?: string | null;
  galleryUrls?: string[] | null;
  summary?: string | null;
  features?: string[];
  techStack?: string[] | null;
  results?: Array<{ label?: string; value?: string }>;
  facts?: Array<{ label: string; value: string }>;
};

type Layer = {
  id: "interface" | "features" | "technology" | "outcome";
  label: string;
  heading: string;
  body?: string;
  items: string[];
  imageUrl?: string | null;
  accent: string;
};

function compact(items: Array<string | null | undefined>, limit: number) {
  return Array.from(
    new Set(items.map((item) => item?.trim()).filter(Boolean) as string[]),
  ).slice(0, limit);
}

export function ExplodedView({
  title,
  imageUrl,
  galleryUrls,
  summary,
  features = [],
  techStack,
  results = [],
  facts = [],
}: ExplodedViewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.35 });
  const reducedMotion = usePrefersReducedMotion();
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [hoverOpen, setHoverOpen] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);

  useEffect(() => {
    if (inView && !hasAutoOpened && !reducedMotion) {
      setPinnedOpen(true);
      setHasAutoOpened(true);
    }
  }, [hasAutoOpened, inView, reducedMotion]);

  const galleryImage = galleryUrls?.find((url) => url && url !== imageUrl);
  const featureItems = compact(features, 4);
  const techItems = compact(techStack ?? [], 6);
  const outcomeItems = compact(
    results.map((result) =>
      result.label && result.value
        ? `${result.label}: ${result.value}`
        : result.value || result.label,
    ),
    3,
  );
  const factItems = compact(
    facts.map((fact) => `${fact.label}: ${fact.value}`),
    3,
  );

  const allLayers: Layer[] = [
    {
      id: "outcome",
      label: "04 · Outcome",
      heading: outcomeItems.length ? "Documented outcome" : "Project facts",
      items: outcomeItems.length ? outcomeItems : factItems,
      accent: "var(--neon-green)",
    },
    {
      id: "technology",
      label: "03 · Technology",
      heading: "Built with",
      items: techItems,
      accent: "var(--neon-magenta)",
    },
    {
      id: "features",
      label: "02 · Experience",
      heading: featureItems.length ? "Capabilities" : "What it does",
      body: featureItems.length ? undefined : summary ?? undefined,
      items: featureItems,
      imageUrl: galleryImage,
      accent: "var(--neon-cyan)",
    },
    {
      id: "interface",
      label: "01 · Interface",
      heading: title,
      body: summary ?? undefined,
      items: [],
      imageUrl,
      accent: "var(--neon-cyan)",
    },
  ];
  const layers = allLayers.filter(
    (layer) =>
      layer.id === "interface" ||
      Boolean(layer.imageUrl) ||
      Boolean(layer.body) ||
      layer.items.length > 0,
  );

  if (layers.length < 2) return null;

  const expanded = reducedMotion || pinnedOpen || hoverOpen;

  return (
    <figure
      aria-label={`Exploded view of ${title}, showing its interface, experience, technology and outcome layers`}
      className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]"
    >
      <div
        ref={stageRef}
        onMouseEnter={() => {
          if (!reducedMotion) setHoverOpen(true);
        }}
        onMouseLeave={() => setHoverOpen(false)}
        className="hud-corners relative overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)] px-3 py-6 sm:px-6"
        style={{ perspective: 1200 }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--neon-cyan) 18%, transparent), transparent 42%), radial-gradient(circle at 80% 85%, color-mix(in srgb, var(--neon-magenta) 14%, transparent), transparent 40%)",
          }}
        />

        {/* The legend beside the stage carries the same content for assistive tech. */}
        <motion.div
          aria-hidden
          className="relative mx-auto w-full max-w-xl"
          initial={false}
          animate={{
            height: expanded ? (layers.length - 1) * 118 + 140 : 156,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.75,
            ease: motionTokens.ease,
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 border-l border-dashed border-[var(--border-glow)]"
            initial={false}
            animate={{ opacity: expanded ? 0.7 : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          />
          {layers.map((layer, index) => {
            // Position from the top of the stack: interface first, outcome last.
            const pos = layers.length - 1 - index;
            const exploded = {
              x: pos % 2 === 0 ? -16 : 16,
              y: pos * 118,
              z: pos * -30,
            };
            return (
            <motion.div
              key={layer.id}
              initial={false}
              animate={
                reducedMotion
                  ? { ...exploded, z: 0, rotateX: 0, rotateY: 0, scale: 1 }
                  : expanded
                    ? { ...exploded, rotateX: 6, rotateY: -8, scale: 1 }
                    : { x: 0, y: pos * 5, z: 0, rotateX: 0, rotateY: 0, scale: 0.99 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.75,
                delay: reducedMotion ? 0 : index * motionTokens.stagger,
                ease: motionTokens.ease,
              }}
              className="absolute inset-x-6 top-2 overflow-hidden rounded-md border bg-[var(--bg-secondary)] shadow-2xl sm:inset-x-12"
              style={{
                borderColor: `color-mix(in srgb, ${layer.accent} 55%, transparent)`,
                transformStyle: "preserve-3d",
                zIndex: index + 1,
              }}
            >
              <div
                className="flex items-center justify-between gap-3 border-b px-4 py-2.5"
                style={{ borderColor: `color-mix(in srgb, ${layer.accent} 35%, transparent)` }}
              >
                <span
                  className="font-mono-label text-[10px] uppercase tracking-[0.25em]"
                  style={{ color: layer.accent }}
                >
                  {layer.label}
                </span>
                <span className="truncate text-xs font-medium text-[var(--text-strong)]">
                  {layer.heading}
                </span>
              </div>

              {layer.imageUrl ? (
                <div className="relative h-16 bg-[var(--bg-primary)] sm:h-[4.5rem]">
                  <Image
                    src={layer.imageUrl}
                    alt=""
                    fill
                    unoptimized={!isOptimizableImage(layer.imageUrl)}
                    sizes="(min-width: 1024px) 560px, 90vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex h-16 items-center overflow-hidden px-4 py-2 sm:h-[4.5rem]">
                  {layer.body ? (
                    <p className="line-clamp-2 text-sm leading-6 text-[var(--text-body)]">
                      {layer.body}
                    </p>
                  ) : null}
                  {layer.items.length ? (
                    <ul className="flex flex-wrap gap-2">
                      {layer.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)] px-2.5 py-1 text-xs text-[var(--text-body)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )}
            </motion.div>
            );
          })}
        </motion.div>

        {!reducedMotion ? (
          <button
            type="button"
            aria-pressed={expanded}
            aria-label={
              expanded
                ? `Assemble the layers of ${title}`
                : `Explode the layers of ${title}`
            }
            onClick={() => {
              setHoverOpen(false);
              setPinnedOpen(!expanded);
            }}
            className="font-mono-label relative z-10 mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-sm border border-[var(--border-glow)] bg-[var(--bg-primary)] px-4 py-2 text-xs uppercase tracking-wider text-[var(--text-strong)] transition hover:border-[var(--neon-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neon-cyan)]"
          >
            {expanded ? (
              <Minimize2 aria-hidden className="size-4" />
            ) : (
              <Layers aria-hidden className="size-4" />
            )}
            {expanded ? "Assemble layers" : "Explode layers"}
          </button>
        ) : null}
      </div>

      <figcaption>
        <ol className="grid gap-3">
          {[...layers].reverse().map((layer) => (
            <li
              key={layer.id}
              className={cn(
                "border-l-2 bg-[var(--bg-glass)] px-4 py-3",
                reducedMotion && "border-[var(--border-glow)]",
              )}
              style={{ borderColor: layer.accent }}
            >
              <p
                className="font-mono-label text-[10px] uppercase tracking-[0.25em]"
                style={{ color: layer.accent }}
              >
                {layer.label}
              </p>
              <p className="mt-1 font-medium text-[var(--text-strong)]">{layer.heading}</p>
              {layer.body ? (
                <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{layer.body}</p>
              ) : null}
              {layer.items.length ? (
                <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                  {layer.items.join(" · ")}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">
          {reducedMotion
            ? "Layers are shown separated without animation."
            : "The layers separate as this section comes into view. Hover, tap the button, or use the keyboard to assemble and explode them again."}
        </p>
      </figcaption>
    </figure>
  );
}
