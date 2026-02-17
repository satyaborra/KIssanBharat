"use client"

import { Home, Stethoscope, TrendingUp, Landmark, Sprout } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import type { Screen } from "./app-shell"

const navItems: { screen: Screen; icon: typeof Home; labelKey: string }[] = [
  { screen: "home", icon: Home, labelKey: "home" },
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
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t border-border px-2 pb-[env(safe-area-inset-bottom)] z-30"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = currentScreen === item.screen
          return (
            <button
              key={item.screen}
              onClick={() => onNavigate(item.screen)}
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
            </button>
          )
        })}
      </div>
    </nav>
  )
}
