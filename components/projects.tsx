"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import {
  Github,
  ArrowUpRight,
  Search,
  X,
  Coffee,
  CarFront,
  Keyboard,
  Globe2,
  HeartPulse,
  Activity,
  QrCode,
  Plane,
  Route,
  FileText,
  TrendingUp,
  Moon,
  IdCard,
  Utensils,
  TrainFront,
  Sparkles,
  Layers,
} from "lucide-react"
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/data/projects"

const projectIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Sushiro HK Live": Utensils,
  "ShadeWalk HK": Route,
  "HK.ETA": TrainFront,
  ParkingHK: CarFront,
  "HK A&E Waiting Time": HeartPulse,
  "NightLoop HK": Moon,
  ResidencyTrack: Globe2,
  ThermaPace: Activity,
  "PDF Studio": FileText,
  "Pour-Over Companion": Coffee,
  PortfolioLab: TrendingUp,
  "Interactive CV": IdCard,
  "SkyScout Flight Deals": Plane,
  "Strava Offline": Activity,
  TypeLab: Keyboard,
  QRtist: QrCode,
  "Karate Club Network Analysis": Globe2,
  "PokéStats": Activity,
}

const categoryShortLabels: Record<ProjectCategory, string> = {
  "Hong Kong Civic Tech & Open Data": "HK Civic Tech",
  "Web Applications & Tools": "Web Apps & Tools",
  "AI & Machine Learning": "AI & ML",
  "Data Analytics, Predictive Analytics & ML Models": "Data Archive",
}

function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
}

