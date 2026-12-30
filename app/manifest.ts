import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "@scmlewis — AI-Assisted Product Builder",
    short_name: "@scmlewis",
    description:
      "AI-assisted product builder in Hong Kong turning real-world public data into fast, mobile-first decision tools and local-first PWAs.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d1016",
    theme_color: "#0d1016",
    icons: [
      {
        src: "/icon-dark-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
