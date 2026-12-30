import { Github, ArrowUpRight } from "lucide-react"

export function Contact() {
  return (
    <>
      <section id="contact" className="px-4 pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-2xl border border-primary/35 bg-gradient-to-br from-primary-container/80 via-card to-card p-7 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-lg space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
                  Always down to talk data, product ideas, or Hong Kong datasets.
                </h2>
                <p className="text-sm text-muted-foreground text-pretty">
                  Explore the repositories, open an issue, or reach out on GitHub.
                </p>
              </div>

              <a
                href="https://github.com/scmlewis"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-3 self-start rounded-xl bg-primary px-5 py-3 text-primary-foreground hover:opacity-92 transition-opacity active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-center shrink-0"
              >
                <Github className="size-5" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-sm font-semibold leading-tight">GitHub</p>
                  <p className="font-mono text-xs opacity-90">@scmlewis</p>
                </div>
                <ArrowUpRight
                  className="ml-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 pb-10">
        <div className="container mx-auto max-w-6xl flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 @scmlewis · Hong Kong</p>
          <p>Built with Next.js · Deployed on GitHub Pages</p>
        </div>
      </footer>
    </>
  )
}
