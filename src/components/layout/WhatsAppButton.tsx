"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

const HIDDEN_ON = ["/messages", "/start", "/contact"];

export function WhatsAppButton({ href }: { href: string | null }) {
  const pathname = usePathname();
  if (!href || HIDDEN_ON.some((path) => pathname.startsWith(path))) return null;

  return (
    <a
      href={`${href}?text=${encodeURIComponent("Hi Quoreeb, I found you on QuoreeStack and I'd like to talk about a project.")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(20,19,17,0.5)] transition hover:-translate-y-0.5 hover:bg-[#19663f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1f7a4d] active:scale-95 motion-reduce:transform-none md:bottom-6 md:right-6"
    >
      <MessageCircle className="size-4" aria-hidden />
      WhatsApp
      <span className="sr-only">(opens in new tab)</span>
    </a>
  );
}
