import { Github, ArrowUpRight } from "lucide-react"

export function Contact() {
  return (
    <>
      <section id="contact" className="px-4 pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-[1.75rem] border border-primary/30 bg-gradient-to-br from-primary-container/75 via-card to-card p-8 md:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl space-y-2.5">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl text-balance leading-[1.12]">
                  Let&apos;s talk product ideas,{" "}
                  <span className="font-serif italic font-normal text-primary tracking-normal">
                    open data
                  </span>
                  , or your next build.
                </h2>
                <p className="text-sm text-muted-foreground sm:text-base text-pretty">
                  Explore the open-source repositories, share feedback, or connect on GitHub.
                </p>
              </div>

              <a
                href="https://github.com/scmlewis"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-3 self-start rounded-full bg-primary px-6 py-3 text-primary-foreground hover:opacity-92 transition-opacity active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-center shrink-0"
              >
                <Github className="size-5" aria-hidden="true" />
                <span className="text-sm font-semibold">Connect on GitHub</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 pb-10">
        <div className="container mx-auto max-w-6xl flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Lewis (@scmlewis) · Hong Kong</p>
          <p>Crafted with Next.js · Hosted on GitHub Pages</p>
        </div>
      </footer>
    </>
  )
}
