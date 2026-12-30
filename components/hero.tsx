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
  Radio,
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
    repo: "https://github.com/scmlewis/sushiro-hk-live",
    icon: Utensils,
    accent: "from-primary/20 via-primary/5 to-transparent",
  },
  {
    id: "shadewalk",
    name: "ShadeWalk HK",
    tag: "3D Routing",
    signal: "100% HK street & building tiles",
    logic: "Solar shadow & AC A* routing",
    decision: "Walk the coolest shaded path",
    url: "https://shadewalk-hk.vercel.app",
    repo: "https://github.com/scmlewis/shadewalk-hk",
    icon: Route,
    accent: "from-primary/20 via-primary/5 to-transparent",
  },
  {
    id: "hketa",
    name: "HK.ETA",
    tag: "Gov Open Data",
    signal: "MTR, Light Rail & Bus APIs",
    logic: "Nearby station ranking",
    decision: "Catch the next train in one glance",
    url: "https://scmlewis.github.io/hk.eta/",
    repo: "https://github.com/scmlewis/hk.eta",
    icon: TrainFront,
    accent: "from-primary/20 via-primary/5 to-transparent",
  },
  {
    id: "thermapace",
    name: "ThermaPace",
    tag: "Weather Model",
    signal: "Live heat & humidity telemetry",
    logic: "VDOT pace degradation curve",
    decision: "Dial today's exact training pace",
    url: "https://scmlewis.github.io/thermapace/",
    repo: "https://github.com/scmlewis/thermapace",
    icon: Activity,
    accent: "from-primary/20 via-primary/5 to-transparent",
  },
] as const

export function Hero() {
  const [activeId, setActiveId] = useState<string>(flagshipTools[0].id)
  const activeTool = flagshipTools.find((t) => t.id === activeId) ?? flagshipTools[0]
  const ActiveIcon = activeTool.icon

  return (
    <section className="relative overflow-hidden px-4 pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Subtle architectural dot grid & ambient radial glow */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black_30%,transparent_100%)] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full bg-primary/12 blur-[110px]"
      />

      <div className="container relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left column: Editorial statement */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-md border border-border/80 bg-card/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                Available for opportunities
              </span>
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground/80">
                22.3°N 114.2°E · HONG KONG
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold tracking-[-0.03em] leading-[1.02] text-balance sm:text-5xl md:text-6xl">
                AI-assisted{" "}
                <span className="text-primary">product builder.</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
                I turn messy real-world data — live transit feeds, hospital queues, weather models, and market
                signals — into fast, mobile-first decision tools.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="rounded-xl px-6 font-medium shadow-sm active:scale-[0.98] group"
              >
                <a href="#projects" className="flex items-center gap-2">
                  Explore Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button
                variant="outline"
                asChild
                size="lg"
                className="rounded-xl px-5 bg-card/60 hover:bg-card active:scale-[0.98]"
              >
                <a
                  href="https://github.com/scmlewis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  @scmlewis
                </a>
              </Button>
            </div>
          </div>

          {/* Right column: Interactive Data → Decision preview deck */}
          <div className="lg:col-span-5">
            <div className="surface-card relative rounded-2xl border border-border/80 bg-card/90 p-5 backdrop-blur-sm">
              {/* Top header */}
              <div className="flex items-center justify-between border-b border-border/70 pb-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <Radio className="size-3.5 text-primary" aria-hidden="true" />
                  <span>Data → Decision</span>
                </div>
                <span className="font-mono text-[11px] text-primary">
                  {activeTool.tag}
                </span>
              </div>

              {/* Tool switcher tabs */}
              <div
                className="grid grid-cols-2 gap-1.5 mb-4"
                role="tablist"
                aria-label="Flagship products preview"
              >
                {flagshipTools.map((tool) => {
                  const Icon = tool.icon
                  const isActive = tool.id === activeTool.id
                  return (
                    <button
                      key={tool.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(tool.id)}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "bg-primary/15 text-foreground border border-primary/40"
                          : "bg-secondary/50 text-muted-foreground border border-transparent hover:bg-secondary hover:text-foreground"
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

              {/* Active tool pipeline card */}
              <div
                className={`rounded-xl border border-border/70 bg-gradient-to-br ${activeTool.accent} p-4`}
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary border border-primary/25">
                      <ActiveIcon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-semibold text-foreground leading-tight">
                        {activeTool.name}
                      </h2>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        Local-first web app
                      </p>
                    </div>
                  </div>
                  <a
                    href={activeTool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90 active:scale-[0.97]"
                  >
                    Launch
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* 3-stage pipeline */}
                <ol className="space-y-2 border-t border-border/60 pt-3">
                  <li className="flex items-baseline gap-3 text-xs">
                    <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      01 Input
                    </span>
                    <span className="text-foreground/90">{activeTool.signal}</span>
                  </li>
                  <li className="flex items-baseline gap-3 text-xs">
                    <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      02 Model
                    </span>
                    <span className="text-foreground/90">{activeTool.logic}</span>
                  </li>
                  <li className="flex items-baseline gap-3 text-xs">
                    <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-primary">
                      03 Action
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
