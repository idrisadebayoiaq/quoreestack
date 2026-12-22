import Link from "next/link";
import { PageHero, BriefForm, Eyebrow } from "@/components/ui";
export const metadata={title:"Contact",description:"Send your project details to Quoreeb Adebayo at QuoreeStack."};
export default function Page(){return <>
<PageHero eyebrow="Contact" title="Tell me about your project" sub="Send the details once, clearly. I will reply with what I can build, what is included, and the next step."/>
<section className="section"><div className="wrap contact-grid">
<div>
<Eyebrow text="Before you send"/>
<h2>What helps me reply well</h2>
<p className="lead">The clearer the first message, the more useful my reply can be.</p>
<div className="contact-list">
<p><strong>Your business</strong><br/>What you sell, who it is for, and where customers find you now.</p>
<p><strong>What should happen</strong><br/>Should visitors enquire, book, buy, sign up, or log in?</p>
<p><strong>Current link</strong><br/>Share your website, store or social page if you have one.</p>
<p><strong>Email</strong><br/><a href="mailto:adebayoquoreeb@gmail.com">adebayoquoreeb@gmail.com</a></p>
<p><strong>Remote</strong><br/>Africa/Lagos timezone, written updates.</p>
<p><strong>Elsewhere</strong><br/><a href="https://github.com/idrisadebayoiaq" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.linkedin.com/in/idrisadebayoiaq/" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://www.instagram.com/idrisadebayoiaq" target="_blank" rel="noreferrer">Instagram</a></p>
</div>
<p className="micro">Prefer a shorter route? <Link href="/start">Use the project enquiry page</Link>.</p>
</div>
<div><BriefForm/></div>
</div></section>
</>}
