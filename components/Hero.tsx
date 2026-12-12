"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="inicio"
      className="hero-image relative flex min-h-[760px] flex-col overflow-hidden pt-20 sm:min-h-[820px]"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          src="/images/hero/salon-coloring.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <div aria-hidden="true" className="hero-overlay" />

      <div className="section-wrap relative z-10 grid w-full flex-1 grid-cols-1 items-center gap-12 pb-10 pt-16 sm:pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 max-w-[620px]"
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
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/34689843642"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex min-h-14 w-full max-w-full items-center justify-center gap-2 overflow-hidden border border-champagne-light/70 bg-gradient-to-br from-champagne-light via-champagne to-[#a98961] px-4 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink shadow-[0_8px_28px_rgba(200,169,126,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(200,169,126,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-light sm:w-auto sm:gap-3 sm:px-7 sm:text-[0.68rem]"
            >
              <MessageCircle size={16} strokeWidth={1.8} className="shrink-0" />
              <span className="min-w-0 text-center leading-tight">
                {t("whatsappBooking")}
              </span>
              <ArrowUpRight
                size={15}
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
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

      <div className="relative z-10 mt-auto border-t border-white/10 bg-obsidian/35 backdrop-blur-sm sm:absolute sm:inset-x-0 sm:bottom-0">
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
