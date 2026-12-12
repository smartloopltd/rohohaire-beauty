"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "es" | "en";

const translations = {
  es: {
    mainNav: "Navegación principal",
    partnersLabel: "Marcas profesionales colaboradoras",
    salonImageLabel: "Interior acogedor de un salón de peluquería",
    scrollToServices: "Ir a servicios",
    navServices: "Servicios",
    navSalon: "El Salón",
    navReviews: "Reseñas",
    navLocation: "Ubicación",
    book: "Reservar cita",
    heroKicker: "Peluquería & bienestar · Valencia",
    heroLineOne: "Tu belleza,",
    heroLineTwo: "en su mejor",
    heroLineThree: "versión.",
    heroDescription:
      "Arte capilar de autor en el corazón de Ruzafa. Un espacio para cuidarte, expresarte y sentirte en casa.",
    heroTagline: "Arte capilar de autor en el corazón de Ruzafa",
    whatsappBooking: "Reservar por WhatsApp",
    onlineBooking: "Agenda online",
    reviewCount: "615+ reseñas verificadas",
    languages: "ESPAÑOL · ENGLISH",
    locationName: "RUZAFA, VALENCIA",
    hoursToday: "LUN — VIE · 10:00–20:00",
    saturdayShort: "Sáb · 10:00–15:00",
    languagesSubline: "Te entendemos",
    brandEyebrow: "El cuidado que tu cabello merece",
    brandTitle: "Una selección de confianza",
    servicesEyebrow: "El ritual perfecto",
    servicesTitle: "Servicios con intención",
    servicesIntro:
      "Cada cabello tiene su historia. Diseñamos el cuidado alrededor de la tuya.",
    catColor: "Color & alisado",
    catHair: "Peluquería & barbería",
    catSpa: "Spa & estética",
    serviceBalayage: "Balayage & babylights",
    serviceBalayageText:
      "Dimensión luminosa y natural, diseñada a medida para ti.",
    serviceSmoothing: "Alisado orgánico",
    serviceSmoothingText:
      "Suavidad y movimiento con fórmulas sin formaldehído.",
    serviceGloss: "Redken Shades EQ gloss",
    serviceGlossText: "Brillo espejo y tono perfecto, sin compromiso.",
    serviceRootTouch: "Retoca de raíz",
    serviceRootTouchText: "Cubre el crecimiento y devuelve uniformidad a tu color.",
    serviceHighlights: "Mechas personalizadas",
    serviceHighlightsText: "Tonos luminosos y dimensión diseñados para tu estilo.",
    serviceToneRefresh: "Renovación de tono",
    serviceToneRefreshText: "Aporta brillo y equilibra el color entre coloraciones.",
    serviceCut: "Corte de mujer & brushing Kérastase",
    serviceCutText: "Un corte que te representa y un acabado impecable.",
    serviceBarber: "Corte clásico / fade",
    serviceBarberText: "Precisión, detalle y estilo hecho para ti.",
    serviceBeard: "Ritual de barba con toalla caliente",
    serviceBeardText: "Un momento de cuidado, calma y buenos acabados.",
    serviceBlowout: "Brushing & styling",
    serviceBlowoutText: "Volumen, movimiento y un acabado pulido que dura.",
    serviceStyling: "Peinado de ocasión",
    serviceStylingText: "Un recogido o peinado a medida para tu momento especial.",
    serviceKidsCut: "Corte infantil",
    serviceKidsCutText: "Un corte cómodo y divertido adaptado a los más pequeños.",
    serviceMassage: "Masaje relajante en cabina privada",
    serviceMassageText: "Desconecta en un espacio íntimo y sereno.",
    serviceFacial: "Ritual facial & cuidado",
    serviceFacialText: "Una pausa para recuperar luz y bienestar.",
    serviceConsult: "Diagnóstico capilar personalizado",
    serviceConsultText: "Escuchamos tu cabello y trazamos un plan real.",
    serviceBrows: "Diseño de cejas",
    serviceBrowsText: "Forma y definición adaptadas a tus rasgos naturales.",
    serviceWax: "Depilación facial",
    serviceWaxText: "Una piel suave y un acabado cuidadoso, siempre con precisión.",
    serviceScalp: "Ritual del cuero cabelludo",
    serviceScalpText: "Limpiar, equilibrar y devolver ligereza y bienestar.",
    from: "Desde",
    askPrice: "Consultar",
    bookService: "Reservar este servicio",
    whatsappServicePrefix: "Hola, me gustaría reservar:",
    googleReviewsAria: "Reseñas en Google",
    popularTag: "FAVORITO",
    classicTag: "CLÁSICO",
    rohoMomentTag: "MOMENTO ROHO",
    aboutEyebrow: "Nuestra esencia",
    aboutTitleOne: "Más que un salón.",
    aboutTitleTwo: "Un lugar para ser tú.",
    aboutText:
      "Hace más de 22 años que en ROHO creemos que el cabello es una forma de expresión. En nuestro rincón de Ruzafa, combinamos técnica, escucha y cariño para crear resultados que se sienten tan bien como se ven.",
    aboutTextTwo:
      "Ven como eres. Te recibimos con calma, una buena conversación y algo rico para tomar.",
    experience: "Años de experiencia",
    badgeLanguages: "Hablamos español & inglés",
    badgeLgbtq: "Espacio seguro LGBTQ+",
    badgeAccess: "100% accesible",
    badgeWelcome: "Café, bebidas & Wi-Fi",
    reviewsEyebrow: "Una experiencia pensada para ti",
    reviewsTitle: "El cuidado se nota",
    googleReviews: "Opiniones verificadas en Google",
    reviewThemeColor: "Color hecho a tu medida",
    reviewThemeColorText:
      "Técnica, escucha y productos profesionales para encontrar el tono y el acabado que buscas.",
    reviewThemeLanguage: "Siempre nos entendemos",
    reviewThemeLanguageText:
      "Atención en español e inglés para que puedas explicar con confianza lo que quieres.",
    reviewThemeWelcome: "Un espacio para todos",
    reviewThemeWelcomeText:
      "Un salón LGBTQ+ friendly, accesible y acogedor, con café, bebidas y Wi-Fi.",
    seeGoogleReviews: "Ver reseñas en Google",
    locationEyebrow: "Ven a conocernos",
    locationTitle: "Tu rincón en Ruzafa",
    mapFrameTitle: "Mapa de ROHO Hair & Beauty en Valencia",
    mapViewOptions: "Opciones de vista del mapa",
    mapViewRoad: "Mapa",
    mapViewSatellite: "Satélite",
    address: "Calle de Castellón, 22",
    district: "Ruzafa / Eixample · 46004 València",
    openHours: "Horario",
    weekdays: "Lunes — Viernes",
    saturday: "Sábado",
    sunday: "Domingo",
    closed: "Cerrado",
    getDirections: "Cómo llegar",
    footerTagline: "Arte capilar de autor en el corazón de Ruzafa.",
    quickLinks: "Explora",
    contact: "Contacto",
    follow: "Síguenos",
    connect: "Conecta con ROHO",
    footerNote: "Hecho con cariño en Valencia",
    floatingTooltip: "¿Dudas? Escríbenos por WhatsApp",
    salonLabel: "Peluquería & belleza",
    mobileMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  en: {
    mainNav: "Main navigation",
    partnersLabel: "Our professional partners",
    salonImageLabel: "A welcoming hair salon interior",
    scrollToServices: "Scroll to services",
    navServices: "Services",
    navSalon: "The salon",
    navReviews: "Reviews",
    navLocation: "Location",
    book: "Book an appointment",
    heroKicker: "Hair salon & wellbeing · Valencia",
    heroLineOne: "Your beauty,",
    heroLineTwo: "in its best",
    heroLineThree: "light.",
    heroDescription:
      "Bespoke hair artistry in the heart of Ruzafa. A space to feel cared for, express yourself, and feel at home.",
    heroTagline: "Bespoke hair artistry in the heart of Ruzafa",
    whatsappBooking: "Book via WhatsApp",
    onlineBooking: "Book online",
    reviewCount: "615+ verified reviews",
    languages: "ESPAÑOL · ENGLISH",
    locationName: "RUZAFA, VALENCIA",
    hoursToday: "MON — FRI · 10:00–20:00",
    saturdayShort: "Sat · 10:00–15:00",
    languagesSubline: "We speak your language",
    brandEyebrow: "The care your hair deserves",
    brandTitle: "A considered selection",
    servicesEyebrow: "Your perfect ritual",
    servicesTitle: "Services with intention",
    servicesIntro:
      "Every head of hair has a story. We shape its care around yours.",
    catColor: "Colour & smoothing",
    catHair: "Hair & barbering",
    catSpa: "Spa & beauty",
    serviceBalayage: "Balayage & babylights",
    serviceBalayageText:
      "Natural, luminous dimension, thoughtfully tailored to you.",
    serviceSmoothing: "Organic smoothing",
    serviceSmoothingText:
      "Softness and movement with formaldehyde-free formulas.",
    serviceGloss: "Redken Shades EQ gloss",
    serviceGlossText: "Mirror-like shine and your perfect tone.",
    serviceRootTouch: "Root touch-up",
    serviceRootTouchText: "Blend new growth and restore an even, polished colour.",
    serviceHighlights: "Bespoke highlights",
    serviceHighlightsText: "Luminous tones and dimension tailored to your style.",
    serviceToneRefresh: "Tone refresh",
    serviceToneRefreshText: "Restore shine and balance colour between appointments.",
    serviceCut: "Women’s cut & Kérastase blowout",
    serviceCutText: "A cut that feels like you, finished beautifully.",
    serviceBarber: "Classic / fade cut",
    serviceBarberText: "Precision, detail and style made for you.",
    serviceBeard: "Hot-towel beard ritual",
    serviceBeardText: "A moment of care, calm and considered detail.",
    serviceBlowout: "Blowout & styling",
    serviceBlowoutText: "Volume, movement and a polished finish that lasts.",
    serviceStyling: "Occasion styling",
    serviceStylingText: "An occasion-ready updo or style made just for you.",
    serviceKidsCut: "Kids’ haircut",
    serviceKidsCutText: "A relaxed, playful cut tailored to little ones.",
    serviceMassage: "Private cabin relaxing massage",
    serviceMassageText: "Unwind in a quiet, intimate space.",
    serviceFacial: "Facial ritual & skincare",
    serviceFacialText: "A pause to restore your glow and wellbeing.",
    serviceConsult: "Personal hair consultation",
    serviceConsultText: "We listen to your hair and create a real plan.",
    serviceBrows: "Brow design",
    serviceBrowsText: "Shape and definition tailored to your natural features.",
    serviceWax: "Facial waxing",
    serviceWaxText: "Smooth skin and a careful finish, always with precision.",
    serviceScalp: "Scalp ritual",
    serviceScalpText: "Cleanse, rebalance and restore lightness and wellbeing.",
    from: "From",
    askPrice: "Enquire",
    bookService: "Book this service",
    whatsappServicePrefix: "Hello, I’d like to book:",
    googleReviewsAria: "Google reviews",
    popularTag: "FAVOURITE",
    classicTag: "SIGNATURE",
    rohoMomentTag: "THE ROHO MOMENT",
    aboutEyebrow: "Our point of view",
    aboutTitleOne: "More than a salon.",
    aboutTitleTwo: "A place to be you.",
    aboutText:
      "For more than 22 years, we at ROHO have believed that hair is a form of self-expression. In our Ruzafa home, we pair craft, listening and care to create results that feel as good as they look.",
    aboutTextTwo:
      "Come as you are. We’ll welcome you with time, a good conversation and something lovely to drink.",
    experience: "Years of experience",
    badgeLanguages: "Spanish & English spoken",
    badgeLgbtq: "LGBTQ+ friendly space",
    badgeAccess: "100% wheelchair accessible",
    badgeWelcome: "Coffee, drinks & Wi-Fi",
    reviewsEyebrow: "An experience shaped around you",
    reviewsTitle: "Care you can feel",
    googleReviews: "Verified Google reviews",
    reviewThemeColor: "Colour, made personal",
    reviewThemeColorText:
      "Thoughtful technique, attentive listening and professional products to find the tone and finish you want.",
    reviewThemeLanguage: "Always understood",
    reviewThemeLanguageText:
      "Our bilingual team speaks Spanish and English, so you can explain exactly what you have in mind.",
    reviewThemeWelcome: "A space for everyone",
    reviewThemeWelcomeText:
      "An LGBTQ+ friendly, accessible and welcoming salon, with coffee, refreshments and Wi-Fi.",
    seeGoogleReviews: "Read Google reviews",
    locationEyebrow: "Come and say hello",
    locationTitle: "Your place in Ruzafa",
    mapFrameTitle: "Map of ROHO Hair & Beauty in Valencia",
    mapViewOptions: "Map view options",
    mapViewRoad: "Map",
    mapViewSatellite: "Satellite",
    address: "Calle de Castellón, 22",
    district: "Ruzafa / Eixample · 46004 València",
    openHours: "Opening hours",
    weekdays: "Monday — Friday",
    saturday: "Saturday",
    sunday: "Sunday",
    closed: "Closed",
    getDirections: "Get directions",
    footerTagline: "Bespoke hair artistry in the heart of Ruzafa.",
    quickLinks: "Explore",
    contact: "Contact",
    follow: "Follow along",
    connect: "Connect with ROHO",
    footerNote: "Made with care in Valencia",
    floatingTooltip: "Questions? Chat with us on WhatsApp",
    salonLabel: "Hair & beauty",
    mobileMenu: "Open menu",
    closeMenu: "Close menu",
  },
} as const;

type TranslationKey = keyof typeof translations.es;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
