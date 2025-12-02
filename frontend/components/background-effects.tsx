"use client"

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-[#121212]" />

      {/* Animated gradient orbs */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-20 blur-[100px] animate-pulse-glow"
        style={{ background: "oklch(0.7 0.2 260)" }}
      />
      <div
        className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-15 blur-[120px] animate-pulse-glow"
        style={{ background: "oklch(0.7 0.25 330)", animationDelay: "1.5s" }}
      />
      <div
        className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-10 blur-[80px] animate-float"
        style={{ background: "oklch(0.6 0.2 300)" }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.7 0.2 260 / 0.3) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.7 0.2 260 / 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />
    </div>
  )
}
