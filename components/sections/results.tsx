"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { AnimatedCounter } from "@/components/animations/animated-counter"

const results = [
  { end: 50, suffix: "+", label: "Clientes Atendidos" },
  { end: 95, suffix: "%", label: "Taxa de Retencao" },
  { end: 200, suffix: "+", label: "Campanhas Gerenciadas" },
  { end: 500, prefix: "R$", suffix: " Mil", label: "Investimento Gerenciado" },
]

export function Results() {
  return (
    <section id="resultados" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Nosso impacto
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4">
              Resultados que{" "}
              <span className="gradient-text">Entregamos</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Numeros que comprovam nossa eficiencia
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {results.map((result) => (
              <div
                key={result.label}
                className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 text-center hover:border-primary/30 transition-all duration-300"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
                  <AnimatedCounter
                    end={result.end}
                    prefix={result.prefix}
                    suffix={result.suffix}
                    duration={2500}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{result.label}</p>

                {/* Decorative top border accent */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary/50 rounded-b group-hover:w-24 transition-all duration-300" />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
