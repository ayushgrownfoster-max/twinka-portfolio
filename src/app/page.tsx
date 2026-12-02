import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { NavigationRail } from "@/components/NavigationRail";
import { ServicesSection } from "@/components/ServicesSection";
import { VoicesSection } from "@/components/VoicesSection";
import { WorkflowFaqSection } from "@/components/WorkflowFaqSection";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      <NavigationRail />
      <main id="top" className="pt-14 md:pt-0 md:pl-14 min-h-screen">
        <HeroSection />
        <ServicesSection />
        <VoicesSection />
        <WorkSection />
        <WorkflowFaqSection />
        <FooterSection />
      </main>
    </>
  );
}
