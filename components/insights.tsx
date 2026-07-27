import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const posts = [
  {
    category: 'AI & Automation',
    image: '/images/insight-ai.png',
    title: 'How AI agents are reshaping customer operations in 2026',
    excerpt:
      'Practical patterns for deploying reliable AI automation without losing the human touch.',
  },
  {
    category: 'Product Design',
    image: '/images/insight-design.png',
    title: 'Designing for trust: the anatomy of a high-converting interface',
    excerpt:
      'The subtle UX decisions that turn first-time visitors into loyal, paying customers.',
  },
  {
    category: 'Cloud & Infracture',
    image: '/images/insight-cloud.png',
    title: 'Scaling to millions: our playbook for resilient cloud architecture',
    excerpt:
      'How we design infrastructure that stays fast, secure, and affordable as you grow.',
  },
]

export function Insights() {
  return (
    <section id="insights" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              Insights
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              Ideas worth building on.
            </h2>
          </Reveal>
          <Reveal>
            <a
              href="#insights"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent"
            >
              View All Articles
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal as="li" key={post.title} delay={i * 100}>
              <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-balance text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <a
                    href="#insights"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
