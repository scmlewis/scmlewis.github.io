"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ProjectArtwork } from "@/components/project-visuals"
import type { Project } from "@/data/projects"
import {
  X,
  Github,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Globe,
} from "lucide-react"

const featuredTitles = new Set([
  "Sushiro HK Live",
  "ShadeWalk HK",
  "HK.ETA",
  "ThermaPace",
  "ParkingHK",
  "PDF Studio",
  "Pour-Over Companion",
  "PortfolioLab",
])

const categoryBannerGradient: Record<Project["category"], string> = {
  "Hong Kong Civic Tech & Open Data": "from-emerald-500/20 via-teal-500/10 to-card",
  "Web Applications & Tools": "from-sky-500/20 via-cyan-500/10 to-card",
  "AI & Machine Learning": "from-violet-500/20 via-indigo-500/10 to-card",
  "Data Analytics, Predictive Analytics & ML Models": "from-amber-500/20 via-orange-500/10 to-card",
}

interface ProjectDrawerProps {
  project: Project | null
  projects: Project[]
  onClose: () => void
  onSelectProject: (project: Project) => void
}

export function ProjectDrawer({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  const currentIndex = project ? projects.findIndex((p) => p.title === project.title) : -1

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      } else if (e.key === "ArrowRight" && projects.length > 1 && currentIndex >= 0) {
        onSelectProject(projects[(currentIndex + 1) % projects.length])
      } else if (e.key === "ArrowLeft" && projects.length > 1 && currentIndex >= 0) {
        onSelectProject(projects[(currentIndex - 1 + projects.length) % projects.length])
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [project, projects, currentIndex, onClose, onSelectProject])

  if (!project) return null

  const hasArtwork = featuredTitles.has(project.title)
  const goPrev = () => {
    if (projects.length <= 1 || currentIndex < 0) return
    onSelectProject(projects[(currentIndex - 1 + projects.length) % projects.length])
  }
  const goNext = () => {
    if (projects.length <= 1 || currentIndex < 0) return
    onSelectProject(projects[(currentIndex + 1) % projects.length])
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      {/* Frosted backdrop */}
      <div
        className="animate-backdrop-in fixed inset-0 bg-background/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over sheet (bottom sheet on mobile, right drawer on desktop) */}
      <div className="animate-drawer-in relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-border bg-card sm:max-h-none sm:h-full sm:max-w-lg sm:rounded-t-none sm:rounded-l-3xl sm:border-t-0 sm:border-l">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
            {currentIndex >= 0 && (
              <span className="ml-1 font-mono text-xs text-muted-foreground tabular-nums">
                {currentIndex + 1} / {projects.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Visual Header */}
          {hasArtwork ? (
            <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border/70">
              <ProjectArtwork title={project.title} />
            </div>
          ) : (
            <div
              className={`relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${categoryBannerGradient[project.category]} p-6`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-background/75 px-3 py-1 text-xs font-medium text-foreground border border-border/70">
                  <Layers className="size-3.5 text-primary" aria-hidden="true" />
                  {project.category}
                </span>
                {project.live && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
                    <Globe className="size-3.5" aria-hidden="true" />
                    Live Web App
                  </span>
                )}
              </div>
              <p className="mt-8 font-serif italic text-3xl text-foreground/90">
                {project.title}
              </p>
            </div>
          )}

          {/* Metadata & Story */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-primary">{project.category}</p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {project.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
              {project.description}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Built with
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-medium text-foreground/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Pinned Bottom Actions */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-border bg-background/50 px-5 py-4 sm:px-6">
          {project.live && (
            <Button
              asChild
              size="default"
              className="flex-1 rounded-full font-medium active:scale-[0.98]"
            >
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5"
              >
                Open Live App
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          )}
          <Button
            variant="outline"
            asChild
            size="default"
            className={`${project.live ? "" : "flex-1"} rounded-full bg-transparent active:scale-[0.98]`}
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5"
            >
              <Github className="size-4" aria-hidden="true" />
              View on GitHub
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
