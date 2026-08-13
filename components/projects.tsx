'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

const PROJECTS = [
  {
    img: '/projects/skyline-tower.png',
    name: 'Meridian One, BKC Mumbai',
    tag: 'Commercial · 42 floors',
    year: '2024',
    span: 'md:col-span-2',
  },
  {
    img: '/projects/eco-residence.png',
    name: 'Prakruti Eco Residences, Pune',
    tag: 'Residential · Net-zero',
    year: '2023',
    span: '',
  },
  {
    img: '/projects/civic-center.png',
    name: 'Sabha Civic Centre, Bengaluru',
    tag: 'Cultural · Public',
    year: '2023',
    span: '',
  },
  {
    img: '/projects/waterfront-plaza.png',
    name: 'Sagar Waterfront Plaza, Kochi',
    tag: 'Mixed-use · Master plan',
    year: '2022',
    span: 'md:col-span-2',
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Selected work
              </p>
              <h2 className="max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
                Landmarks we&apos;re proud to have shaped.
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Discuss your project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <ScrollReveal key={p.name} delay={i * 0.08} className={p.span}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative h-72 overflow-hidden rounded-3xl border border-border/60 md:h-80"
              >
                <Image
                  src={p.img || '/placeholder.svg'}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                  <div className="translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                    <span className="text-xs font-medium text-background/80">
                      {p.tag} · {p.year}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-background">
                      {p.name}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background/95 text-charcoal opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
