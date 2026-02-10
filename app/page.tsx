import { Header } from "@/components/sections/Header";
import { HeroSliderAuto, type AutoHeroSlide } from "@/components/sections/HeroSliderAuto";
import { HeroSlider, type ExpandHeroPanel } from "@/components/sections/HeroSlider";
import { fetchHeroSlides } from "@/lib/api";
import { GlobalStatsSection } from "@/components/sections/GlobalStatsSection";
import { WhyGiakaaSection } from "@/components/sections/WhyGiakaaSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { CTASection } from "@/components/sections/CTASection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TechSection } from "@/components/sections/TechSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

function mapAutoSlides(slides: any[]): AutoHeroSlide[] {
  return slides.map((slide) => ({
    tag: slide.title || "Giakaa",
    title: slide.title || "Giakaa",
    description: slide.description || "",
    cta: slide.ctaText || "Learn more",
    imageUrl: slide.mediaUrl || "",
    bgColor: ""
  }));
}

function mapExpandPanels(slides: any[]): ExpandHeroPanel[] {
  return slides.map((slide) => ({
    label: slide.title || "Giakaa",
    title: slide.title || "Giakaa",
    description: slide.description || "",
    cta: slide.ctaText || "Learn more",
    href: slide.ctaLink || "/contact",
    imageUrl: slide.mediaUrl || "",
    bgColor: ""
  }));
}

export default async function HomePage() {
  let heroSlides: any[] = [];
  try {
    heroSlides = await fetchHeroSlides();
  } catch (error) {
    heroSlides = [];
  }

  const autoSlides = heroSlides.length > 0 ? mapAutoSlides(heroSlides) : undefined;
  const expandPanels = heroSlides.length > 0 ? mapExpandPanels(heroSlides) : undefined;

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <main>
        <HeroSliderAuto slides={autoSlides} />
        <HeroSlider panels={expandPanels} />
        <GlobalStatsSection />
        <WhyGiakaaSection />
        <ServicesSection />
        <IndustriesSection />
        <CaseStudiesSection />
        <ApproachSection />
        <PartnersSection />
        <CTASection />
        <InsightsSection />
        <TestimonialsSection />
        <TechSection />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
