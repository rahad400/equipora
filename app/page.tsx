import Hero from "@/components/shared/hero/page";
import HowItWorks from "@/app/(public)/how-it-works/page";
import AboutSection from "@/components/home/AboutSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ReadyToGetStarted from "@/components/home/ReadyToGetStarted";
import ContactSection from "@/components/home/ContactSection";

export default function Page() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <AboutSection />
      <TestimonialsSection />
      <ReadyToGetStarted />
      <ContactSection />
    </>
  );
}
