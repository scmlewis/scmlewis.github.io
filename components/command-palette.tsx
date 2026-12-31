"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import type { Project } from "@/data/projects"
import { Search, ArrowUpRight, Github, X, CornerDownLeft } from "lucide-react"

interface CommandPaletteProps {
  projects: Project[]
  onInspectProject: (project: Project) => void
}

const quickPrompts = ["Hong Kong", "PWA", "Running", "Coffee", "PDF", "Python"]

export function CommandPalette({ projects, onInspectProject }: CommandPaletteProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (
        e.key === "/" &&
        !open &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault()
        setOpen(true)
      }
    }

    const onCustomOpen = () => setOpen(true)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("open-command-palette", onCustomOpen)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("open-command-palette", onCustomOpen)
    }
  }, [open])

  useEffect(() => {
    if (open) {
      setSelectedIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    } else {
      setQuery("")
    }
  }, [open])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return projects.filter((p) => p.featured).slice(0, 8)
    return projects
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q)),
      )
      .slice(0, 10)
  }, [projects, query])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setOpen(false)
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault()
      const target = results[selectedIndex]
      setOpen(false)
      if (e.shiftKey && target.live) {
        window.open(target.live, "_blank", "noopener,noreferrer")
      } else {
        onInspectProject(target)
      }
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Quick project search"
    >
      <div
        className="animate-backdrop-in fixed inset-0 bg-background/70 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div
        className="animate-palette-in relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, topic, or stack (e.g. MTR, coffee, PDF)..."
            aria-label="Search all projects"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center rounded-md border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Quick suggestions when empty */}
        {!query && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border/70 bg-background/40 px-4 py-2.5">
            <span className="text-[11px] text-muted-foreground mr-1">Try:</span>
            {quickPrompts.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full bg-secondary/80 px-2.5 py-0.5 text-[11px] text-foreground/85 hover:bg-primary/20 hover:text-primary transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              No projects match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul role="listbox" aria-label="Matching projects" className="space-y-1">
              {results.map((project, idx) => {
                const isSelected = idx === selectedIndex
                return (
                  <li
                    key={project.title}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors cursor-pointer ${
                      isSelected ? "bg-secondary text-foreground" : "text-foreground/85 hover:bg-secondary/60"
                    }`}
                    onClick={() => {
                      setOpen(false)
                      onInspectProject(project)
                    }}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{project.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{project.description}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex h-7 items-center gap-1 rounded-full bg-primary/15 px-2.5 text-[11px] font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          Live
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                      >
                        <Github className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer hint */}
        <div className="hidden sm:flex items-center justify-between border-t border-border bg-background/40 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CornerDownLeft className="size-3" aria-hidden="true" />
            Enter to inspect · Shift+Enter to launch live
          </span>
          <span className="font-mono tabular-nums">{projects.length} projects</span>
        </div>
      </div>
    </div>
  )
}
