import {PageHero,BriefForm} from "@/components/ui";export const metadata={title:"Make an enquiry"};
export default function Page(){return <><PageHero eyebrow="Make an enquiry" title="Tell me about your project" sub="Share your project details. I will reply with what I can build, what is included, and the next step."/>
<section className="section"><div className="wrap"><BriefForm/></div></section></>}
