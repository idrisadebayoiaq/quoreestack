import Link from "next/link"; import { getProjects } from "@/lib/data"; import { PageHero } from "@/components/ui";
export const metadata={title:"Work"}; export const revalidate=300;
export default async function Page(){ const projects=await getProjects(); return <>
 <PageHero eyebrow="Selected work" title="Projects" sub="One by one, full size. Client work first, then own product and concepts, clearly labelled."/>
 <section className="section ink">{projects.map((p,i)=><article className="proj" key={p.slug}><Link href={`/projects/${p.slug}`}>
 {/* eslint-disable-next-line @next/next/no-img-element */}<img src={p.images[0]} alt={p.title} loading={i?"lazy":"eager"}/>
 <div className="proj-copy"><p className="micro">{String(i+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")} · {p.category}</p><h2>{p.title}</h2><p>{p.summary}</p></div></Link></article>)}</section></>;}
