"use client"

import {
  Figma,
  Layers,
  PenTool,
  Search,
  Palette,
  Component,
  Users,
  Globe,
} from "lucide-react"

const skills = [
  {
    icon: Figma,
    title: "Figma",
    level: "Advanced",
    description: "Primary design tool for all UI/UX work",
  },
  {
    icon: Layers,
    title: "UI/UX Design",
    level: "Core",
    description: "User interface and experience design",
  },
  {
    icon: PenTool,
    title: "Wireframing & Prototyping",
    level: "Core",
    description: "Low and high fidelity prototypes",
  },
  {
    icon: Search,
    title: "User Research",
    level: "Core",
    description: "Usability testing and user interviews",
  },
  {
    icon: Palette,
    title: "Typography & Color Theory",
    level: "Core",
    description: "Visual hierarchy and color systems",
  },
  {
    icon: Component,
    title: "Design Systems",
    level: "Core",
    description: "Component libraries and style guides",
  },
  {
    icon: Users,
    title: "Agile Collaboration",
    level: "Soft Skill",
    description: "Cross-functional team experience",
  },
  {
    icon: Globe,
    title: "Languages",
    level: "Communication",
    description: "Bangla (Native), English (Proficient)",
  },
]

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">02.</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Core Competencies
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <skill.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-secondary-foreground">
                  {skill.level}
                </span>
              </div>
              <h3 className="mb-1 text-sm font-semibold text-foreground">
                {skill.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
