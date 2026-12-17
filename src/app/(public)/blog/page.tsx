import { PageHero } from "@/components/ui"; import { Section } from "@/components/sections";
export const metadata={title:"Blog"};
export default function Page(){ return <><PageHero eyebrow="Blog" title="Notes" sub="Posts load from the CMS. Nothing invented here."/><Section name="blog"/></>; }
