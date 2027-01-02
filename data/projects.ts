export const PROJECT_CATEGORIES = [
  "Hong Kong Civic Tech & Open Data",
  "Web Applications & Tools",
  "AI & Machine Learning",
  "Data Analytics, Predictive Analytics & ML Models",
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface Project {
  title: string
  category: ProjectCategory
  description: string
  technologies: string[]
  github: string
  live?: string
  previewImage?: string
  featured: boolean
  sortOrder: number
}

export const projects: Project[] = [
  // Hong Kong Civic Tech & Open Data
  {
    title: "Sushiro HK Live",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Real-time ticket issuance, waiting numbers, and queue intelligence across all Hong Kong Sushiro branches — know which store seats you fastest.",
    technologies: ["TypeScript", "React", "Vite", "PWA", "Real-time"],
    github: "https://github.com/scmlewis/sushiro-hk-live",
    live: "https://sushiro-hk-live.vercel.app",
    featured: true,
    sortOrder: 1,
  },
  {
    title: "ShadeWalk HK",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Hong Kong 3D shade, air-conditioned walkway, and skyscraper-shadow walking route planner built over a 100% HK tiled street graph.",
    technologies: ["TypeScript", "PWA", "Web Worker", "A* Routing", "OpenStreetMap"],
    github: "https://github.com/scmlewis/shadewalk-hk",
    live: "https://shadewalk-hk.vercel.app",
    featured: true,
    sortOrder: 2,
  },
  {
    title: "HK.ETA",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Fast Hong Kong transit intelligence showing live arrival ETAs for MTR, Light Rail, and MTR Bus with instant nearby station lookup.",
    technologies: ["TypeScript", "React", "Vite", "Government API", "PWA"],
    github: "https://github.com/scmlewis/hk.eta",
    live: "https://scmlewis.github.io/hk.eta/",
    previewImage: "/previews/hk-eta.webp",
    featured: true,
    sortOrder: 3,
  },
  {
    title: "ParkingHK",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Smart real-time Hong Kong parking guide combining live carpark vacancies, EV charger filters, and one-tap navigation.",
    technologies: ["TypeScript", "React", "Open Data", "EV Filters", "Hong Kong"],
    github: "https://github.com/scmlewis/ParkingHK",
    live: "https://parkinghk.vercel.app",
    previewImage: "/previews/parkinghk.webp",
    featured: true,
    sortOrder: 4,
  },
  {
    title: "HK A&E Waiting Time",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Real-time monitor for Hong Kong public hospital A&E waiting times with GPS integration and triage breakdown.",
    technologies: ["TypeScript", "React", "Tailwind CSS", "Vite", "Government API", "PWA"],
    github: "https://github.com/scmlewis/hk_a-e_waiting_time",
    live: "https://scmlewis.github.io/hk_a-e_waiting_time/",
    featured: false,
    sortOrder: 5,
  },
  {
    title: "HK School Finder",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Map-based PWA helping families discover Hong Kong kindergartens, primary, and secondary schools with smart search and a bilingual interface.",
    technologies: ["TypeScript", "React", "MapLibre GL", "Zustand", "Tailwind CSS", "PWA"],
    github: "https://github.com/scmlewis/hk_school_finder",
    live: "https://hk-school-finder.vercel.app",
    featured: false,
    sortOrder: 6,
  },
  {
    title: "NightLoop HK",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "Offline-first PWA for plotting, scoring, and auditing well-lit night running routes across Hong Kong using HyD lamp-post open data.",
    technologies: ["TypeScript", "React", "PWA", "Open Data", "Hong Kong"],
    github: "https://github.com/scmlewis/nightloop-hk-pwa",
    live: "https://scmlewis.github.io/nightloop-hk-pwa/",
    previewImage: "/previews/nightloop-hk.webp",
    featured: false,
    sortOrder: 7,
  },
  {
    title: "ResidencyTrack",
    category: "Hong Kong Civic Tech & Open Data",
    description:
      "UK immigration compliance and BN(O) residency day-counting planning PWA.",
    technologies: ["TypeScript", "PWA", "UK Immigration", "BN(O) Planning"],
    github: "https://github.com/scmlewis/ResidencyTrack",
    live: "https://scmlewis.github.io/ResidencyTrack/",
    featured: false,
    sortOrder: 8,
  },

  // Web Applications & Tools
  {
    title: "ThermaPace",
    category: "Web Applications & Tools",
    description:
      "Dynamic VDOT running pace calculator with real-time heat and humidity degradation modeling — turns today's weather into an actionable training pace.",
    technologies: ["TypeScript", "D3.js", "Tailwind CSS", "Open-Meteo API", "PWA"],
    github: "https://github.com/scmlewis/thermapace",
    live: "https://scmlewis.github.io/thermapace/",
    previewImage: "/previews/thermapace.webp",
    featured: true,
    sortOrder: 9,
  },
  {
    title: "PDF Studio",
    category: "Web Applications & Tools",
    description:
      "100% browser-local PDF workspace for organizing, merging, splitting, signing, cropping, stamping, optimizing, and converting files with zero server uploads.",
    technologies: ["JavaScript", "Local-First", "Privacy", "PDF Processing"],
    github: "https://github.com/scmlewis/pdf_studio",
    live: "https://pdf-studio-local.vercel.app",
    previewImage: "/previews/pdf-studio.webp",
    featured: true,
    sortOrder: 10,
  },
  {
    title: "Pour-Over Companion",
    category: "Web Applications & Tools",
    description:
      "Bilingual specialty coffee brewing companion PWA with a guided pour timer and a taste-evaluation heuristic engine to dial in your next cup.",
    technologies: ["TypeScript", "React", "PWA", "Heuristics"],
    github: "https://github.com/scmlewis/pour-over-companion",
    live: "https://pour-over-companion.pages.dev/",
    featured: true,
    sortOrder: 11,
  },
  {
    title: "PortfolioLab",
    category: "Web Applications & Tools",
    description:
      "Investment portfolio backtesting, analysis, and optimization toolkit featuring Monte Carlo simulations, Sharpe ratio, and VaR/CVaR analytics.",
    technologies: ["TypeScript", "Python", "Backtesting", "PWA", "Financial Analysis"],
    github: "https://github.com/scmlewis/portfoiliolab",
    live: "https://portfoliolab-phi.vercel.app/",
    previewImage: "/previews/portfoliolab.webp",
    featured: true,
    sortOrder: 12,
  },
  {
    title: "SkyScout Flight Deals",
    category: "Web Applications & Tools",
    description:
      "Multi-origin flight fare tracker and holiday planner for Hong Kong, Greater Bay Area, and APAC travelers, with baggage-aware price comparisons.",
    technologies: ["Next.js", "TypeScript", "React", "Leaflet", "Flight Prices"],
    github: "https://github.com/scmlewis/skyscout-flight-deals",
    live: "https://skyscout-flight-deals.vercel.app",
    featured: false,
    sortOrder: 14,
  },
  {
    title: "Strava Offline",
    category: "Web Applications & Tools",
    description:
      "Local-first PWA to analyze your exported Strava running data completely offline.",
    technologies: ["PWA", "Local-First", "Offline", "Strava Data"],
    github: "https://github.com/scmlewis/strava-offline",
    live: "https://scmlewis.github.io/strava-offline/",
    featured: false,
    sortOrder: 15,
  },
  {
    title: "TypeLab",
    category: "Web Applications & Tools",
    description:
      "Local-first typing lab with speed analytics, presets, and shareable results.",
    technologies: ["TypeScript", "Local-First", "Analytics"],
    github: "https://github.com/scmlewis/typelab",
    live: "https://typelab-b1o.pages.dev/",
    featured: false,
    sortOrder: 16,
  },
  {
    title: "QRtist",
    category: "Web Applications & Tools",
    description:
      "Privacy-first QR code generator with custom styling, logo support, and offline PWA capability.",
    technologies: ["JavaScript", "HTML", "CSS", "PWA", "qrcode-styling"],
    github: "https://github.com/scmlewis/qrtist",
    live: "https://scmlewis.github.io/qrtist/",
    featured: false,
    sortOrder: 17,
  },
  {
    title: "Gridify",
    category: "Web Applications & Tools",
    description:
      "Offline-first habit tracker PWA with a GitHub-style contribution grid, streaks, XP, and achievements.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Dexie.js", "PWA"],
    github: "https://github.com/scmlewis/gridify",
    live: "https://scmlewis.github.io/gridify/",
    featured: false,
    sortOrder: 18,
  },
  {
    title: "Travel Split",
    category: "Web Applications & Tools",
    description:
      "High-density PWA for splitting group travel expenses with smart debt settlement, live FX rates, and offline support.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "PWA"],
    github: "https://github.com/scmlewis/travel-split",
    live: "https://scmlewis.github.io/travel-split/",
    featured: false,
    sortOrder: 19,
  },
  {
    title: "Modern Weather Forecast Lab",
    category: "Web Applications & Tools",
    description:
      "Responsive animated weather dashboard PWA with 7-day forecast, hourly charts, and weather-reactive backgrounds.",
    technologies: ["TypeScript", "React", "Vite", "Recharts", "Tailwind CSS", "PWA"],
    github: "https://github.com/scmlewis/modern-weather-forecast-lab",
    live: "https://scmlewis.github.io/modern-weather-forecast-lab/",
    featured: false,
    sortOrder: 20,
  },
  {
    title: "PulseDrift",
    category: "Web Applications & Tools",
    description:
      "Mindfulness and breathing timer PWA with ambient soundscapes and focus sessions.",
    technologies: ["TypeScript", "React", "PWA", "Wellness"],
    github: "https://github.com/scmlewis/pulsedrift",
    live: "https://scmlewis.github.io/pulsedrift/",
    featured: false,
    sortOrder: 21,
  },
  {
    title: "Chromatique",
    category: "Web Applications & Tools",
    description:
      "Color palette generator and design harmony analyzer PWA.",
    technologies: ["JavaScript", "Color Theory", "Design Tools", "PWA"],
    github: "https://github.com/scmlewis/Chromatique",
    live: "https://scmlewis.github.io/Chromatique/",
    featured: false,
    sortOrder: 22,
  },
  {
    title: "LinkShrink",
    category: "Web Applications & Tools",
    description:
      "Full-stack URL shortener with click and referrer analytics, custom aliases, QR codes, and API access.",
    technologies: ["Next.js", "TypeScript", "Supabase", "NextAuth", "Tailwind CSS"],
    github: "https://github.com/scmlewis/linkshrink",
    live: "https://linkshrink-url.vercel.app",
    featured: false,
    sortOrder: 23,
  },
  {
    title: "LitList Hub",
    category: "Web Applications & Tools",
    description:
      "Real-time online reading-list manager with database persistence — search books, organize lists, and share with friends.",
    technologies: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Tailwind CSS"],
    github: "https://github.com/scmlewis/litlist_hub",
    live: "https://litlist-hub.vercel.app",
    featured: false,
    sortOrder: 24,
  },
  {
    title: "Gaming Hub",
    category: "Web Applications & Tools",
    description:
      "Casual mini-game aggregator and dashboard featuring Minesweeper, Sudoku, and more.",
    technologies: ["TypeScript", "React", "PWA", "Gaming"],
    github: "https://github.com/scmlewis/gaming-hub",
    live: "https://gaming-hub-mu.vercel.app",
    featured: false,
    sortOrder: 25,
  },
  {
    title: "Lottery Tool",
    category: "Web Applications & Tools",
    description:
      "Interactive lottery number probability and frequency analyzer PWA.",
    technologies: ["TypeScript", "Statistics", "Probability", "PWA"],
    github: "https://github.com/scmlewis/lottery_tool",
    live: "https://scmlewis.github.io/lottery_tool/",
    featured: false,
    sortOrder: 26,
  },

  // AI & Machine Learning
  {
    title: "Telco CX & Churn Simulator",
    category: "AI & Machine Learning",
    description:
      "Enterprise telecom voluntary churn prediction, VoC KDA/Kano driver analytics, SHAP explainability, and prescriptive CX ROI action engine.",
    technologies: ["Python", "Streamlit", "XGBoost", "SHAP", "Plotly", "Machine Learning"],
    github: "https://github.com/scmlewis/telco-cx-churn-simulator",
    featured: false,
    sortOrder: 27,
  },
  {
    title: "PulseLens",
    category: "AI & Machine Learning",
    description:
      "Customer-feedback sentiment and aspect analyzer powered by Hugging Face zero-shot classification with no labeled training set required.",
    technologies: ["Python", "Streamlit", "Hugging Face", "NLP", "Machine Learning"],
    github: "https://github.com/scmlewis/PulseLens",
    live: "https://pulselens.streamlit.app",
    featured: false,
    sortOrder: 27,
  },
  {
    title: "EatWise AI",
    category: "AI & Machine Learning",
    description:
      "AI nutrition assistant that analyzes meals, tracks macros, and helps users make smarter food choices.",
    technologies: ["Python", "Streamlit", "Azure OpenAI", "Supabase", "Computer Vision"],
    github: "https://github.com/scmlewis/eatwise_ai",
    live: "https://eatwise-ai.streamlit.app",
    featured: false,
    sortOrder: 28,
  },
  {
    title: "DS Assistant",
    category: "AI & Machine Learning",
    description:
      "Streamlit sidekick for automated exploratory data analysis and instant dataset insights.",
    technologies: ["Python", "Streamlit", "Scikit-learn", "Machine Learning", "Data Visualization"],
    github: "https://github.com/scmlewis/ds_assistant",
    live: "https://ds-assistant-ai.streamlit.app",
    featured: false,
    sortOrder: 29,
  },
  {
    title: "Semantic Food Search",
    category: "AI & Machine Learning",
    description:
      "Natural-language semantic search with intent detection over a nutrition database.",
    technologies: ["Python", "Streamlit", "Semantic Search", "NLP", "Vector Database"],
    github: "https://github.com/scmlewis/semantic_search_app_food",
    live: "https://semanticsearchappfood.streamlit.app",
    featured: false,
    sortOrder: 30,
  },

  // Data Analytics, Predictive Analytics & ML Models
  {
    title: "Karate Club Network Analysis",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "NetworkX community-detection, centrality, and resilience study on Zachary's Karate Club graph.",
    technologies: ["Python", "NetworkX", "Community Detection", "Data Visualization"],
    github: "https://github.com/scmlewis/karate_club_network_analysis",
    featured: false,
    sortOrder: 31,
  },
  {
    title: "PokéStats",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "Reproducible Principal Component Analysis (PCA) of Pokémon base stats across Generations 1–9, with visualization and clustering.",
    technologies: ["Python", "PCA", "Data Visualization", "Clustering"],
    github: "https://github.com/scmlewis/pokestats",
    featured: false,
    sortOrder: 32,
  },
  {
    title: "Medical Insurance Premium Prediction",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "Statistical premium forecasting with Python, Pandas, and statsmodels.",
    technologies: ["Python", "Statsmodels", "Pandas", "Jupyter Notebook"],
    github: "https://github.com/scmlewis/Medical-Insurance-Premium-Prediction",
    featured: false,
    sortOrder: 33,
  },
  {
    title: "Telco Customer Churn Prediction",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "Churn-risk modeling with feature engineering for telecom customer retention strategy.",
    technologies: ["Python", "Scikit-learn", "Data Analysis", "Machine Learning"],
    github: "https://github.com/scmlewis/Telco-Customer-Churn-Prediction",
    featured: false,
    sortOrder: 34,
  },
  {
    title: "House Price Prediction",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "Regression estimator for residential property values using market features.",
    technologies: ["Python", "Regression", "Feature Engineering", "Machine Learning"],
    github: "https://github.com/scmlewis/House_Price_Prediction",
    featured: false,
    sortOrder: 35,
  },
  {
    title: "Obesity Prediction",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "ML classification pipeline predicting obesity risk factors from health and lifestyle metrics.",
    technologies: ["Python", "Classification", "Machine Learning", "Data Analysis"],
    github: "https://github.com/scmlewis/obesity_prediction",
    featured: false,
    sortOrder: 36,
  },
  {
    title: "Customer Segmentation",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "K-means clustering analysis for customer segmentation and targeted marketing insights.",
    technologies: ["Python", "K-Means", "Clustering", "Jupyter Notebook"],
    github: "https://github.com/scmlewis/Customer-Segmentation-Project",
    featured: false,
    sortOrder: 37,
  },
  {
    title: "Cyclistic Bike-Share Case Study",
    category: "Data Analytics, Predictive Analytics & ML Models",
    description:
      "Google Data Analytics capstone analyzing 12 months of bike-share usage patterns.",
    technologies: ["R", "Data Analysis", "Visualization", "Business Intelligence"],
    github: "https://github.com/scmlewis/Google-DA-Capstone-Cyclistic-Case-Study",
    featured: false,
    sortOrder: 38,
  },
]
