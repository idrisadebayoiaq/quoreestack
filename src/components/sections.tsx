import Link from "next/link";
import { services, faqs, processSteps, howItWorksTogether } from "@/lib/data";
import { Eyebrow, FaqList } from "@/components/ui";
export function ServicesGrid(){return <div className="grid">{services.map(s=><article className="card" key={s.slug}>
{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.img} alt="" loading="lazy"/>
<h3>{s.title}</h3><p>{s.text}</p><Link href={`/services/${s.slug}`}>See how it helps</Link></article>)}</div>}
export function ProcessGrid(){return <div className="steps">{processSteps.map(([t,d])=><article className="step" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>}
export function TogetherGrid(){return <div className="grid">{howItWorksTogether.map(([t,d])=><article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>}
export async function Section({name}:{name:string}){
 if(name==="services")return <section className="section"><div className="wrap"><ServicesGrid/></div></section>;
 if(name==="about")return <section className="section"><div className="wrap grid2">
  <div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/quoreeb-adebayo.png" alt="Quoreeb Adebayo" style={{width:"100%",borderRadius:16}}/></div>
  <div><Eyebrow text="About"/><h2>Full-stack developer, clear and practical</h2>
  <p className="lead">I am Quoreeb Adebayo. Under QuoreeStack I build booking websites, landing pages, Shopify and email flows, dashboards, APIs, automation and mobile apps for agencies, founders and local businesses.</p>
  <p>Remote, Africa/Lagos timezone. Stack: Next.js, React, TypeScript, Supabase, PostgreSQL, Auth and React Native.</p>
  <p>Epic Transport is a paid client project. Other portfolio pieces are labelled sample, personal, self-initiated, concept or in development.</p>
  <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/projects">See projects</Link></div></div></div></section>;
 if(name==="contact")return <section className="section"><div className="wrap prose"><h2>Contact</h2>
  <p>Email: <a href="mailto:adebayoquoreeb@gmail.com">adebayoquoreeb@gmail.com</a></p>
  <p><Link href="/start">Send project details through the enquiry form</Link></p>
  <p><a href="https://github.com/idrisadebayoiaq" target="_blank" rel="noreferrer">GitHub, idrisadebayoiaq</a></p>
  <p><a href="https://www.linkedin.com/in/idrisadebayoiaq/" target="_blank" rel="noreferrer">LinkedIn</a></p></div></section>;
 if(name==="faq")return <section className="section"><div className="wrap"><FaqList items={faqs}/></div></section>;
 if(name==="apps")return <section className="section"><div className="wrap prose"><Eyebrow text="Own product, in development"/><h2>CampusOS</h2>
  <p>A campus platform for timetable and CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet. Student and business apps on one shared backend.</p>
  <div className="chips">{["Timetable","CGPA","Marketplace","Housing","Food","Transport","Wallet"].map(c=><span key={c}>{c}</span>)}</div></div></section>;
 if(name==="stack")return <><section className="section"><div className="wrap"><Eyebrow text="Stack"/><h2>Tools I build with</h2>
  <div className="chips">{["Next.js","React","TypeScript","Tailwind","React Native","Supabase","PostgreSQL","Auth","APIs","Shopify","Email flows"].map(s=><span key={s}>{s}</span>)}</div></div></section>
  <section className="section soft"><div className="wrap"><Eyebrow text="Process"/><h2>How we work together</h2><ProcessGrid/></div></section></>;
 if(name==="privacy"||name==="terms")return <section className="section"><div className="wrap prose"><p>{name==="privacy"?"Enquiry details you send are used only to reply and scope your project.":"Scope, timeline and payment terms are confirmed in writing before work starts."}</p></div></section>;
 return null;
}
