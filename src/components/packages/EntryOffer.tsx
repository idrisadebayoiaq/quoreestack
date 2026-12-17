import Link from "next/link";
import { ArrowRight, CalendarCheck2, MousePointerClick, Sparkles } from "lucide-react";

const starters = [
  { icon: MousePointerClick, title: "Landing or booking page", text: "One focused page that turns visits into enquiries, bookings or orders." },
  { icon: CalendarCheck2, title: "Enquiry flow upgrade", text: "Forms, WhatsApp handoff and follow-up paths that stop leads getting lost." },
  { icon: Sparkles, title: "Store or site refresh", text: "A sharper product, service or checkout journey without rebuilding everything." },
];

export function EntryOffer() {
  return (
    <section aria-labelledby="entry-offer" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="font-mono-label tag-dash mb-4 text-xs uppercase tracking-[0.18em] text-[var(--neon-cyan)]">Start smaller</p>
          <h2 id="entry-offer" className="font-display text-3xl text-[var(--text-strong)] md:text-5xl">Start with one useful win, shaped around your budget.</h2>
          <p className="mt-5 max-w-xl leading-7 text-[var(--text-muted)]">
            You do not need a full platform to begin. Tell me the budget you can work with, and I’ll confirm the smallest valuable scope I can deliver inside it before you commit to a bigger build.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/start?budget=custom" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--neon-cyan)] px-5 py-3 text-sm font-semibold text-[var(--on-accent)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
              Tell me your budget <ArrowRight className="size-4" />
            </Link>
            <Link href="/pricing" className="inline-flex min-h-11 items-center rounded-sm border border-[var(--border-glow)] px-5 py-3 text-sm text-[var(--text-body)] transition hover:-translate-y-0.5 hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
              See packages
            </Link>
          </div>
          <p className="mt-4 text-sm text-[var(--text-muted)]">No fixed entry price is promised here. Scope follows your stated budget.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {starters.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group border border-[var(--border-glow)] bg-[var(--bg-glass)] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[var(--neon-cyan)] focus-within:-translate-y-1.5 motion-reduce:transform-none">
              <Icon aria-hidden className="size-6 text-[var(--neon-cyan)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 motion-reduce:transform-none" />
              <h3 className="font-display mt-5 text-xl text-[var(--text-strong)]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
