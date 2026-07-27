'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Clock, Check, Globe, AtSign, Send, Share2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { supabase } from '@/lib/supabase'

const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+233 597294916', href: 'tel:+233597294916' },
  { icon: Mail, label: 'Email', value: 'abinnovation7@gmail.com', href: 'mailto:abinnovation71@gmail.com' },
  { icon: MapPin, label: 'Address', value: 'Asokore Mampong, Kumasi, Ghana' },
  { icon: Clock, label: 'Hours', value: 'Mon–Fri, 8:00AM– 5:00AM , Remote'},
]

const socials = [
  { icon: Globe, label: 'Website', href: '#' },
  { icon: AtSign, label: 'Social', href: '#' },
  { icon: Send, label: 'Telegram', href: '#' },
  { icon: Share2, label: 'Share', href: '#' },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

 async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()

  const formData = new FormData(e.currentTarget)

  const { error } = await supabase.from('contact submission').insert({
    first_name: formData.get('firstName') as string,
    last_name: formData.get('lastName') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    company_name: formData.get('company') as string,
    website: formData.get('website') as string,
    project_description: formData.get('description') as string,
    budget: formData.get('budget') as string,
    timeline: formData.get('timeline') as string,
  })

  if (error) {
    console.error('Submission error:', error)
    return
  }

  setSubmitted(true)
}

  

  return (
    <section id="contact" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Start Your Project
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Let&apos;s build something exceptional.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell us about your project and we&apos;ll get back to you within one business day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--color-success)_15%,white)] text-[color:var(--color-success)]">
                    <Check className="h-8 w-8" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-navy">Thank you!</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Your project brief is on its way to our team. We&apos;ll be in touch within
                    one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-accent"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-navy">
                        First Name
                      </label>
                      <input id="firstName" name="firstName" required className={inputClass} placeholder="Ada" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-navy">
                        Last Name
                      </label>
                      <input id="lastName" name="lastName" required className={inputClass} placeholder="Obi" />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                        Email
                      </label>
                      <input id="email" name="email" type="email" required className={inputClass} placeholder="ada@company.com" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" className={inputClass} placeholder="+233 597294916" />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
                        Company
                      </label>
                      <input id="company" name="company" className={inputClass} placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="website" className="mb-1.5 block text-sm font-medium text-navy">
                        Website
                      </label>
                      <input id="website" name="website" className={inputClass} placeholder="https://" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-navy">
                      Project Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={4}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell us what you're building..."
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-navy">
                        Budget
                      </label>
                      <select id="budget" name="budget" className={inputClass} defaultValue="">
                        <option value="" disabled>
                          Select a range
                        </option>
                        <option>Under $1k</option>
                        <option>$1k – $2k</option>
                        <option>$3k – $5k</option>
                        <option>$5k+</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="mb-1.5 block text-sm font-medium text-navy">
                        Timeline
                      </label>
                      <select id="timeline" name="timeline" className={inputClass} defaultValue="">
                        <option value="" disabled>
                          Select a timeline
                        </option>
                        <option></option>
                         <option>1–7 days</option>
                        <option>1–4 weeks</option>
                        <option>2–3 months</option>
                        <option>Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="attachment" className="mb-1.5 block text-sm font-medium text-navy">
                      Attachment
                    </label>
                    <input
                      id="attachment"
                      name="attachment"
                      type="file"
                      className="w-full rounded-xl border border-dashed border-border bg-background px-4 py-3 text-sm text-muted-foreground file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                  >
                    Submit Project Brief
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info */}
          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <h3 className="text-xl font-semibold text-navy">Contact information</h3>
                <ul className="mt-6 space-y-5">
                  {contactInfo.map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                        <item.icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a href={item.href} className="text-base font-medium text-navy transition-colors hover:text-primary">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-base font-medium text-navy">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-navy transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent hover:text-primary"
                    >
                      <s.icon className="h-5 w-5" strokeWidth={1.75} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map preview */}
              <div className="relative min-h-[200px] flex-1 overflow-hidden rounded-3xl border border-border shadow-sm">
                <iframe
                  title="AB INNOVATION office location map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=3.40%2C6.42%2C3.46%2C6.45&layer=mapnik&marker=6.4281%2C3.4219"
                  className="h-full w-full grayscale"
                  loading="lazy"
                  style={{ border: 0, minHeight: 200 }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
