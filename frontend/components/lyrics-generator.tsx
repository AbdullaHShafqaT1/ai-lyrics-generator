"use client"

import { useState, useEffect } from "react"
import { Sparkles, Music2, Loader2 } from "lucide-react"
import { LyricsOutput } from "./lyrics-output"
import { generateLyrics, getMoods } from "@/app/actions/generate-lyrics"

export function LyricsGenerator() {
  const [selectedMood, setSelectedMood] = useState("sad pop")
  const [userPrompt, setUserPrompt] = useState("")
  const [maxLength, setMaxLength] = useState(300)
  const [moods, setMoods] = useState<string[]>([])
  const [lyrics, setLyrics] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showOutput, setShowOutput] = useState(false)

  useEffect(() => {
    const fetchMoods = async () => {
      const availableMoods = await getMoods()
      setMoods(availableMoods)
      if (availableMoods.length > 0) {
        setSelectedMood(availableMoods[0])
      }
    }
    fetchMoods()
  }, [])

  const handleGenerate = async () => {
    if (!selectedMood || !userPrompt.trim() || isLoading) return

    setIsLoading(true)
    setShowOutput(false)

    try {
      const generatedLyrics = await generateLyrics(selectedMood, userPrompt, maxLength)
      setLyrics(generatedLyrics)
      setShowOutput(true)
    } catch (error) {
      console.error("Error generating lyrics:", error)
      setLyrics("Sorry, there was an error generating lyrics. Please make sure the backend server is running on http://localhost:5000")
      setShowOutput(true)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <Music2 className="w-10 h-10 text-primary animate-float" style={{ animationDelay: "0.5s" }} />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-glow">
            <span className="bg-gradient-to-r from-[oklch(0.7_0.2_260)] via-[oklch(0.6_0.2_300)] to-[oklch(0.7_0.25_330)] bg-clip-text text-transparent">
              AI Lyrics Generator
            </span>
          </h1>
          <Sparkles className="w-10 h-10 text-accent animate-float" />
        </div>
        <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto">
          Create unique lyrics with your fine-tuned GPT-2 model.
        </p>
      </div>

      {/* Input Card */}
      <div className="relative group">
        {/* Neon border glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[oklch(0.7_0.2_260)] via-[oklch(0.6_0.2_300)] to-[oklch(0.7_0.25_330)] rounded-2xl opacity-50 blur-sm group-hover:opacity-75 transition-opacity duration-500" />

        <div className="relative bg-card rounded-2xl p-6 md:p-8 space-y-6 border border-border/50">
          {/* Mood Selector */}
          <div className="space-y-3">
            <label htmlFor="mood" className="text-sm font-medium text-foreground/80">
              Select Mood
            </label>
            <select
              id="mood"
              value={selectedMood}
              onChange={(e) => setSelectedMood(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-input border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300"
            >
              {moods.map((mood) => (
                <option key={mood} value={mood}>
                  {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* User Prompt */}
          <div className="space-y-3">
            <label htmlFor="prompt" className="text-sm font-medium text-foreground/80">
              Your Song Idea
            </label>
            <textarea
              id="prompt"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Describe your song concept, theme, or any specific ideas you want in the lyrics..."
              className="w-full h-24 px-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 resize-none"
              disabled={isLoading}
            />
          </div>

          {/* Max Length Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="maxLength" className="text-sm font-medium text-foreground/80">
                Song Length
              </label>
              <span className="text-sm font-semibold text-primary">{maxLength} tokens</span>
            </div>
            <input
              id="maxLength"
              type="range"
              min="50"
              max="500"
              step="10"
              value={maxLength}
              onChange={(e) => setMaxLength(Number(e.target.value))}
              disabled={isLoading}
              className="w-full h-2 bg-input border border-border rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Short (50)</span>
              <span>Long (500)</span>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!selectedMood || !userPrompt.trim() || isLoading}
            className="relative w-full group/btn overflow-hidden"
          >
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.7_0.2_260)] via-[oklch(0.6_0.2_300)] to-[oklch(0.7_0.25_330)] rounded-xl opacity-0 group-hover/btn:opacity-100 blur-xl transition-opacity duration-500" />

            <div className="relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[oklch(0.7_0.2_260)] via-[oklch(0.6_0.2_300)] to-[oklch(0.7_0.25_330)] rounded-xl font-semibold text-lg text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 animate-gradient">
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Lyrics
                </>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Output Section */}
      <LyricsOutput lyrics={lyrics} isVisible={showOutput} />
    </div>
  )
}
