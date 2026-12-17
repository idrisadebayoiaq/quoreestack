import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";

export const budgetRanges = [
  "Under ₦500k / $400",
  "₦500k–₦1.5m / $400–$1,200",
  "₦1.5m–₦4m / $1,200–$3,000",
  "₦4m+ / $3,000+",
  "Not sure yet",
] as const;

export function BudgetOffer() {
  return (
    <section aria-labelledby="budget-offer" className="mx-auto max-w-6xl px-4 pb-24 md:px-6">
      <div className="corner-tick border border-[rgba(var(--accent-rgb),0.45)] bg-[radial-gradient(circle_at_90%_0%,rgba(var(--accent-rgb),0.14),transparent_55%),var(--bg-glass)] p-7 md:p-10">
        <p className="font-mono-label tag-dash mb-4 text-xs uppercase tracking-[0.18em] text-[var(--neon-cyan)]">Your budget, your scope</p>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 id="budget-offer" className="font-display text-3xl text-[var(--text-strong)] md:text-4xl">Tell me your budget. I’ll confirm what I can deliver inside it.</h2>
            <p className="mt-4 leading-7 text-[var(--text-muted)]">Packages are starting points, not the only way in. Share the range you can work with and I’ll shape the scope honestly around it, with no vague hourly mystery.</p>
          </div>
          <div>
            <p className="font-mono-label mb-3 flex items-center gap-2 text-[10px] uppercase tracking-wider text-[var(--text-muted)]"><Wallet className="size-4 text-[var(--neon-cyan)]" /> Choose a budget range</p>
            <div className="flex flex-wrap gap-3">
              {budgetRanges.map((budget) => (
                <Link key={budget} href={`/start?budget=${encodeURIComponent(budget)}`} className="rounded-sm border border-[var(--border-glow)] px-4 py-3 text-sm text-[var(--text-body)] transition hover:-translate-y-0.5 hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
                  {budget}
                </Link>
              ))}
              <Link href="/start?budget=custom" className="inline-flex items-center gap-2 rounded-sm bg-[var(--neon-cyan)] px-4 py-3 text-sm font-semibold text-[var(--on-accent)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
                I have a specific budget <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
