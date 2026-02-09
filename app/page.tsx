import { Navbar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { Problem } from "@/components/sections/problem"
import { Services } from "@/components/sections/services"
import { Testimonials } from "@/components/sections/testimonials"
import { Differentiators } from "@/components/sections/differentiators"
import { Results } from "@/components/sections/results"
import { FinalCta } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <Testimonials />
      <Differentiators />
      <Results />
      <FinalCta />
      <Footer />
    </main>
  )
}
