"use client"

import { useEffect, useRef, useState } from "react"
import { Braces } from "lucide-react"

const skillBands = [
  { title: "What my products run on", skills: ["TypeScript", "React", "Vite", "Tailwind CSS", "Next.js", "PWA"] },
  { title: "What I work with directly", skills: ["Python", "SQL", "Pandas", "NumPy", "scikit-learn", "Streamlit", "Plotly", "LLM / agent workflows"] },
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true) }, { threshold: 0.1 })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-12 md:py-14 px-4" ref={sectionRef}>
      <div className="container mx-auto max-w-5xl">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="flex items-center gap-2 mb-6">
            <span className="h-6 w-1.5 rounded-full bg-tertiary" />
            <Braces aria-hidden="true" className="size-5 text-tertiary" />
            <h2 className="text-2xl md:text-3xl font-bold">Skills &amp; Expertise</h2>
          </div>
          <div className="rounded-[1.5rem] bg-card border border-border p-5 md:p-6 flex flex-col gap-6">
            {skillBands.map((band, bandIndex) => (
              <div key={band.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{band.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {band.skills.map((skill, index) => (
                    <span key={skill} onMouseEnter={() => setHoveredSkill(skill)} onMouseLeave={() => setHoveredSkill(null)} className={`rounded-full text-sm px-3 py-1 cursor-default transition-all duration-300 ${hoveredSkill === skill ? (bandIndex === 0 ? "bg-primary text-primary-foreground scale-110 shadow-sm" : "bg-tertiary text-tertiary-foreground scale-110 shadow-sm") : "bg-secondary text-secondary-foreground hover:scale-105"}`} style={{ transitionDelay: `${isVisible ? (bandIndex * 6 + index) * 35 : 0}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? undefined : "translateY(8px)" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

