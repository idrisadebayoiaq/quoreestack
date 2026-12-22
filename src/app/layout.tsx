import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/ui";
const sans = Inter({ subsets:["latin"], variable:"--font-sans", display:"swap" });
const display = Sora({ subsets:["latin"], variable:"--font-display", display:"swap" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://quoreestack.online"),
  title: { default:"Quoreeb Adebayo, QuoreeStack", template:"%s, QuoreeStack" },
  description:"Full-stack developer building booking websites, landing pages, Shopify and email flows, dashboards, APIs, automation and mobile apps. Remote, Africa/Lagos timezone.",
  openGraph:{ title:"Quoreeb Adebayo, QuoreeStack", type:"website", images:["/images/quoreeb-adebayo.png"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${sans.variable} ${display.variable}`}><body><Header/><main>{children}</main><Footer/></body></html>;
}
