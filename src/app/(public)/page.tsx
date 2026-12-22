import Link from "next/link";
import { getProjects } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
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
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="How it works together"/><h2>From first click to follow-up</h2><p>Each part has one job, and together they reduce manual work.</p></div><TogetherGrid/></div></section>
 <section className="section"><div className="wrap"><div className="section-head"><Eyebrow text="Projects"/><h2>Selected work, clearly labelled</h2><p>Epic Transport is paid client work. Other pieces are sample, personal, self-initiated, concept or in development.</p></div>
 <div className="grid">{projects.map(p=><article className="card project-card" key={p.slug}>
  {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0]} alt={p.title} loading="lazy"/>
  <span className="tag">{p.clientType||p.category}</span><h3>{p.title}</h3><p>{p.summary}</p>
  <Link href={`/projects/${p.slug}`}>View project details</Link></article>)}</div></div></section>
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="Process"/><h2>Simple process, clear next steps</h2></div><ProcessGrid/></div></section>
 <section className="section"><div className="wrap"><Eyebrow text="Next step"/><h2>Tell me about your project</h2>
 <p className="lead">Share what you sell, who it is for, and what you want the website or system to do.</p>
 <div className="cta-row"><Link className="btn" href="/start">Send project details</Link></div></div></section>
 </>;
}
