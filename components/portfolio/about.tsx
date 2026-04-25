import { User, MapPin, Phone, Mail } from "lucide-react"

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-center gap-4">
          <span className="font-mono text-sm text-primary">01.</span>
          <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            About Me
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Text Content */}
          <div className="lg:col-span-3">
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              I am a creative and passionate{" "}
              <span className="text-primary">UI/UX Designer</span> with a
              strong understanding of user-centered design principles and modern
              interface trends. I focus on creating clean, functional, and
              visually engaging digital experiences.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
              Currently working as a freelance designer, I collaborate with
              multiple local clients on mobile and web UI/UX projects. I design
              user-friendly interfaces using{" "}
              <span className="text-primary">Figma</span> and follow modern
              design principles throughout my workflow.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I am seeking opportunities to contribute to innovative design
              projects and grow into a full-time{" "}
              <span className="text-primary">Product Designer</span> role.
            </p>
          </div>

          {/* Info Card */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 font-mono text-sm font-semibold tracking-wider text-primary">
                QUICK INFO
              </h3>
              <ul className="flex flex-col gap-5">
                <li className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p className="text-sm font-medium text-foreground">
                      Plabon Saha
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">
                      Savar, Dhaka, Bangladesh
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground">
                      +8801614954090
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground">
                      sahaplabon66@gmail.com
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
