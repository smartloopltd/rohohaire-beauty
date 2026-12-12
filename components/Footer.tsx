"use client";

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { useLanguage } from "./LanguageProvider";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Calle+de+Castell%C3%B3n+22%2C+46004+Val%C3%A8ncia";
const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=ROHO+Hair+%26+Beauty+Peluquer%C3%ADa+Valencia";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/[0.08] bg-charcoal">
      <div className="section-wrap py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_1fr_1fr] lg:gap-8">
          <div>
            <a href="#inicio" className="inline-flex flex-col items-center leading-none">
              <span className="font-serif text-4xl font-semibold tracking-[0.18em] text-ivory">
                ROHO
              </span>
              <span className="mt-1 -translate-x-1 text-[0.46rem] font-medium tracking-[0.26em] text-champagne">
                HAIR & BEAUTY
              </span>
            </a>
            <p className="mt-5 max-w-xs text-xs leading-6 text-taupe">
              {t("footerTagline")}
            </p>
            <p className="mt-5 text-[0.58rem] uppercase tracking-[0.18em] text-ivory/35">
              {t("salonLabel")}
            </p>
          </div>

          <div>
            <h2 className="eyebrow">{t("quickLinks")}</h2>
            <ul className="mt-5 space-y-3 text-xs text-ivory/65">
              <li><a href="#servicios" className="hover:text-champagne">{t("navServices")}</a></li>
              <li><a href="#salon" className="hover:text-champagne">{t("navSalon")}</a></li>
              <li><a href="#resenas" className="hover:text-champagne">{t("navReviews")}</a></li>
              <li><a href="https://booksy.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-champagne">{t("book")} <ArrowUpRight size={12} /></a></li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">{t("contact")}</h2>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-start gap-3 text-xs leading-6 text-ivory/65 transition-colors hover:text-champagne"
            >
              <MapPin size={15} className="mt-1 shrink-0 text-champagne" />
              <span>{t("address")}<br />{t("district")}</span>
            </a>
            <a
              href="tel:+34689843642"
              className="mt-3 flex items-center gap-3 text-xs text-ivory/65 transition-colors hover:text-champagne"
            >
              <Phone size={14} className="text-champagne" />
              +34 689 84 36 42
            </a>
            <a
              href="mailto:rohovalencia@gmail.com"
              className="mt-3 flex items-center gap-3 text-xs text-ivory/65 transition-colors hover:text-champagne"
            >
              <Mail size={14} className="text-champagne" />
              rohovalencia@gmail.com
            </a>
          </div>

          <div>
            <h2 className="eyebrow">{t("openHours")}</h2>
            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex justify-between gap-4 text-ivory/65">
                <dt>{t("weekdays")}</dt><dd>10:00 – 20:00</dd>
              </div>
              <div className="flex justify-between gap-4 text-ivory/65">
                <dt>{t("saturday")}</dt><dd>10:00 – 15:00</dd>
              </div>
              <div className="flex justify-between gap-4 text-ivory/65">
                <dt>{t("sunday")}</dt><dd>{t("closed")}</dd>
              </div>
            </dl>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[0.61rem] font-semibold uppercase tracking-[0.13em] text-champagne hover:text-champagne-light"
            >
              {t("getDirections")} <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="gold-line mt-14" />
        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.6rem] tracking-wide text-ivory/35">
            ROHO Hair & Beauty · {t("footerNote")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-[0.57rem] uppercase tracking-[0.15em] text-ivory/35">{t("connect")}</span>
            <a href="https://wa.me/34689843642" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-ivory/60 transition-colors hover:text-champagne">
              <MessageCircle size={16} strokeWidth={1.6} />
            </a>
            <a
              href="https://www.instagram.com/rohohairnbeauty/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @rohohairnbeauty"
              className="inline-flex items-center gap-2 text-xs text-ivory/60 transition-colors hover:text-champagne"
            >
              <SiInstagram size={16} />
              @rohohairnbeauty
            </a>
            <a href={googleReviewsUrl} target="_blank" rel="noreferrer" aria-label={t("googleReviewsAria")} className="text-ivory/60 transition-colors hover:text-champagne">
              <MapPin size={16} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
