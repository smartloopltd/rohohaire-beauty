"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Clock3, MapPin, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

const heroSlides = [
  { name: "Salon interior", image: "/images/hero/salon-interior.jpg" },
  { name: "Hair styling", image: "/images/hero/hair-styling.jpg" },
  { name: "Barber cut", image: "/images/hero/barber-cut.jpg" },
];

export function Hero() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [shouldReduceMotion]);

  return (
    <section
      id="inicio"
      className="hero-image relative flex min-h-[760px] items-center overflow-hidden pt-20 sm:min-h-[820px]"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={heroSlides[activeSlide].image}
            className={`hero-slide hero-slide--${activeSlide} absolute inset-0`}
            style={{ backgroundImage: `url("${heroSlides[activeSlide].image}")` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.9 }}
          />
        </AnimatePresence>
      </div>
      <div aria-hidden="true" className="hero-overlay" />

      <div className="section-wrap relative z-10 grid w-full items-center gap-12 pb-28 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[620px]"
        >
          <div className="mb-8 inline-flex items-center gap-2.5 border border-champagne/35 bg-obsidian/35 px-3.5 py-2 backdrop-blur-sm">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-champagne">
              <Star size={12} fill="currentColor" />
              4.9
            </span>
            <span className="h-3 w-px bg-champagne/35" />
            <span className="text-[0.62rem] tracking-wide text-ivory/80">
              {t("reviewCount")}
            </span>
          </div>
          <p className="eyebrow mb-5">{t("heroKicker")}</p>
          <h1 className="font-serif text-[clamp(4rem,9vw,7.5rem)] font-normal leading-[0.82] tracking-[-0.045em] text-ivory">
            {t("heroLineOne")}
            <br />
            <span className="italic text-champagne">{t("heroLineTwo")}</span>
            <br />
            {t("heroLineThree")}
          </h1>
          <p className="mt-8 max-w-[440px] text-sm leading-7 text-ivory/65 sm:text-[0.94rem]">
            {t("heroDescription")}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/34689843642"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-champagne px-6 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-obsidian transition-colors hover:bg-champagne-light"
            >
              {t("whatsappBooking")}
              <ArrowUpRight size={15} />
            </a>
            <a
              href="https://booksy.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-ivory/30 px-6 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              {t("onlineBooking")}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden min-h-[330px] items-end justify-end lg:flex"
        >
          <p className="max-w-[230px] border-l border-champagne/60 pl-5 font-serif text-2xl italic leading-snug text-ivory/90">
            {t("heroTagline")}
          </p>
        </motion.div>
      </div>

      <div
        aria-label="Hero images"
        className="absolute bottom-[15.5rem] right-8 z-20 flex gap-2 sm:bottom-28 sm:right-[max(1.5rem,calc((100vw-76rem)/2))]"
      >
        {heroSlides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Show ${slide.name} image`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
            className={`h-2 transition-all ${
              activeSlide === index
                ? "w-7 bg-champagne"
                : "w-2 bg-ivory/50 hover:bg-ivory"
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-obsidian/35 backdrop-blur-sm">
        <div className="section-wrap grid grid-cols-1 divide-y divide-white/10 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3 py-4 sm:pr-5">
            <span className="flex h-9 w-9 items-center justify-center border border-champagne/35 text-champagne">
              <span className="text-[0.6rem] font-semibold">ES</span>
            </span>
            <div>
              <p className="text-[0.63rem] font-medium tracking-widest text-ivory">
                {t("languages")}
              </p>
              <p className="mt-1 text-[0.6rem] text-ivory/45">{t("languagesSubline")}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 py-4 sm:px-5">
            <span className="flex h-9 w-9 items-center justify-center border border-champagne/35 text-champagne">
              <MapPin size={15} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-[0.63rem] font-medium tracking-widest text-ivory">
                {t("locationName")}
              </p>
              <p className="mt-1 text-[0.6rem] text-ivory/45">Calle de Castellón, 22</p>
            </div>
          </div>
          <div className="flex items-center gap-3 py-4 sm:pl-5">
            <span className="flex h-9 w-9 items-center justify-center border border-champagne/35 text-champagne">
              <Clock3 size={15} strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-[0.63rem] font-medium tracking-widest text-ivory">
                {t("hoursToday")}
              </p>
              <p className="mt-1 text-[0.6rem] text-ivory/45">{t("saturdayShort")}</p>
            </div>
          </div>
        </div>
      </div>
      <a
        href="#servicios"
        aria-label={t("scrollToServices")}
        className="absolute bottom-28 right-[max(1.5rem,calc((100vw-76rem)/2))] hidden animate-bounce text-champagne/70 lg:block"
      >
        <ArrowDown size={17} />
      </a>
    </section>
  );
}
