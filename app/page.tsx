import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { GallerySection } from "@/components/gallery-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />

      <ServicesSection />

      <TestimonialsSection />

      <GallerySection />

      <AboutSection />

      <ContactSection />

      <Footer />

      <FloatingWhatsApp />
    </main>
  );
}
