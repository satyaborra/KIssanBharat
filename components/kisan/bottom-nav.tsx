"use client"

import { Home, Stethoscope, TrendingUp, Landmark, Sprout } from "lucide-react"
import type { Screen } from "./app-shell"

const navItems: { screen: Screen; icon: typeof Home; label: string }[] = [
  { screen: "home", icon: Home, label: "Home" },
  { screen: "crop-doctor", icon: Stethoscope, label: "Doctor" },
  { screen: "market", icon: TrendingUp, label: "Market" },
  { screen: "schemes", icon: Landmark, label: "Schemes" },
  { screen: "soil", icon: Sprout, label: "Soil" },
]

export function BottomNav({
  currentScreen,
  onNavigate,
}: {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}) {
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
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
