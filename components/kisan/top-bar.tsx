"use client"

import { ArrowLeft, Sun, Moon, Leaf, Languages } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/lib/i18n/language-context"
import { languageMeta } from "@/lib/i18n/translations"
import type { Screen } from "./app-shell"

export function TopBar({
  currentScreen,
  onBack,
}: {
  currentScreen: Screen
  onBack: () => void
}) {
  const { theme, setTheme } = useTheme()
  const { t, language, setLanguage } = useLanguage()

  const screenTitleKeys: Record<Screen, string> = {
    home: "appName",
    "crop-doctor": "cropDoctor",
    market: "marketPrices",
    schemes: "govtSchemes",
    soil: "soilHealth",
    growth: "growthTracker",
    irrigation: "irrigationPlanner",
  }

  const handleLanguageReset = () => {
    localStorage.removeItem("kisan-language")
    window.location.reload()
  }

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        {currentScreen !== "home" ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform shrink-0"
            aria-label="Go back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground shrink-0">
            <Leaf className="w-5 h-5" />
          </div>
        )}
        <h1 className="text-lg font-bold text-foreground truncate">
          {t(screenTitleKeys[currentScreen])}
        </h1>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleLanguageReset}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform"
          aria-label={t("changeLanguage")}
          title={t("changeLanguage")}
        >
          <Languages className="w-4 h-4" />
          <span className="text-xs font-bold">{languageMeta[language].native}</span>
        </button>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform"
          aria-label="Toggle dark mode"
        >
          {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  )
}
