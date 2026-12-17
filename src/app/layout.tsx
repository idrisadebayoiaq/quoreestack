import type { Metadata } from "next";
import { Playfair_Display, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header, Footer, AnimInit } from "@/components/ui";

const serif = Playfair_Display({ subsets:["latin"], weight:["500","700","900"], style:["normal","italic"], variable:"--font-serif", display:"swap" });
const sans = Inter({ subsets:["latin"], variable:"--font-sans", display:"swap" });
const mono = IBM_Plex_Mono({ subsets:["latin"], weight:["400","500"], variable:"--font-mono", display:"swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://quoreestack.online"),
  title: { default:"Quoreeb Adebayo — QuoreeStack", template:"%s — QuoreeStack" },
  description:"Quoreeb Adebayo, full-stack developer in Osogbo, Nigeria. Websites, landing pages, booking and enquiry forms, automations, APIs and web apps for small businesses.",
  openGraph:{ title:"Quoreeb Adebayo — QuoreeStack", type:"website", images:["/images/quoreeb-cutout.png"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}><body>
    <Header/><main>{children}</main><Footer/><AnimInit/>
  </body></html>;
}
