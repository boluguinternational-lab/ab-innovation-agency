'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Globe, AtSign, Send, Share2 } from 'lucide-react'

const columns = [
  {
    title: 'Company',
    links: ['About', 'Careers', 'Our Story', 'Contact'],
  },
  {
    title: 'Services',
    links: ['Web Development', 'UI/UX Design', 'Branding', 'AI Automation'],
  },
  {
    title: 'Quick Links',
    links: ['Home', 'Portfolio', 'Projects', 'Insights'],
  },
  {
    title: 'Resources',
    links: ['Blog', 'Case Studies', 'Support', 'Privacy'],
  },
]

const socials = [
  { icon: Globe, label: 'Website', href: '#' },
  { icon: AtSign, label: 'Social', href: '#' },
  { icon: Send, label: 'Telegram', href: '#' },
  { icon: Share2, label: 'Share', href: '#' },
]

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <span className="text-sm font-bold">AB</span>
              </span>
              <span className="text-lg font-bold tracking-tight text-white">AB INNOVATION</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Crafting world-class digital experiences from Africa for ambitious brands
              everywhere.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm">
              <label htmlFor="newsletter" className="text-sm font-medium text-white">
                Join our newsletter
              </label>
              {subscribed ? (
                <p className="mt-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/80">
                  You&apos;re subscribed. Welcome aboard!
                </p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <input
                    id="newsletter"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:-translate-y-0.5"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-white">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/60 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} AB INNOVATION. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white/70 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/20 hover:text-white"
              >
                <s.icon className="h-5 w-5" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
