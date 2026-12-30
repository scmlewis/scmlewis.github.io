"use client"

import { Github, ArrowUpRight, FileUser } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="py-12 md:py-14 px-4" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="rounded-[2rem] bg-primary-container text-on-primary-container p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1 space-y-2">
              <h2 className="text-2xl md:text-3xl font-bold text-balance">Let&apos;s Connect.</h2>
              <p className="text-sm md:text-base opacity-90 text-pretty max-w-md">
                Feel free to reach out to discuss product ideas, decision tools, or AI-assisted building.
              </p>
            </div>
            <a
              href="https://github.com/scmlewis"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl bg-primary text-primary-foreground px-5 py-4 hover:opacity-90 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all shrink-0"
            >
              <Github className="h-5 w-5" />
              <div className="flex-1">
                <p className="font-semibold leading-tight">GitHub</p>
                <p className="text-xs opacity-80">@scmlewis</p>
              </div>
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://scmlewis.github.io/CV/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-on-primary-container/25 px-4 py-2 text-sm font-medium transition-all duration-200 hover:bg-on-primary-container/10 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:self-center"
            >
              <FileUser aria-hidden="true" className="size-4" />
              Interactive CV
              <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <footer className="text-center pt-6 text-sm text-muted-foreground">
            <p>© 2026 @scmlewis</p>
          </footer>
        </div>
      </div>
    </section>
  )
}
