import {
  Header,
  Hero,
  AboutSection,
  ServicesSection,
  IndustriesSection,
  RepresentationBanner,
  SeminarySection,
  IndustrialVisitsSection,
  ContactSection,
  Footer,
  CookieBanner,
} from "@/components";
import type { Metadata } from "next";

// Declares www as the canonical URL; Google had picked the bare iii.cl instead.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <RepresentationBanner />
      <SeminarySection />
      <IndustrialVisitsSection />
      <ContactSection />
      <Footer />
      <CookieBanner />
    </>
  );
}
