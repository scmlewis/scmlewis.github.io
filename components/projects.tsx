"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import {
  Github,
  ArrowUpRight,
  Search,
  X,
  Compass,
  Sparkles,
  LineChart,
} from "lucide-react"
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/data/projects"

const categoryShortLabels: Record<ProjectCategory, string> = {
  "Hong Kong Civic Tech & Open Data": "HK Civic Tech",
  "Web Applications & Tools": "Web Apps & Tools",
  "AI & Machine Learning": "AI & ML",
  "Data Analytics, Predictive Analytics & ML Models": "Data Archive",
}

const categoryAccentDot: Record<ProjectCategory, string> = {
  "Hong Kong Civic Tech & Open Data": "bg-emerald-400",
  "Web Applications & Tools": "bg-sky-400",
  "AI & Machine Learning": "bg-violet-400",
  "Data Analytics, Predictive Analytics & ML Models": "bg-amber-400",
}

const disciplineCards: {
  title: string
  subtitle: string
  category: ProjectCategory
  gradient: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  {
    title: "Hong Kong Civic Tech",
    subtitle: "Live transit, hospital queues, shade routing, parking & night running.",
    category: "Hong Kong Civic Tech & Open Data",
    gradient: "from-emerald-500/18 via-teal-500/8 to-transparent",
    icon: Compass,
  },
  {
    title: "Local-First Web Apps",
    subtitle: "Private, offline-capable tools for running, coffee, travel & PDFs.",
    category: "Web Applications & Tools",
    gradient: "from-sky-500/18 via-cyan-500/8 to-transparent",
    icon: Sparkles,
  },
  {
    title: "AI & Data Science",
    subtitle: "Zero-shot NLP, semantic search, predictive modeling & quant analytics.",
    category: "AI & Machine Learning",
    gradient: "from-amber-500/18 via-orange-500/8 to-transparent",
    icon: LineChart,
  },
]

function updateCardSheen(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`)
}

export function Projects({ projects }: { projects: Project[] }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "ALL">("ALL")
  const [activeTech, setActiveTech] = useState<string | null>(null)
  const [tabPill, setTabPill] = useState<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  })
  const searchInputRef = useRef<HTMLInputElement>(null)
  const catalogRef = useRef<HTMLDivElement>(null)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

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

  // Measure and glide the active category pill smoothly
  useEffect(() => {
    const measure = () => {
      const btn = tabRefs.current[activeCategory]
      if (!btn) return
      setTabPill({
        left: btn.offsetLeft,
        top: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (tabListRef.current) observer.observe(tabListRef.current)
    return () => observer.disconnect()
  }, [activeCategory])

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

  const jumpToCategory = (category: ProjectCategory) => {
    setActiveCategory(category)
    setActiveTech(null)
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const activeTabId =
    activeCategory === "ALL"
      ? "catalog-tab-all"
      : `catalog-tab-${PROJECT_CATEGORIES.indexOf(activeCategory)}`

  const filterKey = `${activeCategory}-${activeTech ?? "none"}`

  return (
    <section id="projects" className="px-4 py-12 md:py-16">
      <div className="container mx-auto max-w-6xl space-y-14">
        {/* Curated Discipline Triptych with pointer-tracked sheen & child-carried lift */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {disciplineCards.map((card) => {
            const Icon = card.icon
            const isSelected = activeCategory === card.category
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => jumpToCategory(card.category)}
                onMouseMove={updateCardSheen}
                className={`card-sheen group relative overflow-hidden rounded-2xl border p-6 text-left transition-colors duration-250 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? "border-primary/55 bg-card"
                    : "border-border bg-card hover:border-foreground/20"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <div className="card-lift-child relative flex flex-col justify-between gap-6 h-full">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-background/75 text-foreground border border-border/70 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {categoryCounts[card.category]} apps
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                      {card.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Complete Project Archive */}
        <div ref={catalogRef} className="space-y-6 scroll-mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
              Everything I&apos;ve{" "}
              <span className="font-serif italic font-normal text-primary tracking-normal">
                shipped.
              </span>
            </h2>
            <p className="text-sm text-muted-foreground tabular-nums">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
          </div>

          {/* Filter & Search Bar with gliding segmented category pill */}
          <div className="rounded-2xl border border-border bg-card/80 p-4 sm:p-5 space-y-4">
            <div
              ref={tabListRef}
              className="relative flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {tabPill.width > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full bg-primary transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `translate3d(${tabPill.left}px, ${tabPill.top}px, 0)`,
                    width: `${tabPill.width}px`,
                    height: `${tabPill.height}px`,
                  }}
                />
              )}

              <button
                id="catalog-tab-all"
                ref={(el) => {
                  tabRefs.current["ALL"] = el
                }}
                type="button"
                role="tab"
                aria-selected={activeCategory === "ALL"}
                aria-controls="catalog-tabpanel"
                onClick={() => setActiveCategory("ALL")}
                className={`relative z-10 inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCategory === "ALL"
                    ? "text-primary-foreground"
                    : "bg-secondary/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>All</span>
                <span className="font-mono text-[11px] opacity-80 tabular-nums">{categoryCounts.ALL}</span>
              </button>

              {PROJECT_CATEGORIES.map((category, idx) => (
                <button
                  key={category}
                  id={`catalog-tab-${idx}`}
                  ref={(el) => {
                    tabRefs.current[category] = el
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  aria-controls="catalog-tabpanel"
                  onClick={() => setActiveCategory(category)}
                  className={`relative z-10 inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    activeCategory === category
                      ? "text-primary-foreground"
                      : "bg-secondary/70 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{categoryShortLabels[category]}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">
                    {categoryCounts[category]}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <InputGroup className="rounded-full sm:max-w-xs bg-background/80">
                <InputGroupAddon>
                  <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  ref={searchInputRef}
                  placeholder="Search projects or stack..."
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
                      className="inline-flex size-7 items-center justify-center rounded-full hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                    className={`min-h-8 rounded-full px-3 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
                    className="min-h-8 px-2.5 py-1 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tabpanel results with pointer-tracked sheen & capped stagger */}
          <div id="catalog-tabpanel" role="tabpanel" aria-labelledby={activeTabId}>
            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card/60 py-14 text-center">
                <p className="text-sm text-muted-foreground">No projects match your current filters.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="mt-4 rounded-full bg-transparent"
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <div key={filterKey} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {filteredProjects.map((project, idx) => (
                  <article
                    key={project.title}
                    onMouseMove={updateCardSheen}
                    style={{ animationDelay: `${Math.min(idx * 22, 160)}ms` }}
                    className="card-sheen animate-card-enter group rounded-2xl border border-border bg-card/75 p-5 transition-colors duration-200 hover:border-primary/40 hover:bg-card"
                  >
                    <div className="card-lift-child flex flex-col justify-between gap-4 h-full">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`size-2 shrink-0 rounded-full ${categoryAccentDot[project.category]}`}
                                aria-hidden="true"
                              />
                              <span className="text-xs text-muted-foreground">
                                {categoryShortLabels[project.category]}
                              </span>
                            </div>
                            <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                              {project.title}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source on GitHub`}
                              title="Source code"
                              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Github className="size-4" aria-hidden="true" />
                            </a>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live demo`}
                                className="group/open inline-flex h-9 items-center gap-1 rounded-full bg-primary/14 px-3.5 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                Open
                                <ArrowUpRight
                                  className="size-3.5 transition-transform duration-200 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-secondary/80 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="rounded-full bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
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
