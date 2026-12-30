"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Github,
  ArrowRight,
  ArrowUpRight,
  Utensils,
  Route,
  TrainFront,
  Activity,
  MapPin,
} from "lucide-react"

const flagshipTools = [
  {
    id: "sushiro",
    name: "Sushiro HK Live",
    tag: "Live Queue",
    signal: "Branch ticket feeds",
    logic: "Wait-time estimation",
    decision: "Pick the fastest seating branch",
    url: "https://sushiro-hk-live.vercel.app",
    icon: Utensils,
  },
  {
    id: "shadewalk",
    name: "ShadeWalk HK",
    tag: "3D Routing",
    signal: "100% HK street & building tiles",
    logic: "Solar shadow & AC A* routing",
    decision: "Walk the coolest shaded path",
    url: "https://shadewalk-hk.vercel.app",
    icon: Route,
  },
  {
    id: "hketa",
    name: "HK.ETA",
    tag: "Gov Open Data",
    signal: "MTR, Light Rail & Bus APIs",
    logic: "Nearby station ranking",
    decision: "Catch the next train in one glance",
    url: "https://scmlewis.github.io/hk.eta/",
    icon: TrainFront,
  },
  {
    id: "thermapace",
    name: "ThermaPace",
    tag: "Weather Model",
    signal: "Live heat & humidity telemetry",
    logic: "VDOT pace degradation curve",
    decision: "Dial today's exact training pace",
    url: "https://scmlewis.github.io/thermapace/",
    icon: Activity,
  },
] as const

export function Hero() {
  const [activeId, setActiveId] = useState<string>(flagshipTools[0].id)
  const activeTool = flagshipTools.find((t) => t.id === activeId) ?? flagshipTools[0]
  const ActiveIcon = activeTool.icon

  return (
    <section
      className="relative px-4 pt-28 pb-16 md:pt-36 md:pb-24"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 45% at 50% 0%, color-mix(in oklch, var(--primary) 9%, transparent), transparent 75%)",
      }}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left column: Editorial statement */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold tracking-[-0.03em] leading-[1.03] text-balance sm:text-5xl md:text-6xl">
                AI-assisted{" "}
                <span className="text-primary">product builder.</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                I turn messy real-world data — live transit feeds, hospital queues, weather models, and market
                signals — into fast, mobile-first decision tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-foreground/90">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                Available for opportunities
              </span>
              <span className="text-border" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                Hong Kong
                <span className="font-mono text-xs text-muted-foreground/80">22.3°N 114.2°E</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="rounded-xl px-6 font-medium transition-transform active:scale-[0.98] group"
              >
                <a href="#projects" className="flex items-center gap-2">
                  Explore Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </Button>
              <Button
                variant="outline"
                asChild
                size="lg"
                className="rounded-xl px-5 bg-card/60 hover:bg-card transition-transform active:scale-[0.98]"
              >
                <a
                  href="https://github.com/scmlewis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  @scmlewis
                </a>
              </Button>
            </div>
          </div>

          {/* Right column: Interactive Data → Decision preview deck (single flat surface, no nested cards) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-3.5 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Data → Decision
                </span>
                <span className="text-xs font-medium text-primary">
                  {activeTool.tag}
                </span>
              </div>

              {/* Tool switcher tabs */}
              <div
                className="grid grid-cols-2 gap-2 mb-5"
                role="tablist"
                aria-label="Flagship products preview"
              >
                {flagshipTools.map((tool) => {
                  const Icon = tool.icon
                  const isActive = tool.id === activeTool.id
                  return (
                    <button
                      key={tool.id}
                      id={`hero-tab-${tool.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`hero-panel-${tool.id}`}
                      onClick={() => setActiveId(tool.id)}
                      className={`flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-primary/15 text-foreground border border-primary/45"
                          : "bg-secondary/60 text-muted-foreground border border-transparent hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <Icon
                        className={`size-3.5 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{tool.name}</span>
                    </button>
                  )
                })}
              </div>

              {/* Active tool panel */}
              <div
                id={`hero-panel-${activeTool.id}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${activeTool.id}`}
                className="space-y-4 pt-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/14 text-primary">
                      <ActiveIcon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-base font-semibold text-foreground leading-tight truncate">
                        {activeTool.name}
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Local-first web app
                      </p>
                    </div>
                  </div>
                  <a
                    href={activeTool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Launch
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* 3-stage pipeline */}
                <ol className="space-y-2.5 border-t border-border pt-4">
                  <li className="flex items-baseline gap-3 text-sm">
                    <span className="w-16 shrink-0 text-xs font-medium text-muted-foreground">
                      Input
                    </span>
                    <span className="text-foreground/90">{activeTool.signal}</span>
                  </li>
                  <li className="flex items-baseline gap-3 text-sm">
                    <span className="w-16 shrink-0 text-xs font-medium text-muted-foreground">
                      Model
                    </span>
                    <span className="text-foreground/90">{activeTool.logic}</span>
                  </li>
                  <li className="flex items-baseline gap-3 text-sm">
                    <span className="w-16 shrink-0 text-xs font-medium text-primary">
                      Action
                    </span>
                    <span className="font-medium text-foreground">{activeTool.decision}</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
