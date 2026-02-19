"use client"

<<<<<<< HEAD
import { Home, Stethoscope, TrendingUp, Landmark, Sprout, Users, Bot } from "lucide-react"
=======
import { Home, Stethoscope, TrendingUp, Landmark, Sprout } from "lucide-react"
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
import { useLanguage } from "@/lib/i18n/language-context"
import type { Screen } from "./app-shell"

const navItems: { screen: Screen; icon: typeof Home; labelKey: string }[] = [
  { screen: "home", icon: Home, labelKey: "home" },
<<<<<<< HEAD
  { screen: "advisor", icon: Bot, labelKey: "advisor" },
  { screen: "community", icon: Users, labelKey: "community" },
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
  { screen: "crop-doctor", icon: Stethoscope, labelKey: "doctor" },
  { screen: "market", icon: TrendingUp, labelKey: "market" },
  { screen: "schemes", icon: Landmark, labelKey: "schemes" },
  { screen: "soil", icon: Sprout, labelKey: "soil" },
]

export function BottomNav({
  currentScreen,
  onNavigate,
}: {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}) {
  const { t } = useLanguage()
<<<<<<< HEAD

  return (
    <nav
      className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-md md:max-w-2xl bg-card/90 backdrop-blur-md border border-border/50 shadow-fab rounded-full px-2 py-2 z-50 transition-all duration-300 ease-out"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between px-2 md:px-6">
=======
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border px-2 pb-[env(safe-area-inset-bottom)] z-30"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around py-2">
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen
          return (
            <button
              key={item.screen}
              onClick={() => onNavigate(item.screen)}
<<<<<<< HEAD
              className={`relative flex flex-col items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full transition-all duration-300 ${isActive
                ? "text-primary bg-primary/10 shadow-sm scale-110"
                : "text-muted-foreground hover:bg-muted/50"
                }`}
              aria-label={t(item.labelKey)}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className={`w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 ${isActive ? "stroke-[2.5]" : ""}`} />
              {isActive && (
                <span className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full animate-enter" />
              )}
=======
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all active:scale-95 min-w-[56px] ${
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground"
              }`}
              aria-label={t(item.labelKey)}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className="text-xs font-semibold">{t(item.labelKey)}</span>
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
            </button>
          )
        })}
      </div>
    </nav>
  )
}
