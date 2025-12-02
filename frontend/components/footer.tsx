import { Music2, Github, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative z-10 py-6 px-4 border-t border-border/30">
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Music2 className="w-5 h-5 text-primary" />
          <span className="text-sm text-muted-foreground">AI Lyrics Generator</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
        </div>

        <p className="text-xs text-muted-foreground">Powered by AI • Built with ♥</p>
      </div>
    </footer>
  )
}
