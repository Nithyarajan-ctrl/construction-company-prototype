export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-card/70 px-4 py-14 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 21V9l9-6 9 6v12" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight text-charcoal">
                Atelier Vista
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Building sustainable, luxurious and future-ready places across India since 1992.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Company"
              links={['About', 'Projects', 'Careers', 'Press']}
            />
            <FooterCol
              title="Services"
              links={['Design', 'Contracting', 'Sustainable', 'Retrofit']}
            />
            <FooterCol
              title="Connect"
              links={['Contact', 'LinkedIn', 'Instagram', 'Newsletter']}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Atelier Vista. All rights reserved.</p>
          <p>Crafted with care · Building visions into landmarks.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-charcoal">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
