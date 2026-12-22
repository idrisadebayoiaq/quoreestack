import Link from "next/link"; import { notFound } from "next/navigation";
import { services, processSteps, serviceDetails } from "@/lib/data"; import { Eyebrow } from "@/components/ui";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const slug=(await params).slug;const s=services.find(x=>x.slug===slug);return{title:s?.title||"Service",description:s?.text}}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const slug=(await params).slug;const s=services.find(x=>x.slug===slug); if(!s)notFound(); const d=serviceDetails[s.slug]; const related=services.filter(x=>x.slug!==s.slug).slice(0,3);
 return <><section className="page-hero"><div className="wrap"><Eyebrow text="Service"/><h1>{s.title}</h1><p className="lead">{s.text}</p>
 <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/services">All services</Link></div></div></section>
 <section className="section"><div className="wrap grid2"><div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.img} alt={s.alt} style={{width:"100%",borderRadius:16}}/></div>
 <div><h2>Who this is for</h2><p>{d?.bestFor}</p><h2>Benefits for you and your business</h2><ul>{d?.benefits.map(i=><li key={i}>{i}</li>)}</ul><h2>What is included</h2><ul>{s.includes.map(i=><li key={i}>{i}</li>)}</ul>
 <h2>How it connects</h2><p>{d?.connects}</p></div></div></section>
 <section className="section"><div className="wrap prose"><Eyebrow text="Full details"/><h2>Read more about {s.title.toLowerCase()}</h2>{d?.details.map(x=><p key={x}>{x}</p>)}<div className="cta-row"><Link className="btn" href="/contact">Send project details</Link></div></div></section>
 <section className="section soft"><div className="wrap"><div className="section-head"><Eyebrow text="Related services"/><h2>Often combined with</h2></div><div className="grid">{related.map(r=><article className="card" key={r.slug}><img src={r.img} alt={r.alt} loading="lazy"/><h3>{r.title}</h3><p>{r.text}</p><Link href={`/services/${r.slug}`}>Read more</Link></article>)}</div></div></section>
 <section className="section"><div className="wrap"><Eyebrow text="Process"/><h2>How we work together</h2>
 <div className="steps">{processSteps.map(([t,d])=><article className="step" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section></>}
