import Hero from "@/components/shared/hero/page";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import CategoriesSection from "@/components/home/CategoriesSection";
import HowItWorks from "@/app/(public)/how-it-works/page";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutSection from "@/components/home/AboutSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ReadyToGetStarted from "@/components/home/ReadyToGetStarted";
import ContactSection from "@/components/home/ContactSection";

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturedEquipment />
      <CategoriesSection />
      <HowItWorks />
      <WhyChooseUs />
      <AboutSection />
      <TestimonialsSection />
      <ReadyToGetStarted />
      <ContactSection />
    </>
  );
}
