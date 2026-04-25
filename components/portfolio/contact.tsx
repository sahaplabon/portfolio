"use client"

import { Mail, Phone, Linkedin, ExternalLink } from "lucide-react"

const socials = [
  {
    label: "Email",
    value: "sahaplabon66@gmail.com",
    href: "mailto:sahaplabon66@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+8801614954090",
    href: "tel:+8801614954090",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "thatsplabon",
    href: "https://www.linkedin.com/in/thatsplabon/",
    icon: Linkedin,
  },
  {
    label: "Behance",
    value: "thatsPlabon",
    href: "https://www.behance.net/thatsPlabon",
    icon: ExternalLink,
  },
]

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <span className="mb-4 block font-mono text-sm text-primary">
          05. What&apos;s Next?
        </span>
        <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Get In Touch
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-lg leading-relaxed text-muted-foreground">
          I&apos;m currently looking for new opportunities to grow as a Product
          Designer. Whether you have a project in mind or just want to say hi,
          my inbox is always open!
        </p>

        {/* Contact Links */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={
                social.href.startsWith("http") ? "_blank" : undefined
              }
              rel={
                social.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-left transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <social.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-muted-foreground">
                  {social.label}
                </p>
                <p className="truncate text-sm font-medium text-foreground">
                  {social.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => {
            window.open("mailto:sahaplabon66@gmail.com", "_blank")
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-primary bg-transparent px-10 py-4 font-mono text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
        >
          Say Hello
          <Mail className="h-4 w-4" />
        </button>
      </div>
    </section>
  )
}
