"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import { ProjectDrawer } from "@/components/project-drawer"
import { CommandPalette } from "@/components/command-palette"
import {
  Github,
  ArrowUpRight,
  Search,
  X,
  Compass,
  Sparkles,
  LineChart,
  LayoutGrid,
  List,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "@/data/projects"

const INITIAL_VISIBLE_COUNT = 8

const categoryShortLabels: Record<ProjectCategory, string> = {
  "Hong Kong Civic Tech & Open Data": "HK Civic Tech",
  "Web Applications & Tools": "Web Apps & Tools",
  "AI & Machine Learning": "AI & ML",
  "Data Analytics, Predictive Analytics & ML Models": "Data Archive",
}

const categoryAccentDot: Record<ProjectCategory, string> = {
  "Hong Kong Civic Tech & Open Data": "bg-emerald-600 dark:bg-emerald-400",
  "Web Applications & Tools": "bg-sky-600 dark:bg-sky-400",
  "AI & Machine Learning": "bg-violet-600 dark:bg-violet-400",
  "Data Analytics, Predictive Analytics & ML Models": "bg-amber-600 dark:bg-amber-400",
}

function updateCardSheen(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`)
}

export function Projects({ projects }: { projects: Project[] }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "ALL">("ALL")
  const [activeTech, setActiveTech] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showAll, setShowAll] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [tabPill, setTabPill] = useState<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  })

  const catalogRef = useRef<HTMLDivElement>(null)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const popularTech = ["TypeScript", "React", "PWA", "Python", "Streamlit", "Next.js"]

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

  const nightLoop = useMemo(
    () => projects.find((p) => p.title === "NightLoop HK"),
    [projects],
  )
  const parkingHk = useMemo(
    () => projects.find((p) => p.title === "ParkingHK"),
    [projects],
  )
  const thermaPace = useMemo(
    () => projects.find((p) => p.title === "ThermaPace"),
    [projects],
  )
  const pdfStudio = useMemo(
    () => projects.find((p) => p.title === "PDF Studio"),
    [projects],
  )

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

  const shouldTruncate = !isFiltering && !showAll && filteredProjects.length > INITIAL_VISIBLE_COUNT
  const visibleProjects = shouldTruncate
    ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
    : filteredProjects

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

  const filterKey = `${activeCategory}-${activeTech ?? "none"}-${viewMode}`

  return (
    <section id="projects" className="px-4 py-12 md:py-16">
      <div className="container mx-auto max-w-6xl space-y-14">
        {/* Asymmetric Visual Bento Section */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Wide Left Feature: Hong Kong Civic Tech */}
          <div
            onMouseMove={updateCardSheen}
            className="card-sheen group relative overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 sm:p-7 lg:col-span-7 flex flex-col justify-between gap-6 hover:border-emerald-500/40 transition-colors"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-teal-500/6 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
            />
            {/* Subtle architectural Hong Kong urban grid & harbour relief */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(235deg,black_16%,rgba(0,0,0,0.45)_48%,transparent_80%)]"
            >
              <img
                src="/assets/hk-urban-grid.webp"
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-right-top opacity-[0.15] invert-[0.88] hue-rotate-180 mix-blend-multiply dark:invert-0 dark:hue-rotate-0 dark:mix-blend-lighten dark:opacity-[0.34] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-400">
                  <Compass className="size-3.5" aria-hidden="true" />
                  Hong Kong Civic Tech
                </span>
                <button
                  type="button"
                  onClick={() => jumpToCategory("Hong Kong Civic Tech & Open Data")}
                  className="inline-flex min-h-11 items-center rounded-md px-2 -mr-2 font-mono text-xs text-muted-foreground hover:text-primary transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View all {categoryCounts["Hong Kong Civic Tech & Open Data"]} →
                </button>
              </div>

              <div className="space-y-2 max-w-lg">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Built for the{" "}
                  <span className="font-serif italic font-normal text-primary tracking-normal">
                    pace
                  </span>{" "}
                  of Hong Kong.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Live transit arrivals, public hospital A&amp;E waits, 3D building shade routing, real-time
                  carparks, and lamp-post night running — turning open feeds into instant street-level decisions.
                </p>
              </div>
            </div>

            {/* Live screenshot mini gallery inside Hong Kong Civic Tech Bento */}
            <div className="relative grid grid-cols-2 gap-3 pt-1">
              {[nightLoop, parkingHk].filter(Boolean).map((app) => (
                <button
                  key={app!.title}
                  type="button"
                  onClick={() => setSelectedProject(app!)}
                  className="group/thumb relative aspect-[16/10] overflow-hidden rounded-xl border border-border/80 bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={app!.previewImage}
                    alt={`${app!.title} live preview`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 py-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-white truncate">{app!.title}</span>
                    <ArrowUpRight className="size-3.5 text-white/80 shrink-0 transition-transform group-hover/thumb:translate-x-0.5 group-hover/thumb:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Stacked Pair */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div
              onMouseMove={updateCardSheen}
              className="card-sheen group relative overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 transition-colors hover:border-sky-500/40 flex flex-col justify-between gap-4"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/15 via-cyan-500/6 to-transparent opacity-75 transition-opacity group-hover:opacity-100"
              />
              <div className="relative flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => jumpToCategory("Web Applications & Tools")}
                  className="inline-flex min-h-11 items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                >
                  <span className="grid size-8 place-items-center rounded-lg bg-background/75 text-sky-700 dark:text-sky-400 border border-border/70">
                    <Sparkles className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-foreground hover:text-primary transition-colors">
                    Local-First Web Apps
                  </h3>
                </button>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {categoryCounts["Web Applications & Tools"]} apps
                </span>
              </div>
              <div className="relative grid grid-cols-2 gap-2.5">
                {[thermaPace, pdfStudio].filter(Boolean).map((app) => (
                  <button
                    key={app!.title}
                    type="button"
                    onClick={() => setSelectedProject(app!)}
                    className="group/thumb relative aspect-[16/10] overflow-hidden rounded-lg border border-border/80 bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img
                      src={app!.previewImage}
                      alt={`${app!.title} live preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-2.5 py-1.5">
                      <span className="text-[11px] font-medium text-white truncate block">{app!.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => jumpToCategory("AI & Machine Learning")}
              onMouseMove={updateCardSheen}
              className="card-sheen group relative overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 text-left transition-colors hover:border-amber-500/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-500/15 via-orange-500/6 to-transparent opacity-75 transition-opacity group-hover:opacity-100"
              />
              {/* Subtle sculptural 3D probability surface wave */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(265deg,black_28%,rgba(0,0,0,0.5)_58%,transparent_88%)]"
              >
                <img
                  src="/assets/data-surface-wave.webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-right opacity-[0.2] invert-[0.88] hue-rotate-180 mix-blend-multiply dark:invert-0 dark:hue-rotate-0 dark:mix-blend-lighten dark:opacity-[0.52] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="card-lift-child relative flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center rounded-lg bg-background/75 text-amber-700 dark:text-amber-400 border border-border/70">
                    <LineChart className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {categoryCounts["AI & Machine Learning"] +
                      categoryCounts["Data Analytics, Predictive Analytics & ML Models"]}{" "}
                    projects
                  </span>
                </div>
                <div className="space-y-1 max-w-[68%]">
                  <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    AI &amp; Data Science
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Churn simulators, SHAP explainability, zero-shot NLP &amp; predictive models.
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Progressive Project Archive */}
        <div ref={catalogRef} className="space-y-6 scroll-mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                Everything I&apos;ve{" "}
                <span className="font-serif italic font-normal text-primary tracking-normal">
                  shipped.
                </span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Click any card to inspect details, or press{" "}
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘K
                </kbd>{" "}
                to quick-jump.
              </p>
            </div>
            <p className="text-sm text-muted-foreground tabular-nums">
              Showing {visibleProjects.length} of {filteredProjects.length}
              {isFiltering ? " matching" : " projects"}
            </p>
          </div>

          {/* Filter, Search & View Mode Bar */}
          <div className="rounded-2xl border border-border bg-card/80 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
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
                  className={`relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
                    className={`relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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

              {/* Grid / List View Switcher */}
              <div
                className="inline-flex items-center rounded-full border border-border bg-background/70 p-1"
                role="group"
                aria-label="Layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                  aria-pressed={viewMode === "grid"}
                  className={`inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    viewMode === "grid"
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <LayoutGrid className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="Compact list view"
                  aria-pressed={viewMode === "list"}
                  className={`inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    viewMode === "list"
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <List className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <InputGroup className="min-h-11 rounded-full sm:max-w-xs bg-background/80">
                <InputGroupAddon>
                  <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </InputGroupAddon>
                <InputGroupInput
                  placeholder="Filter catalog..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchQuery("")
                  }}
                  aria-label="Filter projects"
                  className="text-sm"
                />
                {searchQuery && (
                  <InputGroupAddon align="inline-end">
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear filter"
                      className="inline-flex size-11 items-center justify-center rounded-full hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                    className={`min-h-11 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
                    className="min-h-11 px-3 py-1.5 text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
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
                  className="mt-4 rounded-full bg-transparent"
                >
                  Reset filters
                </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div key={filterKey} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {visibleProjects.map((project, idx) => (
                  <article
                    key={project.title}
                    onMouseMove={updateCardSheen}
                    onClick={() => setSelectedProject(project)}
                    style={{ animationDelay: `${Math.min(idx * 22, 160)}ms` }}
                    className="card-sheen animate-card-enter group flex cursor-pointer flex-col rounded-2xl border border-border bg-card/75 p-5 transition-colors duration-200 hover:border-primary/40 hover:bg-card"
                  >
                    <div className="card-lift-child flex flex-1 flex-col justify-between gap-4">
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

                          <div
                            className="flex items-center gap-1.5 shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source on GitHub`}
                              title="Source code"
                              className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <Github className="size-4" aria-hidden="true" />
                            </a>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live demo`}
                                className="group/open inline-flex h-11 items-center gap-1 rounded-full bg-primary/14 px-4 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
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
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedProject(project)
                          }}
                          aria-label={`Quick view ${project.title}`}
                          className="inline-flex min-h-11 shrink-0 items-center rounded-full px-2.5 -mr-2.5 -my-2 text-xs font-medium text-muted-foreground hover:text-primary group-hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Quick view →
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* Compact List View */
              <div
                key={filterKey}
                className="overflow-hidden rounded-2xl border border-border bg-card/75 divide-y divide-border"
              >
                {visibleProjects.map((project, idx) => (
                  <div
                    key={project.title}
                    onClick={() => setSelectedProject(project)}
                    style={{ animationDelay: `${Math.min(idx * 15, 140)}ms` }}
                    className="animate-card-enter group flex cursor-pointer items-center justify-between gap-4 px-4 py-3 hover:bg-secondary/50 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedProject(project)
                      }}
                      aria-label={`Quick view ${project.title}`}
                      className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span
                        className={`size-2 shrink-0 rounded-full ${categoryAccentDot[project.category]}`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2.5">
                          <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                            {project.title}
                          </h3>
                          <span className="hidden sm:inline text-xs text-muted-foreground shrink-0">
                            {categoryShortLabels[project.category]}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {project.description}
                        </p>
                      </div>
                    </button>

                    <div
                      className="flex items-center gap-1.5 shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source on GitHub`}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Github className="size-4" aria-hidden="true" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live demo`}
                          className="inline-flex h-11 items-center gap-1 rounded-full bg-primary/14 px-3.5 text-xs font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Open
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Progressive Expand / Collapse Toggle */}
            {!isFiltering && filteredProjects.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-6 flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="rounded-full px-6 bg-card/70 hover:bg-card active:scale-[0.98] gap-2"
                >
                  {showAll ? (
                    <>
                      Show fewer projects
                      <ChevronUp className="size-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Show all {filteredProjects.length} projects
                      <ChevronDown className="size-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick-Inspect Slide-Over Drawer */}
      <ProjectDrawer
        project={selectedProject}
        projects={filteredProjects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Spotlight Command Palette (⌘K / /) */}
      <CommandPalette
        projects={projects}
        onInspectProject={(p) => setSelectedProject(p)}
      />
    </section>
  )
}
