"use client"

import { useState } from "react"
import { ExternalLink, Figma } from "lucide-react"

interface FigmaProject {
  id: string
  title: string
  description: string
  category: string
  figmaUrl: string
  thumbnail: string
  tags: string[]
  accent: string
}

const figmaProjects: FigmaProject[] = [
  {
    id: "trendburst",
    title: "TrendBurst",
    description:
      "A dynamic social trend discovery platform designed to help users stay ahead of viral content. Features a curated trending feed, hashtag explorer, and real-time content insights.",
    category: "Social Media App",
    figmaUrl:
      "https://www.figma.com/design/epQW8afDuOR88NimzC2YPw/TrendBurst?node-id=0-1&t=05iAF3wQKCewudHR-1",
    thumbnail: "/trendburst.png",
    tags: ["Mobile App", "Social", "Feed Design"],
    accent: "from-violet-500/20 to-cyan-500/20",
  },
  {
    id: "medlink",
    title: "Medlink App",
    description:
      "A comprehensive health companion app (MyMed Pal) for managing medications, scheduling appointments, and tracking personal health metrics — all in one clean interface.",
    category: "Healthcare App",
    figmaUrl:
      "https://www.figma.com/design/SJY5njTqPKgLCSQ87GjJUK/MyMed-Pal?node-id=1-13&t=Wg5jkr8phI6Bj4tm-1",
    thumbnail: "/medlink.png",
    tags: ["Mobile App", "Healthcare", "Dashboard"],
    accent: "from-teal-500/20 to-blue-500/20",
  },
  {
    id: "salvation-tattoo",
    title: "Salvation Tattoo",
    description:
      "A bold and atmospheric booking app for Salvation Tattoo Lounge. Lets clients browse artist portfolios, book sessions, and explore studio work in a dark, immersive UI.",
    category: "Booking App",
    figmaUrl:
      "https://www.figma.com/design/LYO9q3MVRZsQrU1UL8q92v/Salvation-Tattoo-Lounge-App?node-id=105-367&t=JsdL4WiHXnAJj5lt-1",
    thumbnail: "/salvation-tattoo.png",
    tags: ["Mobile App", "Booking", "Dark Theme"],
    accent: "from-red-500/20 to-orange-500/10",
  },
  {
    id: "slimify",
    title: "Slimify",
    description:
      "A fitness and wellness app focused on weight management and healthy habits. Features calorie tracking, workout plans, BMI monitoring, and personalized meal suggestions.",
    category: "Fitness App",
    figmaUrl:
      "https://www.figma.com/design/naM1JXN7MJYi38dXiOqRfW/charloz?node-id=183-2120&t=05iAF3wQKCewudHR-1",
    thumbnail: "/slimify.png",
    tags: ["Mobile App", "Fitness", "Health Tracking"],
    accent: "from-emerald-500/20 to-lime-500/10",
  },
]

export function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="projects" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">03.</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Featured Projects
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* Subtitle */}
        <p className="mb-12 max-w-xl text-muted-foreground">
          A selection of UI/UX projects designed in Figma — spanning mobile apps,
          health tech, lifestyle, and entertainment.
        </p>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {figmaProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isHovered={hoveredId === project.id}
              onHover={setHoveredId}
            />
          ))}
        </div>

        {/* Figma badge */}
        <div className="mt-12 flex items-center justify-center gap-2 text-muted-foreground">
          <Figma className="h-4 w-4 text-primary" />
          <span className="font-mono text-xs tracking-widest">
            ALL PROJECTS DESIGNED IN FIGMA
          </span>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  isHovered,
  onHover,
}: {
  project: FigmaProject
  index: number
  isHovered: boolean
  onHover: (id: string | null) => void
}) {
  return (
    <a
      href={project.figmaUrl}
      target="_blank"
      rel="noopener noreferrer"
      id={`project-${project.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Gradient overlay that animates in on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* Thumbnail */}
      <div className="relative h-52 w-full overflow-hidden bg-secondary/40 md:h-64">
        <img
          src={project.thumbnail}
          alt={`${project.title} — Figma Design`}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* Dark scrim on hover */}
        <div className="absolute inset-0 bg-background/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Open Figma CTA */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-mono text-sm font-semibold text-primary-foreground shadow-lg">
            <Figma className="h-4 w-4" />
            View in Figma
          </span>
        </div>

        {/* Project index badge */}
        <div className="absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-border/60 bg-background/80 backdrop-blur-sm">
          <span className="font-mono text-xs font-bold text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        {/* Category */}
        <span className="mb-2 font-mono text-xs tracking-widest text-primary">
          {project.category.toUpperCase()}
        </span>

        {/* Title */}
        <h3 className="mb-3 text-xl font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Tags + arrow */}
        <div className="flex items-end justify-between">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border/60 bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
        </div>
      </div>
    </a>
  )
}
