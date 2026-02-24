import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TopBanner } from "@/components/layout/TopBanner";
import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { Experience } from "@/components/sections/Experience";
import { Portfolio } from "@/components/sections/Portfolio";
import { AIProducts } from "@/components/sections/AIProducts";
import { Skills } from "@/components/sections/Skills";
import { Mentorship } from "@/components/sections/Mentorship";
import { Contact } from "@/components/sections/Contact";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SectionNav } from "@/components/ui/SectionNav";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SectionNav />
      <TopBanner />
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <Experience />
        <Portfolio />
        <AIProducts />
        <Skills />
        <Mentorship />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
