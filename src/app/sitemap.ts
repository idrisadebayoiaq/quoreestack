import type { MetadataRoute } from "next"; import { getProjects, services } from "@/lib/data";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const base=process.env.NEXT_PUBLIC_SITE_URL||"https://quoreestack.online";
 const paths=["","/projects","/services","/about","/start","/contact","/faq","/reviews","/reviews/write","/blog","/apps","/stack","/privacy","/terms"];
 const projects=await getProjects();
 return [...paths.map(p=>({url:base+p})),...projects.map(p=>({url:`${base}/projects/${p.slug}`})),...services.map(s=>({url:`${base}/services/${s.slug}`}))];
}
