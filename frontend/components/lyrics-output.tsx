"use client"

import { useState } from "react"
import { Copy, Check, Music } from "lucide-react"

interface LyricsOutputProps {
  lyrics: string
  isVisible: boolean
}

export function LyricsOutput({ lyrics, isVisible }: LyricsOutputProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(lyrics)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isVisible || !lyrics) return null

  return (
    <div className="relative group animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Neon border glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[oklch(0.7_0.25_330)] via-[oklch(0.6_0.2_300)] to-[oklch(0.7_0.2_260)] rounded-2xl opacity-40 blur-sm group-hover:opacity-60 transition-opacity duration-500" />

      <div className="relative bg-card rounded-2xl p-6 md:p-8 border border-border/50">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-semibold text-foreground">Generated Lyrics</h2>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-all duration-300 hover:scale-105 neon-glow-pink"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Lyrics
              </>
            )}
          </button>
        </div>

        {/* Lyrics Content */}
        <div className="max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-transparent">
          <pre className="whitespace-pre-wrap font-sans text-foreground/90 leading-relaxed text-base">{lyrics}</pre>
        </div>
      </div>
    </div>
  )
}
