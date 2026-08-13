'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 pb-24 pt-32 text-center"
    >
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-sm"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-sage" />
        Sustainable construction &amp; development studio
      </motion.span>

      <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.03] tracking-tight text-charcoal text-balance sm:text-6xl md:text-7xl">
        {['We build the', 'places worth', 'looking up to.'].map((line, i) => (
          <motion.span
            key={line}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease }}
            className="block"
          >
            {i === 2 ? (
              <span className="italic text-primary">{line}</span>
            ) : (
              line
            )}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease }}
        className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        From empty ground to finished landmark, Atelier Vista turns ambitious
        visions into elegant, future-ready buildings. Keep scrolling — watch
        yours rise.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:scale-[1.03]"
        >
          Start your project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:bg-card"
        >
          View our work
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll to build</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.div>
    </section>
  )
}
