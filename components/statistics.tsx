import { Reveal } from '@/components/reveal'
import { CountUp } from '@/components/count-up'

const stats = [
  { value: 150, suffix: '+', label: 'Projects delivered' },
  { value: 40, suffix: '+', label: 'Global clients' },
  { value: 10, suffix: '+', label: 'Years of craft' },
  { value: 98, suffix: '%', label: 'Client retention' },
]

const partners = ['Real Estate', 'S&M Bs', 'Industries', 'Agencies', 'Brands', 'Non-Profit Organization']

export function Statistics() {
  return (
    <section id="stats" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            By the Numbers
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Impact you can measure.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                <p className="text-4xl font-bold text-primary sm:text-5xl">
                  <CountUp end={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-16">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Trusted by teams across Africa and beyond
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {partners.map((p) => (
              <li
                key={p}
                className="text-xl font-bold text-muted-foreground/50 grayscale transition-all duration-300 hover:text-navy hover:grayscale-0"
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
