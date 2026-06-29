"use client";

import { MessageCircle } from "lucide-react";
import { brand } from "@/lib/data";

/** Floating concierge / WhatsApp button, bottom-right. */
export default function WhatsAppButton() {
  return (
    <a
      href={brand.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message the Aurum concierge on WhatsApp"
      data-cursor="hover"
      className="group fixed bottom-6 right-6 z-[90] flex items-center gap-3 rounded-full border border-gold/40 bg-ink-800/80 py-3 pl-3 pr-5 backdrop-blur-xl transition-all duration-500 hover:border-gold hover:shadow-[0_0_40px_-6px_rgba(212,175,55,0.55)]"
    >
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-light to-gold-dark text-ink">
        <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
      </span>
      <span className="font-jakarta text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors group-hover:text-white">
        Concierge
      </span>
    </a>
  );
}
