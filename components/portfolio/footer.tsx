import { Linkedin, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          Designed & Built by{" "}
          <span className="text-primary">Plabon Saha</span>
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/thatsplabon/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://www.behance.net/thatsPlabon"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
            aria-label="Behance Portfolio"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="mailto:sahaplabon66@gmail.com"
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            sahaplabon66@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}
