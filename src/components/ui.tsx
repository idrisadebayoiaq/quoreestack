"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Header() {
  return (
    <header className="pillnav">
      <Link className="wordmark" href="/">QUOREESTACK</Link>
      <nav className="main" aria-label="Main">
        <Link href="/projects">Work</Link><Link href="/services">Services</Link>
        <Link href="/apps">CampusOS</Link><Link href="/reviews">Reviews</Link><Link href="/pricing">Pricing</Link>
      </nav>
      <Link className="nav-cta" href="/start">Start a project</Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="eyebrow">Quoreeb Adebayo · Osogbo, Nigeria</p>
        <p className="foot-big" aria-hidden="true">QUOREESTACK</p>
        <p className="wordmark sr-only">QUOREESTACK</p>
        <nav aria-label="Footer">
          <Link href="/about">About</Link> · <Link href="/faq">FAQ</Link> · <Link href="/blog">Blog</Link> ·{" "}
          <Link href="/stack">Stack & process</Link> · <Link href="/contact">Contact</Link> ·{" "}
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </nav>
        <p className="micro">Quoreeb Adebayo · Osogbo, Nigeria · Websites that take bookings</p>
      </div>
    </footer>
  );
}

/** Typing eyebrow, sliding / lightning headings, reveal-on-scroll.
 *  One IntersectionObserver for the page; transform/opacity/filter only. */
