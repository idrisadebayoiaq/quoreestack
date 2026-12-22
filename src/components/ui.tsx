"use client";
import Link from "next/link";
import { useState } from "react";
export function Header(){return <header className="site-header"><div className="wrap header-in">
<Link className="wordmark" href="/">Quoree<span>Stack</span></Link>
<nav aria-label="Main"><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></nav>
<Link className="btn" href="/start">Make an enquiry</Link></div></header>}
export function Footer(){return <footer className="site-footer"><div className="wrap">
<p className="wordmark">Quoree<span>Stack</span></p>
<p>Quoreeb Adebayo, full-stack developer. Remote, Africa/Lagos timezone.</p>
<p>Booking websites, landing pages, Shopify and email, dashboards, APIs, automation and mobile apps.</p>
<nav aria-label="Footer"><Link href="/services">Services</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/start">Make an enquiry</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
<p><a href="mailto:adebayoquoreeb@gmail.com">adebayoquoreeb@gmail.com</a></p></div></footer>}
export function Eyebrow({text}:{text:string}){return <p className="eyebrow">{text}</p>}
export function PageHero({eyebrow,title,sub}:{eyebrow:string;title:string;sub?:string}){return <section className="page-hero"><div className="wrap"><Eyebrow text={eyebrow}/><h1>{title}</h1>{sub?<p className="lead">{sub}</p>:null}</div></section>}
export function PinnedGallery({images,title}:{images:string[];title:string}){return <section className="section"><div className="wrap"><div className="gallery">{images.slice(0,4).map((src,i)=>(/* eslint-disable-next-line @next/next/no-img-element */<img key={src+i} src={src} alt={`${title} image ${i+1}`} loading={i?"lazy":"eager"}/>))}</div></div></section>}
export function BriefForm({initialService}:{initialService?:string;initialBudget?:string}){
 const [service,setService]=useState(initialService||"Business website");const [details,setDetails]=useState("");const [name,setName]=useState("");const [email,setEmail]=useState("");const [timeline,setTimeline]=useState("This month");const [status,setStatus]=useState<"idle"|"sending"|"sent"|"fallback">("idle");
 async function submit(e:React.FormEvent){e.preventDefault();if(status==="sending"||status==="sent")return;setStatus("sending");
  try{const {createClient}=await import("@/lib/supabase/client");const {error}=await createClient().from("contact_submissions").insert({name:name.trim(),email:email.trim(),subject:`Project enquiry, ${service}`,service_interest:service,message:`Timeline: ${timeline}\n\n${details}`});if(error)throw error;setStatus("sent");}
  catch{setStatus("fallback");const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\nTimeline: ${timeline}\n\n${details}`);location.href=`mailto:adebayoquoreeb@gmail.com?subject=${encodeURIComponent("Project enquiry, QuoreeStack")}&body=${body}`;}}
 if(status==="sent")return <div className="form" role="status"><h2>Enquiry received</h2><p>Thank you, {name.split(" ")[0]||"there"}. I will reply to {email} with what I can build and the next step.</p></div>;
 return <form className="form" onSubmit={submit}>
  <label>What do you need?<select value={service} onChange={e=>setService(e.target.value)}>{["Business website","Landing page","Website redesign or fixes","Shopify store","Email marketing","Dashboard or web app","API integration or automation","Mobile app","Not sure yet"].map(s=><option key={s}>{s}</option>)}</select></label>
  <label>Your name<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>
  <label>Email I should reply to<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@yourbusiness.com"/></label>
  <label>Timeline<select value={timeline} onChange={e=>setTimeline(e.target.value)}><option>As soon as possible</option><option>This month</option><option>Next month</option><option>Just planning</option></select></label>
  <label>Project details<textarea rows={6} required value={details} onChange={e=>setDetails(e.target.value)} placeholder="What do you sell? Who is it for? What should the website or system make happen? Share any current website link."/></label>
  <button className="btn" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending...":"Send enquiry"}</button>
  <p className="micro" role="status">{status==="fallback"?"Direct send did not go through, so I opened your email app with the enquiry filled in. Just press send there.":"Share your project details and I will reply with scope and next step."}</p></form>}
export function FaqList({items}:{items:string[][]}){const [open,setOpen]=useState(0);return <div className="acc">{items.map(([q,a],i)=><div className="acc-item" key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>{q}</button>{open===i?<p>{a}</p>:null}</div>)}</div>}
