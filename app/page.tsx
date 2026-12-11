import { AboutExperience } from "@/components/AboutExperience";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Hero } from "@/components/Hero";
import { LocationMap } from "@/components/LocationMap";
import { Navbar } from "@/components/Navbar";
import { ServicesMenu } from "@/components/ServicesMenu";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <ServicesMenu />
        <AboutExperience />
        <Testimonials />
        <LocationMap />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
