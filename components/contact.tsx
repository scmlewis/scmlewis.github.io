"use client"

import { Github, ArrowUpRight } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="px-4 pt-8 pb-16 md:pt-12 md:pb-20">
      <div className="container mx-auto max-w-6xl space-y-8">
        <div className="surface-card relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary-container/90 via-card to-card p-7 md:p-10">
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-lg space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                04 / Connect
              </p>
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
              className="group inline-flex items-center gap-3 self-start rounded-xl bg-primary px-5 py-3.5 text-primary-foreground shadow-sm hover:opacity-92 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-center shrink-0"
            >
              <Github className="size-5" aria-hidden="true" />
              <div className="text-left">
                <p className="text-sm font-semibold leading-tight">GitHub</p>
                <p className="font-mono text-[11px] opacity-85">@scmlewis</p>
              </div>
              <ArrowUpRight
                className="ml-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p className="font-mono">© 2026 @scmlewis · Hong Kong</p>
          <p className="font-mono text-[11px]">Built with Next.js · Deployed on GitHub Pages</p>
        </footer>
      </div>
    </section>
  )
}
