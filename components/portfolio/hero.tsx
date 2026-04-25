"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

const roles = [
  "UI/UX Designer",
  "Visual Thinker",
  "Problem Solver",
  "Experience Crafter",
]

function FloatingShape({
  className,
  delay,
}: {
  className: string
  delay: number
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <div
      className={`absolute border border-primary/20 transition-all duration-[2000ms] ${className} ${
        mounted ? "scale-100 opacity-100" : "scale-0 opacity-0"
      }`}
    />
  )
}

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)


  useEffect(() => {
    setMounted(true)
  }, [])

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex]
    const speed = isDeleting ? 40 : 80

    if (!isDeleting && charIndex === currentRole.length) {
      const pause = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(pause)
    }

    if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
      return
    }

    const timeout = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1))
    }, speed)

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex])

  const displayText = roles[roleIndex].substring(0, charIndex)

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-24"
    >
      {/* Animated dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(hsl(210 15% 25%) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Primary glow - top right */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-[100px]" />

      {/* Secondary glow - bottom left */}
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-primary/[0.03] blur-[80px]" />

      {/* Floating geometric shapes */}
      <FloatingShape
        className="left-[10%] top-[20%] h-16 w-16 rotate-45 rounded-sm"
        delay={600}
      />
      <FloatingShape
        className="right-[15%] top-[15%] h-20 w-20 rounded-full"
        delay={900}
      />
      <FloatingShape
        className="bottom-[25%] left-[8%] h-12 w-12 rounded-full"
        delay={1200}
      />
      <FloatingShape
        className="bottom-[20%] right-[10%] h-14 w-14 rotate-12 rounded-sm"
        delay={1500}
      />
      <FloatingShape
        className="left-[25%] top-[70%] h-8 w-8 rotate-45 rounded-sm"
        delay={1800}
      />
      <FloatingShape
        className="right-[30%] top-[75%] h-10 w-10 rounded-full"
        delay={2100}
      />

      {/* Decorative lines */}
      <div
        className={`pointer-events-none absolute left-[5%] top-1/2 h-px w-24 bg-primary/20 transition-all delay-700 duration-[1500ms] ${mounted ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
        style={{ transformOrigin: "left" }}
      />
      <div
        className={`pointer-events-none absolute right-[5%] top-1/2 h-px w-24 bg-primary/20 transition-all delay-700 duration-[1500ms] ${mounted ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
        style={{ transformOrigin: "right" }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Name with staggered animation */}
        <h1 className="mb-4 overflow-hidden">
          <span
            className={`block text-6xl font-bold tracking-tight text-foreground transition-all delay-200 duration-700 md:text-8xl lg:text-9xl ${mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
          >
            Plabon
          </span>
          <span
            className={`block text-6xl font-bold tracking-tight transition-all delay-400 duration-700 md:text-8xl lg:text-9xl ${mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
          >
            <span className="text-foreground">Sa</span>
            <span className="text-foreground">ha</span>
            <span className="text-foreground">.</span>
          </span>
        </h1>

        {/* Typewriter role */}
        <div
          className={`mb-8 flex items-center justify-center gap-2 transition-all delay-500 duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <span className="h-px w-8 bg-primary/50" />
          <p className="font-mono text-base tracking-wider text-primary md:text-lg">
            {displayText}
            <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-primary">
              &nbsp;
            </span>
          </p>
          <span className="h-px w-8 bg-primary/50" />
        </div>

        {/* Description */}
        <p
          className={`mx-auto mb-12 max-w-2xl text-base leading-relaxed text-muted-foreground transition-all delay-600 duration-700 md:text-lg ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          Crafting clean, functional, and visually engaging digital experiences
          with a strong understanding of user-centered design principles and
          modern interface trends.
        </p>

        {/* CTA buttons */}
        <div
          className={`flex flex-col items-center gap-4 transition-all delay-700 duration-700 sm:flex-row sm:justify-center ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-primary px-10 py-4 font-mono text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            <span className="relative z-10">Get In Touch</span>
            <span className="absolute inset-0 -translate-x-full bg-foreground/10 transition-transform duration-300 group-hover:translate-x-0" />
          </a>
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-lg border border-border px-10 py-4 font-mono text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
          >
            View My Work
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>

        {/* Stats row */}
        <div
          className={`mt-16 flex items-center justify-center gap-8 transition-all delay-[900ms] duration-700 sm:gap-16 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          {[
            { number: "1+", label: "Year Experience" },
            { number: "10+", label: "Projects Done" },
            { number: "5+", label: "Happy Clients" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-mono text-2xl font-bold text-primary md:text-3xl">
                {stat.number}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">
          Scroll
        </span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-muted-foreground/40 p-1">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-primary" />
        </span>
      </a>
    </section>
  )
}
