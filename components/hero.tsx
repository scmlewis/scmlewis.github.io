"use client"

import { Button } from "@/components/ui/button"
import { Github, MapPin, ArrowRight, Sparkles, Activity } from "lucide-react"
import { PUBLIC_REPO_COUNT } from "@/data/projects"

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  return <dd className="text-2xl md:text-3xl font-bold text-primary tabular-nums">{target}{suffix}</dd>
}

export function Hero() {
  const stats = [
    { target: PUBLIC_REPO_COUNT, suffix: "", label: "Public repositories" }
  ]

  return (
    <section className="px-4 pt-24 pb-12 md:pt-28 md:pb-16">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-[2rem] bg-card border border-border p-6 md:p-10 overflow-hidden relative">
          {/* Subtle tonal accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-tertiary to-primary opacity-60" />

          <div className="flex flex-col gap-5">
            <div className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-sm font-medium transition-transform duration-300 hover:scale-[1.03]">
              <Sparkles aria-hidden="true" className="size-4" />
              Available for opportunities
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance leading-[1.05]">
                AI-assisted product builder
              </h1>
              <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground text-pretty">
                I turn messy real-world data into decision tools
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                Hong Kong
              </div>
              <span className="text-border">·</span>
              <a
                href="https://github.com/scmlewis"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                @scmlewis
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="rounded-full group">
                <a href="#projects" className="flex items-center gap-2">
                  View Projects
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" asChild size="lg" className="rounded-full bg-transparent">
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            <dl className="grid grid-cols-1 gap-3 pt-4 max-w-xs">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl bg-secondary px-4 py-3 transition-all duration-300 hover:bg-primary-container hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center gap-2">
                    <Activity aria-hidden="true" className="size-4 text-primary transition-transform group-hover:scale-110" />
                    <CountUp target={stat.target} suffix={stat.suffix} />
                  </div>
                  <dt className="text-xs text-muted-foreground mt-0.5">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
