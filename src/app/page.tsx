import { RequestGuide } from "@/components/guide/request-guide";
import { RequestProvider } from "@/components/request/request-provider";
import { AboutSection } from "@/components/sections/about-section";
import { CelebrationsSection } from "@/components/sections/celebrations-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";
import { StepsSection } from "@/components/sections/steps-section";
import { StringsSection } from "@/components/sections/strings-section";

export default function Home() {
  return (
    <RequestProvider>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <StringsSection />
        <CelebrationsSection />
        <StepsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <RequestGuide />
    </RequestProvider>
  );
}
