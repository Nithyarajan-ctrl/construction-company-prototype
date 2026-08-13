'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ScrollReveal } from './scroll-reveal'

const STATS = [
  { value: 240, suffix: '+', label: 'Landmarks delivered' },
  { value: 32, suffix: '', label: 'Years of craft' },
  { value: 98, suffix: '%', label: 'On-time completion' },
  { value: 41, suffix: 'M', prefix: 'ft²', label: 'Space built', unit: true },
]

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    const start = performance.now()
    const dur = 1400
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - k, 3)
      setN(Math.round(eased * value))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

export function AboutStats() {
  return (
    <section id="about" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-10 md:grid-cols-2">
          <ScrollReveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Who we are
            </p>
            <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal text-balance sm:text-5xl">
              A studio of builders, engineers and dreamers.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="text-pretty text-base leading-relaxed text-muted-foreground">
              For three decades we have partnered with visionaries across India
              — from Mumbai and Pune to Bengaluru and Kochi — to shape skylines,
              campuses and communities. Every project begins with listening, and
              ends with a place people are proud to belong to. We build
              responsibly, on time, and with a quiet obsession for detail.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl border border-border/60 bg-card/70 p-8 backdrop-blur-sm md:grid-cols-4 md:p-10">
          {STATS.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.08}>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-4xl font-semibold text-primary md:text-5xl">
                  {s.unit && (
                    <span className="mr-1 text-2xl text-sand">{s.prefix}</span>
                  )}
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
