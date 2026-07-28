import { Hero } from "@/components/sections/hero";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Services } from "@/components/sections/services";
import { Technologies } from "@/components/sections/technologies";
import { About } from "@/components/sections/about";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <FeaturedWork />
      <Services />
      <Technologies />
      <About />
      <CTA />
    </main>
  );
}
