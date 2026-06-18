import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contato" className="py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
            <span className="h-px w-8 bg-accent" /> Contato
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight leading-tight">
            Vamos conversar sobre o seu projeto.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Nosso time responde em até 24 horas em dias úteis. Conte um pouco sobre o seu desafio
            e indicaremos a melhor solução.
          </p>
          <div className="mt-10 space-y-5">
            {[
              { icon: Phone, l: "WhatsApp", v: "+55 (00) 00000-0000" },
              { icon: Mail, l: "E-mail", v: "contato@aginorte.com.br" },
              { icon: MapPin, l: "Endereço", v: "Av. Principal, 1000 — Brasil" },
            ].map((c) => (
              <div key={c.l} className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-lg bg-gradient-brand text-white grid place-items-center shrink-0">
                  <c.icon size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.l}</div>
                  <div className="font-semibold">{c.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="lg:col-span-3 p-8 md:p-10 rounded-3xl bg-card border border-border shadow-card grid gap-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Nome" name="name" placeholder="Seu nome completo" />
            <Field label="Empresa" name="company" placeholder="Nome da empresa" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="WhatsApp" name="phone" placeholder="(00) 00000-0000" />
            <Field label="E-mail" name="email" type="email" placeholder="voce@empresa.com" />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Serviço de interesse</label>
            <select className="h-12 px-4 rounded-lg border border-input bg-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
              <option>Desenvolvimento Web</option>
              <option>Sistema SaaS / CRM / ERP</option>
              <option>Aplicativo Mobile</option>
              <option>Consultoria & IA</option>
              <option>Cursos & EAD</option>
              <option>Robótica & Automação</option>
              <option>Outro</option>
            </select>
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Mensagem</label>
            <textarea rows={4} placeholder="Conte sobre o seu projeto..." className="px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none" />
          </div>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand text-white px-8 py-4 font-semibold shadow-glow hover:scale-[1.02] transition-transform"
          >
            {sent ? "Mensagem enviada ✓" : (<>Enviar mensagem <Send size={16} /></>)}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input
        id={name} name={name} type={type} placeholder={placeholder}
        className="h-12 px-4 rounded-lg border border-input bg-background focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
      />
    </div>
  );
}