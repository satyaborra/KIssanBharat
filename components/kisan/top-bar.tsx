"use client"

import { ArrowLeft, Sun, Moon, Leaf, Languages } from "lucide-react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/lib/i18n/language-context"
import { languageMeta } from "@/lib/i18n/translations"
import type { Screen } from "./app-shell"

export function TopBar({
  currentScreen,
  onBack,
<<<<<<< HEAD
  onNavigate,
}: {
  currentScreen: Screen
  onBack: () => void
  onNavigate?: (screen: Screen) => void
=======
}: {
  currentScreen: Screen
  onBack: () => void
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
    advisor: "advisor",
    community: "community",
    marketplace: "farmShop",
    profile: "profile",
  }

  // Ensure title key exists, fallback if needed
  const title = screenTitleKeys[currentScreen] || "appName";

=======
  }

>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
  const handleLanguageReset = () => {
    localStorage.removeItem("kisan-language")
    window.location.reload()
  }

  return (
<<<<<<< HEAD
    <header className="flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
      <div className="flex items-center gap-4 min-w-0">
        {currentScreen !== "home" ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-card hover:bg-muted text-foreground shadow-sm transition-all active:scale-95"
            aria-label="Go back"
=======
    <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-3 min-w-0">
        {currentScreen !== "home" ? (
          <button
            onClick={onBack}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-secondary text-secondary-foreground active:scale-95 transition-transform shrink-0"
            aria-label="Go back to home"
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
<<<<<<< HEAD
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary shadow-sm">
            <Leaf className="w-5 h-5" />
          </div>
        )}
        <h1 className="text-xl font-bold text-foreground tracking-tight truncate">
          {t(title)}
        </h1>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {onNavigate && (
          <button
            onClick={() => onNavigate("profile")}
            className={`flex items-center justify-center w-10 h-10 rounded-full bg-card hover:bg-muted text-foreground shadow-sm border border-border/50 transition-all active:scale-95 ${currentScreen === 'profile' ? 'ring-2 ring-primary' : ''}`}
            aria-label="Profile"
          >
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
              👤
            </div>
          </button>
        )}

        <button
          onClick={handleLanguageReset}
          className="flex items-center gap-2 px-3 py-2 rounded-full bg-card hover:bg-muted text-foreground shadow-sm border border-border/50 transition-all active:scale-95"
          aria-label={t("changeLanguage")}
        >
          <Languages className="w-4 h-4 text-primary" />
          <span className="text-xs font-bold">{languageMeta[language].native}</span>
        </button>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-card hover:bg-muted text-foreground shadow-sm border border-border/50 transition-all active:scale-95"
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-500" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-blue-400" />
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
        </button>
      </div>
    </header>
  )
}
