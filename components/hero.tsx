"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ProjectVisual } from "@/components/project-visuals"
import { TopoBackdrop } from "@/components/topo-backdrop"
import type { Project } from "@/data/projects"
import {
  Github,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react"

const AUTO_ADVANCE_MS = 6000

const shortCategory: Record<Project["category"], string> = {
  "Hong Kong Civic Tech & Open Data": "Hong Kong Civic Tech",
  "Web Applications & Tools": "Web App & Utility",
  "AI & Machine Learning": "AI & Data App",
  "Data Analytics, Predictive Analytics & ML Models": "Data & Analytics",
}

const slideAuras: Record<string, string> = {
  "Sushiro HK Live": "rgba(251, 113, 133, 0.14)",
  "ShadeWalk HK": "rgba(45, 212, 191, 0.14)",
  "HK.ETA": "rgba(59, 130, 246, 0.14)",
  ParkingHK: "rgba(52, 211, 153, 0.14)",
  ThermaPace: "rgba(249, 115, 22, 0.14)",
  "PDF Studio": "rgba(167, 139, 250, 0.14)",
  "Pour-Over Companion": "rgba(245, 158, 11, 0.14)",
  PortfolioLab: "rgba(56, 189, 248, 0.14)",
}

export function Hero({ featuredProjects }: { featuredProjects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isInView, setIsInView] = useState(true)
  const dragStartX = useRef<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const total = featuredProjects.length

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPrefersReducedMotion(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Pause nonessential autoplay when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const goTo = useCallback(
    (nextIndex: number, dir?: 1 | -1) => {
      setActiveIndex((prev) => {
        if (nextIndex === prev) return prev
        const computedDir = dir ?? (nextIndex > prev ? 1 : -1)
        setDirection(computedDir)
        return (nextIndex + total) % total
      })
    },
    [total],
  )

  const goNext = useCallback(() => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const isRunning = !prefersReducedMotion && !isPaused && !isHovering && isInView && total > 1

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [isRunning, goNext, activeIndex])

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX
  }

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return
    const delta = e.clientX - dragStartX.current
    dragStartX.current = null
    if (delta < -48) goNext()
    else if (delta > 48) goPrev()
  }

  const onPointerCancel = () => {
    dragStartX.current = null
  }

  const activeProject = featuredProjects[activeIndex] ?? featuredProjects[0]
  const auraColor = slideAuras[activeProject?.title] ?? "rgba(45, 212, 191, 0.12)"
  const artworkAnim = direction === 1 ? "animate-artwork-next" : "animate-artwork-prev"
  const copyAnim = direction === 1 ? "animate-copy-next" : "animate-copy-prev"

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden px-4 pt-28 pb-14 md:pt-36 md:pb-20"
    >
      {/* Sculptural Hong Kong Victoria Harbour & Peak topographic relief */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden [mask-image:radial-gradient(ellipse_90%_82%_at_72%_24%,black_18%,rgba(0,0,0,0.45)_54%,transparent_92%)]"
      >
        <img
          src="/assets/hk-harbour-relief.webp"
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-right-top opacity-[0.15] invert-[0.88] hue-rotate-180 mix-blend-multiply dark:invert-0 dark:hue-rotate-0 dark:mix-blend-lighten dark:opacity-[0.38]"
        />
      </div>
      {/* Layered harbour-light wash (shifts with active slide + subtle warm amber reflection) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] transition-[background] duration-700 ease-out"
        style={{
          background: `radial-gradient(ellipse 68% 52% at 32% 0%, ${auraColor}, transparent 72%), radial-gradient(ellipse 52% 42% at 78% 10%, rgba(245, 158, 11, 0.08), transparent 70%)`,
        }}
      />
      {/* Hong Kong topographic contour backdrop (softly radial-masked) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] overflow-hidden text-foreground opacity-[0.045] dark:opacity-[0.06] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_28%,black_25%,transparent_100%)]"
      >
        <TopoBackdrop variant="hero" className="h-full w-full" />
      </div>

      <div className="container relative mx-auto max-w-6xl space-y-12 md:space-y-14">
        {/* Editorial Hero Header */}
        <div className="max-w-3xl space-y-6">
          <div className="space-y-5">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground/85">
              <span className="inline-block h-px w-5 bg-primary/60" aria-hidden="true" />
              <span>Hong Kong · 22.32° N, 114.17° E</span>
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] leading-[1.06] text-balance sm:text-5xl md:text-6xl">
              Turning everyday data into{" "}
              <span className="font-serif italic font-normal text-primary tracking-normal">
                effortless
              </span>{" "}
              decisions.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              AI-assisted product builder in Hong Kong — designing fast, calm, mobile-first web apps and local-first
              tools for real-world moments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full px-6 font-medium transition-transform duration-200 active:scale-[0.97] group"
            >
              <a href="#projects" className="flex items-center gap-2">
                See the work
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Button>
            <Button
              variant="outline"
              asChild
              size="lg"
              className="rounded-full px-5 bg-card/60 hover:bg-card transition-transform duration-200 active:scale-[0.97]"
            >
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

        {/* Auto-Advancing Editorial Showcase Carousel */}
        {activeProject && (
          <div
            className="rounded-[1.75rem] border border-border bg-card overflow-hidden transition-colors duration-300"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onFocusCapture={() => setIsHovering(true)}
            onBlurCapture={() => setIsHovering(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured products showcase"
          >
            {/* Main slide stage */}
            <div
              className="grid grid-cols-1 lg:grid-cols-12 touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
            >
              {/* Visual Artwork / Live Screenshot Canvas with choreographed directional entrance */}
              <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 bg-secondary/35 flex items-center justify-center overflow-hidden">
                <div
                  key={`art-${activeProject.title}`}
                  className={`group relative w-full aspect-[3/2] overflow-hidden rounded-2xl ${artworkAnim}`}
                >
                  <ProjectVisual project={activeProject} />
                </div>
              </div>

              {/* Editorial Story Panel with staggered directional copy entrance */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-8">
                <div key={`copy-${activeProject.title}`} className="space-y-4">
                  <div className={`flex items-center justify-between gap-3 ${copyAnim}`}>
                    <span className="inline-flex items-center rounded-full bg-primary/12 px-3 py-1 text-xs font-medium text-primary">
                      {shortCategory[activeProject.category]}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={`space-y-3 ${copyAnim}`} style={{ animationDelay: "50ms" }}>
                    <h2 className="text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                      {activeProject.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                      {activeProject.description}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap gap-1.5 pt-1 ${copyAnim}`}
                    style={{ animationDelay: "100ms" }}
                  >
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Slide CTA + Controls */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeProject.live && (
                      <Button
                        asChild
                        size="default"
                        className="rounded-full px-5 font-medium transition-transform duration-200 active:scale-[0.97] group"
                      >
                        <a
                          href={activeProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5"
                        >
                          Open Live App
                          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      asChild
                      size="default"
                      className="rounded-full px-4 bg-transparent transition-transform duration-200 active:scale-[0.97]"
                    >
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <Github className="size-4" aria-hidden="true" />
                        Source
                      </a>
                    </Button>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <button
                      type="button"
                      disabled={prefersReducedMotion}
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={
                        prefersReducedMotion
                          ? "Auto-advance off due to reduced motion preference"
                          : isPaused
                            ? "Resume auto-advance"
                            : "Pause auto-advance"
                      }
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors active:scale-[0.97] disabled:pointer-events-none disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {prefersReducedMotion ? (
                        <>
                          <Pause className="size-3.5" aria-hidden="true" />
                          Reduced motion · off
                        </>
                      ) : isPaused ? (
                        <>
                          <Play className="size-3.5" aria-hidden="true" />
                          Paused
                        </>
                      ) : (
                        <>
                          <Pause className="size-3.5" aria-hidden="true" />
                          {isHovering ? "Paused on hover" : "Auto-playing"}
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous featured project"
                        className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground hover:bg-secondary transition-all duration-150 active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronLeft className="size-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next featured project"
                        className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-foreground hover:bg-secondary transition-all duration-150 active:scale-[0.92] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Filmstrip Selector with Auto-Progress Indicator */}
            <div className="border-t border-border bg-background/40 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {featuredProjects.map((project, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={project.title}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Show ${project.title}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative inline-flex min-h-11 shrink-0 items-center overflow-hidden rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                      }`}
                    >
                      <span className="relative z-10">{project.title}</span>
                      {isActive && isRunning && (
                        <span
                          key={`${activeIndex}-progress`}
                          aria-hidden="true"
                          className="animate-carousel-progress absolute inset-x-0 bottom-0 h-[2.5px] bg-primary"
                        />
                      )}
                      {isActive && !isRunning && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2.5px] bg-primary/60"
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
