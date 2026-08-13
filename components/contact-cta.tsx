'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'

export function ContactCta() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="relative px-4 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-card/80 shadow-lg backdrop-blur-md">
          <div className="grid lg:grid-cols-2">
            {/* Left — invitation */}
            <div className="relative flex flex-col justify-between gap-10 bg-primary p-9 text-primary-foreground md:p-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                  Let&apos;s build
                </p>
                <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
                  Ready to see your vision rise?
                </h2>
                <p className="mt-5 max-w-sm text-pretty leading-relaxed text-primary-foreground/85">
                  Book a free consultation. We&apos;ll walk your site, understand
                  your ambitions, and map a clear path from ground to landmark.
                </p>
              </div>
              <ul className="flex flex-col gap-3 text-sm text-primary-foreground/90">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4" /> +91 98200 14814
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4" /> hello@ateliervista.in
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4" /> 14th Floor, Bandra Kurla Complex, Mumbai 400051
                </li>
              </ul>
            </div>

            {/* Right — form */}
            <div className="p-9 md:p-12">
              <ScrollReveal>
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full min-h-72 flex-col items-center justify-center gap-4 text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-charcoal">
                      Thank you — we&apos;ll be in touch.
                    </h3>
                    <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                      A member of our team will reach out within one business day
                      to schedule your consultation.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                    }}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Full name" name="name" placeholder="Aarav Sharma" />
                      <Field
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="aarav@company.in"
                      />
                    </div>
                    <Field
                      label="Project type"
                      name="type"
                      placeholder="Commercial tower, residence, retrofit…"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-charcoal"
                      >
                        Tell us about your vision
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Where, what and when — a few lines is plenty."
                        className="resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <button
                      type="submit"
                      className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:scale-[1.02]"
                    >
                      Request consultation
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-charcoal">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  )
}
