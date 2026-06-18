import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-tech.jpg";

const VIDEO_SRC =
  "https://cdn.coverr.co/videos/coverr-data-network-visualization-3603/1080p.mp4";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Respect user preferences and slow networks
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as any).connection;
    const saveData = conn?.saveData;
    const slow = conn?.effectiveType && /(^|-)(2g|slow-2g)$/.test(conn.effectiveType);
    if (reduced || saveData || slow) return;

    const trigger = () => setShouldLoad(true);
    const idle = (window as any).requestIdleCallback as
      | ((cb: () => void, opts?: { timeout: number }) => number)
      | undefined;
    const id = idle
      ? idle(trigger, { timeout: 2000 })
      : window.setTimeout(trigger, 1200);
    return () => {
      const cancel = (window as any).cancelIdleCallback as ((id: number) => void) | undefined;
      if (idle && cancel) cancel(id as number);
      else window.clearTimeout(id as number);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const v = videoRef.current;
    if (!v) return;
    v.load();
    const onReady = () => {
      setReady(true);
      v.play().catch(() => {});
    };
    v.addEventListener("loadeddata", onReady, { once: true });
    return () => v.removeEventListener("loadeddata", onReady);
  }, [shouldLoad]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={heroImg}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          {shouldLoad && <source src={VIDEO_SRC} type="video/mp4" />}
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue-deep/95 via-brand-blue-deep/85 to-brand-blue/75" />
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs text-white mb-8"
        >
          <Sparkles size={14} className="text-brand-orange" />
          Tecnologia • Educação • Inteligência Artificial
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-bold text-white text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] tracking-tight max-w-5xl"
        >
          Transformando empresas <br />
          através da{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-brand-orange to-yellow-300 bg-clip-text text-transparent">
              tecnologia
            </span>
          </span>{" "}
          e da educação.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
        >
          Sites, sistemas SaaS, capacitação profissional, robótica e consultoria estratégica
          para acelerar o crescimento do seu negócio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-accent text-white px-7 py-4 font-semibold shadow-glow-orange hover:scale-[1.04] transition-transform"
          >
            Solicitar proposta
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/5500000000000"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white px-7 py-4 font-semibold hover:bg-white/20 transition-colors"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href="#solucoes"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white px-3 py-4 font-medium"
          >
            Conheça nossas soluções →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
        >
          {[
            { v: "+500", l: "Empresas atendidas" },
            { v: "+1.2k", l: "Projetos entregues" },
            { v: "+15k", l: "Alunos formados" },
            { v: "+10", l: "Anos de mercado" },
          ].map((s) => (
            <div key={s.l} className="border-l-2 border-brand-orange/70 pl-4">
              <div className="font-heading font-bold text-3xl text-white">{s.v}</div>
              <div className="text-xs text-white/70 mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}