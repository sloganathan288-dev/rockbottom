import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import ServicesSection from "@/components/home/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import AboutSection from "@/components/home/AboutSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactSection from "@/components/home/ContactSection";
import CTABand from "@/components/ui/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyUs />
      <ServicesSection />
      <ProjectsSection />
      <AboutSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <CTABand />
    </>
  );
}
