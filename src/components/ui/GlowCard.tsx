import Link from "next/link";
import { cn } from "@/lib/utils";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  hoverAccent?: "cyan" | "magenta";
};

export function GlowCard({
  children,
  className,
  href,
  hoverAccent = "cyan",
}: GlowCardProps) {
  const classes = cn(
    "hud-corners hover-bar group relative block overflow-hidden rounded-sm border border-[var(--border-glow)] bg-[var(--bg-glass)] p-6 transition duration-300 ease-out",
    "hover:-translate-y-1.5 focus-within:-translate-y-1.5 hover:shadow-[var(--glow-md)] focus-visible:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] active:scale-[0.99] motion-reduce:transform-none",
    (hoverAccent === "magenta"
      ? "hover:border-[var(--neon-magenta)]/50"
      : "hover:border-[var(--line-strong)]"),
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}
