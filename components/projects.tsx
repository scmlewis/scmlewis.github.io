"use client"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group"
import {
  Github,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Star,
  X,
  FolderKanban,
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
} from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

import { PROJECT_CATEGORIES, type Project } from "@/data/projects"

const projectIcons = {
  "Sushiro HK Live": Utensils,
  "ShadeWalk HK": Route,
  "HK.ETA": Globe2,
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

function ProjectGlyph({ title }: { title: string }) {
  const Icon = projectIcons[title as keyof typeof projectIcons] ?? Star
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
      <Icon className="size-4" />
    </span>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTech, setActiveTech] = useState<string | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [carouselDragging, setCarouselDragging] = useState(false)
  const dragStartX = useRef(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.05 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const toggleCategory = (category: string) => {
    setCollapsed((prev) => ({ ...prev, [category]: !prev[category] }))
  }

  const projectCategories = PROJECT_CATEGORIES
    .map((category) => ({
      category,
      projects: projects.filter((project) => project.category === category),
    }))
    .filter((section) => section.projects.length > 0)

  const totalProjects = projectCategories.reduce((acc, cat) => acc + cat.projects.length, 0)
  const featuredProjects = projectCategories.flatMap((cat) => cat.projects.filter((p) => p.featured))
  const popularTech = ["Python", "TypeScript", "React", "PWA", "Machine Learning", "Streamlit", "Next.js"]

  const query = searchQuery.trim().toLowerCase()
  const isFiltering = query.length > 0 || activeTech !== null

  const filteredCategories = projectCategories
    .map((section) => ({
      ...section,
      projects: section.projects.filter((project) => {
        const matchesQuery =
          query.length === 0 ||
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some((t) => t.toLowerCase().includes(query))
        const matchesTech = activeTech === null || project.technologies.includes(activeTech)
        return matchesQuery && matchesTech
      }),
    }))
    .filter((section) => section.projects.length > 0)

  const filteredCount = filteredCategories.reduce((acc, cat) => acc + cat.projects.length, 0)

  const clearFilters = () => {
    setSearchQuery("")
    setActiveTech(null)
  }

  const prevSlide = useCallback(() => {
    setCarouselIndex((i) => (i - 1 + featuredProjects.length) % featuredProjects.length)
  }, [featuredProjects.length])

  const nextSlide = useCallback(() => {
    setCarouselIndex((i) => (i + 1) % featuredProjects.length)
  }, [featuredProjects.length])

  // Auto-advance carousel
  useEffect(() => {
    if (isFiltering) return
    const id = setInterval(nextSlide, 4000)
    return () => clearInterval(id)
  }, [isFiltering, nextSlide])

  // Swipe support
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX
    setCarouselDragging(true)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (!carouselDragging) return
    const delta = e.clientX - dragStartX.current
    if (delta < -40) nextSlide()
    else if (delta > 40) prevSlide()
    setCarouselDragging(false)
  }

  return (
    <section id="projects" className="py-12 md:py-14 px-4" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <div
          className={`space-y-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="flex items-center gap-2">
            <span className="h-6 w-1.5 rounded-full bg-primary" />
            <FolderKanban aria-hidden="true" className="size-5 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
            <span className="text-sm text-muted-foreground ml-1">{totalProjects} total</span>
          </div>

          {/* Featured Carousel */}
          {!isFiltering && featuredProjects.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-medium text-tertiary">
                  <Star className="h-3.5 w-3.5 fill-tertiary" />
                  Featured
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    {featuredProjects.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCarouselIndex(i)}
                        aria-label={`Go to featured project ${i + 1}`}
                        className={`rounded-full transition-all duration-300 ${
                          i === carouselIndex
                            ? "w-5 h-2 bg-primary"
                            : "w-2 h-2 bg-border hover:bg-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={prevSlide}
                    aria-label="Previous"
                    className="h-7 w-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next"
                    className="h-7 w-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Carousel Track */}
              <div
                ref={carouselRef}
                className="overflow-hidden rounded-2xl cursor-grab active:cursor-grabbing select-none"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
              >
                <div
                  className="flex transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
                >
                  {featuredProjects.map((project, i) => (
                    <div
                      key={project.title}
                      className="min-w-full"
                      aria-hidden={i !== carouselIndex}
                    >
                      <div className="flex flex-col md:flex-row gap-0 rounded-2xl bg-card border border-border overflow-hidden">
                        {/* Color band */}
                        <div className={`md:w-2 h-2 md:h-auto shrink-0 ${
                          i === 0 ? "bg-primary" : i === 1 ? "bg-tertiary" : "bg-primary"
                        }`} />
                        <div className="flex-1 p-5 md:p-6 flex flex-col md:flex-row gap-4 md:items-center">
                          <div className="flex-1 space-y-2">
                            <h4 className="font-bold text-lg leading-snug text-balance">{project.title}</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {project.technologies.map((tech) => (
                                <span key={tech} className="text-[11px] rounded-full bg-secondary px-2 py-0.5 text-secondary-foreground">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex md:flex-col gap-2 shrink-0">
                            <Button variant="outline" size="sm" asChild className="rounded-full text-xs h-8 bg-transparent">
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                                <Github className="h-3.5 w-3.5" />
                                Code
                              </a>
                            </Button>
                            {project.live && (
                              <Button size="sm" asChild className="rounded-full text-xs h-8">
                                <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  Demo
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Search + filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
            <InputGroup className="rounded-full sm:max-w-xs">
              <InputGroupAddon>
                <Search className="h-4 w-4 text-muted-foreground" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Search projects or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
              />
              {searchQuery && (
                <InputGroupAddon align="inline-end">
                  <button onClick={() => setSearchQuery("")} aria-label="Clear search" className="hover:text-foreground transition-colors">
                    <X className="h-4 w-4 text-muted-foreground" />
                  </button>
                </InputGroupAddon>
              )}
            </InputGroup>
            <div className="flex flex-wrap gap-1.5">
              {popularTech.map((tech) => (
                <button
                  key={tech}
                  onClick={() => setActiveTech(activeTech === tech ? null : tech)}
                  className={`text-xs rounded-full px-3 py-1 transition-all duration-200 ${
                    activeTech === tech
                      ? "bg-primary text-primary-foreground scale-105"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/15 hover:-translate-y-0.5"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
                >
                  {tech}
                </button>
              ))}
              {isFiltering && (
                <button onClick={clearFilters} className="text-xs rounded-full px-3 py-1 text-primary hover:underline">
                  Clear ({filteredCount})
                </button>
              )}
            </div>
          </div>

          {filteredCount === 0 && (
            <div className="text-center py-12 rounded-2xl bg-card border border-border">
              <p className="text-muted-foreground">No projects match your search.</p>
              <Button variant="outline" onClick={clearFilters} className="rounded-full mt-4 bg-transparent">
                Clear filters
              </Button>
            </div>
          )}

          {/* Category groups */}
          {filteredCategories.map((section, sectionIdx) => {
            const isOpen = isFiltering || !collapsed[section.category]
            return (
              <div
                key={section.category}
                className="rounded-[1.5rem] bg-card border border-border overflow-hidden"
                style={{
                  transitionDelay: `${sectionIdx * 80}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease",
                }}
              >
                <button
                  onClick={() => toggleCategory(section.category)}
                  aria-expanded={isOpen}
                  className="flex items-center gap-3 w-full p-4 text-left hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring transition-colors"
                >
                  <h3 className="text-base font-semibold text-foreground">{section.category}</h3>
                  <span className="text-xs rounded-full bg-secondary px-2 py-0.5 text-muted-foreground">
                    {section.projects.length}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground ml-auto transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-400 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="divide-y divide-border border-t border-border">
                      {section.projects.map((project, projectIdx) => (
                        <div
                          key={project.title}
                          className="group flex items-center gap-3 p-4 hover:bg-secondary/40 transition-colors"
                          style={{
                            transitionDelay: isOpen ? `${projectIdx * 30}ms` : "0ms",
                          }}
                        >
                          <ProjectGlyph title={project.title} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                                {project.title}
                              </h4>
                              <div className="flex gap-1 flex-wrap">
                                {project.technologies.slice(0, 3).map((tech) => (
                                  <span key={tech} className="text-[10px] rounded-full bg-secondary px-1.5 py-0.5 text-muted-foreground">
                                    {tech}
                                  </span>
                                ))}
                                {project.technologies.length > 3 && (
                                  <span className="text-[10px] rounded-full bg-secondary px-1.5 py-0.5 text-muted-foreground">
                                    +{project.technologies.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{project.description}</p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-200">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="View Code"
                              aria-label={`View ${project.title} source code on GitHub`}
                              className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                            {project.live && (
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Live Demo"
                                aria-label={`Open ${project.title} live demo`}
                                className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all hover:-translate-y-0.5"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
