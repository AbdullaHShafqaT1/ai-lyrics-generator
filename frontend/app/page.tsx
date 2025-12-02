import { LyricsGenerator } from "@/components/lyrics-generator"
import { BackgroundEffects } from "@/components/background-effects"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundEffects />
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <LyricsGenerator />
        </div>
        <Footer />
      </div>
    </main>
  )
}
