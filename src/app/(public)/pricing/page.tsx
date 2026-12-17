import { PageHero } from "@/components/ui"; import { Section } from "@/components/sections";
export const metadata={title:"Pricing"};
export default function Page(){ return <><PageHero eyebrow="Pricing" title="Start small, grow" sub="Entry $75, business site $180, web app $350+. Or tell me your budget."/><Section name="pricing"/></>; }
