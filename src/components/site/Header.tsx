import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/aginorte-logo.png";

const NAV = [
  "Home", "Sobre", "Soluções", "SaaS", "Cursos EAD",
  "Pós-Graduação", "Consultoria", "Robótica", "Blog", "Contato",
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl shadow-glass border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-18 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <img
            src={logoAsset}
            alt="AGINORTE Soluções"
            className="h-8 sm:h-9 md:h-11 lg:h-12 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
            width={662}
            height={155}
            sizes="(max-width: 640px) 140px, (max-width: 1024px) 200px, 260px"
            decoding="async"
            loading="eager"
            fetchPriority="high"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {NAV.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-").replace(/ó/g, "o").replace(/õ/g, "o").replace(/ç/g, "c")}`}
              className={`transition-colors hover:text-accent ${
                scrolled ? "text-foreground/80" : "text-white/90"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden md:inline-flex items-center rounded-full bg-gradient-accent text-white px-5 py-2.5 text-sm font-semibold shadow-glow-orange hover:scale-[1.03] transition-transform"
          >
            Solicitar proposta
          </a>
          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-md ${scrolled ? "text-foreground" : "text-white"}`}
            aria-label="menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-background border-t border-border"
        >
          <div className="px-6 py-4 grid gap-3">
            {NAV.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="py-2 text-foreground/80" onClick={() => setOpen(false)}>
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}