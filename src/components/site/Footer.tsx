import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import logoAsset from "@/assets/aginorte-logo.png";

export function Footer() {
  const cols = [
    { t: "Soluções", l: ["Desenvolvimento Web", "Sistemas SaaS", "Apps Mobile", "Consultoria"] },
    { t: "Educação", l: ["Cursos Técnicos", "Pós-Graduação EAD", "Plataforma EAD", "Certificações"] },
    { t: "Empresa", l: ["Sobre", "Blog", "Portfólio", "Contato"] },
  ];
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-5 gap-12 pb-12 border-b border-white/10">
          <div className="lg:col-span-2">
            <img
              src={logoAsset}
              alt="AGINORTE Soluções"
              className="h-10 sm:h-11 md:h-12 w-auto object-contain"
              width={662}
              height={155}
              sizes="(max-width: 640px) 180px, 240px"
              decoding="async"
              loading="lazy"
            />
            <p className="mt-5 text-sm text-white/60 max-w-sm leading-relaxed">
              Transformação digital, educação e inovação para empresas que querem crescer
              com tecnologia de ponta.
            </p>
            <div className="mt-6 flex gap-3">
              {[Linkedin, Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 grid place-items-center hover:bg-gradient-accent hover:border-transparent transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.t}>
              <h4 className="font-heading font-semibold mb-4">{c.t}</h4>
              <ul className="space-y-3 text-sm text-white/60">
                {c.l.map((i) => (<li key={i}><a href="#" className="hover:text-white transition-colors">{i}</a></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-white/50">
          <span>© {new Date().getFullYear()} AGINORTE SOLUÇÕES. Todos os direitos reservados.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacidade (LGPD)</a>
            <a href="#" className="hover:text-white">Termos de uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}