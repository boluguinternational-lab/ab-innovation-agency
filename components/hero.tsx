import Image from 'next/image'
import { ArrowRight, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react'
import { CountUp } from '@/components/count-up'

const stats = [
  { value: 150, suffix: '+', label: 'Projects' },
  { value: 10, suffix: '+', label: 'Years' },
  { value: 40, suffix: '+', label: 'Clients' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background wash + soft shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/60 via-background to-background" />
        <div className="animate-float-slow absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />
        <div className="animate-float-slower absolute right-0 top-48 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left */}
        <div className="max-w-xl">
          <span
            className="inline-flex animate-[fade-up_0.6s_ease-out] items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AB INNOVATION AGENCY • AFRICA
          </span>

          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl xl:text-7xl">
            Creating Digital Experiences That Drive growth In Africa.
          </h1>

          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            AB Innovation is a Ghanaian Tech Agency that offers web design, development,
            digital marketing, an agency helping ambitious brands compete - and win - on 
            the the world stage.
            We design, build, and scale premium web, product, and AI experiences for
            ambitious brands, blending African creativity with global engineering standards.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
            >
              Get Started
              <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-base font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent"
            >
              Learn More
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-bold text-navy sm:text-4xl">
                  <CountUp end={s.value} suffix={s.suffix} />
                </dd>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Right */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-navy/20">
            <Image
              src="/images/hero-team.png"
              alt="AB INNOVATION team of designers and developers collaborating in a modern office"
              width={720}
              height={820}
              priority
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-navy/5 to-transparent" />
          </div>

          {/* Floating UI card - top */}
          <div className="animate-float-slow absolute -left-4 top-10 hidden rounded-2xl border border-border bg-background/90 p-4 shadow-xl backdrop-blur-md sm:block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Avg. growth</p>
                <p className="text-lg font-bold text-navy">+218%</p>
              </div>
            </div>
          </div>

          {/* Floating UI card - bottom */}
          <div className="animate-float-slower absolute -right-3 bottom-10 hidden rounded-2xl border border-border bg-background/90 p-4 shadow-xl backdrop-blur-md sm:block">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--color-success)_15%,white)] text-[color:var(--color-success)]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Uptime</p>
                <p className="text-lg font-bold text-navy">99.98%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
