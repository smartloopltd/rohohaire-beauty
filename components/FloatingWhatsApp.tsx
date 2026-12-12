"use client";

import { SiWhatsapp } from "react-icons/si";
import { useLanguage } from "./LanguageProvider";

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  return (
    <a
      href="https://wa.me/34689843642"
      target="_blank"
      rel="noreferrer"
      aria-label={`${t("floatingTooltip")} +34 689 84 36 42`}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#fff] shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-7 sm:right-7"
    >
      <SiWhatsapp size={28} aria-hidden="true" />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] w-max max-w-[250px] translate-x-1 rounded-sm border border-white/10 bg-charcoal px-3 py-2 text-[0.65rem] text-ivory opacity-0 shadow-xl transition-all group-hover:translate-x-0 group-hover:opacity-100">
        {t("floatingTooltip")}
      </span>
    </a>
  );
}
