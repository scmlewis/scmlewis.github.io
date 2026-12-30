"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles } from "lucide-react"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="py-12 md:py-14 px-4" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="max-w-3xl flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="h-6 w-1.5 rounded-full bg-primary" />
              <Sparkles aria-hidden="true" className="size-5 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold">About Me</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I work as an AI-assisted product builder — I define the problem, design the data model and UX, and direct
              AI coding agents to ship fast, usable products. I turn messy, hard-to-read information — live transit
              feeds, weather, hospital queues, market data, brewing parameters — into tools that help someone make a
              better decision in seconds. Most of my builds are Hong Kong–focused, mobile-first, and shipped as
              local-first PWAs or lightweight web apps.
            </p>
            <p className="text-sm text-muted-foreground">
              Decision tools · Hong Kong civic data · Local-first PWAs · AI-assisted development.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
