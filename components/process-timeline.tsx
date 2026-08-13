'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ScrollReveal } from './scroll-reveal'

const STEPS = [
  {
    phase: 'Phase 01',
    title: 'Discovery & vision',
    text: 'We listen deeply, study the site, and align on goals, budget and the story your building should tell.',
  },
  {
    phase: 'Phase 02',
    title: 'Design & engineering',
    text: 'Architects and engineers co-create buildable, beautiful designs with clear costs and no guesswork.',
  },
  {
    phase: 'Phase 03',
    title: 'Groundbreaking',
    text: 'Site preparation and foundations begin — the moment your vision meets the ground.',
  },
  {
    phase: 'Phase 04',
    title: 'Construction',
    text: 'Structure rises floor by floor with live milestone tracking, safety-first crews and daily oversight.',
  },
  {
    phase: 'Phase 05',
    title: 'Finishing & handover',
    text: 'Facade, interiors and systems come together. We hand over a landmark, ready for its first day.',
  },
]

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 60%'],
  })
  const height = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })

  return (
    <section id="process" className="relative px-4 py-28">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              How we build
            </p>
            <h2 className="mx-auto max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
              A clear path from vision to landmark.
            </h2>
          </div>
        </ScrollReveal>

        <div ref={ref} className="relative mt-16 pl-10 md:pl-0">
          {/* rail */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: height, transformOrigin: 'top' }}
              className="h-full w-full bg-primary"
            />
          </div>

          <div className="flex flex-col gap-12">
            {STEPS.map((s, i) => {
              const left = i % 2 === 0
              return (
                <div
                  key={s.phase}
                  className={`relative md:flex ${left ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  {/* node */}
                  <span className="absolute -left-[26px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background md:left-1/2 md:-translate-x-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  <ScrollReveal
                    delay={0.05}
                    className={`md:w-[45%] ${left ? '' : 'md:text-right'}`}
                  >
                    <div className="rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sand">
                        {s.phase}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {s.text}
                      </p>
                    </div>
                  </ScrollReveal>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
