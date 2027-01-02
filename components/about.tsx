"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { TopoBackdrop } from "@/components/topo-backdrop"

const processStages = [
  {
    id: "signal",
    step: "01",
    title: "Spot real-world friction",
    summary:
      "Start with messy, hard-to-read public feeds — live MTR ETAs, hospital A&E queues, carpark vacancies, or summer heat.",
    highlightedStack: ["Python", "SQL", "Pandas", "NumPy"],
    examples: [
      { title: "HK.ETA", url: "https://scmlewis.github.io/hk.eta/" },
      { title: "HK A&E Waiting Time", url: "https://scmlewis.github.io/hk_a-e_waiting_time/" },
    ],
  },
  {
    id: "model",
    step: "02",
    title: "Model & prototype fast",
    summary:
      "Shape the data model, heuristics, and interaction flow — then direct AI coding agents to iterate rapidly on real data.",
    highlightedStack: ["scikit-learn", "Streamlit", "Plotly", "LLM & agent workflows"],
    examples: [
      { title: "ThermaPace", url: "https://scmlewis.github.io/thermapace/" },
      { title: "PortfolioLab", url: "https://portfoliolab-phi.vercel.app/" },
    ],
  },
  {
    id: "ship",
    step: "03",
    title: "Ship local-first & calm",
    summary:
      "Deliver mobile-first, offline-capable web apps and PWAs that answer a question in seconds with zero account wall.",
    highlightedStack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Next.js", "PWA"],
    examples: [
      { title: "ShadeWalk HK", url: "https://shadewalk-hk.vercel.app" },
      { title: "PDF Studio", url: "https://pdf-studio-local.vercel.app" },
    ],
  },
] as const

const stackGroups = [
  {
    label: "Data, Modeling & AI",
    sublabel: "Where I explore, model, and reason",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Streamlit",
      "Plotly",
      "LLM & agent workflows",
    ],
  },
  {
    label: "Shipped Product Stack",
    sublabel: "What my live web apps and PWAs run on",
    items: ["TypeScript", "React", "Vite", "Tailwind CSS", "Next.js", "PWA"],
  },
] as const

export function About() {
  const [activeStageId, setActiveStageId] = useState<string>(processStages[0].id)
  const activeStage = processStages.find((s) => s.id === activeStageId) ?? processStages[0]
  const highlighted = new Set<string>(activeStage.highlightedStack)

  return (
    <section id="about" className="px-4 py-12 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card p-6 sm:p-8 md:p-12">
          {/* Subtle atmospheric harbour mist & contour depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_78%_75%_at_90%_12%,black_12%,rgba(0,0,0,0.4)_48%,transparent_82%)]"
          >
            <img
              src="/assets/harbour-horizon.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-right opacity-[0.1] invert-[0.88] hue-rotate-180 mix-blend-multiply dark:invert-0 dark:hue-rotate-0 dark:mix-blend-lighten dark:opacity-[0.28]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-foreground opacity-[0.045] dark:opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_70%_at_92%_15%,black_20%,transparent_85%)]"
          >
            <TopoBackdrop variant="banner" className="h-full w-full" />
          </div>
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Narrative + Interactive 3-Stage Process Flow */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="space-y-3 max-w-prose">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl text-balance leading-[1.12]">
                  From messy public feeds to{" "}
                  <span className="font-serif italic font-normal text-primary tracking-normal">
                    calm, instant
                  </span>{" "}
                  clarity.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                  Select a stage below to see how my stack and shipped apps connect across the workflow.
                </p>
              </div>

              <div className="space-y-2.5" role="tablist" aria-label="How I build process">
                {processStages.map((stage) => {
                  const isActive = stage.id === activeStage.id
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageId(stage.id)}
                      onMouseEnter={() => setActiveStageId(stage.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "border-primary/45 bg-background/85"
                          : "border-border/70 bg-background/35 hover:border-border hover:bg-background/60"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 font-mono text-xs font-medium tabular-nums transition-colors ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <div className="space-y-1.5 flex-1">
                          <h3 className="text-sm font-semibold text-foreground sm:text-base">
                            {stage.title}
                          </h3>
                          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {stage.summary}
                          </p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right: Reactive Stack Matrix + Live Stage Examples */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7 lg:border-l lg:border-border lg:pl-10">
              <div className="space-y-6">
                {stackGroups.map((group) => (
                  <div key={group.label} className="space-y-3">
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {group.label}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {group.sublabel}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => {
                        const isHighlighted = highlighted.has(skill)
                        return (
                          <span
                            key={skill}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-250 ${
                              isHighlighted
                                ? "border-primary/60 bg-primary/15 text-primary"
                                : "border-border/60 bg-muted/40 text-muted-foreground"
                            }`}
                          >
                            {skill}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Example builds for the active stage */}
              <div className="space-y-2.5 border-t border-border pt-5">
                <p className="text-xs font-medium text-muted-foreground">
                  Examples from stage {activeStage.step}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeStage.examples.map((ex) => (
                    <a
                      key={ex.title}
                      href={ex.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background/80 px-4 py-2 text-xs font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      {ex.title}
                      <ArrowUpRight
                        className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
