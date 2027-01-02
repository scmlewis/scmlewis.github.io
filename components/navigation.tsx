"use client"

import { useState, useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon, Github, Search } from "lucide-react"

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mounted, setMounted] = useState(false)
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  })
  const progressBarRef = useRef<HTMLDivElement>(null)
  const navContainerRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Update gliding active pill position
  useEffect(() => {
    const activeEl = activeSection ? linkRefs.current[activeSection] : null
    const container = navContainerRef.current
    if (!activeEl || !container) {
      setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }))
      return
    }
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    })
  }, [activeSection])

  useEffect(() => {
    let rafId = 0

    const updateOnScroll = () => {
      rafId = 0
      const scrollY = window.scrollY
      setIsScrolled((prev) => {
        const next = scrollY > 24
        return prev === next ? prev : next
      })

      if (progressBarRef.current) {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        const pct = scrollableHeight > 0 ? Math.min(100, Math.max(0, (scrollY / scrollableHeight) * 100)) : 0
        progressBarRef.current.style.transform = `scaleX(${pct / 100})`
      }

      const sections = ["projects", "about", "contact"]
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48
      let nextActive = ""
      if (nearBottom) {
        nextActive = "#contact"
      } else if (scrollY >= 180) {
        const threshold = 160
        let lastPassed = ""
        for (const section of sections) {
          const element = document.getElementById(section)
          if (!element) continue
          if (element.getBoundingClientRect().top <= threshold) {
            lastPassed = `#${section}`
          }
        }
        nextActive = lastPassed
      }
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive))
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-250 ${
        isScrolled
          ? "bg-background/88 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-primary/80"
        style={{ transform: "scaleX(0)" }}
      />
      <nav aria-label="Primary" className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-[72px]">
          <a
            href="#"
            className="inline-flex min-h-11 items-center gap-1.5 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            aria-label="Back to top"
          >
            <span className="font-serif text-2xl leading-none tracking-tight">scmlewis</span>
            <span className="text-xs text-muted-foreground">/ Hong Kong</span>
          </a>

          {/* Desktop Navigation with gliding active pill */}
          <div
            ref={navContainerRef}
            className="relative hidden md:flex items-center gap-1 rounded-full border border-border bg-card/85 p-1"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-primary transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate3d(${pillStyle.left - 4}px, 0, 0)`,
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
              }}
            />
            {navLinks.map((link) => (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el
                }}
                href={link.href}
                aria-current={activeSection === link.href ? "location" : undefined}
                className={`relative z-10 inline-flex min-h-11 items-center text-sm font-medium px-4 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeSection === link.href
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              aria-label="Quick search projects"
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-border bg-card/85 px-3.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline-flex items-center rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>
            <a
              href="https://github.com/scmlewis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden sm:inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/85 text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={mounted && resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/85 text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all duration-150 active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )
              ) : (
                <span className="size-4" />
              )}
            </button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden size-11 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-border bg-background/95 backdrop-blur-md">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-11 items-center text-sm font-medium px-4 py-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    activeSection === link.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
