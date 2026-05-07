import { LpNavbar1 } from "@/components/pro-blocks/landing-page/lp-navbars/lp-navbar-1";
import { HeroSection2 } from "@/components/pro-blocks/landing-page/hero-sections/hero-section-2";

import { FeatureSection9 } from "@/components/pro-blocks/landing-page/feature-sections/feature-section-9";
import { StatsSection4 } from "@/components/pro-blocks/landing-page/stats-sections/stats-section-4";

import { FaqSection2 } from "@/components/pro-blocks/landing-page/faq-sections/faq-section-2";
import { BenefitsSection1 } from "@/components/pro-blocks/landing-page/benefits-sections/benefits-section-1";
import { ServicesSection1 } from "@/components/pro-blocks/landing-page/services-sections/services-section-1";
import { ServicesSection2 } from "@/components/pro-blocks/landing-page/services-sections/services-section-2";
import { AboutSection1 } from "@/components/pro-blocks/landing-page/about-sections/about-section-1";

import { ConsultationCtaSection } from "@/components/pro-blocks/landing-page/cta-sections/consultation-cta-section";
import { ContactCtaSection } from "@/components/pro-blocks/landing-page/cta-sections/contact-cta-section";
import { Footer2 } from "@/components/pro-blocks/landing-page/footers/footer-2";
import { TechStackSection } from "@/components/pro-blocks/landing-page/tech-sections/tech-stack-section";
import { FounderSection } from "@/components/pro-blocks/landing-page/about-sections/founder-section";

export default function Page() {
  return (
    <main>
      <LpNavbar1 />
      <HeroSection2 />
      <div id="features">
        <BenefitsSection1 />
        <TechStackSection />
        <FeatureSection9 />
      </div>
      <div id="services">
        <ServicesSection1 />
        <ServicesSection2 />
      </div>
      <div id="about">
        <AboutSection1 />
        <FounderSection />
        <StatsSection4 />
      </div>
      <ConsultationCtaSection />
      <div id="contact">
        <ContactCtaSection />
      </div>
      <div id="faq">
        <FaqSection2 />
      </div>
      <Footer2 />
    </main>
  );
}
