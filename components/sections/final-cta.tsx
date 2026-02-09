"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { Particles } from "@/components/animations/particles"
import { ArrowRight, Zap } from "lucide-react"

export function FinalCta() {
  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-3/5 pointer-events-none" />
      <Particles className="opacity-30" quantity={30} color="139, 92, 246" />

      {/* Gradient orbs */}
      <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-primary/15 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-60 h-60 bg-accent/10 rounded-full blur-[80px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-8">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              Transforme seu negocio agora
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h2 className="font-display text-3xl md:text-4xl lg:text-6xl font-bold text-foreground text-balance mb-6 leading-tight">
            Pronto para{" "}
            <span className="gradient-text">Dominar seu Mercado?</span>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Nao perca mais tempo competindo por migalhas. Torne-se o lider
            absoluto do seu segmento com nossas estrategias exclusivas de
            marketing digital.
          </p>
        </FadeIn>

        <FadeIn delay={350}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-all glow-primary"
            >
              DOMINAR MEU MERCADO AGORA
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl border border-border/60 text-foreground font-medium text-lg hover:bg-secondary/50 transition-colors bg-transparent"
            >
              Ver Todos os Servicos
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
