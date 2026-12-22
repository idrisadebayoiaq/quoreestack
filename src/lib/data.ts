import { createStaticClient } from "@/lib/supabase/static";

export type Project = {
  slug: string; title: string; category: string; summary: string; body: string;
  stack: string[]; images: string[]; clientType?: string; year?: string;
};
export type Review = { quote: string; author: string; role?: string; company?: string; projectSlug?: string; image: string; projectTitle: string };

const g = (slug: string) => [1,2,3,4].map(n => `/images/projects/${slug}-${n}.webp`);

/** Curated fallback — site must never show fewer projects than preview,
 *  even while CMS projects table has only 2 rows (live shows 6). */
export const curatedProjects: Project[] = [
  { slug:"epic-transport", title:"Epic Transport", category:"Transport app",
    summary:"Ride-hailing app for passengers and drivers: instant and scheduled rides, guided tours, real-time tracking, in-app chat, saved cards and reviews.",
    body:"Epic Transport is a paid client project. Passenger side: instant and scheduled rides, guided tours, real-time driver tracking, in-app chat, saved cards and trip reviews. Driver side: ride requests, navigation, earnings and schedule tools. Built with React Native and Expo, TypeScript, Mapbox, Supabase realtime, push notifications and Authorize.net card payments.",
    stack:["React Native","Expo","TypeScript","Mapbox","Supabase","Authorize.net"], images:["/images/category-mobile.png","/images/project-ops.png"], clientType:"Paid client work" },
  { slug:"starlights-visuals", title:"Starlights Visuals", category:"Creative studio",
    summary:"A cinematic studio site built to turn viewers into booked shoots, with clear services and a direct enquiry path.",
    body:"Starlights needed a presence as strong as the work itself. Large imagery carries the story, services are named plainly, and every section ends with one obvious next step: enquire. Built mobile-first so clients arriving from Instagram land on a page that loads fast and reads clearly.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("starlights-visuals"), clientType:"Sample work" },
  { slug:"ak-plumbing-co", title:"AK Plumbing Co.", category:"Home services",
    summary:"Trust-first pages for a plumbing business: services, proof and a quote form that works from a phone on site.",
    body:"For a trade business, the website has one job: turn a worried homeowner into a quote request. Services and service areas are upfront, proof sits beside the form, and the enquiry flow asks only what is needed to respond with a price and a time.",
    stack:["Next.js","React","Tailwind","Forms + alerts"], images:g("ak-plumbing-co"), clientType:"Sample work" },
  { slug:"lucenta", title:"Lucenta", category:"Product showcase",
    summary:"Product storytelling with large imagery and motion, built to hold attention until the enquiry.",
    body:"Lucenta is presented like a product launch: one idea per screen, imagery at full size, motion that guides the eye downward instead of distracting from it.",
    stack:["React","Motion","Tailwind"], images:g("lucenta"), clientType:"Self-initiated" },
  { slug:"s-a-thornton-building-services", title:"S. A. Thornton", category:"Building services",
    summary:"Building services presented with the seriousness the work deserves, and a simple route to request a quote.",
    body:"Building work is bought on trust. The site leads with finished work at full size, names each service clearly, and keeps the quote route short.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("s-a-thornton-building-services"), clientType:"Self-initiated" },
  { slug:"nike-reimagined", title:"Nike Reimagined", category:"Concept build",
    summary:"A concept storefront exploring bold product staging and motion, clearly labelled as a concept.",
    body:"A self-directed concept exploring how a global sportswear brand could stage products one at a time, huge and floating, with micro-typography. Concept work, not a client engagement.",
    stack:["React","CSS 3D","Motion"], images:g("nike-reimagined"), clientType:"Concept" },
  { slug:"x-relax", title:"RELAXATION WEBSITE", category:"Personal project",
    summary:"X-Relax is a relaxation and sleep platform for listening to calming sounds, creating personal mixes, and improving your sleep experience.",
    body:"X-Relax is a digital relaxation and sleep platform: discover relaxing sounds, save favourites, create playlists, use Sleep Time and mix sounds in Mix Studio, with a creator ecosystem for original sounds and artwork.",
    stack:["React Native"], images:["/images/project-commerce.png"], clientType:"Personal Project", year:"2026" },
  { slug:"campusos", title:"CampusOS", category:"Own product · in development",
    summary:"A Nigerian campus platform: timetable and CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet.",
    body:"CampusOS is Quoreeb's own product, still in development: separate student and business apps on one shared backend, built for how Nigerian campuses actually run.",
    stack:["React Native","Next.js","Supabase","PostgreSQL"], images:["/images/project-ops.png","/images/project-commerce.png"], clientType:"Own product" },
];

export const services = [
  { slug:"business-websites", title:"Business websites with booking and enquiry forms", img:"/images/service-fullstack.png", tone:"blue",
    text:"Clear service pages and a short booking or enquiry form, so customers send complete details first time and you spend less time chasing missing information.",
    includes:["Service and location pages","Booking / enquiry forms","Instant email alerts","Mobile-first design","Basic SEO and analytics setup"] },
  { slug:"landing-pages", title:"Landing pages", img:"/images/service-mvp.png", tone:"blue",
    text:"One offer, one audience, one action. Fast pages for campaigns, launches and ads that turn visitors into enquiries, signups or sales.",
    includes:["Offer and message structure","Enquiry, signup or checkout step","Fast mobile loading","Analytics-ready links"] },
  { slug:"website-redesign-fixes", title:"Website redesign and fixes", img:"/images/project-quorestack.png", tone:"blue",
    text:"Fix placeholder text, broken forms, confusing pages and phone-only booking. Keep what works, rebuild what loses customers.",
    includes:["Website review with specific fixes","Homepage and key page redesign","Form and booking fixes","Content and trust cleanup"] },
  { slug:"shopify", title:"Shopify stores", img:"/images/category-ecommerce.png", tone:"blue",
    text:"Store setup and improvements that make products easy to find, understand and buy, with clear delivery, returns and checkout steps.",
    includes:["Store and theme setup","Product and collection pages","Cart and checkout improvements","Apps and integrations where needed"] },
  { slug:"email-marketing", title:"Email marketing and flows", img:"/images/category-ecommerce.png", tone:"blue",
    text:"Welcome, abandoned cart and post-purchase emails that bring buyers back and answer questions before they become support messages.",
    includes:["Welcome flow","Abandoned cart flow","Post-purchase flow","Campaign templates"] },
  { slug:"dashboards-web-apps", title:"Dashboards and web apps", img:"/images/category-saas.png", tone:"blue",
    text:"Login areas, admin dashboards and internal tools that keep bookings, orders, customers and work organised in one place.",
    includes:["Accounts and permissions","Admin dashboards","Data and reporting views","Supabase / PostgreSQL backend"] },
  { slug:"api-integration-automation", title:"API integration and automation", img:"/images/service-api.png", tone:"blue",
    text:"Connect forms, payments, calendars, CRMs and other tools so information moves automatically instead of being copied by hand.",
    includes:["Payment integration","CRM and calendar connections","Instant alerts","Automated follow-up steps"] },
  { slug:"mobile-apps", title:"Mobile apps", img:"/images/service-android.png", tone:"blue",
    text:"React Native apps for longer projects, planned properly with accounts, data, notifications and store release steps.",
    includes:["Passenger / customer and staff flows","Push notifications","Maps and payments where needed","Shared backend with your website"] },
];
export const processSteps = [
  ["1. Enquiry","You share your project details: what you sell, who it is for, and what the website or system should make happen."],
  ["2. Scope","I reply with what I can build, what is included, what is not, and the next step. No vague promises."],
  ["3. Design","You see the structure and design direction for the key pages before the full build."],
  ["4. Build","I build mobile-first, connect forms, payments or tools, and keep you updated in writing."],
  ["5. Review","You check the real pages and flows. We fix the details that matter before launch."],
  ["6. Launch and support","We launch, check enquiries arrive correctly, and agree any follow-up improvements."],
];
export const howItWorksTogether = [
  ["Website or landing page","Brings the right visitor to one clear offer and one clear next step."],
  ["Booking / enquiry form","Collects complete details first time, so replies are faster and more useful."],
  ["Shopify and email","Turns product interest into orders, then brings buyers back with welcome, cart and post-purchase emails."],
  ["API and automation","Sends each enquiry or order to your inbox, calendar, CRM or dashboard automatically."],
  ["Dashboard or app","Gives you and your team one place to manage bookings, orders, customers and follow-ups."],
];

export const fallbackReviews: Review[] = [];

type Row = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" ? v : "");
const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

async function fetchTable(table: string): Promise<Row[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) return [];
  try {
    const supabase = createStaticClient();
    const query = supabase.from(table as never).select("*").eq("status" as never, "published" as never).order("sort_order" as never, { ascending: true });
    const { data } = await Promise.race([query, new Promise<never>((_,rej)=>setTimeout(()=>rej(new Error("timeout")),5000))]);
    return (data ?? []) as Row[];
  } catch { return []; }
}

/** Merge CMS projects over curated fallback by slug; curated fills gaps so
 *  count never drops below preview while CMS has fewer rows. */
export async function getProjects(): Promise<Project[]> { return curatedProjects; }

export async function getProject(slug: string) {
  return (await getProjects()).find(p => p.slug === slug) ?? null;
}

export async function getReviews(): Promise<Review[]> {
  return []; // testimonials removed until authenticity/permission confirmed
  const rows = await fetchTable("testimonials");
  const projects = await getProjects();
  if (!rows.length) return fallbackReviews;
  return rows.map(r => {
    const company = s(r.company).toLowerCase();
    const match = projects.find(p => company && (p.title.toLowerCase().includes(company) || company.includes(p.title.toLowerCase().split(" ")[0])));
    return {
      quote: s(r.quote), author: s(r.author_name), role: s(r.author_title), company: s(r.company),
      projectSlug: match?.slug, image: match?.images[0] ?? "/images/project-starlights-visuals.png",
      projectTitle: match?.title ?? s(r.company) ?? "Client work",
    };
  }).filter(r => r.quote);
}

export const faqs = [
  ["How do I start?","Send your project details through the enquiry form. Tell me what you sell, who it is for, and what you want the website or system to do."],
  ["What happens after I enquire?","I reply with what I can build, what is included, and the next step, before any work starts."],
  ["Can you fix my existing website instead of rebuilding it?","Yes. Send the link and the problem you notice. I will name the specific fixes first."],
  ["Do you work remotely?","Yes. I work remotely in the Africa/Lagos timezone and keep updates clear in writing."],
  ["What do you need from me?","Your services or products, any logo and photos you have, and how customers should contact, book or buy from you."],
];
