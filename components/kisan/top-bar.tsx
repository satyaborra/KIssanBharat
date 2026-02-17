"use client"

import { ArrowLeft, Sun, Moon, Leaf } from "lucide-react"
import { useTheme } from "next-themes"
import type { Screen } from "./app-shell"

const screenTitles: Record<Screen, string> = {
  home: "Project Kisan",
  "crop-doctor": "Crop Doctor",
  market: "Market Prices",
  schemes: "Government Schemes",
  soil: "Soil Health",
  growth: "Growth Tracker",
  irrigation: "Irrigation Planner",
}

export function TopBar({
  currentScreen,
  onBack,
}: {
  currentScreen: Screen
  onBack: () => void
}) {
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {currentScreen !== "home" ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform"
            aria-label="Go back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
            <Leaf className="w-5 h-5" />
          </div>
        )}
        <h1 className="text-lg font-bold text-foreground">
          {screenTitles[currentScreen]}
        </h1>
      </div>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform"
        aria-label="Toggle dark mode"
      >
        {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </header>
  )
}
