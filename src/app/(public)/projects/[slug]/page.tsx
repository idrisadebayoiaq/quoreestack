import Link from "next/link"; import { notFound } from "next/navigation";
import { getProject, getProjects, getReviews } from "@/lib/data";
import { Eyebrow, PinnedGallery } from "@/components/ui";
import { ScrollStory } from "@/components/scroll-story";
export const revalidate=300;
export async function generateStaticParams(){ return (await getProjects()).map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){ const p=await getProject((await params).slug); return {title:p?.title||"Project",description:p?.summary}; }
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const project=await getProject(slug); if(!project) notFound();
 const all=await getProjects(); const next=all[(all.findIndex(p=>p.slug===slug)+1)%all.length];
 const review=(await getReviews()).find(r=>r.projectSlug===slug);
 return <>
  <ScrollStory portrait={project.images[0]} project={project.images[1] || project.images[0]} projectTitle={project.title} />
  <section className="page-hero"><div className="wrap"><Eyebrow text={project.category}/><h1 data-anim="lightning">{project.title}</h1><p className="reveal">{project.summary}</p>
  <p className="micro">{project.clientType||""}{project.year?` · ${project.year}`:""} · {project.stack.join(" · ")}</p></div></section>
  <PinnedGallery images={project.images} title={project.title}/>
  <section className="section"><div className="wrap prose"><Eyebrow text="The project"/><h2 data-anim="slide">What was built</h2><p className="reveal">{project.body}</p>
  <div className="chips">{project.stack.map(s=><span key={s}>{s}</span>)}</div></div></section>
  {review?.quote?<section className="reviews section"><div className="wrap"><Eyebrow text="Client voice"/><h2 data-anim="lightning">What they said</h2>
   <article className="rev reveal">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={project.images[0]} alt={project.title} loading="lazy"/>
   <div className="rev-body"><blockquote>“{review.quote}”</blockquote><p>{review.author}{review.company?` · ${review.company}`:""}</p></div></article></div></section>:null}
  <section className="contact"><div className="wrap"><Eyebrow text="Next project"/><h2 data-anim="slide">{next.title}</h2>
  <Link className="pill solid" href={`/projects/${next.slug}`}>View next project</Link>{" "}
  <Link className="pill" href={`/start?project=${slug}`}>Start a similar project</Link></div></section>
 </>;}
