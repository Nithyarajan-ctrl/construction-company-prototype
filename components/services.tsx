'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, Ruler, Leaf, Wrench, ArrowUpRight } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

const SERVICES = [
  {
    icon: Ruler,
    title: 'Design & Architecture',
    blurb: 'Concept, feasibility and detailed design tuned to site, light and life.',
    detail:
      'Our in-house architects and structural engineers work as one team, producing buildable designs that balance beauty, budget and performance from day one.',
  },
  {
    icon: Building2,
    title: 'General Contracting',
    blurb: 'End-to-end construction management with transparent milestones.',
    detail:
      'A single accountable partner from groundbreaking to handover — with live budget tracking, vetted trades and rigorous safety at every stage.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Build',
    blurb: 'Low-carbon materials, passive design and energy-positive systems.',
    detail:
      'We design for the next hundred years: efficient envelopes, renewable systems and certified materials that cut operating costs and footprint alike.',
  },
  {
    icon: Wrench,
    title: 'Renovation & Retrofit',
    blurb: 'Breathing new life and value into existing structures.',
    detail:
      'Structural upgrades, adaptive reuse and modern systems that honour a building’s character while future-proofing its performance.',
  },
]

export function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            What we do
          </p>
          <h2 className="max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
            Full-spectrum expertise, one trusted partner.
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const isActive = active === i
            const Icon = s.icon
            return (
              <ScrollReveal key={s.title} delay={i * 0.06}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group flex w-full flex-col rounded-3xl border p-7 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-primary/40 bg-card shadow-md'
                      : 'border-border/60 bg-card/60 hover:bg-card'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-secondary-foreground'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-all ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      } group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.blurb}
                  </p>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden text-sm leading-relaxed text-foreground/80"
                      >
                        <span className="mt-4 block border-t border-border/60 pt-4">
                          {s.detail}
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
