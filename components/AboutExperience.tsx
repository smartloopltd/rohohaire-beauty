"use client";

import { Coffee, Heart, Languages, Accessibility } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function AboutExperience() {
  const { t } = useLanguage();
  const badges = [
    { icon: Languages, label: t("badgeLanguages") },
    { icon: Heart, label: t("badgeLgbtq") },
    { icon: Accessibility, label: t("badgeAccess") },
    { icon: Coffee, label: t("badgeWelcome") },
  ];

  return (
    <section id="salon" className="bg-[#12110f] py-24 sm:py-32">
      <div className="section-wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="editorial-image aspect-[0.88] w-full" role="img" aria-label={t("salonImageLabel")} />
          <div className="absolute -bottom-7 -right-3 flex h-32 w-32 flex-col items-center justify-center border border-champagne/50 bg-obsidian sm:-right-7 sm:h-36 sm:w-36">
            <span className="font-serif text-5xl leading-none text-champagne">22+</span>
            <span className="mt-2 max-w-20 text-center text-[0.53rem] font-semibold uppercase leading-4 tracking-[0.14em] text-ivory/75">
              {t("experience")}
            </span>
          </div>
          <div className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-champagne/45 sm:-left-5 sm:-top-5" />
        </div>

        <div>
          <p className="eyebrow">{t("aboutEyebrow")}</p>
          <h2 className="mt-5 font-serif text-[3.15rem] font-normal leading-[1.02] tracking-tight text-ivory sm:text-6xl">
            {t("aboutTitleOne")}
            <br />
            <span className="italic text-champagne">{t("aboutTitleTwo")}</span>
          </h2>
          <p className="mt-7 max-w-xl text-sm leading-7 text-ivory/65">
            {t("aboutText")}
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/65">
            {t("aboutTextTwo")}
          </p>

          <div className="mt-9 grid grid-cols-2 gap-3">
            {badges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex min-h-[76px] items-center gap-3 border border-white/[0.09] bg-white/[0.02] px-3.5 py-3 sm:gap-4 sm:px-4"
              >
                <Icon size={18} strokeWidth={1.5} className="shrink-0 text-champagne" />
                <span className="text-[0.66rem] leading-5 text-ivory/80 sm:text-xs">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
