import { ConstructionBackground } from '@/components/construction-background'
import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { AboutStats } from '@/components/about-stats'
import { Services } from '@/components/services'
import { Projects } from '@/components/projects'
import { WhyChooseUs } from '@/components/why-choose-us'
import { ProcessTimeline } from '@/components/process-timeline'
import { Testimonials } from '@/components/testimonials'
import { ContactCta } from '@/components/contact-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <ConstructionBackground />
      <SiteNav />
      <main className="relative z-10">
        <Hero />
        <AboutStats />
        <Services />
        <Projects />
        <WhyChooseUs />
        <ProcessTimeline />
        <Testimonials />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
