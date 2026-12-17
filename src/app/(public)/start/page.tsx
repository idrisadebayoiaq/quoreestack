import { PageHero, BriefForm } from "@/components/ui";
export const metadata={title:"Start a project"};
export default async function Page({searchParams}:{searchParams:Promise<{budget?:string;project?:string}>}){
 const sp=await searchParams; return <><PageHero eyebrow="Start a project" title="Tell me what you sell" sub="Service, budget, timeline. Mockup first, price after."/>
 <section className="section"><div className="wrap"><BriefForm initialBudget={sp.budget}/></div></section></>;}
