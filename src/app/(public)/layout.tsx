import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PremiumEffects } from "@/components/animations/PremiumEffects";
import { getContactChannels } from "@/lib/data/content";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { whatsapp } = await getContactChannels();

  return (
    <div className="theme-atelier relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only z-[60] bg-[var(--neon-cyan)] px-4 py-3 font-semibold text-[var(--on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <div id="main-content" tabIndex={-1} className="relative flex flex-1 flex-col outline-none">
        {children}
      </div>
      <Footer />
      <PremiumEffects />
      <WhatsAppButton href={whatsapp} />
    </div>
  );
}
