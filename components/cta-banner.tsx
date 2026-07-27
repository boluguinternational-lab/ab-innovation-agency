import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function CtaBanner() {
  return (
    <section className="px-5 py-10 lg:px-8 lg:py-16">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-16 text-center shadow-2xl shadow-navy/30 sm:px-12 lg:py-24">
          {/* subtle gradient overlay accents */}
          <div className="pointer-events-none absolute inset-0">
            <div className="animate-float-slow absolute -left-16 -top-16 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
            <div className="animate-float-slower absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Take a closer look at our work.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-white/70">
              Explore the products, brands, and platforms we&apos;ve helped bring to life, and
              imagine what we could build together.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#story"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                View Portfolio
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#insights"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                Read Insights
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
