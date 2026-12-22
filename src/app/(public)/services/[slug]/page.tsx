import Link from "next/link"; import { notFound } from "next/navigation";
import { services, processSteps } from "@/lib/data"; import { Eyebrow } from "@/components/ui";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const slug=(await params).slug;const s=services.find(x=>x.slug===slug);return{title:s?.title||"Service",description:s?.text}}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const slug=(await params).slug;const s=services.find(x=>x.slug===slug); if(!s)notFound();
 return <><section className="page-hero"><div className="wrap"><Eyebrow text="Service"/><h1>{s.title}</h1><p className="lead">{s.text}</p>
 <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href="/services">All services</Link></div></div></section>
 <section className="section"><div className="wrap grid2"><div>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={s.img} alt="" style={{width:"100%",borderRadius:16}}/></div>
 <div><h2>What is included</h2><ul>{s.includes.map(i=><li key={i}>{i}</li>)}</ul>
 <h2>How it connects</h2><p>This can stand alone or connect with your website, forms, Shopify, email, dashboard, API automation or mobile app, so enquiries and orders move without manual copying.</p></div></div></section>
 <section className="section soft"><div className="wrap"><Eyebrow text="Process"/><h2>How we work together</h2>
 <div className="steps">{processSteps.map(([t,d])=><article className="step" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section></>}
