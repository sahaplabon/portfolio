import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Diploma in Computer Science and Technology",
    institution: "Government Graphic Arts Institute, Dhaka",
    period: "Mar 2022 - Present",
    status: "Ongoing",
  },
  {
    degree: "Secondary School Certificate",
    institution: "Bangladesh Korea Technical Training Center, Dhaka",
    period: "Jan 2019 - Feb 2022",
    status: "Completed",
  },
]

export function Education() {
  return (
    <section id="education" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">05.</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Education
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu) => (
            <div
              key={edu.degree}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 md:p-8"
            >
              {/* Decorative corner accent */}
              <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-[80px] bg-primary/5 transition-all duration-300 group-hover:bg-primary/10" />

              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>

                <h3 className="mb-2 text-lg font-semibold leading-snug text-foreground">
                  {edu.degree}
                </h3>
                <p className="mb-4 text-sm text-primary">{edu.institution}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="font-mono text-xs">{edu.period}</span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                      edu.status === "Ongoing"
                        ? "bg-primary/10 text-primary"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
