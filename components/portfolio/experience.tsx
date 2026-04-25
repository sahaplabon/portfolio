import { Briefcase, ExternalLink } from "lucide-react"

const experiences = [
  {
    role: "UI/UX Designer",
    company: "Join Venture AI",
    period: "Oct 2025 - Present",
    description: [
      "Designing intuitive user interfaces and crafting seamless user experiences for AI-powered products",
      "Collaborating with cross-functional teams to translate complex AI concepts into clean, accessible designs",
      "Creating wireframes, prototypes, and high-fidelity mockups using Figma to drive product development",
    ],
    tags: ["Figma", "UI Design", "UX Research", "Prototyping", "AI Products"],
  },
  {
    role: "Intern UI/UX Designer",
    company: "Edcluster",
    period: "Jul 2025 - Sep 2025 · 3 months",
    description: [
      "Completed a hands-on UI/UX design internship in a hybrid work environment based in Dhaka, Bangladesh",
      "Designed and iterated on user interfaces using Figma, applying user-centered design principles",
      "Collaborated with the product team to deliver clean, functional, and visually engaging design solutions",
    ],
    tags: ["Figma", "UI Design", "UX Research", "Internship"],
  },
  {
    role: "Freelance UI/UX Designer",
    company: "Self-employed",
    period: "Previously",
    description: [
      "Worked with multiple local clients on mobile and web UI/UX projects",
      "Designed user-friendly interfaces using Figma and followed modern design principles",
      "Completed end-to-end design for several self-initiated projects to improve skills and build portfolio",
    ],
    tags: ["Figma", "UI Design", "UX Research", "Prototyping", "Mobile App"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">04.</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Experience
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, i) => (
            <div
              key={`${exp.company}-${i}`}
              className="group relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 md:p-8"
            >
              {/* Header */}
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-primary">
                      {exp.company}
                      <ExternalLink className="h-3 w-3" />
                    </p>
                  </div>
                </div>
                <span className="self-start rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary sm:self-center">
                  {exp.period}
                </span>
              </div>

              {/* Responsibilities */}
              <ul className="mb-6 flex flex-col gap-3">
                {exp.description.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
