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
  return (
    <section id="about" className="px-4 py-12 md:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-8 md:p-12">
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4 max-w-prose">
                <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-4xl text-balance leading-[1.12]">
                  From messy public feeds to calm, instant clarity.
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                  I work as an AI-assisted product builder — I define the problem, shape the data model and
                  interaction design, and direct AI coding agents to ship fast, genuinely useful products.
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty">
                  Whether it&apos;s live transit ETAs, hospital A&amp;E wait times, 3D shaded walking routes, or
                  pour-over coffee heuristics, most of my builds are Hong Kong–focused, mobile-first, and shipped as
                  local-first PWAs.
                </p>
              </div>
            </div>

            {/* Right: Stack Matrix */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-7 lg:border-l lg:border-border lg:pl-10">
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
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-background/75 px-3.5 py-1.5 text-xs font-medium text-foreground/90"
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
