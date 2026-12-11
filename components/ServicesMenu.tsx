"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

type Category = "color" | "hair" | "spa";

const categories: { id: Category; key: "catColor" | "catHair" | "catSpa" }[] = [
  { id: "color", key: "catColor" },
  { id: "hair", key: "catHair" },
  { id: "spa", key: "catSpa" },
];

const services: {
  category: Category;
  title: "serviceBalayage" | "serviceSmoothing" | "serviceGloss" | "serviceCut" | "serviceBarber" | "serviceBeard" | "serviceMassage" | "serviceFacial" | "serviceConsult";
  description: "serviceBalayageText" | "serviceSmoothingText" | "serviceGlossText" | "serviceCutText" | "serviceBarberText" | "serviceBeardText" | "serviceMassageText" | "serviceFacialText" | "serviceConsultText";
  image: string;
  tag?: "popularTag" | "classicTag" | "rohoMomentTag";
}[] = [
  {
    category: "color",
    title: "serviceBalayage",
    description: "serviceBalayageText",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=82",
    tag: "popularTag",
  },
  {
    category: "color",
    title: "serviceSmoothing",
    description: "serviceSmoothingText",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82",
  },
  {
    category: "color",
    title: "serviceGloss",
    description: "serviceGlossText",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=82",
  },
  {
    category: "hair",
    title: "serviceCut",
    description: "serviceCutText",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=82",
    tag: "classicTag",
  },
  {
    category: "hair",
    title: "serviceBarber",
    description: "serviceBarberText",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=82",
  },
  {
    category: "hair",
    title: "serviceBeard",
    description: "serviceBeardText",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=82",
  },
  {
    category: "spa",
    title: "serviceMassage",
    description: "serviceMassageText",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=82",
    tag: "rohoMomentTag",
  },
  {
    category: "spa",
    title: "serviceFacial",
    description: "serviceFacialText",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=82",
  },
  {
    category: "spa",
    title: "serviceConsult",
    description: "serviceConsultText",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=82",
  },
];

export function ServicesMenu() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<Category>("color");
  const visibleServices = services.filter((service) => service.category === category);

  return (
    <section id="servicios" className="bg-obsidian py-24 sm:py-32">
      <div className="section-wrap">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t("servicesEyebrow")}</p>
          <h2 className="mt-4 font-serif text-5xl font-normal tracking-tight text-ivory sm:text-6xl">
            {t("servicesTitle")}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-taupe">
            {t("servicesIntro")}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t("servicesTitle")}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`border px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-6 ${category === item.id ? "border-champagne bg-champagne text-obsidian" : "border-white/15 text-ivory/60 hover:border-champagne/60 hover:text-champagne"}`}
            >
              {t(item.key)}
            </button>
          ))}
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="wait">
            {visibleServices.map((service, index) => (
              <motion.article
                key={`${category}-${service.title}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.28, delay: index * 0.06 }}
                className="service-card group overflow-hidden border border-white/[0.08] bg-charcoal"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="service-image absolute inset-0"
                    style={{ backgroundImage: `url("${service.image}")` }}
                    role="img"
                    aria-label={t(service.title)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/10" />
                  {service.tag && (
                    <span className="absolute left-4 top-4 border border-champagne/55 bg-obsidian/70 px-2.5 py-1.5 text-[0.52rem] font-semibold tracking-[0.18em] text-champagne backdrop-blur-sm">
                      {t(service.tag)}
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 font-serif text-lg text-ivory">
                    {t("askPrice")}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[1.55rem] leading-tight text-ivory">
                    {t(service.title)}
                  </h3>
                  <p className="mt-2 min-h-12 text-xs leading-6 text-taupe">
                    {t(service.description)}
                  </p>
                  <a
                    href={`https://wa.me/34689843642?text=${encodeURIComponent(`${t("whatsappServicePrefix")} ${t(service.title)}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 border-b border-champagne/55 pb-1.5 text-[0.59rem] font-semibold uppercase tracking-[0.13em] text-champagne transition-colors hover:border-champagne-light hover:text-champagne-light"
                  >
                    {t("bookService")}
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href="https://booksy.com"
                    target="_blank"
                    rel="noreferrer"
                    className="ml-4 inline-flex items-center gap-2 border-b border-white/25 pb-1.5 text-[0.59rem] font-semibold uppercase tracking-[0.13em] text-ivory/65 transition-colors hover:border-champagne-light hover:text-champagne-light"
                  >
                    {t("onlineBooking")}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