function ProjectIcon({ title, size = "sm" }: { title: string; size?: "sm" | "md" }) {
  const Icon = projectIcons[title] ?? Layers
  const box = size === "md" ? "size-10 rounded-xl" : "size-8 rounded-lg"
  const glyph = size === "md" ? "size-4" : "size-4"
  return (
    <span
      className={`grid shrink-0 place-items-center bg-primary/12 text-primary ${box}`}
      aria-hidden="true"
    >
      <Icon className={glyph} />
    </span>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "ALL">("ALL")
  const [activeTech, setActiveTech] = useState<string | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured).sort((a, b) => a.sortOrder - b.sortOrder),
    [projects],
  )

  const anchorFeatured = featuredProjects.slice(0, 2)
  const secondaryFeatured = featuredProjects.slice(2)

  const popularTech = ["TypeScript", "React", "PWA", "Python", "Streamlit", "Next.js"]

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: projects.length }
    for (const cat of PROJECT_CATEGORIES) {
      counts[cat] = projects.filter((p) => p.category === cat).length
    }
    return counts
  }, [projects])

  const query = searchQuery.trim().toLowerCase()
  const isFiltering = query.length > 0 || activeTech !== null || activeCategory !== "ALL"

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "ALL" || project.category === activeCategory
      const matchesQuery =
        query.length === 0 ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query))
      const matchesTech =
        activeTech === null ||
        project.technologies.some((t) => t.toLowerCase() === activeTech.toLowerCase())
      return matchesCategory && matchesQuery && matchesTech
    })
  }, [projects, activeCategory, query, activeTech])

  const clearFilters = () => {
    setSearchQuery("")
    setActiveCategory("ALL")
    setActiveTech(null)
  }

  const activeTabId =
    activeCategory === "ALL"
      ? "catalog-tab-all"
      : `catalog-tab-${PROJECT_CATEGORIES.indexOf(activeCategory)}`

  return (
    <section id="projects" className="px-4 py-14 md:py-20">
      <div className="container mx-auto max-w-6xl space-y-16">
        {/* Featured Bento Grid */}
        <div className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Selected builds
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Flagship decision tools and local-first utilities built around real-time feeds and everyday friction.
            </p>
          </div>

          {/* Anchor Bento Row (2 wide cards) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {anchorFeatured.map((project) => (
              <article
                key={project.title}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/45"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <ProjectIcon title={project.title} size="md" />
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {categoryShortLabels[project.category]}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-1 text-[11px] font-medium text-primary">
                      <Sparkles className="size-3" aria-hidden="true" />
                      Flagship
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-secondary/80 px-2 py-0.5 text-xs text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-border pt-4">
                  {project.live && (
                    <Button
                      size="sm"
                      asChild
                      className="rounded-lg h-9 px-3.5 text-xs font-medium active:scale-[0.98]"
                    >
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        Live Demo
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="rounded-lg h-9 px-3.5 text-xs bg-transparent active:scale-[0.98]"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5"
                    >
                      <Github className="size-3.5" aria-hidden="true" />
                      Source
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {/* Secondary Featured Grid (6 compact bento cards) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryFeatured.map((project) => (
              <article
                key={project.title}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/45"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <ProjectIcon title={project.title} size="sm" />
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold tracking-tight text-foreground truncate group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {categoryShortLabels[project.category]}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-secondary/75 px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
                  >
                    <Github className="size-3.5" aria-hidden="true" />
                    Source
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
                    >
                      Live App
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Complete Catalog Index */}
        <div className="space-y-5 pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              All projects
            </h2>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {filteredProjects.length} / {projects.length}
            </span>
          </div>

          {/* Filter & Search Bar */}
          <div className="rounded-2xl border border-border bg-card/75 p-4 space-y-3.5">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              <button
                id="catalog-tab-all"
                type="button"
                role="tab"
                aria-selected={activeCategory === "ALL"}
                aria-controls="catalog-tabpanel"
                onClick={() => setActiveCategory("ALL")}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCategory === "ALL"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/75 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <span>All</span>
                <span className="font-mono text-[11px] opacity-80 tabular-nums">{categoryCounts.ALL}</span>
              </button>
              {PROJECT_CATEGORIES.map((category, idx) => (
                <button
                  key={category}
                  id={`catalog-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  aria-controls="catalog-tabpanel"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/75 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <span>{categoryShortLabels[category]}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">
                    {categoryCounts[category]}
                  </span>
                </button>
              ))}
            </div>

            {/* Search + Tech filter row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <InputGroup className="rounded-xl sm:max-w-xs bg-background/80">
                <InputGroupAddon>
                  <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  ref={searchInputRef}
                  placeholder="Search projects or tech... (/)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchQuery("")
                  }}
                  aria-label="Search projects"
                  className="text-sm"
                />
                {searchQuery && (
                  <InputGroupAddon align="inline-end">
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="inline-flex size-7 items-center justify-center rounded-md hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    </button>
                  </InputGroupAddon>
                )}
              </InputGroup>

              <div className="flex flex-wrap items-center gap-1.5">
                {popularTech.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={activeTech === tech}
                    onClick={() => setActiveTech(activeTech === tech ? null : tech)}
                    className={`min-h-8 rounded-full px-3 py-1 text-xs font-medium transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      activeTech === tech
                        ? "bg-primary/20 text-primary border border-primary/50"
                        : "bg-background/70 text-muted-foreground border border-border hover:text-foreground"
                    }`}
                  >
                    {tech}
                  </button>
                ))}
                {isFiltering && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="min-h-8 px-2.5 py-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tabpanel results */}
          <div id="catalog-tabpanel" role="tabpanel" aria-labelledby={activeTabId}>
            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card/60 py-14 text-center">
                <p className="text-sm text-muted-foreground">No projects match your current filters.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-transparent"
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <article
                    key={project.title}
                    className="group flex flex-col justify-between gap-3 rounded-xl border border-border bg-card/70 p-4 transition-colors hover:border-primary/40 hover:bg-card"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <ProjectIcon title={project.title} size="sm" />
                          <div className="min-w-0">
                            <h3 className="font-display text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {categoryShortLabels[project.category]}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} source on GitHub`}
                            title="Source code"
                            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <Github className="size-4" aria-hidden="true" />
                          </a>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${project.title} live demo`}
                              className="inline-flex h-9 items-center gap-1 rounded-lg bg-primary/14 px-3 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              Live
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-secondary/75 px-2 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded bg-secondary/75 px-2 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
