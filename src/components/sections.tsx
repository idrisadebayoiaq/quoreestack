import Link from "next/link";
import { services, faqs, getReviews } from "@/lib/data";
import { Eyebrow, BudgetPicker, FaqList } from "@/components/ui";

const img = (src: string, alt = "") => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt={alt} loading="lazy" />
);

export async function Section({ name }: { name: string }) {
  if (name === "services") return <>{services.map((s, i) => (
    <article key={s.slug} className={`svc ${s.tone}`}><div className="wrap svc-grid">
      <div className="svc-copy"><p className="num">0{i + 1}</p><h2 data-anim={i % 2 ? "lightning" : "slide"}>{s.title}</h2><p className="reveal">{s.text}</p>
      <Link className="pill" href="/start">Start with this</Link></div>
      <div className="tilt-scene"><figure className="tilt card">{img(s.img)}<figcaption><span>{s.title}</span><span>0{i + 1} / 04</span></figcaption></figure></div>
    </div></article>))}</>;

  if (name === "about") return <section className="section"><div className="wrap grid2">
    <div className="tilt-scene"><div className="tilt card">{img("/images/quoreeb-cutout.png", "Quoreeb Adebayo")}</div></div>
    <div><Eyebrow text="Osogbo, Nigeria" /><h2 data-anim="lightning">Builder first</h2>
    <p className="reveal">I am Quoreeb Adebayo, a full-stack developer. Under QuoreeStack I build websites, landing pages, booking and enquiry forms, automations, APIs and web apps for small businesses, and I am building CampusOS, a Nigerian campus platform, on the side.</p>
    <p className="reveal">My rule: mockup first, price after. You see the fix before you commit.</p>
    <div className="stat-row"><div className="stat"><strong>Next.js</strong><span>React · TypeScript</span></div>
    <div className="stat"><strong>Supabase</strong><span>PostgreSQL · Auth</span></div>
    <div className="stat"><strong>Mobile</strong><span>React Native</span></div></div></div>
  </div></section>;

  if (name === "reviews") { const reviews = await getReviews(); return (
    <section className="reviews section"><div className="wrap"><div className="rev-grid">
      {reviews.map((r, i) => <article className="rev reveal" key={i}>
        <div className="imgbox">{img(r.image, r.projectTitle)}<span className="tag">{r.projectTitle}</span></div>
        <div className="rev-body"><p className="stars" aria-hidden="true">★★★★★</p>
        {r.quote ? <><blockquote>“{r.quote}”</blockquote><p className="rev-author">{r.author}{r.role ? ` · ${r.role}` : ""}{r.company ? ` · ${r.company}` : ""}</p></>
        : <p className="cms-note">Client review for this project loads here from the CMS in production.</p>}
        </div></article>)}
    </div></div></section>); }

  if (name === "pricing") return <section className="pricing section"><div className="wrap">
    <div className="price-grid">
      {[["Entry site", "$75", "One-page site that takes enquiries from day one.", ["Booking / enquiry form", "Instant email alerts", "Mobile-first design", "Basic SEO setup"]],
        ["Business site", "$180", "The full presence: services, proof and forms.", ["Multi-page site", "Services + reviews sections", "Forms with instant alerts", "Analytics + SEO basics"]],
        ["Web app", "$350+", "Custom workflows, dashboards and automations.", ["Payments & accounts", "API integrations", "Admin dashboard", "Automation flows"]]].map(([t, p, d, feats], i) =>
        <article className={`price-card reveal ${i === 1 ? "featured" : ""}`} key={t as string}>
          {i === 1 ? <p className="price-badge">Most chosen</p> : null}
          <h2>{t}</h2><p className="amount">{p}</p><p>{d}</p>
          <ul>{(feats as string[]).map(f => <li key={f}>{f}</li>)}</ul>
          <Link className={`pill magnetic ${i === 1 ? "solid" : ""}`} href="/start">Start</Link></article>)}
    </div><BudgetPicker /></div></section>;

  if (name === "contact") return <section className="section"><div className="wrap"><div className="biglist">
    <a href="mailto:adebayoquoreeb@gmail.com">adebayoquoreeb@gmail.com</a>
    <Link href="/start">Start a project brief</Link>
    <a href="https://github.com/idrisadebayoiaq" target="_blank" rel="noreferrer">GitHub — idrisadebayoiaq</a>
    <a href="https://www.instagram.com/idrisadebayoiaq" target="_blank" rel="noreferrer">Instagram — @idrisadebayoiaq</a>
  </div></div></section>;

  if (name === "faq") return <section className="section"><div className="wrap"><FaqList items={faqs} /></div></section>;

  if (name === "blog") return <section className="section"><div className="wrap">
    <p className="reveal">Posts are managed in the CMS (blogs table) and will render here once published. No placeholder posts are shown.</p>
    <Link className="pill" href="/projects">Read the work instead</Link></div></section>;

  if (name === "apps") return <section className="campus"><div className="wrap campus-grid"><div>
    <Eyebrow text="In development" /><h2 data-anim="lightning">One campus, one app</h2>
    <p className="reveal">Timetable and CGPA, study materials and past questions, tutoring, marketplace, housing, food, services, events, transport and wallet. Student sign-up splits into IN-SCHOOL and PREP; the business app adapts by business type. Separate apps, one shared backend.</p>
    <div className="chip-row">{["Timetable","CGPA","Past questions","Tutoring","Marketplace","Housing","Food","Transport","Wallet"].map(c => <span key={c}>{c}</span>)}</div>
    </div><div className="phone-scene"><div className="phone tilt"><p className="micro">CampusOS</p><h3>Your campus, one app</h3><p>Student · Business · Wallet</p></div></div>
  </div></section>;

  if (name === "stack") return <section className="section"><div className="wrap">
    <Eyebrow text="Stack" /><h2 data-anim="slide">Tools I ship with</h2>
    <div className="chips">{["Next.js","React","TypeScript","Tailwind","React Native","Node.js","Supabase","PostgreSQL","Paystack"].map(s => <span key={s}>{s}</span>)}</div>
    <h2 data-anim="lightning">Process</h2>
    <div className="grid3">{[["Discover","/images/process-discover.png","Name the leak and the customer action that matters."],
      ["Design","/images/process-design.png","Mockup first, so you approve the direction before build."],
      ["Build","/images/process-build.png","Fast, mobile-first, forms wired to instant alerts."],
      ["Launch","/images/process-launch.png","SEO basics, analytics and a handover you can actually use."],
      ["Support","/images/process-support.png","Small fixes and improvements after launch."]].map(([t, src, d]) =>
      <article className="card reveal" key={t}>{img(src)}<h3>{t}</h3><p>{d}</p></article>)}</div>
    <h2 data-anim="slide">Industries</h2>
    <p className="reveal">Clinics and physio, pet services, trades and home services, creative studios, restaurants, authors and small e-commerce. If customers book, enquire or buy, the site should make that effortless.</p>
  </div></section>;

  if (name === "privacy" || name === "terms") return <section className="section"><div className="wrap prose">
    <p className="reveal">{name === "privacy"
      ? "Enquiry details you send are used only to reply and scope your project. Analytics, if enabled, are used in aggregate to improve the site. Final legal text carries over from the current site before go-live."
      : "Quotes are confirmed in writing before work starts. Mockups are shown before pricing on outreach fixes. Final legal text carries over from the current site before go-live."}</p>
  </div></section>;

  return null;
}
