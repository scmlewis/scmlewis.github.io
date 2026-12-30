import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { projects } from "@/data/projects"

const featuredApps = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.sortOrder - b.sortOrder)

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://scmlewis.github.io/#website",
      url: "https://scmlewis.github.io/",
      name: "@scmlewis — AI-Assisted Product Builder",
      description:
        "Portfolio of @scmlewis featuring Hong Kong civic tech apps, decision tools, local-first PWAs, and data analytics projects.",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": "https://scmlewis.github.io/#person",
      name: "scmlewis",
      alternateName: "@scmlewis",
      url: "https://scmlewis.github.io/",
      sameAs: ["https://github.com/scmlewis"],
      jobTitle: "AI-Assisted Product Builder",
      description:
        "AI-assisted product builder in Hong Kong turning messy real-world data into fast, mobile-first decision tools and local-first PWAs.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hong Kong",
        addressCountry: "HK",
      },
      knowsAbout: [
        "Product Building",
        "Hong Kong Open Data",
        "Progressive Web Apps",
        "TypeScript",
        "React",
        "Next.js",
        "Python",
        "Data Analytics",
        "Machine Learning",
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://scmlewis.github.io/#featured-projects",
      name: "Featured Products by @scmlewis",
      numberOfItems: featuredApps.length,
      itemListElement: featuredApps.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: project.title,
          description: project.description,
          applicationCategory: "WebApplication",
          operatingSystem: "Any",
          url: project.live ?? project.github,
          sameAs: project.github,
          author: {
            "@id": "https://scmlewis.github.io/#person",
          },
        },
      })),
    },
  ],
}

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navigation />
      <Hero featuredProjects={featuredApps} />
      <Projects projects={projects} />
      <About />
      <Contact />
    </main>
  )
}
