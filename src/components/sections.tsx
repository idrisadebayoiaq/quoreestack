import Link from "next/link";
import { services, faqs, processSteps, howItWorksTogether } from "@/lib/data";
import { Eyebrow, FaqList } from "@/components/ui";
import { Carousel } from "@/components/interactive";
function ServiceCard({s}:{s:(typeof services)[number]}){return <article className="card service-card">
{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.img} alt={s.alt} loading="lazy"/>
<h3>{s.title}</h3><p>{s.text}</p><Link href={`/services/${s.slug}`}>Read more about this service</Link></article>}
export function ServicesGrid(){return <div className="grid">{services.map(s=><ServiceCard s={s} key={s.slug}/>)}</div>}
export function ServicesCarousel(){return <Carousel label="Services">{services.map(s=><ServiceCard s={s} key={s.slug}/>)}</Carousel>}
export function ProcessGrid(){return <div className="steps">{processSteps.map(([t,d])=><article className="step" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>}
export function TogetherGrid(){return <div className="grid">{howItWorksTogether.map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>}
export async function Section({name}:{name:string}){
 if(name==="services")return <section className="section"><div className="wrap"><ServicesGrid/></div></section>;
 if(name==="about")return <>
 <section className="section"><div className="wrap grid2 align-start">
  <div><img className="about-photo" src="/images/quoreeb-adebayo.png" alt="Quoreeb Adebayo"/></div>
  <div><Eyebrow text="Profile"/><h2>ABOUT QUOREEB</h2>
  <p className="lead">I am Quoreeb Adebayo. Under QuoreeStack I build booking websites, landing pages, Shopify and email flows, dashboards, APIs, automation and mobile apps for agencies, founders and local businesses.</p>
  <p>My focus is simple: make it easy for the right visitor to enquire, book or buy, and make the details arrive complete so you can reply quickly with less back and forth.</p>
  <p>Remote, Africa/Lagos timezone. Stack: Next.js, React, TypeScript, Supabase, PostgreSQL, Auth and React Native.</p>
  <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/projects">See projects</Link></div></div></div></section>
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="Services"/><h2>WHAT I BUILD</h2></div><ServicesGrid/></div></section>
 <section className="section"><div className="wrap grid2">
  <article className="card"><h3>How I work</h3><p>Clear scope before building, mobile-first pages, written updates, and a review of the real enquiry, booking or checkout flow before launch.</p></article>
  <article className="card"><h3>Honest proof</h3><p>Epic Transport is paid client work. AK Plumbing Co. and Starlights Visuals are real client projects. Other pieces are labelled personal, self-initiated, concept or in development, so you can judge the work without guessing.</p></article>
  <article className="card"><h3>Who I work with</h3><p>Agencies needing overflow development, founders launching an offer, and local businesses that need more complete enquiries from their website.</p></article>
  <article className="card"><h3>Own product</h3><p>CampusOS is my own campus platform in development, covering timetable, study materials, marketplace, housing, food, services, events, transport and wallet.</p></article>
 </div></section>
 <section className="section soft"><div className="wrap"><Eyebrow text="Process"/><h2>MY PROCESS</h2><ProcessGrid/></div></section></>;
 if(name==="contact")return <section className="section"><div className="wrap contact-grid">
  <div><Eyebrow text="Send project details"/><h2>YOUR PROJECT</h2><p className="lead">Share what you sell, who it is for, and what the website or system should make happen. I will reply with what I can build, what is included, and the next step.</p>
  <div className="contact-list">
   <p><strong>Email</strong><br/><a href="mailto:adebayoquoreeb@gmail.com">adebayoquoreeb@gmail.com</a></p>
   <p><strong>Location and hours</strong><br/>Remote, Africa/Lagos timezone</p>
   <p><strong>Best first message</strong><br/>Your business, current website link if you have one, the service you need, and how customers should enquire, book or buy.</p>
   <p><strong>Elsewhere</strong><br/><a href="https://github.com/idrisadebayoiaq" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/idrisadebayoiaq/" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://www.instagram.com/idrisadebayoiaq" target="_blank" rel="noreferrer">Instagram</a></p>
  </div></div>
  <div>{/* form rendered by contact page */}</div>
 </div></section>;
 if(name==="faq")return <section className="section"><div className="wrap"><FaqList items={faqs}/></div></section>;
 if(name==="apps")return <section className="section"><div className="wrap prose"><Eyebrow text="Own product, in development"/><h2>CampusOS</h2>
  <p>A campus platform for timetable and CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet. Student and business apps on one shared backend.</p>
  <div className="chips">{["Timetable","CGPA","Marketplace","Housing","Food","Transport","Wallet"].map(c=><span key={c}>{c}</span>)}</div></div></section>;
 if(name==="stack")return <><section className="section"><div className="wrap"><Eyebrow text="Stack"/><h2>MY STACK</h2>
  <div className="chips">{["Next.js","React","TypeScript","Tailwind","React Native","Supabase","PostgreSQL","Auth","APIs","Shopify","Email flows"].map(s=><span key={s}>{s}</span>)}</div></div></section>
  <section className="section soft"><div className="wrap"><Eyebrow text="Process"/><h2>MY PROCESS</h2><ProcessGrid/></div></section></>;
 if(name==="privacy"||name==="terms")return <section className="section"><div className="wrap prose"><p>{name==="privacy"?"Enquiry details you send are used only to reply and scope your project.":"Scope, timeline and payment terms are confirmed in writing before work starts."}</p></div></section>;
 return null;
}
