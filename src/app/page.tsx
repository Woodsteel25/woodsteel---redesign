import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PergolasSection from "@/components/PergolasSection";
import TerraceSection from "@/components/TerraceSection";
import GlassSection from "@/components/GlassSection";
import RealizationsSection from "@/components/RealizationsSection";
import WhyUsSection from "@/components/WhyUsSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <PergolasSection />
        <TerraceSection />
        <GlassSection />
        <RealizationsSection />
        <WhyUsSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
