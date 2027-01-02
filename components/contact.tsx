import { Github, ArrowUpRight } from "lucide-react"
import { TopoBackdrop } from "@/components/topo-backdrop"

export function Contact() {
  return (
    <>
      <section id="contact" className="px-4 pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 55% 80% at 85% 20%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%), radial-gradient(ellipse 40% 60% at 15% 100%, rgba(245, 158, 11, 0.06), transparent 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 text-foreground opacity-[0.07] dark:opacity-[0.085]"
            >
              <TopoBackdrop variant="banner" className="h-full w-full" />
            </div>
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl space-y-2.5">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl text-balance leading-[1.12]">
                  Let&apos;s talk product ideas, open data, or your next build.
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
          <p>© {new Date().getFullYear()} scmlewis · Hong Kong</p>
          <p>Crafted with Next.js · Hosted on GitHub Pages</p>
        </div>
      </footer>
    </>
  )
}
