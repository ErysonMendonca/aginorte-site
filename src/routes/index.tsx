import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About, Solutions, Consulting, Courses, CTA } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AGINORTE SOLUÇÕES — Tecnologia, Educação e Inovação" },
      { name: "description", content: "Sites, sistemas SaaS, aplicativos, consultoria estratégica, cursos EAD, robótica e IA para transformar o seu negócio." },
      { property: "og:title", content: "AGINORTE SOLUÇÕES — Transformação Digital e Educação" },
      { property: "og:description", content: "Sites, sistemas SaaS, capacitação profissional, robótica e consultoria estratégica." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Solutions />
        <Consulting />
        <Courses />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <a
        href="https://wa.me/5500000000000"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-gradient-accent text-white grid place-items-center shadow-glow-orange hover:scale-110 transition-transform"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
