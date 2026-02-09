"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren } from "@/components/animations/stagger-children"
import {
  Globe,
  BarChart3,
  Camera,
  Share2,
  Bot,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Globe,
    title: "Websites que Vendem 24/7",
    description:
      "Sites que nao apenas impressionam, mas convertem visitantes em clientes pagantes. Design estrategico + otimizacao para conversao = Mais vendas automaticas.",
    features: [
      "Landing Pages de Alta Conversao",
      "E-commerce Otimizado para Vendas",
      "SEO que Domina o Google",
    ],
    cta: "Descobrir Como Vender Mais",
    featured: true,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    icon: BarChart3,
    title: "Google Ads que Multiplicam Vendas",
    description:
      "Campanhas cientificas que garantem mais clientes com menor investimento. Cada clique e calculado para gerar resultado real no seu faturamento.",
    features: [
      "ROI Garantido de 300%+",
      "Otimizacao Diaria por IA",
      "Relatorios Transparentes",
    ],
    cta: "Multiplicar Vendas Agora",
    featured: true,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    icon: Camera,
    title: "Marketing Aereo Cinematografico",
    description:
      "Imagens que fazem seus clientes pararem o scroll. Conteudo visual de cinema que eleva sua marca ao proximo nivel.",
    badge: "Filmagem 4K Ultra HD",
    cta: "Ver o Diferencial",
    featured: false,
    span: "md:col-span-2",
  },
  {
    icon: Share2,
    title: "Redes Sociais que Convertem",
    description:
      "Transformamos seguidores em clientes fieis. Estrategia + conteudo viral + vendas automaticas.",
    badge: "+200% Engajamento",
    cta: "Viralizar Agora",
    featured: false,
    span: "md:col-span-1",
  },
  {
    icon: Bot,
    title: "IA que Vende por Voce",
    description:
      "Chatbots inteligentes que atendem, qualificam e vendem 24/7. Sua empresa no piloto automatico.",
    badge: "Atendimento 24/7",
    cta: "Automatizar Vendas",
    featured: false,
    span: "md:col-span-1",
  },
]

export function Services() {
  return (
    <section id="servicos" className="relative py-24 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section header */}
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
              O que fazemos
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4">
              Nossos{" "}
              <span className="gradient-text">Servicos Exclusivos</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Cada servico e uma arma poderosa para dominar seu mercado e deixar a
              concorrencia para tras
            </p>
          </div>
        </FadeIn>

        {/* Bento grid for services */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <FadeIn
              key={service.title}
              delay={i * 100}
              className={cn(service.span)}
            >
              <div
                className={cn(
                  "group relative h-full rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/30 transition-all duration-300 flex flex-col",
                  service.featured && "justify-between"
                )}
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-5">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features list (for featured cards) */}
                {service.features && (
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-foreground/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Badge (for non-featured cards) */}
                {service.badge && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-5 w-fit">
                    {service.badge}
                  </div>
                )}

                {/* CTA */}
                <div className="mt-auto">
                  <a
                    href="#cta"
                    className="group/cta inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    {service.cta}
                    <ArrowRight
                      size={14}
                      className="group-hover/cta:translate-x-1 transition-transform"
                    />
                  </a>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
