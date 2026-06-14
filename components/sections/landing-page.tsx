import { SiteHeader } from "@/components/sections/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { SocialProof } from "@/components/sections/social-proof";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SignatureCars } from "@/components/sections/signature-cars";
import { ServicesSection } from "@/components/sections/services-section";
import { FinalCta } from "@/components/sections/final-cta";
import { SiteFooter } from "@/components/sections/site-footer";

export function LandingPage() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <SocialProof />
      <ExperienceSection />
      <SignatureCars />
      <ServicesSection />
      <FinalCta />
      <SiteFooter />
    </main>
  );
}
