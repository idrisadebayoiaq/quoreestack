import Link from "next/link";import {notFound} from "next/navigation";import {getProject,getProjects} from "@/lib/data";import {Eyebrow,PinnedGallery} from "@/components/ui";
export async function generateStaticParams(){return[{slug:"epic-transport"},{slug:"campusos"}]}
export default async function Page({params}:{params:Promise<{slug:string}>}){const slug=(await params).slug;const p=await getProject(slug);if(!p)notFound();
return <><section className="page-hero"><div className="wrap"><Eyebrow text={p.category}/><h1>{p.title}</h1><p className="lead">{p.summary}</p><span className="tag">{p.clientType}</span></div></section>
<PinnedGallery images={p.images} title={p.title}/><section className="section"><div className="wrap prose"><h2>Details</h2><p>{p.body}</p><div className="cta-row"><Link className="btn" href="/start">Make an enquiry</Link></div></div></section></>}
