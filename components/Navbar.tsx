"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const label = theme === "dark" ? t("switchToLight") : t("switchToDark");

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={theme === "light"}
      title={label}
      onClick={toggleTheme}
      className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: "#servicios", label: t("navServices") },
    { href: "#salon", label: t("navSalon") },
    { href: "#resenas", label: t("navReviews") },
    { href: "#ubicacion", label: t("navLocation") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-obsidian/75 backdrop-blur-xl">
      <nav
        aria-label={t("mainNav")}
        className="section-wrap flex h-[76px] items-center justify-between"
      >
        <a href="#inicio" className="group flex flex-col items-center leading-none">
          <span className="font-serif text-[1.9rem] font-semibold tracking-[0.18em] text-ivory">
            ROHO
          </span>
          <span className="mt-1 -translate-x-1 text-[0.45rem] font-medium tracking-[0.26em] text-champagne">
            HAIR & BEAUTY
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <div className="flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.7rem] font-medium tracking-[0.08em] text-ivory/70 transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div
            aria-label="Select language"
            className="flex items-center gap-1 text-[0.65rem] font-semibold tracking-widest"
          >
            {(["es", "en"] as const).map((locale, index) => (
              <span key={locale} className="flex items-center gap-1">
                {index > 0 && <span className="text-white/20">/</span>}
                <button
                  type="button"
                  aria-pressed={language === locale}
                  onClick={() => setLanguage(locale)}
                  className={`transition-colors ${language === locale ? "text-champagne" : "text-ivory/45 hover:text-ivory"}`}
                >
                  {locale.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
          <ThemeToggleButton />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggleButton />
          <button
            type="button"
            aria-label={menuOpen ? t("closeMenu") : t("mobileMenu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="p-2 text-champagne"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/[0.07] bg-obsidian/95 lg:hidden"
          >
            <div className="section-wrap flex flex-col gap-5 py-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-ivory/80"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-3 text-xs font-medium tracking-widest text-champagne">
                <button type="button" onClick={() => setLanguage("es")}>
                  ES
                </button>
                <span className="text-white/30">/</span>
                <button type="button" onClick={() => setLanguage("en")}>
                  EN
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
