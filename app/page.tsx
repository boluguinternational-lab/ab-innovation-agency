import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Story } from '@/components/story'
import { Statistics } from '@/components/statistics'
import { Platforms } from '@/components/platforms'
import { Insights } from '@/components/insights'
import { CtaBanner } from '@/components/cta-banner'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <Services />
        <Story />
        <Statistics />
        <Platforms />
        <Insights />
        <CtaBanner />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
