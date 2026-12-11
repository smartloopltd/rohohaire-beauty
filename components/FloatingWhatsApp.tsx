"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  return (
    <a
      href="https://wa.me/34689843642"
      target="_blank"
      rel="noreferrer"
      aria-label={`${t("floatingTooltip")} +34 689 84 36 42`}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/70 bg-champagne text-obsidian shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={23} strokeWidth={1.7} />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] w-max max-w-[250px] translate-x-1 rounded-sm border border-white/10 bg-charcoal px-3 py-2 text-[0.65rem] text-ivory opacity-0 shadow-xl transition-all group-hover:translate-x-0 group-hover:opacity-100">
        {t("floatingTooltip")}
      </span>
    </a>
  );
}
