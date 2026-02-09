"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { AnimatedCounter } from "@/components/animations/animated-counter"
import { StaggerChildren } from "@/components/animations/stagger-children"
import { AlertTriangle, TrendingDown, Clock, ArrowRight } from "lucide-react"

const painPoints = [
  {
    icon: TrendingDown,
    value: 73,
    suffix: "%",
    label: "das empresas perdem clientes por nao ter presenca digital forte",
    color: "text-chart-3",
    bg: "bg-chart-3/10",
  },
  {
    icon: AlertTriangle,
    value: 50,
    prefix: "R$ ",
    suffix: "k",
    label: "e o valor medio perdido por ano sem estrategia digital adequada",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: Clock,
    value: 3,
    suffix: " seg",
    label: "e o tempo que voce tem para impressionar um cliente online",
    color: "text-primary",
    bg: "bg-primary/10",
  },
]

export function Problem() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section intro */}
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-6">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Nao somos apenas uma agencia de marketing digital
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Somos arquitetos do sucesso, especialistas em transformar empresas
              comuns em lideres extraordinarios de mercado.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="text-center max-w-3xl mx-auto mb-16 mt-16">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4">
              Seu Negocio Esta{" "}
              <span className="gradient-text">Perdendo Dinheiro</span>{" "}
              Todos os Dias
            </h2>
            <p className="text-muted-foreground text-lg">
              Enquanto voce nao investe em marketing digital estrategico, seus
              concorrentes estao conquistando seus clientes
            </p>
          </div>
        </FadeIn>

        {/* Pain point cards */}
        <StaggerChildren
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          staggerDelay={150}
        >
          {painPoints.map((point) => (
            <div
              key={point.label}
              className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${point.bg} mb-6`}
              >
                <point.icon className={`w-6 h-6 ${point.color}`} />
              </div>
              <div className="font-display text-4xl font-bold text-foreground mb-3">
                <AnimatedCounter
                  end={point.value}
                  prefix={point.prefix}
                  suffix={point.suffix}
                  duration={1800}
                />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {point.label}
              </p>
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </StaggerChildren>

        {/* Solution CTA */}
        <FadeIn delay={300}>
          <div className="text-center">
            <p className="text-lg font-medium text-foreground mb-2">
              Mas ha uma solucao...
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Com nossa metodologia proprietaria, transformamos sua presenca
              digital em uma maquina de vendas que trabalha 24/7 para voce
            </p>
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-primary"
            >
              Quero a Solucao Agora
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
