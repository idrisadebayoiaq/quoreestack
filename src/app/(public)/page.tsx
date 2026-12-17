import Link from "next/link";
import { getProjects, getReviews, services } from "@/lib/data";
import { Eyebrow, BudgetPicker } from "@/components/ui";
import { ScrollStory } from "@/components/scroll-story";
export const revalidate = 300;

const svcChips = [
  ["Booking forms", "Instant alerts", "Mobile-first"],
  ["One offer", "Fast load", "Clear CTA"],
  ["Shopify design", "Welcome flows", "Cart recovery"],
  ["APIs", "Payments", "Dashboards"],
];
const pricePlans: [string, string, string, string[]][] = [
  ["Entry site", "$75", "One-page site that takes enquiries from day one.", ["Booking / enquiry form", "Instant email alerts", "Mobile-first design", "Basic SEO setup"]],
  ["Business site", "$180", "The full presence: services, proof and forms.", ["Multi-page site", "Services + reviews sections", "Forms with instant alerts", "Analytics + SEO basics"]],
  ["Web app", "$350+", "Custom workflows, dashboards and automations.", ["Payments & accounts", "API integrations", "Admin dashboard", "Automation flows"]],
];

export default async function Home() {
  const projects = (await getProjects()).slice(0, 4);
  const reviews = await getReviews();
  return <>
    <ScrollStory portrait="/images/quoreeb-cutout.png" project={projects[0]?.images[0] || "/images/project-starlights-visuals.png"} projectTitle={projects[0]?.title || "Selected work"} />
    <section className="hero"><div className="grain" /><div className="hero-vignette" />
      <div className="wrap">
        <div className="hero-top">
          <Eyebrow text="Full-stack developer · Osogbo, Nigeria" />
          <p className="micro hero-avail"><span className="dot" /> Available for new projects</p>
        </div>
        <h1 aria-label="Quoreeb Adebayo">
          <span className="name1" data-anim="slide">Quoreeb</span>
          <span className="name2" data-anim="lightning">Adebayo</span>
        </h1>
        <div className="hero-grid">
          <aside className="hero-side hero-left">
            <p className="micro">What I do</p>
            <p className="hero-lead">I build websites, landing pages, booking &amp; enquiry forms, automations, APIs and web apps for small businesses that want <em>enquiries, not just visits.</em></p>
            <div className="hero-cta">
              <Link className="pill solid magnetic" href="/projects">See the work</Link>
              <Link className="pill magnetic" href="/pricing">Tell me your budget</Link>
            </div>
            <p className="micro hero-note">Mockup first · price after</p>
          </aside>
          <div className="hero-stage">
            <div className="ring" /><div className="ring ring2" />
            <div className="arch" data-parallax="0.06">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="portrait" src="/images/quoreeb-cutout.png" alt="Quoreeb Adebayo" width={900} height={919} fetchPriority="high" />
            </div>
            <span className="float-chip chip-a" data-parallax="0.14">Booking forms</span>
            <span className="float-chip chip-b" data-parallax="0.2">APIs &amp; automations</span>
            <span className="float-chip chip-c" data-parallax="0.11">CampusOS · in development</span>
            <span className="float-chip chip-d" data-parallax="0.17">Next.js · Supabase</span>
          </div>
          <aside className="hero-side hero-right">
            <p className="micro">Proof, not promises</p>
            <ul className="hero-proof">
              <li><strong data-count="6">6</strong><span>projects shown full size</span></li>
              <li><strong>24h</strong><span>mockup turnaround on replies</span></li>
              <li><strong>$75</strong><span>entry sites from</span></li>
            </ul>
            <p className="hero-quote">“Our team finally has a site we are proud to send to customers.”<span>— AK Plumbing Co.</span></p>
          </aside>
        </div>
        <p className="scroll-hint">Scroll — the work unfolds ↓</p>
      </div>
      <div className="marquee hero-marquee" aria-hidden="true"><div className="marquee-track">{Array.from({ length: 8 }).map((_, i) => <span key={i}>Websites <i>·</i> Booking forms <i>·</i> Automations <i>·</i> APIs <i>·</i> Web apps <i>·</i> </span>)}</div></div>
    </section>

    <section className="what"><div className="wrap what-grid"><div>
      <Eyebrow text="01 — What I do" /><h2 className="display" data-anim="lightning">Enquiries, not just visits</h2>
      <p className="lead reveal">Most small-business sites look fine and quietly lose customers: no booking path, no instant alert, no reason to act now. I fix the leak and show you the mockup before quoting.</p>
      <div className="stat-row">
        <div className="stat"><strong>24h</strong><span>mockup turnaround on replies</span></div>
        <div className="stat"><strong>$75</strong><span>entry sites from</span></div>
        <div className="stat"><strong data-count="6">6</strong><span>projects in the showcase</span></div>
      </div>
    </div><div className="orb-scene"><div className="orb tilt" data-parallax="0.08" /><div className="orb-ring" /></div></div></section>

    <section className="section services-wrap"><div className="wrap section-head">
      <Eyebrow text="02 — Services" /><h2 className="display" data-anim="slide">One by one</h2>
      <p className="section-sub reveal">Four ways in. Each one ends with a customer action you can measure.</p></div>
      {services.map((s, i) => <article key={s.slug} className={`svc ${s.tone} ${i % 2 ? "flip" : ""}`}><div className="wrap svc-grid">
        <div className="svc-copy"><p className="num">0{i + 1}</p><h3 data-anim={i % 2 ? "lightning" : "slide"}>{s.title}</h3>
          <p className="reveal">{s.text}</p>
          <ul>{svcChips[i].map(c => <li key={c}>{c}</li>)}</ul>
          <Link className="pill magnetic" href="/services">Explore service</Link></div>
        <div className="tilt-scene"><figure className="tilt card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.img} alt="" loading="lazy" />
          <figcaption><span>{s.title}</span><span>0{i + 1} / 04</span></figcaption>
        </figure></div>
      </div></article>)}
    </section>

    <section className="section ink work-wrap"><div className="wrap section-head">
      <Eyebrow text="03 — Selected work" /><h2 className="display" data-anim="lightning">Projects, full size</h2>
      <p className="section-sub reveal">One at a time, as large as your screen allows. Tap any project for the full image sequence.</p></div>
      {projects.map((p, i) => <article key={p.slug} className="proj"><Link href={`/projects/${p.slug}`} aria-label={`View ${p.title}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg" src={p.images[0]} alt={p.title} loading="lazy" />
        <div className="proj-copy"><div>
          <p className="count">{String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {p.category}</p>
          <h3>{p.title}</h3>
          <div className="bar"><i style={{ transform: `scaleX(${(i + 1) / projects.length})` }} /></div>
        </div><p>{p.summary}</p></div>
      </Link></article>)}
    </section>

    <section className="campus"><div className="wrap campus-grid"><div>
      <Eyebrow text="04 — Own product · in development" /><h2 className="display" data-anim="slide">CampusOS</h2>
      <p className="lead reveal">A Nigerian campus platform: timetable and CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet. Student and business apps on one shared backend.</p>
      <div className="chip-row">{["Timetable", "CGPA", "Marketplace", "Housing", "Food", "Transport", "Wallet"].map(c => <span key={c}>{c}</span>)}</div>
      <Link className="pill solid magnetic" href="/apps">See CampusOS</Link></div>
      <div className="phone-scene"><div className="phone tilt" data-parallax="0.07"><div className="phone-screen">
        <p className="micro">CampusOS</p><h3>Your campus, one app</h3>
        <p>Timetable · CGPA · Marketplace · Housing · Food · Transport</p>
        <div className="phone-bar"><i /></div>
      </div></div></div>
    </div></section>

    <section className="reviews section"><div className="wrap">
      <div className="section-head"><Eyebrow text="05 — Client feedback" /><h2 className="display" data-anim="lightning">What clients say</h2></div>
      <div className="rev-grid">{reviews.slice(0, 4).map((r, i) => <article className="rev reveal" key={i}>
        <div className="imgbox">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.image} alt={r.projectTitle} loading="lazy" />
          <span className="tag">{r.projectTitle}</span>
        </div>
        <div className="rev-body"><p className="stars" aria-hidden="true">★★★★★</p>
          {r.quote ? <><blockquote>“{r.quote}”</blockquote>
            <p className="rev-author">{r.author}{r.role ? ` · ${r.role}` : ""}{r.company ? ` · ${r.company}` : ""}</p></>
            : <p className="cms-note">Client review for this project loads here from the CMS in production.</p>}
        </div></article>)}</div></div></section>

    <section className="pricing section"><div className="wrap">
      <div className="section-head"><Eyebrow text="06 — Pricing" /><h2 className="display" data-anim="slide">Start small, grow</h2>
      <p className="section-sub reveal">Fixed starting points, or name your budget and I confirm what fits inside it.</p></div>
      <div className="price-grid">
        {pricePlans.map(([t, p, d, feats], i) =>
          <article className={`price-card reveal ${i === 1 ? "featured" : ""}`} key={t}>
            {i === 1 ? <p className="price-badge">Most chosen</p> : null}
            <h3>{t}</h3><p className="amount">{p}</p><p>{d}</p>
            <ul>{feats.map(f => <li key={f}>{f}</li>)}</ul>
            <Link className={`pill magnetic ${i === 1 ? "solid" : ""}`} href="/start">Start</Link>
          </article>)}
      </div><BudgetPicker /></div></section>

    <section className="contact"><div className="wrap">
      <Eyebrow text="07 — Next step" /><h2 className="display" data-anim="lightning">Tell me what you sell</h2>
      <p className="lead reveal">I will reply with the specific leak I can see and a small mockup of the fix. Mockup first, price after.</p>
      <Link className="pill solid magnetic" href="/start">Start a project</Link></div></section>
  </>;
}
