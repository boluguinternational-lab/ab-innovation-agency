import Image from 'next/image'
import { ArrowRight, Activity, Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const highlights = [
  'A senior team spanning design, engineering, and growth',
  'Trusted by startups, enterprises, and public institutions',
  'Delivery across 12+ countries and 3 continents',
]

export function Story() {
  return (
    <section id="story" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Left: image collage */}
        <Reveal className="relative">
          <div className="grid grid-cols-5 grid-rows-6 gap-4 sm:h-[520px]">
            <div className="col-span-3 row-span-6 overflow-hidden rounded-3xl border border-border shadow-xl">
              <Image
                src="/images/story-dev.png"
                alt="An AB INNOVATION developer building a product interface"
                width={480}
                height={640}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 overflow-hidden rounded-3xl border border-border shadow-xl">
              <Image
                src="/images/story-office.png"
                alt="AB INNOVATION strategists in a client workshop"
                width={360}
                height={280}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-2 row-span-3 flex flex-col justify-center rounded-3xl border border-border bg-navy p-6 text-navy-foreground shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                <Activity className="h-5 w-5" />
              </span>
              <p className="mt-4 text-3xl font-bold text-white">99.98%</p>
              <p className="mt-1 text-sm text-white/70">Platform uptime</p>
            </div>
          </div>

          {/* Floating analytics card */}
          <div className="animate-float-slow absolute -bottom-6 left-6 hidden rounded-2xl border border-border bg-background p-4 shadow-2xl sm:block">
            <p className="text-xs text-muted-foreground">Client retention</p>
            <p className="text-2xl font-bold text-navy">98%</p>
            <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-accent">
              <div className="h-full w-[98%] rounded-full bg-primary" />
            </div>
          </div>
        </Reveal>

        {/* Right: copy */}
        <Reveal delay={120}>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Our Story
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            A decade of building digital businesses.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Founded to prove that world-class digital products can be built from Africa for
            the world, AB INNOVATION has grown into a multidisciplinary studio trusted by ambitious
            teams everywhere. We pair deep craft with rigorous engineering to ship work that
            lasts.
          </p>

          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-base text-foreground">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
          >
            More About Us
            <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
