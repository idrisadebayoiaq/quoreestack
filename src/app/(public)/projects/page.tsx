import Link from "next/link"; import { getProjects } from "@/lib/data"; import { PageHero } from "@/components/ui";
export const metadata={title:"Projects"}; export const revalidate=300;
export default async function Page(){const projects=await getProjects();return <>
<PageHero eyebrow="Projects" title="Projects" sub="Each project has its own detail page. Epic Transport is paid client work; AK Plumbing Co. and Starlights Visuals are real client projects; others are labelled personal, self-initiated, concept or in development."/>
<section className="section"><div className="wrap"><div className="grid">{projects.map(p=><article className="card project-card" key={p.slug}>
{/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0]} alt={p.title} loading="lazy"/>
<span className="tag">{p.clientType||p.category}</span><h3 style={{fontSize:24}}>{p.title}</h3><p>{p.summary}</p>
<div className="chips">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
<p className="card-links"><Link href={p.previewUrl||`/projects/${p.slug}#preview`}>{p.previewLabel||"View preview"}</Link><Link href={`/projects/${p.slug}`}>View project details</Link></p></article>)}</div></div></section></>}
