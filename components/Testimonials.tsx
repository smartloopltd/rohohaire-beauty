"use client";

import { ArrowUpRight, Heart, Languages, Scissors, Star } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const highlights = [
  { title: "reviewThemeColor", text: "reviewThemeColorText", icon: Scissors },
  { title: "reviewThemeLanguage", text: "reviewThemeLanguageText", icon: Languages },
  { title: "reviewThemeWelcome", text: "reviewThemeWelcomeText", icon: Heart },
] as const;

const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=ROHO+Hair+%26+Beauty+Peluquer%C3%ADa+Valencia";

export function Testimonials() {
  const { t } = useLanguage();
  return (
    <section id="resenas" className="bg-obsidian py-24 sm:py-32">
      <div className="section-wrap">
        <div className="text-center">
          <p className="eyebrow">{t("reviewsEyebrow")}</p>
          <h2 className="mt-4 font-serif text-5xl font-normal tracking-tight text-ivory sm:text-6xl">
            {t("reviewsTitle")}
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-taupe">
            <span className="flex gap-0.5 text-champagne">
              {Array.from({ length: 5 }, (_, index) => (
                <Star key={index} size={12} fill="currentColor" />
              ))}
            </span>
            <span>4.9 / 5</span>
            <span className="text-white/20">·</span>
            <span>{t("googleReviews")}</span>
          </div>
        </div>

        <div className="testimonial-marquee mt-12">
          <div className="testimonial-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="testimonial-group"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {highlights.map(({ title, text, icon: Icon }) => (
                  <article
                    key={`${copy}-${title}`}
                    className="testimonial-card flex min-h-[245px] flex-col border border-white/[0.08] bg-charcoal p-6 sm:p-7"
                  >
                    <Icon size={20} strokeWidth={1.4} className="text-champagne/80" />
                    <h3 className="mt-6 font-serif text-2xl text-ivory">{t(title)}</h3>
                    <p className="mt-3 text-xs leading-6 text-taupe">{t(text)}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border-b border-champagne/50 pb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-champagne transition-colors hover:border-champagne-light hover:text-champagne-light"
          >
            {t("seeGoogleReviews")}
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
