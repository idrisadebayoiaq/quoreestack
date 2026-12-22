import Link from "next/link";
import { getProjects, getReviews, faqs } from "@/lib/data";
import { Eyebrow, FaqList } from "@/components/ui";
import { ServicesCarousel, ProcessGrid, TogetherGrid } from "@/components/sections";
import { AnimatedHeading, Carousel } from "@/components/interactive";
import { ReviewCard } from "@/components/reviews";
export const revalidate = 300;
export default async function Home(){
 const projects = await getProjects();
 const reviews = (await getReviews()).slice(0,5);
 return <>
 <section className="hero hero-home"><div className="wrap"><div className="hero-content">
  <Eyebrow text="Quoreeb Adebayo, QuoreeStack"/>
  <AnimatedHeading level={1} typing text="WEBSITES THAT GET ENQUIRIES"/>
  <p className="lead">I build booking websites, landing pages, Shopify and email flows, dashboards, APIs, automation and mobile apps for agencies, founders and local businesses.</p>
  <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/projects">See projects</Link></div>
  <p className="micro">Remote, Africa/Lagos timezone. Share your project details and I will reply with scope and next step.</p></div>
 </div></section>
 <section className="section section-build"><div className="wrap"><div className="section-head"><Eyebrow text="Services"/><AnimatedHeading text="WHAT I BUILD"/><p>Start with one service, or combine them into one clear system.</p></div><ServicesCarousel/></div></section>
 <section className="section section-problems"><div className="wrap"><div className="section-head"><Eyebrow text="Common problems"/><AnimatedHeading text="PROBLEMS I FIX"/><p>Most weak websites do not need more decoration. They need a clearer offer, a shorter enquiry step, and follow-up that does not depend on memory.</p></div>
 <div className="grid">
 <article className="card"><h3>Visitors do not enquire</h3><p>The offer is unclear, services are hard to scan, or the next step is buried. I rebuild the message and route so visitors know what to do.</p></article>
 <article className="card"><h3>Bookings are manual</h3><p>Phone-only booking and scattered messages lose customers outside opening hours. A booking form collects complete details first time.</p></article>
 <article className="card"><h3>Orders need follow-up</h3><p>Shopify and email flows welcome buyers, recover abandoned carts and answer questions after purchase, without manual chasing.</p></article>
 <article className="card"><h3>Work is copied by hand</h3><p>Forms, payments, calendars, CRMs and dashboards can connect through APIs and automation, so details move on their own.</p></article>
 <article className="card"><h3>The site looks unfinished</h3><p>Placeholder text, broken forms and confusing pages reduce trust. Focused fixes can make the business look ready to hire.</p></article>
 <article className="card"><h3>You need overflow help</h3><p>Agencies and founders can bring me in for landing pages, dashboards, API work and website builds with clear written updates.</p></article>
 </div></div></section>
 <section className="section section-help"><div className="wrap grid2 align-start"><div><Eyebrow text="Audiences"/><AnimatedHeading text="WHO I HELP"/><p className="lead">Local services, agencies, founders, creators and online brands. Start with one clear fix, then connect the rest when it makes sense.</p><div className="cta-row"><Link className="btn" href="/services">Explore services</Link><Link className="btn secondary" href="/about">About Quoreeb</Link></div></div>
 <div className="grid2 mini-grid"><article className="card"><h3>Local businesses</h3><p>Booking and quote forms that work from a phone.</p></article><article className="card"><h3>Agencies</h3><p>Overflow development for client websites and landing pages.</p></article><article className="card"><h3>Founders</h3><p>Landing pages, dashboards and APIs for a clear offer.</p></article><article className="card"><h3>Online brands</h3><p>Shopify and email flows that bring buyers back.</p></article></div></div></section>
 <section className="section section-connects"><div className="wrap"><div className="section-head"><Eyebrow text="One system"/><AnimatedHeading text="HOW IT CONNECTS"/><p>Each part has one job, and together they reduce manual work.</p></div><TogetherGrid/></div></section>
 <section className="section section-work"><div className="wrap"><div className="section-head"><Eyebrow text="Projects"/><AnimatedHeading text="SELECTED WORK"/><p>Epic Transport is paid client work. AK Plumbing Co. and Starlights Visuals are real client projects. Other pieces are labelled personal, self-initiated, concept or in development.</p></div>
 <Carousel label="Selected work">{projects.map(p=><article className="card project-card" key={p.slug}>
  {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0]} alt={p.title} loading="lazy"/>
  <span className="tag">{p.clientType||p.category}</span><h3>{p.title}</h3><p>{p.summary}</p>
  <span className="card-links"><Link href={p.previewUrl||`/projects/${p.slug}#preview`}>{p.previewLabel||"View preview"}</Link><Link href={`/projects/${p.slug}`}>View project details</Link></span></article>)}</Carousel></div></section>
 <section className="section section-reviews"><div className="wrap"><div className="section-head"><Eyebrow text="Client reviews"/><AnimatedHeading text="REVIEWS"/><p>Real reviews from clients, checked before they appear here.</p></div>
 {reviews.length ? <Carousel label="Reviews">{reviews.map((review,i)=><ReviewCard review={review} key={`${review.author}-${i}`}/>)}</Carousel> : <article className="card review-empty"><h3>Be the first to review</h3><p>No approved client reviews are published yet. Worked with QuoreeStack? Share what the project was like and help the next business decide with confidence.</p></article>}
 <div className="cta-row"><Link className="btn secondary" href="/reviews">See all reviews</Link><Link className="btn" href="/reviews/write">Write yours</Link></div></div></section>
 <section className="section section-process"><div className="wrap"><div className="section-head"><Eyebrow text="Process"/><AnimatedHeading text="MY PROCESS"/></div><ProcessGrid/></div></section>
 <section className="section section-about"><div className="wrap grid2 align-start"><div><img className="about-photo" src="/images/quoreeb-adebayo.png" alt="Quoreeb Adebayo"/></div><div><Eyebrow text="About"/><AnimatedHeading text="ABOUT QUOREEB"/><p className="lead">I build practical websites and systems under QuoreeStack, with honest proof labels and clear scope before work starts.</p><p>Remote, Africa/Lagos timezone. Next.js, React, TypeScript, Supabase, PostgreSQL, Auth and React Native.</p><div className="cta-row"><Link className="btn secondary" href="/about">Read more about me</Link></div></div></div></section>
 <section className="section section-faq"><div className="wrap"><div className="section-head"><Eyebrow text="FAQ"/><AnimatedHeading text="COMMON QUESTIONS"/></div><FaqList items={faqs}/></div></section>
 <section className="section section-start"><div className="wrap"><Eyebrow text="Next step"/><AnimatedHeading text="START A PROJECT"/>
 <p className="lead">Share what you sell, who it is for, and what you want the website or system to do.</p>
 <div className="cta-row"><Link className="btn" href="/start">Send project details</Link></div></div></section>
 </>;
}
