"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren } from "@/components/animations/stagger-children"
import {
  Target,
  Users,
  Cpu,
  Eye,
  Layers,
  GraduationCap,
  CheckCircle2,
} from "lucide-react"

const differentiators = [
  {
    icon: Target,
    title: "Foco em Resultados",
    description:
      "Trabalhamos com metas claras e mensuraveis, garantindo que cada acao gere retorno para seu negocio.",
    metric: "+38%",
    metricLabel: "ROI medio para clientes",
    features: [
      "Estrategias orientadas por dados",
      "ROI mensuravel e transparente",
      "Otimizacao continua de campanhas",
    ],
  },
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description:
      "Cada cliente e unico. Desenvolvemos estrategias sob medida para atender as necessidades especificas do seu negocio.",
    metric: "94%",
    metricLabel: "taxa de satisfacao",
    features: [
      "Gerente de conta dedicado",
      "Reunioes semanais de alinhamento",
      "Suporte prioritario",
    ],
  },
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    description:
      "Utilizamos as ferramentas e tecnologias mais avancadas do mercado para garantir os melhores resultados.",
    metric: "8+",
    metricLabel: "ferramentas premium",
    features: [
      "Ferramentas de analise avancadas",
      "Automacao de marketing",
      "Inteligencia artificial aplicada",
    ],
  },
  {
    icon: Eye,
    title: "Transparencia Total",
    description:
      "Relatorios detalhados e comunicacao clara para que voce acompanhe cada etapa do processo e os resultados obtidos.",
    metric: "24/7",
    metricLabel: "acesso a dashboards",
    features: [
      "Dashboards em tempo real",
      "Relatorios detalhados semanais",
      "Acesso direto as metricas",
    ],
  },
  {
    icon: Layers,
    title: "Estrategia Integrada",
    description:
      "Abordagem holistica que integra diferentes canais e taticas para maximizar o impacto das suas campanhas.",
    metric: "360\u00B0",
    metricLabel: "visao de marketing",
    features: [
      "Marketing omnichannel",
      "Comunicacao consistente",
      "Jornada do cliente otimizada",
    ],
  },
  {
    icon: GraduationCap,
    title: "Equipe Especializada",
    description:
      "Profissionais altamente qualificados e certificados nas principais plataformas de marketing digital.",
    metric: "3+",
    metricLabel: "especialistas certificados",
    features: [
      "Profissionais certificados",
      "Treinamento constante",
      "Especialistas por canal",
    ],
  },
]

export function Differentiators() {
  return (
    <section id="diferenciais" className="relative py-24 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section header */}
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Por que nos escolher
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4">
              Nossos{" "}
              <span className="gradient-text">Diferenciais</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              O que nos torna a escolha certa para impulsionar seu negocio no
              ambiente digital e superar a concorrencia.
            </p>
          </div>
        </FadeIn>

        {/* Differentiator cards grid */}
        <StaggerChildren
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={100}
        >
          {differentiators.map((diff) => (
            <div
              key={diff.title}
              className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-7 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10">
                  <diff.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-right">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {diff.metric}
                  </span>
                  <p className="text-xs text-muted-foreground">
                    {diff.metricLabel}
                  </p>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {diff.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                {diff.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {diff.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground/70"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  )
}
