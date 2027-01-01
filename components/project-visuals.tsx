"use client"

import React from "react"
import type { Project } from "@/data/projects"

const vectorArtworkTitles = new Set([
  "Sushiro HK Live",
  "ShadeWalk HK",
  "HK.ETA",
  "ThermaPace",
  "ParkingHK",
  "PDF Studio",
  "Pour-Over Companion",
  "PortfolioLab",
  "Telco CX & Churn Simulator",
])

export function hasCustomVisual(project: Project): boolean {
  return Boolean(project.previewImage) || vectorArtworkTitles.has(project.title)
}

export function ProjectVisual({
  project,
  className = "",
}: {
  project: Project
  className?: string
}) {
  if (project.previewImage) {
    return (
      <div className={`relative w-full h-full overflow-hidden rounded-2xl bg-background ${className}`}>
        <img
          src={project.previewImage}
          alt={`${project.title} live application interface`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
        />
      </div>
    )
  }

  return <ProjectArtwork title={project.title} className={className} />
}

export function ProjectArtwork({ title, className = "" }: { title: string; className?: string }) {
  switch (title) {
    case "Sushiro HK Live":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="Sushiro HK Live queue visual">
          <defs>
            <linearGradient id="sushiro-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#261316" />
              <stop offset="100%" stopColor="#12141c" />
            </linearGradient>
            <radialGradient id="sushiro-glow" cx="0.78" cy="0.25" r="0.65">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#sushiro-bg)" />
          <rect width="480" height="320" rx="20" fill="url(#sushiro-glow)" />
          {/* Floating queue ticket card */}
          <rect x="40" y="42" width="236" height="236" rx="22" fill="#181b24" stroke="#ffffff" strokeOpacity="0.1" />
          <circle cx="68" cy="70" r="5" fill="#fb7185" className="svg-pulse" />
          <rect x="82" y="66" width="84" height="8" rx="4" fill="#ffffff" fillOpacity="0.22" />
          <text x="64" y="138" fill="#ffffff" fontSize="54" fontWeight="700" fontFamily="system-ui, sans-serif" letterSpacing="-2">148</text>
          <text x="64" y="162" fill="#fda4af" fontSize="13" fontWeight="500" fontFamily="system-ui, sans-serif">Now seating · Mong Kok</text>
          {/* Queue bars */}
          <rect x="64" y="192" width="188" height="10" rx="5" fill="#ffffff" fillOpacity="0.08" />
          <rect x="64" y="192" width="132" height="10" rx="5" fill="#fb7185" />
          <rect x="64" y="218" width="188" height="10" rx="5" fill="#ffffff" fillOpacity="0.08" />
          <rect x="64" y="218" width="84" height="10" rx="5" fill="#f59e0b" />
          <rect x="64" y="244" width="188" height="10" rx="5" fill="#ffffff" fillOpacity="0.08" />
          <rect x="64" y="244" width="52" height="10" rx="5" fill="#34d399" />
          {/* Right branch cards */}
          <g className="svg-float">
            <rect x="296" y="60" width="144" height="62" rx="16" fill="#1f2330" stroke="#34d399" strokeOpacity="0.45" />
            <text x="314" y="86" fill="#f8fafc" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">Causeway Bay</text>
            <text x="314" y="106" fill="#34d399" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">12 min wait</text>
          </g>

          <rect x="296" y="136" width="144" height="62" rx="16" fill="#1b1e29" stroke="#ffffff" strokeOpacity="0.09" />
          <text x="314" y="162" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">Tsim Sha Tsui</text>
          <text x="314" y="182" fill="#fbbf24" fontSize="12" fontWeight="500" fontFamily="system-ui, sans-serif">28 min wait</text>

          <rect x="296" y="212" width="144" height="62" rx="16" fill="#1b1e29" stroke="#ffffff" strokeOpacity="0.09" />
          <text x="314" y="238" fill="#e2e8f0" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">Kwun Tong</text>
          <text x="314" y="258" fill="#fda4af" fontSize="12" fontWeight="500" fontFamily="system-ui, sans-serif">41 min wait</text>
        </svg>
      )

    case "ShadeWalk HK":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="ShadeWalk HK 3D shaded walking route visual">
          <defs>
            <linearGradient id="shade-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f1d24" />
              <stop offset="100%" stopColor="#10131b" />
            </linearGradient>
            <radialGradient id="sun-glow" cx="0.85" cy="0.18" r="0.55">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="route-grad" x1="80" y1="260" x2="390" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#shade-bg)" />
          <rect width="480" height="320" rx="20" fill="url(#sun-glow)" />
          {/* Isometric city blocks & cast shadows */}
          <polygon points="90,175 180,128 240,160 150,208" fill="#071117" fillOpacity="0.7" />
          <polygon points="150,145 208,114 252,138 194,169" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.22" />
          <polygon points="150,145 194,169 194,116 150,92" fill="#162130" />
          <polygon points="194,169 252,138 252,85 194,116" fill="#223247" />
          <polygon points="150,92 208,61 252,85 194,116" fill="#334b66" />

          <polygon points="260,210 345,165 400,194 315,240" fill="#071117" fillOpacity="0.75" />
          <polygon points="295,180 350,150 388,170 333,200" fill="#1b2738" />
          <polygon points="295,180 333,200 333,128 295,108" fill="#182636" />
          <polygon points="333,200 388,170 388,98 333,128" fill="#24384e" />
          <polygon points="295,108 350,78 388,98 333,128" fill="#385270" />

          {/* Glowing shaded walking route with animated flow */}
          <path
            d="M 76 254 L 154 212 L 228 242 L 296 204 L 386 156"
            stroke="#5eead4"
            strokeWidth="14"
            strokeOpacity="0.14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 76 254 L 154 212 L 228 242 L 296 204 L 386 156"
            stroke="url(#route-grad)"
            strokeWidth="5"
            strokeOpacity="0.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 76 254 L 154 212 L 228 242 L 296 204 L 386 156"
            stroke="#99f6e4"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-route-flow"
          />
          <circle cx="76" cy="254" r="8" fill="#2dd4bf" stroke="#0f172a" strokeWidth="3" />
          <circle cx="386" cy="156" r="8" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" className="svg-pulse" />
          {/* Sun orb */}
          <circle cx="408" cy="58" r="32" fill="#fbbf24" fillOpacity="0.16" className="svg-ripple" />
          <circle cx="408" cy="58" r="20" fill="#fbbf24" fillOpacity="0.88" />
          {/* Pill overlay */}
          <g className="svg-float">
            <rect x="34" y="34" width="154" height="36" rx="18" fill="#13222b" stroke="#2dd4bf" strokeOpacity="0.35" />
            <text x="52" y="57" fill="#99f6e4" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">84% Shaded · AC Link</text>
          </g>
        </svg>
      )

    case "HK.ETA":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="HK.ETA live Hong Kong transit arrival visual">
          <defs>
            <linearGradient id="eta-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#121829" />
              <stop offset="100%" stopColor="#0f121a" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#eta-bg)" />
          {/* Stylized MTR lines */}
          <path d="M 36 104 H 444" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M 36 160 H 250 L 312 104 H 444" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M 36 218 H 210 L 266 160 H 444" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" strokeOpacity="0.8" />
          {/* Animated live train pulse along blue line */}
          <path
            d="M 36 160 H 250 L 312 104 H 444"
            stroke="#93c5fd"
            strokeWidth="3"
            strokeLinecap="round"
            className="svg-route-flow"
          />
          {/* Interchange nodes */}
          {[
            [116, 104],
            [248, 104],
            [368, 104],
            [156, 160],
            [266, 160],
            [116, 218],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="10" fill="#0f172a" stroke="#f8fafc" strokeWidth="3.5" />
          ))}
          {/* Live arrival capsules */}
          <g className="svg-float">
            <rect x="40" y="34" width="186" height="44" rx="14" fill="#1a2033" stroke="#ffffff" strokeOpacity="0.1" />
            <text x="58" y="61" fill="#f8fafc" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">Admiralty · Plat 1</text>
            <rect x="242" y="34" width="90" height="44" rx="14" fill="#2dd4bf" fillOpacity="0.18" stroke="#2dd4bf" strokeOpacity="0.5" />
            <text x="266" y="61" fill="#5eead4" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif">2 min</text>
          </g>

          <rect x="256" y="236" width="184" height="52" rx="16" fill="#1a2033" stroke="#ffffff" strokeOpacity="0.1" />
          <text x="274" y="259" fill="#94a3b8" fontSize="11" fontWeight="500" fontFamily="system-ui, sans-serif">NEXT LIGHT RAIL</text>
          <text x="274" y="278" fill="#f8fafc" fontSize="14" fontWeight="600" fontFamily="system-ui, sans-serif">507 · Arriving now</text>
        </svg>
      )

    case "ThermaPace":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="ThermaPace weather-adjusted running pace visual">
          <defs>
            <linearGradient id="therma-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#231612" />
              <stop offset="100%" stopColor="#10141c" />
            </linearGradient>
            <linearGradient id="therma-curve" x1="40" y1="240" x2="440" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="55%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
            <linearGradient id="therma-fill" x1="240" y1="80" x2="240" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#therma-bg)" />
          <line x1="42" y1="120" x2="438" y2="120" stroke="#ffffff" strokeOpacity="0.06" />
          <line x1="42" y1="175" x2="438" y2="175" stroke="#ffffff" strokeOpacity="0.06" />
          <line x1="42" y1="230" x2="438" y2="230" stroke="#ffffff" strokeOpacity="0.06" />
          <path d="M 42 248 C 140 242, 220 205, 310 154 C 365 124, 405 104, 438 96 L 438 272 L 42 272 Z" fill="url(#therma-fill)" />
          <path d="M 42 248 C 140 242, 220 205, 310 154 C 365 124, 405 104, 438 96" stroke="url(#therma-curve)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="310" cy="154" r="16" fill="#fbbf24" fillOpacity="0.2" className="svg-ripple" />
          <circle cx="310" cy="154" r="8" fill="#fbbf24" stroke="#18181b" strokeWidth="3" />
          <g className="svg-float">
            <rect x="42" y="34" width="160" height="68" rx="16" fill="#1a1c24" stroke="#ffffff" strokeOpacity="0.1" />
            <text x="60" y="58" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">ADJUSTED THRESHOLD</text>
            <text x="60" y="86" fill="#f8fafc" fontSize="24" fontWeight="700" fontFamily="system-ui, sans-serif">4:38 /km</text>
          </g>
          <rect x="292" y="34" width="146" height="44" rx="14" fill="#f97316" fillOpacity="0.18" stroke="#f97316" strokeOpacity="0.4" />
          <text x="312" y="61" fill="#fdba74" fontSize="13" fontWeight="600" fontFamily="system-ui, sans-serif">31°C · 84% RH</text>
        </svg>
      )

    case "ParkingHK":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="ParkingHK live carpark vacancies visual">
          <defs>
            <linearGradient id="park-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#101f1e" />
              <stop offset="100%" stopColor="#10131a" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#park-bg)" />
          {[0, 1, 2, 3].map((col) => {
            const x = 48 + col * 98
            const openTop = col !== 1
            const openBottom = col === 0 || col === 2
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="54"
                  width="80"
                  height="90"
                  rx="14"
                  fill={openTop ? "#10b981" : "#1e293b"}
                  fillOpacity={openTop ? 0.16 : 0.7}
                  stroke={openTop ? "#34d399" : "#ffffff"}
                  strokeOpacity={openTop ? 0.45 : 0.08}
                />
                {openTop && <circle cx={x + 66} cy="68" r="4" fill="#34d399" className="svg-pulse" />}
                <text
                  x={x + 22}
                  y="106"
                  fill={openTop ? "#6ee7b7" : "#64748b"}
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                >
                  {openTop ? "OPEN" : "FULL"}
                </text>
                <rect
                  x={x}
                  y="176"
                  width="80"
                  height="90"
                  rx="14"
                  fill={openBottom ? "#38bdf8" : "#1e293b"}
                  fillOpacity={openBottom ? 0.16 : 0.7}
                  stroke={openBottom ? "#38bdf8" : "#ffffff"}
                  strokeOpacity={openBottom ? 0.45 : 0.08}
                />
                <text
                  x={x + 26}
                  y="228"
                  fill={openBottom ? "#7dd3fc" : "#64748b"}
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                >
                  {openBottom ? "EV" : "FULL"}
                </text>
              </g>
            )
          })}
        </svg>
      )

    case "PDF Studio":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="PDF Studio local-first workspace visual">
          <defs>
            <linearGradient id="pdf-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b1629" />
              <stop offset="100%" stopColor="#10121a" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#pdf-bg)" />
          <rect x="108" y="66" width="160" height="206" rx="16" fill="#231f36" stroke="#a78bfa" strokeOpacity="0.25" transform="rotate(-6 108 66)" />
          <g className="svg-float">
            <rect x="172" y="48" width="176" height="224" rx="16" fill="#1a1d2a" stroke="#ffffff" strokeOpacity="0.16" />
            <rect x="200" y="84" width="120" height="10" rx="5" fill="#c4b5fd" fillOpacity="0.8" />
            <rect x="200" y="108" width="94" height="8" rx="4" fill="#ffffff" fillOpacity="0.18" />
            <rect x="200" y="126" width="112" height="8" rx="4" fill="#ffffff" fillOpacity="0.14" />
            <rect x="200" y="144" width="76" height="8" rx="4" fill="#ffffff" fillOpacity="0.14" />
            <path d="M 204 218 C 224 192, 238 232, 260 206 C 276 190, 294 220, 314 204" stroke="#2dd4bf" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          <rect x="304" y="232" width="136" height="40" rx="12" fill="#16282b" stroke="#2dd4bf" strokeOpacity="0.45" />
          <text x="322" y="257" fill="#5eead4" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">100% Local-First</text>
        </svg>
      )

    case "Pour-Over Companion":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="Pour-Over Companion coffee brewing visual">
          <defs>
            <linearGradient id="coffee-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#221914" />
              <stop offset="100%" stopColor="#121318" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#coffee-bg)" />
          <circle cx="240" cy="160" r="108" stroke="#f59e0b" strokeOpacity="0.18" strokeWidth="1.5" className="svg-ripple" />
          <circle cx="240" cy="160" r="78" stroke="#f59e0b" strokeOpacity="0.3" strokeWidth="2" className="svg-ripple" style={{ animationDelay: "0.7s" }} />
          <circle cx="240" cy="160" r="48" fill="#d97706" fillOpacity="0.18" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="2" />
          <circle cx="240" cy="160" r="16" fill="#fbbf24" fillOpacity="0.88" className="svg-pulse" />
          <g className="svg-float">
            <rect x="40" y="42" width="128" height="58" rx="16" fill="#1c1917" stroke="#ffffff" strokeOpacity="0.1" />
            <text x="58" y="64" fill="#a8a29e" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">BLOOM</text>
            <text x="58" y="86" fill="#fef3c7" fontSize="18" fontWeight="700" fontFamily="system-ui, sans-serif">0:45 · 45g</text>
          </g>
          <rect x="312" y="220" width="128" height="58" rx="16" fill="#1c1917" stroke="#f59e0b" strokeOpacity="0.35" />
          <text x="330" y="242" fill="#a8a29e" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">RATIO</text>
          <text x="330" y="264" fill="#fcd34d" fontSize="18" fontWeight="700" fontFamily="system-ui, sans-serif">1 : 16 · 93°C</text>
        </svg>
      )

    case "Telco CX & Churn Simulator":
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="Telco CX and Churn Simulator SHAP and ROI visual">
          <defs>
            <linearGradient id="churn-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#141726" />
              <stop offset="100%" stopColor="#0f1119" />
            </linearGradient>
            <linearGradient id="lift-fill" x1="60" y1="80" x2="60" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818cf8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#churn-bg)" />
          {/* Left: Cumulative Gains / Lift Curve */}
          <rect x="32" y="36" width="224" height="248" rx="18" fill="#181c2e" stroke="#ffffff" strokeOpacity="0.09" />
          <text x="50" y="64" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">OOT CUMULATIVE GAINS</text>
          <line x1="52" y1="248" x2="234" y2="96" stroke="#ffffff" strokeOpacity="0.16" strokeDasharray="4 4" />
          <path d="M 52 248 C 86 152, 146 112, 234 96 L 234 248 Z" fill="url(#lift-fill)" />
          <path d="M 52 248 C 86 152, 146 112, 234 96" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="118" cy="146" r="6" fill="#2dd4bf" stroke="#0f172a" strokeWidth="2.5" className="svg-pulse" />
          <text x="52" y="270" fill="#a5b4fc" fontSize="12" fontWeight="600" fontFamily="system-ui, sans-serif">XGBoost + VoC Ablation</text>

          {/* Right: SHAP Driver Bars */}
          <rect x="272" y="36" width="176" height="248" rx="18" fill="#181c2e" stroke="#ffffff" strokeOpacity="0.09" />
          <text x="290" y="64" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">TOP SHAP DRIVERS</text>
          {[
            { label: "Contract", w: 124, c: "#fb7185" },
            { label: "Bill Shock", w: 98, c: "#f59e0b" },
            { label: "OSS Outages", w: 82, c: "#f59e0b" },
            { label: "VoC CSAT", w: 68, c: "#2dd4bf" },
            { label: "Tenure", w: 54, c: "#38bdf8" },
          ].map((row, i) => (
            <g key={row.label} transform={`translate(290, ${86 + i * 38})`}>
              <text x="0" y="10" fill="#e2e8f0" fontSize="11" fontWeight="500" fontFamily="system-ui, sans-serif">{row.label}</text>
              <rect x="0" y="16" width="138" height="8" rx="4" fill="#ffffff" fillOpacity="0.07" />
              <rect x="0" y="16" width={row.w} height="8" rx="4" fill={row.c} />
            </g>
          ))}
        </svg>
      )

    case "PortfolioLab":
    default:
      return (
        <svg viewBox="0 0 480 320" fill="none" className={`w-full h-full ${className}`} role="img" aria-label="PortfolioLab Monte Carlo simulation visual">
          <defs>
            <linearGradient id="quant-bg" x1="0" y1="0" x2="480" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f1c24" />
              <stop offset="100%" stopColor="#10131b" />
            </linearGradient>
            <linearGradient id="quant-fan" x1="60" y1="220" x2="440" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" rx="20" fill="url(#quant-bg)" />
          <path d="M 48 232 C 160 218, 290 156, 434 62 L 434 218 C 300 226, 170 236, 48 232 Z" fill="url(#quant-fan)" />
          <path d="M 48 232 C 160 212, 290 164, 434 94" stroke="#2dd4bf" strokeWidth="4" strokeLinecap="round" />
          <path d="M 48 232 C 170 220, 290 186, 434 148" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" className="svg-route-flow" />
          <path d="M 48 232 C 180 228, 300 214, 434 198" stroke="#94a3b8" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" />
          <g className="svg-float">
            <rect x="44" y="38" width="152" height="64" rx="16" fill="#17202b" stroke="#ffffff" strokeOpacity="0.1" />
            <text x="62" y="61" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="system-ui, sans-serif">SHARPE RATIO</text>
            <text x="62" y="87" fill="#5eead4" fontSize="24" fontWeight="700" fontFamily="system-ui, sans-serif">1.84</text>
          </g>
        </svg>
      )
  }
}
