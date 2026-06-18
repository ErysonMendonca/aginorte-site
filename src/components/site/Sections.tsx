import { motion } from "framer-motion";
import { useState } from "react";
import {
  Code2, Database, Smartphone, GraduationCap, Bot, Leaf,
  BookOpen, Target, TrendingUp, Brain, Zap, ShieldCheck,
  Globe, Cpu, BarChart3, Rocket, ArrowRight,
} from "lucide-react";
// Responsive AVIF + WebP + JPEG fallback generated at build time by vite-imagetools
import courseIaAvif from "@/assets/course-ia.jpg?w=480;800;1200&format=avif&as=srcset";
import courseIaWebp from "@/assets/course-ia.jpg?w=480;800;1200&format=webp&as=srcset";
import courseIa from "@/assets/course-ia.jpg?w=800&format=jpg";
import courseFullstackAvif from "@/assets/course-fullstack.jpg?w=480;800;1200&format=avif&as=srcset";
import courseFullstackWebp from "@/assets/course-fullstack.jpg?w=480;800;1200&format=webp&as=srcset";
import courseFullstack from "@/assets/course-fullstack.jpg?w=800&format=jpg";
import courseGestaoAvif from "@/assets/course-gestao.jpg?w=480;800;1200&format=avif&as=srcset";
import courseGestaoWebp from "@/assets/course-gestao.jpg?w=480;800;1200&format=webp&as=srcset";
import courseGestao from "@/assets/course-gestao.jpg?w=800&format=jpg";
import solWeb from "@/assets/sol-web.jpg";
import solSaas from "@/assets/sol-saas.jpg";
import solMobile from "@/assets/sol-mobile.jpg";
import solIa from "@/assets/sol-ia.jpg";
import solRobotica from "@/assets/sol-robotica.jpg";
import solCursos from "@/assets/sol-cursos.jpg";
import solNaturais from "@/assets/sol-naturais.jpg";
import solLivraria from "@/assets/sol-livraria.jpg";

