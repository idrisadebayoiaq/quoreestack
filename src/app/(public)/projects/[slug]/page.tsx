import Link from "next/link"; import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/data"; import { Eyebrow, PinnedGallery } from "@/components/ui";
export const revalidate=300;
export async function generateStaticParams(){return (await getProjects()).map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=await getProject((await params).slug);return{title:p?.title||"Project",description:p?.summary}}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const project=await getProject(slug); if(!project)notFound();
 const all=await getProjects(); const next=all[(all.findIndex(p=>p.slug===slug)+1)%all.length];
 return <><section className="page-hero"><div className="wrap"><Eyebrow text={project.category}/><h1>{project.title}</h1>
 <p className="lead">{project.summary}</p><span className="tag">{project.clientType||project.category}</span>
 <div className="chips">{project.stack.map(s=><span key={s}>{s}</span>)}</div><div className="cta-row"><a className="btn" href="#preview">View preview</a><Link className="btn secondary" href="/projects">All projects</Link></div></div></section>
 <div id="preview"><PinnedGallery images={project.images.slice(0,4)} title={project.title}/></div>
 <section className="section"><div className="wrap prose"><Eyebrow text="Project details"/><h2>What was built</h2><p>{project.body}</p>
 <h2>Want something like this?</h2><p>Send your project details and I will reply with scope and next step.</p>
 <div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link><Link className="btn secondary" href={`/projects/${next.slug}`}>Next project: {next.title}</Link></div>
 </div></section></>}
