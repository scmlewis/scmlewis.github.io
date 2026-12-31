import { Button } from "@/components/ui/button"
import type { Project } from "@/data/projects"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"

const shortCategory: Record<Project["category"], string> = {
  "Hong Kong Civic Tech & Open Data": "Hong Kong Civic Tech",
  "Web Applications & Tools": "Web App & Utility",
  "AI & Machine Learning": "AI & Data App",
  "Data Analytics, Predictive Analytics & ML Models": "Data & Analytics",
}

export function Hero({ featuredProjects }: { featuredProjects: Project[] }) {
  return (
    <section className="px-4 pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="container mx-auto max-w-6xl space-y-14 md:space-y-16">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-8">
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl md:text-6xl">
              Turning everyday data into effortless decisions.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              AI-assisted product builder in Hong Kong — designing fast, calm, mobile-first web apps and local-first
              tools for real-world moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <Button asChild size="lg" className="rounded-full px-6 font-medium active:scale-[0.98]">
              <a href="#projects" className="flex items-center gap-2">
                Browse Catalog
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="outline" asChild size="lg" className="rounded-full px-5 active:scale-[0.98]">
              <a
                href="https://github.com/scmlewis"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Featured projects: static, scannable grid (replaces the auto-advancing carousel) */}
        {featuredProjects.length > 0 && (
          <section aria-labelledby="featured-heading" className="space-y-5">
            <div className="flex items-baseline justify-between border-b border-border pb-3">
              <h2 id="featured-heading" className="text-sm font-medium text-muted-foreground">
                Featured
              </h2>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {featuredProjects.length} projects
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProjects.map((project) => (
                <li key={project.title} className="flex">
                  <article className="flex w-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/25">
                    <div className="space-y-2.5">
                      <p className="text-xs text-muted-foreground">{shortCategory[project.category]}</p>
                      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        {project.technologies.slice(0, 4).join(" · ")}
                      </p>
                      <div className="flex items-center gap-4 text-sm font-medium">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo`}
                            className="inline-flex items-center gap-1 rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            Open
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source on GitHub`}
                          className="inline-flex items-center gap-1.5 rounded-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Github className="size-3.5" aria-hidden="true" />
                          Source
                        </a>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </section>
  )
}
