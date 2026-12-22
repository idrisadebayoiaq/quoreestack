import Link from "next/link";
import { getProjects, faqs } from "@/lib/data";
import { Eyebrow, FaqList } from "@/components/ui";
import { ServicesGrid, ProcessGrid, TogetherGrid } from "@/components/sections";
export const revalidate = 300;
export default async function Home(){
 const projects = await getProjects();
 return <>
 <section className="hero"><div className="wrap hero-grid"><div>
  <Eyebrow text="Quoreeb Adebayo, QuoreeStack"/>
  <h1>Websites and systems that turn visitors into enquiries, bookings and orders.</h1>
  <p className="lead">I build booking websites, landing pages, Shopify and email flows, dashboards, APIs, automation and mobile apps for agencies, founders and local businesses.</p>
  <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/projects">See projects</Link></div>
  <p className="micro">Remote, Africa/Lagos timezone. Share your project details and I will reply with scope and next step.</p></div>
  <div>{/* eslint-disable-next-line @next/next/no-img-element */}<img className="portrait" src="/images/quoreeb-adebayo.png" alt="Quoreeb Adebayo"/></div>
 </div></section>
 <section className="section"><div className="wrap"><div className="section-head"><Eyebrow text="Services"/><h2>Everything I can build for you</h2><p>Start with one service, or combine them into one clear system.</p></div><ServicesGrid/></div></section>
 <section className="section"><div className="wrap"><div className="section-head"><Eyebrow text="Problems I fix"/><h2>If your website is quiet, there is usually a reason</h2><p>Most weak websites do not need more decoration. They need a clearer offer, a shorter enquiry step, and follow-up that does not depend on memory.</p></div>
 <div className="grid">
 <article className="card"><h3>Visitors do not enquire</h3><p>The offer is unclear, services are hard to scan, or the next step is buried. I rebuild the message and route so visitors know what to do.</p></article>
 <article className="card"><h3>Bookings are manual</h3><p>Phone-only booking and scattered messages lose customers outside opening hours. A booking form collects complete details first time.</p></article>
 <article className="card"><h3>Orders need follow-up</h3><p>Shopify and email flows welcome buyers, recover abandoned carts and answer questions after purchase, without manual chasing.</p></article>
 <article className="card"><h3>Work is copied by hand</h3><p>Forms, payments, calendars, CRMs and dashboards can connect through APIs and automation, so details move on their own.</p></article>
 <article className="card"><h3>The site looks unfinished</h3><p>Placeholder text, broken forms and confusing pages reduce trust. Focused fixes can make the business look ready to hire.</p></article>
 <article className="card"><h3>You need overflow help</h3><p>Agencies and founders can bring me in for landing pages, dashboards, API work and website builds with clear written updates.</p></article>
 </div></div></section>
 <section className="section soft"><div className="wrap grid2 align-start"><div><Eyebrow text="Who I help"/><h2>Built for businesses that need enquiries, bookings and orders</h2><p className="lead">Local services, agencies, founders, creators and online brands. Start with one clear fix, then connect the rest when it makes sense.</p><div className="cta-row"><Link className="btn" href="/services">Explore services</Link><Link className="btn secondary" href="/about">About Quoreeb</Link></div></div>
 <div className="grid2 mini-grid"><article className="card"><h3>Local businesses</h3><p>Booking and quote forms that work from a phone.</p></article><article className="card"><h3>Agencies</h3><p>Overflow development for client websites and landing pages.</p></article><article className="card"><h3>Founders</h3><p>Landing pages, dashboards and APIs for a clear offer.</p></article><article className="card"><h3>Online brands</h3><p>Shopify and email flows that bring buyers back.</p></article></div></div></section>
 <section className="section"><div className="wrap"><div className="section-head"><Eyebrow text="How it works together"/><h2>From first click to follow-up</h2><p>Each part has one job, and together they reduce manual work.</p></div><TogetherGrid/></div></section>
 <section className="section"><div className="wrap"><div className="section-head"><Eyebrow text="Projects"/><h2>Selected work, clearly labelled</h2><p>Epic Transport is paid client work. Other pieces are sample, personal, self-initiated, concept or in development.</p></div>
 <div className="grid">{projects.map(p=><article className="card project-card" key={p.slug}>
  {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0]} alt={p.title} loading="lazy"/>
  <span className="tag">{p.clientType||p.category}</span><h3>{p.title}</h3><p>{p.summary}</p>
  <span className="card-links"><Link href={p.previewUrl||`/projects/${p.slug}#preview`}>{p.previewLabel||"View preview"}</Link><Link href={`/projects/${p.slug}`}>View project details</Link></span></article>)}</div></div></section>
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="Process"/><h2>Simple process, clear next steps</h2></div><ProcessGrid/></div></section>
 <section className="section"><div className="wrap grid2 align-start"><div><img className="about-photo" src="/images/quoreeb-adebayo.png" alt="Quoreeb Adebayo"/></div><div><Eyebrow text="About"/><h2>Quoreeb Adebayo, full-stack developer</h2><p className="lead">I build practical websites and systems under QuoreeStack, with honest proof labels and clear scope before work starts.</p><p>Remote, Africa/Lagos timezone. Next.js, React, TypeScript, Supabase, PostgreSQL, Auth and React Native.</p><div className="cta-row"><Link className="btn secondary" href="/about">Read more about me</Link></div></div></div></section>
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="FAQ"/><h2>Questions before you enquire</h2></div><FaqList items={faqs}/></div></section>
 <section className="section"><div className="wrap"><Eyebrow text="Next step"/><h2>Tell me about your project</h2>
 <p className="lead">Share what you sell, who it is for, and what you want the website or system to do.</p>
 <div className="cta-row"><Link className="btn" href="/start">Send project details</Link></div></div></section>
 </>;
}
