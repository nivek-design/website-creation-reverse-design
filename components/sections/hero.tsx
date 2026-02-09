"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren } from "@/components/animations/stagger-children"
import { Particles } from "@/components/animations/particles"
import { AnimatedCounter } from "@/components/animations/animated-counter"
import { ArrowRight, Play } from "lucide-react"

const stats = [
  { end: 200, suffix: "%", label: "Aumento Medio em Vendas" },
  { end: 50, suffix: "+", label: "Empresas Transformadas" },
  { end: 24, suffix: "/7", label: "Suporte Especializado" },
  { end: 300, suffix: "%", label: "ROI Medio" },
]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background effects */}
      <Particles className="opacity-40" quantity={40} />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[100px] animate-pulse-glow pointer-events-none" style={{ animationDelay: "1.5s" }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <FadeIn delay={0} duration={500}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/60 bg-secondary/50 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-muted-foreground">
                Marketing Agency
              </span>
            </div>
          </FadeIn>

          {/* Main heading */}
          <FadeIn delay={100} duration={700}>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-balance mb-6">
              <span className="text-foreground">Desconstruindo o comum,</span>
              <br />
              <span className="text-foreground">projetando o </span>
              <span className="gradient-text">Extraordinario.</span>
            </h1>
          </FadeIn>

          {/* Subtitle */}
          <FadeIn delay={250} duration={600}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10">
              Marketing digital que quebra padroes. Criamos estrategias focadas em
              conversao, visibilidade e crescimento extraordinario que seus
              concorrentes nao conseguem igualar.
            </p>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={400} duration={500}>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cta"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-medium text-base hover:opacity-90 transition-all glow-primary"
              >
                Quero Crescer Agora
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#depoimentos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-border/60 text-foreground font-medium text-base hover:bg-secondary/50 transition-colors bg-transparent"
              >
                <Play size={16} />
                Ver Cases de Sucesso
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Stats bar */}
        <FadeIn delay={600} duration={700} direction="up" distance={40}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-border/40">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center md:items-center px-6 py-4"
              >
                <span className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    duration={2200}
                  />
                </span>
                <span className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}
