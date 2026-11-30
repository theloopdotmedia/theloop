import { Cta } from "@/components/sections/cta";
import { Capabilities } from "@/components/sections/home/capabilities";
import { Hero } from "@/components/sections/home/hero";
import { Manifesto } from "@/components/sections/home/manifesto";
import { Numbers } from "@/components/sections/home/numbers";
import { Process } from "@/components/sections/home/process";
import { SelectedWork } from "@/components/sections/home/selected-work";

const TOTAL = 6;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto index={1} total={TOTAL} />
      <Capabilities index={2} total={TOTAL} />
      <SelectedWork index={3} total={TOTAL} />
      <Process index={4} total={TOTAL} />
      <Numbers index={5} total={TOTAL} />
      <Cta index={6} total={TOTAL} />
    </>
  );
}
