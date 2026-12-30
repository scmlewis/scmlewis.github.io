"use client"

import { useState, useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Menu, X, Sun, Moon, Github } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mounted, setMounted] = useState(false)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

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
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (!element) return false
        const rect = element.getBoundingClientRect()
        return rect.top <= 140 && rect.bottom >= 140
      })
      const nextActive = current ? `#${current}` : scrollY < 180 ? "" : undefined
      if (nextActive !== undefined) {
        setActiveSection((prev) => (prev === nextActive ? prev : nextActive))
      }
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

  const navLinks = [
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About & Stack" },
    { href: "#contact", label: "Contact" },
  ]

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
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
        <div className="flex items-center justify-between h-16">
          <a
            href="#"
            className="group inline-flex items-center gap-2 py-2 font-mono text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
            aria-label="Back to top"
          >
            <span className="size-2 rounded-full bg-primary transition-transform group-hover:scale-125" />
            <span>@scmlewis</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 rounded-xl border border-border bg-card/80 p-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeSection === link.href ? "location" : undefined}
                className={`text-sm font-medium px-3.5 py-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeSection === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/scmlewis"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden sm:inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card/80 text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Github className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={mounted && resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-card/80 text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
              className="md:hidden size-10 rounded-lg"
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
                  className={`text-sm font-medium px-3.5 py-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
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
