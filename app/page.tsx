import Hero from "@/components/shared/hero/page";
import FeaturedEquipment from "@/components/home/FeaturedEquipment";
import CategoriesSection from "@/components/home/CategoriesSection";
import HowItWorks from "@/app/(public)/how-it-works/page";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularEquipment from "@/components/home/PopularEquipment";
import AboutSection from "@/components/home/AboutSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ReadyToGetStarted from "@/components/home/ReadyToGetStarted";
import ContactSection from "@/components/home/ContactSection";
import { getAllEquipment } from "@/app/lib/actions/public-equipment";
import type { EquipmentData } from "@/app/Types/equipment";

export default async function Page() {
  // One fetch feeds the category photos, real stats, and popular row.
  let equipment: EquipmentData[] = [];
  try {
    equipment = await getAllEquipment();
  } catch {
    equipment = [];
  }

  return (
    <>
      <Hero />
      <FeaturedEquipment />
      <CategoriesSection equipment={equipment} />
      <HowItWorks />
      <WhyChooseUs equipment={equipment} />
      <PopularEquipment equipment={equipment} />
      <AboutSection />
      <TestimonialsSection />
      <ReadyToGetStarted />
      <ContactSection />
    </>
  );
}
