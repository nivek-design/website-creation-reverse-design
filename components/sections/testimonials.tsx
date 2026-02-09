"use client"

import { FadeIn } from "@/components/animations/fade-in"
import { Marquee } from "@/components/animations/marquee"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Nosso faturamento aumentou 180% em apenas 3 meses. O investimento se pagou na primeira semana!",
    name: "Laura Rossini",
    role: "CEO, Laura Rossini Advocacia",
    initials: "LR",
  },
  {
    quote:
      "Nunca vi resultados tao rapidos. Em 15 dias ja estavamos tendo mais agendamentos que conseguiamos atender.",
    name: "Gustavo Zorzzela",
    role: "CEO, Odontologia Zorzzela",
    initials: "GZ",
  },
  {
    quote:
      "O e-commerce transformou nosso negocio. Vendas online superaram as vendas fisicas em apenas 2 meses.",
    name: "Ademir Santos",
    role: "CEO, Londrina EPI's",
    initials: "AS",
  },
]

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0]
}) {
  return (
    <div className="w-[380px] shrink-0 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 hover:border-primary/20 transition-all duration-300">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={`star-${testimonial.name}-${i}`}
            size={16}
            className="fill-amber-400 text-amber-400"
          />
        ))}
      </div>

      {/* Quote */}
      <div className="relative mb-6">
        <Quote className="absolute -top-2 -left-1 w-6 h-6 text-primary/20" />
        <p className="text-foreground/90 leading-relaxed pl-6">
          {testimonial.quote}
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            {testimonial.name}
          </p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background pointer-events-none" />

      <div className="relative z-10">
        {/* Section header */}
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto px-6 mb-4">
            <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
              Depoimentos
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance mb-4">
              Mais de{" "}
              <span className="gradient-text">50 Empresas</span>{" "}
              Ja Transformaram Seus Resultados
            </h2>
            <p className="text-muted-foreground text-lg">
              Veja o que nossos clientes estao dizendo sobre os resultados
              extraordinarios
            </p>
          </div>
        </FadeIn>

        {/* Marquee testimonials */}
        <FadeIn delay={200}>
          <Marquee className="py-8" speed={40}>
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </Marquee>
        </FadeIn>

        {/* Urgency CTA */}
        <FadeIn delay={300}>
          <div className="text-center px-6 mt-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl border border-chart-3/30 bg-chart-3/5 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
              <p className="text-sm md:text-base text-foreground">
                <span className="font-bold">
                  {"Cada Dia de Atraso Sao R$ 1.000+ Perdidos."}
                </span>{" "}
                <span className="text-muted-foreground">
                  Nao deixe para amanha o que pode transformar seu negocio hoje.
                </span>
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
