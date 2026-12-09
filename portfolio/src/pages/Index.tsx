import { Header } from "@/components/Header";
import { ConsentBanner } from "@/components/ConsentBanner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { Niches } from "@/components/sections/Niches";
import { Work } from "@/components/sections/Work";
import { TestSection } from "@/components/sections/TestSection";
import { Method } from "@/components/sections/Method";
import { Pricing } from "@/components/sections/Pricing";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SkipLink } from "@/components/SkipLink";
import { useSiteMotion } from "@/hooks/use-site-motion";

const Index = () => {
  useSiteMotion();
  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo">
        <Hero />
        <Niches />
        <Work />
        <TestSection />
        <Method />
        <Pricing />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ConsentBanner />
    </>
  );
};

export default Index;
