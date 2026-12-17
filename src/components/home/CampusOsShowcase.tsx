import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, CalendarDays, GraduationCap, Store } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const features = [
  { icon: CalendarDays, label: "Timetable & CGPA" },
  { icon: BookOpenCheck, label: "Materials & past questions" },
  { icon: Store, label: "Marketplace & services" },
  { icon: GraduationCap, label: "Tutoring & campus life" },
];

export function CampusOsShowcase() {
  return (
    <section aria-labelledby="campusos" className="border-y border-[var(--line)] bg-[var(--bg-secondary)]/50">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 md:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal variant="text">
          <p className="font-mono-label tag-dash mb-4 text-xs uppercase tracking-[0.18em] text-[var(--neon-cyan)]">Own product · In development</p>
          <h2 id="campusos" className="font-display text-3xl text-[var(--text-strong)] md:text-5xl">CampusOS, built for Nigerian campus life.</h2>
          <p className="mt-5 max-w-xl leading-7 text-[var(--text-muted)]">
            I’m building CampusOS solo as a student and business platform for timetables, CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet features. It is still in development, with separate student and business experiences on one shared backend.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="https://campusos-stud.vercel.app" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--neon-cyan)] px-5 py-3 text-sm font-semibold text-[var(--on-accent)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
              Student preview <ArrowUpRight className="size-4" />
            </Link>
            <Link href="https://campusos-port.vercel.app" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[var(--border-glow)] px-5 py-3 text-sm text-[var(--text-body)] transition hover:-translate-y-0.5 hover:border-[var(--neon-cyan)] hover:text-[var(--neon-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--neon-cyan)] motion-reduce:transform-none">
              Business portal <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>
        <Reveal variant="project">
          <div className="group relative overflow-hidden rounded-[var(--radius)] border border-[rgba(var(--accent-rgb),0.45)] bg-[radial-gradient(circle_at_85%_0%,rgba(var(--accent-rgb),0.22),transparent_55%),var(--bg-glass)] p-7 md:p-9">
            <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition duration-700 group-hover:translate-x-full motion-reduce:hidden" />
            <div aria-hidden className="pointer-events-none absolute inset-4 border border-[rgba(var(--accent-rgb),0.18)] transition duration-700 group-hover:-translate-x-2 group-hover:-translate-y-2 motion-reduce:transform-none" />
            <div aria-hidden className="pointer-events-none absolute inset-4 border border-[rgba(var(--accent-rgb),0.12)] transition duration-700 group-hover:translate-x-2 group-hover:translate-y-2 motion-reduce:transform-none" />
            <div className="relative flex items-start justify-between gap-6">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.25em] text-[var(--text-muted)]">QuoreeStack product</p>
                <p className="font-display mt-3 text-4xl text-[var(--text-strong)]">CampusOS</p>
              </div>
              <span className="rounded-full border border-[var(--neon-cyan)]/50 px-3 py-1 text-xs font-semibold text-[var(--neon-cyan)]">In development</span>
            </div>
            <div className="relative mt-10 grid gap-3 sm:grid-cols-2">
              {features.map(({ icon: Icon, label }, index) => (
                <Reveal key={label} variant="card" delay={index * 0.08}><div className="flex h-full items-center gap-3 border border-[var(--border-glow)] bg-[var(--bg-primary)]/70 p-4 shadow-[0_14px_30px_rgba(0,0,0,0.18)] transition duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1 motion-reduce:transform-none" style={{transitionDelay:`${index*45}ms`}}>
                  <Icon aria-hidden className="size-5 shrink-0 text-[var(--neon-cyan)]" />
                  <span className="text-sm text-[var(--text-body)]">{label}</span>
                </div></Reveal>
              ))}
            </div>
            <div aria-label="CampusOS layers: student experience, business workspace, shared backend" className="relative mt-8 flex flex-wrap gap-2">
              {["Student experience", "Business workspace", "Shared backend"].map((layer, index) => (
                <span key={layer} className="border border-[var(--border-glow)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition duration-500 group-hover:-translate-y-1 motion-reduce:transform-none" style={{transitionDelay:`${index*60}ms`}}>{layer}</span>
              ))}
            </div>
            <p className="relative mt-8 text-sm leading-6 text-[var(--text-muted)]">Student sign-up is split into in-school and prep experiences, while each business type gets a workspace shaped around how it operates.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
