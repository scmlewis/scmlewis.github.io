"use client"

const stackGroups = [
  {
    label: "Data, Modeling & AI",
    sublabel: "What I work in directly",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Streamlit",
      "Plotly",
      "LLM / agent workflows",
    ],
  },
  {
    label: "Shipped Product Stack",
    sublabel: "What my AI-directed builds run on",
    items: ["TypeScript", "React", "Vite", "Tailwind CSS", "Next.js", "PWA"],
  },
] as const

export function About() {
  return (
    <section id="about" className="px-4 py-14 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="surface-card rounded-2xl border border-border/80 bg-card/85 p-6 md:p-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  03 / About &amp; Approach
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-balance">
                  From messy public feeds to one-glance decisions.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                  I work as an AI-assisted product builder — I define the problem, design the data model and UX, and
                  direct AI coding agents to ship fast, usable products.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                  Whether it&apos;s live transit ETAs, hospital A&amp;E wait times, 3D shaded walking routes, or
                  specialty coffee heuristics, most of my builds are Hong Kong–focused, mobile-first, and shipped as
                  local-first PWAs or lightweight web apps.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/70 pt-4 font-mono text-[11px] text-muted-foreground">
                <span>Decision tools</span>
                <span className="text-border">/</span>
                <span>Hong Kong civic data</span>
                <span className="text-border">/</span>
                <span>Local-first PWAs</span>
              </div>
            </div>

            {/* Right: Stack Matrix */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-6 lg:border-l lg:border-border/70 lg:pl-10">
              {stackGroups.map((group) => (
                <div key={group.label} className="space-y-3">
                  <div>
                    <h3 className="font-display text-sm font-semibold text-foreground">
                      {group.label}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {group.sublabel}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border/80 bg-background/70 px-3 py-1.5 font-mono text-xs text-foreground/90 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
