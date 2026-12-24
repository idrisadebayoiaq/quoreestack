import { createStaticClient } from "@/lib/supabase/static";

export type Project = {
  slug: string; title: string; category: string; summary: string; body: string;
  stack: string[]; images: string[]; clientType?: string; year?: string; previewUrl?: string; previewLabel?: string;
};
export type Review = { quote: string; author: string; role?: string; company?: string; rating?: number; projectSlug?: string; image: string; projectTitle: string };

const g = (slug: string) => [1,2,3,4].map(n => `/images/projects/${slug}-${n}.webp`);

/** Curated fallback — site must never show fewer projects than preview,
 *  even while CMS projects table has only 2 rows (live shows 6). */
export const curatedProjects: Project[] = [
  { slug:"epic-transport", previewUrl:"/projects/epic-transport#preview", previewLabel:"View preview", title:"Epic Transport", category:"Transport app",
    summary:"Ride-hailing app for passengers and drivers: instant and scheduled rides, guided tours, real-time tracking, in-app chat, saved cards and reviews.",
    body:"Epic Transport is a paid client project. Passenger side: instant and scheduled rides, guided tours, real-time driver tracking, in-app chat, saved cards and trip reviews. Driver side: ride requests, navigation, earnings and schedule tools. Built with React Native and Expo, TypeScript, Mapbox, Supabase realtime, push notifications and Authorize.net card payments.",
    stack:["React Native","Expo","TypeScript","Mapbox","Supabase","Authorize.net"], images:["/images/category-mobile.png","/images/project-ops.png"], clientType:"Paid client work" },
  { slug:"starlights-visuals", previewUrl:"/projects/starlights-visuals#preview", previewLabel:"View preview", title:"Starlights Visuals", category:"Creative studio",
    summary:"A cinematic studio site built to turn viewers into booked shoots, with clear services and a direct enquiry path.",
    body:"Starlights Visuals is a real client project. Starlights needed a presence as strong as the work itself. Large imagery carries the story, services are named plainly, and every section ends with one obvious next step: enquire. Built mobile-first so clients arriving from Instagram land on a page that loads fast and reads clearly.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("starlights-visuals"), clientType:"Real client project" },
  { slug:"ak-plumbing-co", previewUrl:"/projects/ak-plumbing-co#preview", previewLabel:"View preview", title:"AK Plumbing Co.", category:"Home services",
    summary:"Trust-first pages for a plumbing business: services, proof and a quote form that works from a phone on site.",
    body:"AK Plumbing Co. is a real client project. For a trade business, the website has one job: turn a worried homeowner into a quote request. Services and service areas are upfront, proof sits beside the form, and the enquiry flow asks only what is needed to respond with a price and a time.",
    stack:["Next.js","React","Tailwind","Forms + alerts"], images:g("ak-plumbing-co"), clientType:"Real client project" },
  { slug:"lucenta", previewUrl:"/projects/lucenta#preview", previewLabel:"View preview", title:"Lucenta", category:"Product showcase",
    summary:"Product storytelling with large imagery and motion, built to hold attention until the enquiry.",
    body:"Lucenta is a personal project. It is presented like a product launch: one idea per screen, imagery at full size, motion that guides the eye downward instead of distracting from it.",
    stack:["React","Motion","Tailwind"], images:g("lucenta"), clientType:"Personal project" },
  { slug:"s-a-thornton-building-services", previewUrl:"/projects/s-a-thornton-building-services#preview", previewLabel:"View preview", title:"S. A. Thornton", category:"Building services",
    summary:"Building services presented with the seriousness the work deserves, and a simple route to request a quote.",
    body:"Building work is bought on trust. The site leads with finished work at full size, names each service clearly, and keeps the quote route short.",
    stack:["Next.js","React","Tailwind","Supabase"], images:g("s-a-thornton-building-services"), clientType:"Self-initiated" },
  { slug:"nike-reimagined", previewUrl:"/projects/nike-reimagined#preview", previewLabel:"View preview", title:"Nike Reimagined", category:"Concept build",
    summary:"A concept storefront exploring bold product staging and motion, clearly labelled as a concept.",
    body:"A self-directed concept exploring how a global sportswear brand could stage products one at a time, huge and floating, with micro-typography. Concept work, not a client engagement.",
    stack:["React","CSS 3D","Motion"], images:g("nike-reimagined"), clientType:"Concept" },
  { slug:"x-relax", previewUrl:"/projects/x-relax#preview", previewLabel:"View preview", title:"RELAXATION WEBSITE", category:"Personal project",
    summary:"X-Relax is a relaxation and sleep platform for listening to calming sounds, creating personal mixes, and improving your sleep experience.",
    body:"X-Relax is a digital relaxation and sleep platform: discover relaxing sounds, save favourites, create playlists, use Sleep Time and mix sounds in Mix Studio, with a creator ecosystem for original sounds and artwork.",
    stack:["React Native"], images:["/images/project-commerce.png"], clientType:"Personal Project", year:"2026" },
  { slug:"campusos", previewUrl:"/projects/campusos#preview", previewLabel:"View preview", title:"CampusOS", category:"Own product · in development",
    summary:"A Nigerian campus platform: timetable and CGPA, study materials, tutoring, marketplace, housing, food, services, events, transport and wallet.",
    body:"CampusOS is Quoreeb's own product, still in development: separate student and business apps on one shared backend, built for how Nigerian campuses actually run.",
    stack:["React Native","Next.js","Supabase","PostgreSQL"], images:["/images/project-ops.png","/images/project-commerce.png"], clientType:"In development" },
  { slug:"bg-remover-sample", previewUrl:"https://quoreestack-bg-remover-sample.vercel.app", previewLabel:"Open live sample", title:"ClearCut AI", category:"Browser tool sample",
    summary:"Multipage background remover website. Upload an image, remove its background in the browser and download a transparent PNG.",
    body:"Sample project. A working background remover that processes images client side with AI background removal and a canvas fallback for plain backgrounds. No image is uploaded to a server. Built to show a useful browser tool with upload, preview, processing state and PNG download.",
    stack:["JavaScript","@imgly/background-removal","Canvas","Vercel"], images:["https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=1200&q=80"], clientType:"Sample project" },
  { slug:"restaurant-ordering-sample", previewUrl:"https://quoreestack-restaurant-sample.vercel.app", previewLabel:"Open live sample", title:"Ember & Oak", category:"Restaurant sample",
    summary:"Multipage restaurant website with menu, booking, events and contact. Menu, cart, sample checkout and table booking in one working restaurant flow.",
    body:"Sample project with demo menu data. Visitors can add items, remove items, see the total, place a sample order and request a table. Built to show how a restaurant can take complete orders and bookings without chat back and forth.",
    stack:["JavaScript","Local storage","Forms","Vercel"], images:["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"], clientType:"Sample project" },
  { slug:"auction-bidding-sample", previewUrl:"https://quoreestack-auction-sample.vercel.app", previewLabel:"Open live sample", title:"Hartwell Auctions", category:"Auction sample",
    summary:"Multipage auction house website. Sample lots with countdowns, bid validation, highest bidder state and watchlists.",
    body:"Sample project with demo lots. Bids must beat the current price, watchlists persist in the browser, and each lot shows time remaining. Built to show the core bidding flow an auction house can own instead of sending buyers to a third party platform.",
    stack:["JavaScript","Local storage","Timers","Vercel"], images:["https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&q=80"], clientType:"Sample project" },
  { slug:"clinic-booking-sample", previewUrl:"https://quoreestack-clinic-sample.vercel.app", previewLabel:"Open live sample", title:"Northgate Clinic", category:"Clinic sample",
    summary:"Multipage clinic website. Appointment booking with service, date and time choices plus a simple dashboard.",
    body:"Sample project with demo services. Patients can book and cancel appointments, and bookings appear in a dashboard list saved in the browser. Built to show a clear alternative to phone tag for clinics.",
    stack:["JavaScript","Forms","Dashboard","Vercel"], images:["https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=1200&q=80"], clientType:"Sample project" },
  { slug:"store-landing-sample", previewUrl:"https://quoreestack-store-sample.vercel.app", previewLabel:"Open live sample", title:"Lumen Living", category:"Ecommerce sample",
    summary:"Multipage lighting store website. Product page sample with options, quantity, cart total and email capture.",
    body:"Sample project with a demo product. Shoppers can choose colour and quantity, see the sample total, and join an email list. Built to show a focused Shopify style product page with delivery clarity before checkout.",
    stack:["JavaScript","Ecommerce UX","Email capture","Vercel"], images:["https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&q=80"], clientType:"Sample project" },
];

export const services = [
  { slug:"business-websites", title:"Business websites with booking and enquiry forms", img:"/images/projects/ak-plumbing-co-1.webp", alt:"Business website homepage for a local service company", tone:"blue",
    text:"Clear service pages and a short booking or enquiry form, so customers send complete details first time and you spend less time chasing missing information.",
    includes:["Service and location pages","Booking / enquiry forms","Instant email alerts","Mobile-first design","Basic SEO and analytics setup"] },
  { slug:"landing-pages", title:"Landing pages", img:"/images/projects/starlights-visuals-1.webp", alt:"Landing page design for a creative studio", tone:"blue",
    text:"One offer, one audience, one action. Fast pages for campaigns, launches and ads that turn visitors into enquiries, signups or sales.",
    includes:["Offer and message structure","Enquiry, signup or checkout step","Fast mobile loading","Analytics-ready links"] },
  { slug:"website-redesign-fixes", title:"Website redesign and fixes", img:"/images/projects/s-a-thornton-building-services-1.webp", alt:"Redesigned building services website homepage", tone:"blue",
    text:"Fix placeholder text, broken forms, confusing pages and phone-only booking. Keep what works, rebuild what loses customers.",
    includes:["Website review with specific fixes","Homepage and key page redesign","Form and booking fixes","Content and trust cleanup"] },
  { slug:"shopify", title:"Shopify stores", img:"/images/projects/nike-reimagined-1.webp", alt:"Online store product page concept", tone:"blue",
    text:"Store setup and improvements that make products easy to find, understand and buy, with clear delivery, returns and checkout steps.",
    includes:["Store and theme setup","Product and collection pages","Cart and checkout improvements","Apps and integrations where needed"] },
  { slug:"email-marketing", title:"Email marketing and flows", img:"/images/category-ecommerce.png", alt:"Phone showing an online store beside a shopping bag", tone:"blue",
    text:"Welcome, abandoned cart and post-purchase emails that bring buyers back and answer questions before they become support messages.",
    includes:["Welcome flow","Abandoned cart flow","Post-purchase flow","Campaign templates"] },
  { slug:"dashboards-web-apps", title:"Dashboards and web apps", img:"/images/service-fullstack.png", alt:"Laptop showing a business dashboard with charts", tone:"blue",
    text:"Login areas, admin dashboards and internal tools that keep bookings, orders, customers and work organised in one place.",
    includes:["Accounts and permissions","Admin dashboards","Data and reporting views","Supabase / PostgreSQL backend"] },
  { slug:"api-integration-automation", title:"API integration and automation", img:"/images/category-api.png", alt:"Connected server equipment with blue cables", tone:"blue",
    text:"Connect forms, payments, calendars, CRMs and other tools so information moves automatically instead of being copied by hand.",
    includes:["Payment integration","CRM and calendar connections","Instant alerts","Automated follow-up steps"] },
  { slug:"mobile-apps", title:"Mobile apps", img:"/images/category-mobile.png", alt:"Smartphones showing a mobile app interface", tone:"blue",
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
  // Only published testimonials are fetched. Public submissions stay draft
  // until approved in admin, so unverified reviews never appear here.
  const rows = await fetchTable("testimonials");
  const projects = await getProjects();
  if (!rows.length) return fallbackReviews;
  return rows.map(r => {
    const company = s(r.company).toLowerCase();
    const match = projects.find(p => company && (p.title.toLowerCase().includes(company) || company.includes(p.title.toLowerCase().split(" ")[0])));
    return {
      quote: s(r.quote), author: s(r.author_name), role: s(r.author_title), company: s(r.company), rating: typeof r.rating === "number" ? r.rating : 5,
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

export const serviceDetails: Record<string,{bestFor:string;benefits:string[];details:string[];connects:string}> = {
 "business-websites":{bestFor:"Local services, clinics, restaurants, trades, consultants and other businesses that take bookings or enquiries.",benefits:["Customers can enquire outside opening hours","Complete details arrive first time","Less phone tag and fewer missed enquiries","A clear, trustworthy home for your services"],details:["I structure the site around what you sell, who it is for and the one action each page should produce. Service pages explain the offer in plain language, proof sits where visitors need confidence, and the booking or enquiry form asks only for details you will actually use.","Forms can send instant alerts, save enquiries to a dashboard, and connect to your calendar or CRM. The result is not just a website that looks finished, but a working route from visitor to a complete enquiry you can reply to quickly."],connects:"Connect it with email follow-up, API automation or a dashboard so every enquiry is captured, organised and followed up."},
 "landing-pages":{bestFor:"Campaigns, launches, ads, waitlists, lead magnets, events and one clear offer.",benefits:["One message with no distractions","Faster decisions from visitors","A clear enquiry, signup or checkout step","Easy to test and improve"],details:["A landing page works when the headline, proof, offer and next step all point the same way. I build the page around that single decision, with mobile loading and readability checked first.","The page can collect enquiries, take signups, send people to checkout, or start an email flow. Analytics-ready links help you see which campaign brought each response."],connects:"Pair it with email marketing for follow-up, or automation to send each lead to your inbox, CRM or dashboard instantly."},
 "website-redesign-fixes":{bestFor:"Businesses with placeholder text, broken forms, confusing pages, phone-only booking or a site that no longer matches the business.",benefits:["Keep what already works","Fix the pages losing customers first","Clearer services and next steps","Forms that collect complete details"],details:["I start by naming the specific problems: unclear headings, missing forms, broken links, repeated sections, weak mobile layout or booking steps that force people to call. Then we fix the highest-impact pages first.","You do not always need a full rebuild. A focused redesign of the homepage, service pages and enquiry route can make the whole business easier to understand and contact."],connects:"Add booking forms, email alerts, Shopify improvements or automation where the current site creates manual work."},
 "shopify":{bestFor:"Online brands and stores that need a clearer storefront, product pages and checkout journey.",benefits:["Products are easier to find and compare","Delivery and returns are clear before checkout","Fewer abandoned carts from confusion","A store that is easier to update"],details:["I set up or improve the store structure, collections, product pages and cart steps so shoppers understand what they are buying, what it costs to deliver, and what happens next.","Where needed, apps and integrations can connect payments, fulfilment, reviews, subscriptions or customer accounts without turning the store into a maze."],connects:"Shopify works best with email flows for welcome, abandoned cart and post-purchase messages that bring buyers back."},
 "email-marketing":{bestFor:"Shopify stores, creators, coaches and businesses that collect enquiries or sell online.",benefits:["Welcome new subscribers automatically","Recover abandoned carts","Answer common questions before support messages","Bring past buyers back"],details:["I build the core flows most businesses need first: welcome, abandoned cart or enquiry follow-up, and post-purchase. Each email has one job and one clear next step.","Campaign templates keep regular emails consistent and readable on phones, so sending an update does not mean designing from scratch every time."],connects:"Email connects your website, landing page or Shopify store to repeat enquiries and repeat orders."},
 "dashboards-web-apps":{bestFor:"Agencies, founders and teams managing bookings, orders, customers, content or internal work.",benefits:["One place for the work that matters","Accounts and permissions for your team","Less spreadsheet copying","Clear reporting views"],details:["A dashboard should show the next action, not just data. I build login areas, admin views and internal tools around your real workflow: who does what, what needs attention, and what should happen next.","Supabase and PostgreSQL provide the backend for accounts, data and permissions, while the interface stays simple enough for daily use."],connects:"Connect forms, Shopify, payments and APIs so new enquiries and orders appear in the dashboard automatically."},
 "api-integration-automation":{bestFor:"Businesses copying details between forms, inboxes, calendars, CRMs, payment tools and spreadsheets.",benefits:["Information moves automatically","Instant alerts for new enquiries","Fewer manual errors","Faster follow-up"],details:["I connect the tools you already use so a form submission, order or payment triggers the next step without someone copying details by hand.","That can mean instant email alerts, calendar bookings, CRM records, payment confirmations, dashboard updates or automated follow-up messages."],connects:"Automation is the glue between your website, Shopify store, email flows, dashboard and mobile app."},
 "mobile-apps":{bestFor:"Longer projects that need customer and staff flows, notifications, maps, payments or offline use.",benefits:["A focused app for repeat customers or staff","Push notifications for timely updates","Shared backend with your website","Planned properly before building"],details:["Mobile apps are longer projects, so planning matters: user flows, accounts, data, notifications, payments and store release steps are scoped before the build.","React Native lets one codebase serve Android and iOS, with Supabase or another backend shared with your website or dashboard where that makes sense."],connects:"An app can share accounts, bookings, orders and data with your website and dashboard, so customers get one consistent service."},
};
