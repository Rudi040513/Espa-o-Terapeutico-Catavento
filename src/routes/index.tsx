import { createFileRoute } from "@tanstack/react-router";
import { ContactSection, Footer, WhatsAppFloat } from "@/components/landing/ContactSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { JourneySection } from "@/components/landing/JourneySection";
import { PlansSection } from "@/components/landing/PlansSection";
import { ServicesSection } from "@/components/landing/ServicesSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Catavento Espaço Terapêutico | Clínica multidisciplinar em Gravataí" },
      {
        name: "description",
        content:
          "Fonoaudiologia, Terapia Ocupacional, Psicologia, Fisioterapia, Psicomotricidade, Psicopedagogia e Musicoterapia em Gravataí - RS.",
      },
      { property: "og:title", content: "Catavento Espaço Terapêutico" },
      {
        property: "og:description",
        content: "O movimento que desenvolve. Clínica multidisciplinar infantil em Gravataí - RS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <JourneySection />
        <PlansSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
