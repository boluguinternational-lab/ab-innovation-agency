import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const platforms = [
  'WordPress',
  'Shopify',
  'Webflow',
  'Laravel',
  'Next.js',
  'React',
  'WooCommerce',
  'Custom Stack',
]

export function Platforms() {
  return (
    <section className="bg-navy py-20 text-navy-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
              Platforms
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Platform agnostic. Outcome obsessed.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-white/70">
              We meet you where you are. Whether you need a lightning-fast custom build or a
              proven CMS, we choose the right technology for your goals, never the other way
              around.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Platforms
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>

          <Reveal delay={120}>
            <ul className="flex flex-wrap gap-3">
              {platforms.map((p) => (
                <li key={p}>
                  <span className="inline-flex cursor-default items-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/20 hover:text-white">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
