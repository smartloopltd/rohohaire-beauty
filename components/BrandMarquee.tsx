"use client";

import { useLanguage } from "./LanguageProvider";

const brands = [
  "Kérastase",
  "shu uemura",
  "REDKEN",
  "Sweet Professional",
  "TECNA orgánicos",
];

export function BrandMarquee() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("partnersLabel")} className="bg-charcoal py-12">
      <div className="section-wrap">
        <div className="mb-8 flex items-center justify-center gap-5">
          <span className="h-px w-8 bg-champagne/45" />
          <p className="eyebrow text-center">{t("brandEyebrow")}</p>
          <span className="h-px w-8 bg-champagne/45" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-7 sm:gap-x-14 lg:justify-between">
          {brands.map((brand, index) => (
            <span
              key={brand}
              className={`text-center text-ivory/65 transition-colors hover:text-champagne ${index === 0 ? "font-serif text-2xl tracking-tight" : index === 1 ? "font-serif text-xl tracking-tight" : index === 2 ? "text-sm font-semibold tracking-[0.2em]" : index === 3 ? "font-serif text-lg italic" : "text-[0.68rem] font-semibold tracking-[0.16em]"}`}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
