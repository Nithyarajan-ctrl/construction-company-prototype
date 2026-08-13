'use client'

import { ShieldCheck, Clock, Sparkles, HeartHandshake } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Built to last',
    text: 'Rigorous engineering and premium materials backed by a decade-long structural guarantee.',
    color: 'bg-sky-soft text-primary',
  },
  {
    icon: Clock,
    title: 'On time, every time',
    text: 'Transparent scheduling and live milestone tracking keep your project moving without surprises.',
    color: 'bg-sage-soft text-sage',
  },
  {
    icon: Sparkles,
    title: 'Design-led craft',
    text: 'An obsession with detail — from the silhouette on the skyline to the handle on the door.',
    color: 'bg-sand-soft text-sand',
  },
  {
    icon: HeartHandshake,
    title: 'True partnership',
    text: 'One accountable team, honest communication, and a relationship that outlasts the build.',
    color: 'bg-sky-soft text-primary',
  },
]

export function WhyChooseUs() {
  return (
    <section className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Why Atelier Vista
              </p>
              <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
                The difference is in how it&apos;s built.
              </h2>
              <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
                Anyone can pour concrete. We bring the discipline, foresight and
                care that turn a construction project into a landmark you&apos;ll
                trust for generations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {REASONS.map((r, i) => {
              const Icon = r.icon
              return (
                <ScrollReveal key={r.title} delay={i * 0.08}>
                  <div className="h-full rounded-3xl border border-border/60 bg-card/70 p-7 backdrop-blur-sm transition-shadow hover:shadow-md">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${r.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {r.text}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
