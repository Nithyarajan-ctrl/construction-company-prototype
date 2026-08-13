'use client'

import { Star } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

const QUOTES = [
  {
    quote:
      'They didn’t just build our headquarters — they understood what we wanted it to say about us. Every detail was intentional.',
    name: 'Ananya Iyer',
    role: 'CEO, Suryan Group',
    initials: 'AI',
  },
  {
    quote:
      'On time, on budget, and genuinely a joy to work with. The transparency throughout the build was unlike anything we’d experienced.',
    name: 'Rohan Deshmukh',
    role: 'Director, Prakruti Living',
    initials: 'RD',
  },
  {
    quote:
      'Our civic centre has become the heart of the community. Atelier Vista delivered a landmark that will outlast us all.',
    name: 'Priya Nair',
    role: 'City Development Lead, Kochi',
    initials: 'PN',
  },
]

export function Testimonials() {
  return (
    <section id="voices" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Client voices
            </p>
            <h2 className="mx-auto max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
              Trusted by the people we build for.
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <ScrollReveal key={q.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-border/60 bg-card/70 p-7 backdrop-blur-sm">
                <div className="flex gap-0.5 text-sand">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground/85">
                  &ldquo;{q.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {q.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-charcoal">
                      {q.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {q.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
