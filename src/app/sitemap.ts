import type { MetadataRoute } from "next"; import { getProjects } from "@/lib/data";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const base=process.env.NEXT_PUBLIC_SITE_URL||"https://quoreestack.online";
 const paths=["","/projects","/services","/about","/reviews","/pricing","/start","/contact","/faq","/blog","/apps","/stack","/privacy","/terms"];
 const projects=await getProjects();
 return [...paths.map(p=>({url:base+p})),...projects.map(p=>({url:`${base}/projects/${p.slug}`}))];
}