function LazyImage({
  src,
  alt,
  className,
  width,
  height,
  sources,
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sources?: { type: string; srcSet: string }[];
  sizes?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 bg-muted animate-pulse" aria-hidden="true" />
      )}
      <picture>
        {sources?.map((s) => (
          <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
        ))}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={width}
          height={height}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          className={`${className ?? ""} transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      </picture>
    </>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export function SectionHeader({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp} className="max-w-3xl mb-14">
      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
        <span className="h-px w-8 bg-accent" />
        {kicker}
      </div>
      <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground tracking-tight leading-tight">
        {title}
      </h2>
      {sub && <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{sub}</p>}
    </motion.div>
  );
}

export function About() {
  const cards = [
    { icon: Target, t: "Missão", d: "Impulsionar o sucesso de empresas e pessoas com tecnologia e educação de alto nível." },
    { icon: Globe, t: "Visão", d: "Ser referência nacional em transformação digital e capacitação profissional." },
    { icon: ShieldCheck, t: "Valores", d: "Ética, inovação, excelência e compromisso com resultados reais." },
    { icon: Rocket, t: "Inovação", d: "Aplicamos IA, automação e novas tecnologias em todos os nossos projetos." },
  ];
  return (
    <section id="sobre" className="py-28 bg-secondary/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeader
            kicker="Quem somos"
            title="Tecnologia, educação e estratégia em um único parceiro."
            sub="A AGINORTE SOLUÇÕES atua na transformação digital de empresas, capacitação profissional e desenvolvimento de soluções inovadoras para o mercado nacional — combinando engenharia, inteligência artificial e metodologias de gestão modernas."
          />
          <a href="#solucoes" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            Ver nossas soluções <ArrowRight size={18} />
          </a>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"
            >
              <div className="h-11 w-11 rounded-lg bg-gradient-brand text-white grid place-items-center mb-4 group-hover:scale-110 transition-transform">
                <c.icon size={20} />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{c.t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Solutions() {
  const items = [
    { icon: Code2, t: "Desenvolvimento Web", d: "Sites corporativos, landing pages, portais, marketplaces e e-commerce.", img: solWeb },
    { icon: Database, t: "Sistemas SaaS", d: "CRM, ERP, gestão financeira, escolar, delivery e comercial.", img: solSaas },
    { icon: Smartphone, t: "Apps Mobile", d: "Aplicativos Android, iOS e corporativos sob medida.", img: solMobile },
    { icon: Brain, t: "Inteligência Artificial", d: "Automação, chatbots, análise de dados e IA aplicada ao negócio.", img: solIa },
    { icon: Bot, t: "Robótica & IoT", d: "Robótica educacional, automação industrial e sensores inteligentes.", img: solRobotica },
    { icon: GraduationCap, t: "Cursos & EAD", d: "Capacitação técnica, programação, gestão e pós-graduação online.", img: solCursos },
    { icon: Leaf, t: "Produtos Naturais", d: "Marketplace de própolis, mel, óleos, suplementos e cosméticos.", img: solNaturais },
    { icon: BookOpen, t: "Livraria Digital", d: "Livros técnicos, e-books, apostilas e cursos complementares.", img: solLivraria },
  ];
  return (
    <section id="solucoes" className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          kicker="Soluções"
          title="Um ecossistema completo para transformar seu negócio."
          sub="Da estratégia ao código, da capacitação à operação — entregamos soluções integradas que geram resultado."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/40 hover:shadow-card-hover hover:-translate-y-1 transition-all"
            >
              <div className="relative h-40 overflow-hidden bg-muted">
                <LazyImage
                  src={it.img}
                  alt={it.t}
                  width={800}
                  height={600}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute bottom-3 left-4 h-11 w-11 rounded-xl bg-gradient-brand text-white grid place-items-center shadow-lg">
                  <it.icon size={20} />
                </div>
              </div>
              <div className="relative p-6 pt-4">
                <h3 className="font-heading font-semibold text-lg mb-2">{it.t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Consulting() {
  const services = [
    { icon: Target, t: "Planejamento Estratégico" },
    { icon: TrendingUp, t: "Marketing Digital" },
    { icon: Brain, t: "Inteligência Artificial" },
    { icon: Zap, t: "Automação Comercial" },
    { icon: BarChart3, t: "Escalabilidade Empresarial" },
    { icon: Cpu, t: "Gestão de Processos" },
  ];
  const stats = [
    { v: "500+", l: "Empresas atendidas" },
    { v: "1.200+", l: "Projetos entregues" },
    { v: "15.000+", l: "Alunos formados" },
    { v: "98%", l: "Satisfação dos clientes" },
  ];
  return (
    <section id="consultoria" className="py-28 relative overflow-hidden bg-brand-dark text-white">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange mb-4">
            <span className="h-px w-8 bg-brand-orange" /> Consultoria
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight leading-tight">
            Alavancagem de negócios com inteligência e dados.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Atuamos lado a lado com sua equipe para identificar gargalos, automatizar processos
            e acelerar resultados com tecnologia de ponta.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {services.map((s) => (
              <div key={s.t} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="h-10 w-10 rounded-lg bg-gradient-accent grid place-items-center shrink-0">
                  <s.icon size={18} />
                </div>
                <span className="font-medium">{s.t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:pt-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-center hover:border-brand-orange/50 transition-colors"
            >
              <div className="font-heading font-bold text-5xl bg-gradient-to-br from-white to-brand-orange bg-clip-text text-transparent">
                {s.v}
              </div>
              <div className="mt-2 text-sm text-white/70">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Courses() {
  const categories = ["Informática", "Programação", "Marketing Digital", "Administração", "Gestão Empresarial", "Inteligência Artificial", "Robótica", "Empreendedorismo"];
  const featured = [
    { tag: "Pós-Graduação", t: "Inteligência Artificial Aplicada", d: "360h · EAD · Certificado MEC", img: courseIa, avif: courseIaAvif, webp: courseIaWebp },
    { tag: "Curso Técnico", t: "Desenvolvimento Full-Stack", d: "120h · Mentoria ao vivo", img: courseFullstack, avif: courseFullstackAvif, webp: courseFullstackWebp },
    { tag: "Pós-Graduação", t: "Gestão de Projetos & Ciência de Dados", d: "400h · EAD", img: courseGestao, avif: courseGestaoAvif, webp: courseGestaoWebp },
  ];
  return (
    <section id="cursos-ead" className="py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          kicker="Cursos & Pós-Graduação EAD"
          title="Educação que transforma carreiras."
          sub="Catálogo completo de cursos técnicos, livres e pós-graduações com plataforma EAD própria e corpo docente especialista."
        />
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <span key={c} className="px-4 py-2 rounded-full bg-card border border-border text-sm hover:border-primary hover:text-primary cursor-pointer transition-colors">
              {c}
            </span>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all"
            >
              <div className="h-44 relative overflow-hidden">
                <LazyImage
                  src={f.img}
                  alt={f.t}
                  width={800}
                  height={800}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  sources={[
                    { type: "image/avif", srcSet: f.avif },
                    { type: "image/webp", srcSet: f.webp },
                  ]}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-blue/30 to-transparent" />
                <GraduationCap size={56} className="absolute bottom-5 right-5 text-white/40" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                  {f.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-2">{f.t}</h3>
                <p className="text-sm text-muted-foreground">{f.d}</p>
                <a href="#contato" className="mt-4 inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all">
                  Saiba mais <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        <motion.h2 {...fadeUp} className="font-heading font-bold text-4xl md:text-6xl tracking-tight leading-tight">
          Pronto para transformar <br /> o seu negócio?
        </motion.h2>
        <motion.p {...fadeUp} className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
          Fale com nossos especialistas e receba uma proposta personalizada em até 24 horas.
        </motion.p>
        <motion.div {...fadeUp} className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#contato" className="inline-flex items-center gap-2 rounded-full bg-gradient-accent text-white px-7 py-4 font-semibold shadow-glow-orange hover:scale-[1.04] transition-transform">
            Solicitar orçamento <ArrowRight size={18} />
          </a>
          <a href="https://wa.me/5500000000000" className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white px-7 py-4 font-semibold hover:bg-white/20 transition-colors">
            Falar no WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}