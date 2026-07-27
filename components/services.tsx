import {
  Code2,
  PenTool,
  Megaphone,
  Palette,
  Accessibility,
  Cloud,
  Headphones,
  Bot,
  ArrowRight,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Fast, scalable websites and web apps built on modern, future-proof stacks.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'Research-driven interfaces that are intuitive, beautiful, and convert.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Full-funnel campaigns that grow reach, pipeline, and revenue.',
  },
  {
    icon: Palette,
    title: 'Branding',
    description: 'Distinctive brand systems and identities that command attention.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility Consulting',
    description: 'WCAG-compliant experiences that work beautifully for everyone.',
  },
  {
    icon: Cloud,
    title: 'Cloud Hosting',
    description: 'Reliable, secure infrastructure with global edge performance.',
  },
  {
    icon: Headphones,
    title: 'Client Support Services',
    description: 'Dedicated teams keeping your products running and users happy.',
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Intelligent workflows and agents that scale your operations.',
  },
]

export function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Capabilities
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            End-to-end capability.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            From first sketch to global scale, we bring every discipline under one roof so
            your product ships faster and performs better.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 4) * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-all duration-300 group-hover:opacity-100"
                >
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
