import { Hero } from "@/components/sections/hero";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { Features } from "@/components/sections/features";
import { Stats } from "@/components/sections/stats";
import { Research } from "@/components/sections/research";
import { Models } from "@/components/sections/models";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <Features />
      <Stats />
      <Research />
      <Models />
      <CTA />
    </>
  );
}
