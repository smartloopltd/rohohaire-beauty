import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ROHO Hair & Beauty | Peluquería de autor en Valencia",
  description:
    "Arte capilar de autor en el corazón de Ruzafa. Color, peluquería y bienestar en ROHO Hair & Beauty, Valencia. Reserva tu cita.",
  applicationName: "ROHO Hair & Beauty",
  keywords: [
    "peluquería Valencia",
    "salón Ruzafa",
    "balayage Valencia",
    "barbería Valencia",
    "ROHO Hair & Beauty",
  ],
  openGraph: {
    title: "ROHO Hair & Beauty — Valencia",
    description: "Arte capilar de autor en el corazón de Ruzafa.",
    locale: "es_ES",
    type: "website",
  },
};

const salonJsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "ROHO Hair & Beauty Peluquería Valencia",
  description: "Arte capilar de autor en el corazón de Ruzafa",
  telephone: "+34 689 84 36 42",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle de Castellón, 22",
    addressLocality: "València",
    addressRegion: "Valencia",
    postalCode: "46004",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.4667,
    longitude: -0.3762,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    bestRating: "5",
    reviewCount: "615",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "15:00",
    },
  ],
  priceRange: "€€",
  url: "https://booksy.com",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(salonJsonLd) }}
        />
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