export function AnimInit() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Split headings into word spans for staggered slide/lightning.
    // Initial hidden state (.armed) is applied by JS only to headings
    // below the fold, so no-JS/reduced-motion/JS-failure stays readable.
    if (!reduced) document.querySelectorAll<HTMLElement>("[data-anim]").forEach(el => {
      if (!el.querySelector(".w") && el.children.length === 0) {
        const words = (el.textContent || "").trim().split(/\s+/);
        el.setAttribute("aria-label", words.join(" "));
        el.innerHTML = words.map((w, i) =>
          `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`).join(" ");
      }
      if (!el.closest(".hero,.page-hero") && el.getBoundingClientRect().top > innerHeight * .55) el.classList.add("armed");
    });
    // Replayable, and only once the heading is WELL into the viewport
    // (35% visible, bottom 15% excluded) so the animation is seen,
    // not already settled by the time it scrolls on screen.
    const io = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target as HTMLElement;
      // ROOT-CAUSE FIX: isIntersecting is true at 1% visible, so the old
      // code fired headings at the bottom edge and they finished before
      // being properly on screen. Gate on the actual ratio instead.
      if (e.intersectionRatio < 0.4) {
        if (e.intersectionRatio === 0) {
          el.classList.remove("in");
          if (!reduced && el.matches("[data-anim]") && !el.closest(".hero,.page-hero")) el.classList.add("armed");
        }
        return;
      }
      el.classList.remove("armed", "in"); void el.offsetWidth; el.classList.add("in");
      const t = el.querySelector<HTMLElement>("[data-type]");
      if (t) {
        const full = t.dataset.type || "";
        if (reduced) { t.textContent = full; return; }
        const token = String(Date.now()) + Math.random(); t.dataset.token = token;
        let i = 0; t.innerHTML = '<span class="caret"></span>';
        const tick = () => { if (t.dataset.token !== token) return; i++; t.innerHTML = full.slice(0, i) + '<span class="caret"></span>'; if (i < full.length) setTimeout(tick, 34); };
        tick();
      }
    }), { threshold: [0, 0.4, 0.75], rootMargin: "0px 0px -20% 0px" });
    document.querySelectorAll(".reveal,[data-anim],.eyebrow").forEach(el => io.observe(el));
    // Above-fold hero name animates visibly on load (not via scroll trigger).
    const heroTimer = setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".hero [data-anim],.page-hero [data-anim]")
        .forEach(el => { el.classList.remove("armed", "in"); void el.offsetWidth; el.classList.add("in"); });
    }, 180);
    const fallback = heroTimer;
    // 3D tilt
    const tilts = document.querySelectorAll<HTMLElement>(".tilt");
    const move = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(0)`;
    };
    const leave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    if (!reduced) tilts.forEach(el => { el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); });
    document.body.classList.add("anim-ready");
    // counters
    const cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      const el = e.target as HTMLElement, end = +(el.dataset.count || 0);
      if (reduced || !end) { el.textContent = String(end); return; }
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 900); el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));
    // parallax (mouse + scroll travel), transform only
    const layers = [...document.querySelectorAll<HTMLElement>("[data-parallax]")].filter(el => !el.matches(".arch,.float-chip,.orb,.phone"));
    let mx = 0, my = 0, raf = 0;
    const applyParallax = () => {
      raf = 0;
      const sy = scrollY;
      layers.forEach(el => {
        const f = +(el.dataset.parallax || 0);
        const base = el.classList.contains("arch") ? "translate(-50%,0) " : "";
        el.style.transform = `${base}translate3d(${mx * f * 220}px, ${my * f * 160 - Math.min(sy, 900) * f * .55}px, 0) rotateY(${mx * f * 90}deg) rotateX(${-my * f * 70}deg)`;
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(applyParallax); };
    const onMouse = (e: PointerEvent) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; queue();
      const glow = document.querySelector<HTMLElement>(".cursor-glow");
      if (glow) glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`; };
    const onScrollP = () => queue();
    if (!reduced && layers.length) { addEventListener("pointermove", onMouse, { passive: true }); addEventListener("scroll", onScrollP, { passive: true }); queue(); }
    // cursor glow (desktop, fine pointer only)
    let glow: HTMLDivElement | null = null;
    if (!reduced && matchMedia("(pointer:fine)").matches) { glow = document.createElement("div"); glow.className = "cursor-glow"; glow.setAttribute("aria-hidden", "true"); document.body.appendChild(glow); }
    // magnetic CTAs
    const mags = [...document.querySelectorAll<HTMLElement>(".magnetic")];
    const magMove = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .32}px)`; };
    const magLeave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    if (!reduced && matchMedia("(pointer:fine)").matches) mags.forEach(el => { el.addEventListener("pointermove", magMove); el.addEventListener("pointerleave", magLeave); });
    // page transition wipe on internal links
    const wipe = document.createElement("div"); wipe.className = "page-wipe"; wipe.setAttribute("aria-hidden", "true");
    wipe.innerHTML = "<span>QUOREESTACK</span>"; document.body.appendChild(wipe);
    requestAnimationFrame(() => wipe.classList.add("out"));
    const onClick = (e: MouseEvent) => {
      if (reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='/']");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href);
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault(); wipe.classList.remove("out"); wipe.classList.add("in");
      setTimeout(() => { location.href = a.href; }, 380);
    };
    document.addEventListener("click", onClick);
    return () => { clearTimeout(fallback); io.disconnect(); cio.disconnect();
      tilts.forEach(el => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      mags.forEach(el => { el.removeEventListener("pointermove", magMove); el.removeEventListener("pointerleave", magLeave); });
      removeEventListener("pointermove", onMouse); removeEventListener("scroll", onScrollP);
      document.removeEventListener("click", onClick); glow?.remove(); wipe.remove();
      if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}

export function Eyebrow({ text }: { text: string }) {
  return <p className="eyebrow" aria-label={text}><span data-type={text} aria-hidden="true">{text}</span></p>;
}

export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="page-hero"><div className="wrap">
      <Eyebrow text={eyebrow} />
      <h1 data-anim="lightning" aria-label={title}>{title}</h1>
      {sub ? <p className="reveal">{sub}</p> : null}
    </div></section>
  );
}

/** Large pinned single image; scroll slides current right revealing next. */
export function PinnedGallery({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el || images.length < 2) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = el.offsetHeight - innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
        const pos = p * (images.length - 1);
        setIdx(Math.round(pos));
        el.querySelectorAll<HTMLElement>(".seq-slide").forEach((slide, i) => {
          const d = pos - i; // >0 means this slide is leaving to the right
          slide.style.transform = d > 0 ? `translateX(${d * 105}%) rotate(${d * 5}deg) scale(${1 - Math.min(.06, d * .06)})` : `translateY(${Math.abs(d) * 26}px) scale(${1 - Math.min(.1, Math.abs(d) * .1)}) rotate(${-Math.abs(d) * 1.6}deg)`;
          slide.style.filter = d > 0 ? `brightness(${1 - Math.min(.25, d * .25)})` : `brightness(${1 - Math.min(.35, Math.abs(d) * .35)})`;
          slide.style.opacity = d >= 1 ? "0" : "1";
          slide.style.zIndex = String(images.length - i);
        });
        const bar = el.querySelector<HTMLElement>(".seq-bar i");
        if (bar) bar.style.transform = `scaleX(${p})`;
      });
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [images.length]);
  return (
    <div className="seq" ref={ref} style={{ height: `${Math.max(1, images.length) * 110}vh` }}>
      <div className="seq-stage">
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src + i} className="seq-slide" src={src} alt={`${title} — image ${i + 1} of ${images.length}`}
            loading={i === 0 ? "eager" : "lazy"} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        ))}
        <div className="seq-ui">
          <span className="count">{String(idx + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
          <span className="seq-bar"><i /></span><span>Keep scrolling</span>
        </div>
      </div>
    </div>
  );
}

export function BudgetPicker() {
  const [v, setV] = useState(180);
  return (
    <div className="budget reveal">
      <h3 data-anim="slide">Tell me your budget</h3>
      <p>I will confirm what I can deliver inside it, in writing, before you pay anything.</p>
      <output>${v}</output><label>Budget (USD)
        <input type="range" min={50} max={2000} step={10} value={v} onChange={e => setV(+e.target.value)} />
      </label>
      <label>Or exact budget
        <input type="number" min={0} value={v} onChange={e => setV(Math.max(0, +e.target.value || 0))} />
      </label>
      <Link className="pill solid" href={`/start?budget=${v}`}>Start with ${v}</Link>
    </div>
  );
}

export function BriefForm({ initialBudget }: { initialBudget?: string }) {
  const [service, setService] = useState("Website");
  const [budget, setBudget] = useState(initialBudget || "180");
  const [timeline, setTimeline] = useState("This month");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending" || status === "sent") return;
    setStatus("sending");
    const message = `Timeline: ${timeline}\n\n${details}`.trim();
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const { error } = await createClient().from("contact_submissions").insert({
        name: name.trim(),
        email: email.trim(),
        subject: `New project brief — ${service}`,
        service_interest: service,
        budget: `$${budget}`,
        message,
      });
      if (error) throw error;
      setStatus("sent");
    } catch {
      // Never lose a lead: if the insert is blocked (RLS/network), hand the
      // visitor a pre-filled email instead of a dead end.
      setStatus("fallback");
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${service}\nBudget: $${budget}\nTimeline: ${timeline}\n\n${details}`,
      );
      location.href = `mailto:adebayoquoreeb@gmail.com?subject=${encodeURIComponent("New project brief — QuoreeStack")}&body=${body}`;
    }
  }

  if (status === "sent") {
    return (
      <div className="form reveal" role="status">
        <h3>Brief received, {name.split(" ")[0] || "thank you"}.</h3>
        <p>I will reply to {email} with what I can deliver inside your budget, in writing, before you pay anything.</p>
      </div>
    );
  }

  return (
    <form className="form reveal" onSubmit={submit}>
      <div className="chips" role="group" aria-label="Service">
        {["Website","Landing page","Shopify / email","Automation / API","Web app"].map(s => (
          <button type="button" key={s} className={service === s ? "sel" : ""} onClick={() => setService(s)}>{s}</button>
        ))}
      </div>
      <label>Your name<input type="text" required autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" /></label>
      <label>Email I should reply to<input type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@yourbusiness.com" /></label>
      <label>Budget (USD)<input type="number" min={0} value={budget} onChange={e => setBudget(e.target.value)} /></label>
      <label>Timeline
        <select value={timeline} onChange={e => setTimeline(e.target.value)}>
          <option>As soon as possible</option><option>This month</option><option>Next month</option><option>Just planning</option>
        </select>
      </label>
      <label>About the project<textarea rows={5} required value={details} onChange={e => setDetails(e.target.value)} placeholder="What do you sell, who buys it, and what should the site make happen?" /></label>
      <button className="pill solid" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send my brief"}
      </button>
      <p className="micro" role="status">
        {status === "fallback"
          ? "Direct send did not go through, so I opened your email app with the brief filled in instead. Just press send there."
          : "No payment now. I reply with what fits your budget, in writing, first."}
      </p>
    </form>
  );
}

export function FaqList({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc">{items.map(([q, a], i) => (
      <div className="acc-item" key={q}>
        <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button>
        {open === i ? <div className="acc-panel"><p>{a}</p></div> : null}
      </div>
    ))}</div>
  );
}
