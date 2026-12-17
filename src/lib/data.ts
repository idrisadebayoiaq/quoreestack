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
  { slug:"starlights-visuals", title:"Starlights Visuals", category:"Creative studio",
    summary:"A cinematic studio site built to turn viewers into booked shoots, with clear services and a direct enquiry path.",
    body:"Starlights needed a presence as strong as the work itself. Large imagery carries the story, services are named plainly, and every section ends with one obvious next step: enquire. Built mobile-first so clients arriving from Instagram land on a page that loads fast and reads clearly.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("starlights-visuals"), clientType:"Client work" },
  { slug:"ak-plumbing-co", title:"AK Plumbing Co.", category:"Home services",
    summary:"Trust-first pages for a plumbing business: services, proof and a quote form that works from a phone on site.",
    body:"For a trade business, the website has one job: turn a worried homeowner into a quote request. Services and service areas are upfront, proof sits beside the form, and the enquiry flow asks only what is needed to respond with a price and a time.",
    stack:["Next.js","React","Tailwind","Forms + alerts"], images:g("ak-plumbing-co"), clientType:"Client work" },
  { slug:"lucenta", title:"Lucenta", category:"Product showcase",
    summary:"Product storytelling with large imagery and motion, built to hold attention until the enquiry.",
    body:"Lucenta is presented like a product launch: one idea per screen, imagery at full size, motion that guides the eye downward instead of distracting from it.",
    stack:["React","Motion","Tailwind"], images:g("lucenta"), clientType:"Self-initiated" },
  { slug:"s-a-thornton-building-services", title:"S. A. Thornton", category:"Building services",
    summary:"Building services presented with the seriousness the work deserves, and a simple route to request a quote.",
    body:"Building work is bought on trust. The site leads with finished work at full size, names each service clearly, and keeps the quote route short.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("s-a-thornton-building-services"), clientType:"Client work" },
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
  { slug:"websites", title:"Websites that take bookings", img:"/images/service-fullstack.png", tone:"cream",
    text:"Mobile-first business websites with booking and enquiry forms, clear services and one obvious next step on every page." },
  { slug:"landing-pages", title:"Landing pages that convert", img:"/images/service-mvp.png", tone:"wine",
    text:"One offer, one audience, one action. Fast pages for campaigns, launches and outreach traffic." },
  { slug:"shopify-email", title:"Shopify & email marketing", img:"/images/category-ecommerce.png", tone:"forest",
    text:"Store design and email flows that bring buyers back: welcome, abandoned cart and post-purchase sequences." },
  { slug:"automation-apis", title:"Automations & APIs", img:"/images/service-api.png", tone:"chocolate",
    text:"Forms that alert you instantly, payments, integrations and web apps that remove manual work." },
];

export const fallbackReviews: Review[] = [
  { quote:"Quoreeb turned our brand site into something clients actually stop and explore. The launch felt premium, and inquiry quality jumped immediately.",
    author:"Ogunwale Mumeen", role:"Founder", company:"Starlights Visuals", projectSlug:"starlights-visuals",
    image:"/images/projects/starlights-visuals-1.webp", projectTitle:"Starlights Visuals" },
  { quote:"We needed a website that builds trust fast. The result is clean, mobile-friendly, and our team finally has a site we are proud to send to customers.",
    author:"Fadilu Idris", role:"Founder", company:"AK Plumbing Co.", projectSlug:"ak-plumbing-co",
    image:"/images/projects/ak-plumbing-co-1.webp", projectTitle:"AK Plumbing Co." },
];

type Row = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" ? v : "");
const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

async function fetchTable(table: string): Promise<Row[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) return [];
  try {
    const supabase = createStaticClient();
    const { data } = await supabase.from(table as never).select("*").eq("status" as never, "published" as never).order("sort_order" as never, { ascending: true });
    return (data ?? []) as Row[];
  } catch { return []; }
}

/** Merge CMS projects over curated fallback by slug; curated fills gaps so
 *  count never drops below preview while CMS has fewer rows. */
export async function getProjects(): Promise<Project[]> {
  const rows = await fetchTable("projects");
  if (!rows.length) return curatedProjects;
  const bySlug = new Map(curatedProjects.map(p => [p.slug, p]));
  for (const r of rows) {
    const slug = s(r.slug); if (!slug) continue;
    const base = bySlug.get(slug);
    const gallery = arr(r.gallery_urls).map(u => u.replace("/images/projects/", "/images/projects/"));
    bySlug.set(slug, {
      slug, title: s(r.title) || base?.title || slug,
      category: s(r.client_type) || base?.category || "Project",
      summary: s(r.short_description) || base?.summary || "",
      body: s(r.long_description) || base?.body || s(r.short_description),
      stack: arr(r.tech_stack).length ? arr(r.tech_stack) : base?.stack ?? [],
      images: gallery.length ? gallery : (s(r.thumbnail_url) ? [s(r.thumbnail_url).replace("/images/projects/", "/images/projects/"), ...(base?.images ?? [])] : base?.images ?? []),
      clientType: s(r.client_type) || base?.clientType,
      year: r.year ? String(r.year) : base?.year,
    });
  }
  return [...bySlug.values()];
}

export async function getProject(slug: string) {
  return (await getProjects()).find(p => p.slug === slug) ?? null;
}

export async function getReviews(): Promise<Review[]> {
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
  ["How much does a website cost?","Entry sites start at $75, business sites at $180 and web apps at $350+. You can also tell me your budget and I will confirm exactly what I can deliver inside it before we start."],
  ["How long does it take?","A focused entry site is usually days, not weeks. Larger builds get a written timeline before deposit."],
  ["Do you work with businesses outside Nigeria?","Yes. Most outreach clients are in the UK, USA, Canada and Australia; everything is handled remotely with clear written updates."],
  ["Can you fix my existing site instead?","Yes. Send the link and I will name the specific leaks, then show a small mockup of the fix before quoting."],
  ["What do you need from me to start?","Your services, any photos or logo you have, and how customers should contact you. I handle the rest."],
];
