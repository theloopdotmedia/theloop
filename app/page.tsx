import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyLoop } from "@/components/sections/why-loop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <SelectedWork />
      <WhyLoop />
      <Cta />
    </>
  );
}
