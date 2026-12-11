"use client";

import { ArrowUpRight, Map, MapPin, Satellite } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Calle+de+Castell%C3%B3n+22%2C+46004+Val%C3%A8ncia";

export function LocationMap() {
  const { t } = useLanguage();
  const [mapType, setMapType] = useState<"road" | "satellite">("road");
  const mapEmbedUrl = `https://maps.google.com/maps?q=Calle+de+Castell%C3%B3n+22%2C+46004+Val%C3%A8ncia&t=${mapType === "satellite" ? "k" : "m"}&z=16&output=embed`;

  return (
    <section
      id="ubicacion"
      className="location-map-hero relative isolate min-h-[620px] overflow-hidden border-y border-white/[0.08] bg-charcoal sm:min-h-[560px]"
    >
      <iframe
        title={t("mapFrameTitle")}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="location-map-frame absolute inset-0 h-full w-full border-0"
      />
      <div aria-hidden="true" className="location-map-overlay absolute inset-0" />

      <div className="section-wrap relative z-10 flex min-h-[620px] items-center py-16 sm:min-h-[560px] sm:py-24">
        <div className="max-w-lg">
          <div className="mb-7 flex h-11 w-11 items-center justify-center border border-champagne/45 bg-obsidian/35 text-champagne backdrop-blur-sm">
            <MapPin size={19} strokeWidth={1.5} />
          </div>
          <p className="eyebrow">{t("locationEyebrow")}</p>
          <h2 className="mt-4 font-serif text-5xl font-normal tracking-tight text-ivory sm:text-6xl">
            {t("locationTitle")}
          </h2>
          <div
            role="group"
            aria-label={t("mapViewOptions")}
            className="relative z-20 mt-6 inline-flex gap-1 border border-white/15 bg-obsidian/85 p-1 backdrop-blur-md sm:absolute sm:right-0 sm:top-24 sm:mt-0"
          >
            <button
              type="button"
              aria-pressed={mapType === "road"}
              onClick={() => setMapType("road")}
              className={`inline-flex min-h-10 items-center gap-1.5 px-2.5 text-xs transition-colors sm:px-3 ${
                mapType === "road"
                  ? "bg-champagne text-obsidian"
                  : "text-ivory/75 hover:text-ivory"
              }`}
            >
              <Map size={14} strokeWidth={1.7} />
              {t("mapViewRoad")}
            </button>
            <button
              type="button"
              aria-pressed={mapType === "satellite"}
              onClick={() => setMapType("satellite")}
              className={`inline-flex min-h-10 items-center gap-1.5 px-2.5 text-xs transition-colors sm:px-3 ${
                mapType === "satellite"
                  ? "bg-champagne text-obsidian"
                  : "text-ivory/75 hover:text-ivory"
              }`}
            >
              <Satellite size={14} strokeWidth={1.7} />
              {t("mapViewSatellite")}
            </button>
          </div>
          <p className="mt-6 text-sm leading-7 text-ivory/75">
            {t("address")}
            <br />
            {t("district")}
          </p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 max-w-[calc(100%-4.75rem)] items-center gap-2 bg-champagne px-3 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-obsidian transition-colors hover:bg-champagne-light sm:max-w-none sm:gap-3 sm:px-6 sm:text-[0.68rem]"
          >
            {t("getDirections")}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
