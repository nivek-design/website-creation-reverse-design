"use client"

import { Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react"

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

const footerLinks = [
  {
    title: "Servicos",
    links: [
      { label: "Websites", href: "#servicos" },
      { label: "Google Ads", href: "#servicos" },
      { label: "Drone Marketing", href: "#servicos" },
      { label: "Redes Sociais", href: "#servicos" },
      { label: "IA & Chatbots", href: "#servicos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre nos", href: "#diferenciais" },
      { label: "Resultados", href: "#resultados" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "Contato", href: "#cta" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-display text-xl font-bold text-foreground">
                DESIGN
              </span>
              <span className="font-display text-xl font-bold gradient-text">
                REVERSE
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              Desconstruindo o comum, projetando o extraordinario. Agencia de
              marketing digital focada em resultados reais para o seu negocio.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                Londrina, PR - Brasil
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                contato@designreverse.com.br
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                (43) 9 9999-9999
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border/50 bg-secondary/30 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold text-foreground uppercase tracking-wider mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {"\u00A9"} {new Date().getFullYear()} Design Reverse. Todos os
            direitos reservados.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Politica de Privacidade
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
