"use client"

import { useState, useEffect } from "react"
import { HomeScreen } from "./home-screen"
import { CropDoctorScreen } from "./crop-doctor-screen"
import { MarketAnalystScreen } from "./market-analyst-screen"
import { SchemeNavigatorScreen } from "./scheme-navigator-screen"
import { SoilHealthScreen } from "./soil-health-screen"
import { GrowthTrackerScreen } from "./growth-tracker-screen"
import { IrrigationPlannerScreen } from "./irrigation-planner-screen"
import { LanguageSelectionScreen } from "./language-selection-screen"
import { BottomNav } from "./bottom-nav"
import { VoiceOverlay } from "./voice-overlay"
import { TopBar } from "./top-bar"
import { useLanguage } from "@/lib/i18n/language-context"

export type Screen =
  | "home"
  | "crop-doctor"
  | "market"
  | "schemes"
  | "soil"
  | "growth"
  | "irrigation"

export function AppShell() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [voiceActive, setVoiceActive] = useState(false)
  const [isOffline, setIsOffline] = useState(false)
  const { hasSelectedLanguage, t } = useLanguage()

  // Detect offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)
    setIsOffline(!navigator.onLine)
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)
    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            onVoiceActivate={() => setVoiceActive(true)}
          />
        )
      case "crop-doctor":
        return <CropDoctorScreen />
      case "market":
        return <MarketAnalystScreen />
      case "schemes":
        return <SchemeNavigatorScreen />
      case "soil":
        return <SoilHealthScreen />
      case "growth":
        return <GrowthTrackerScreen />
      case "irrigation":
        return <IrrigationPlannerScreen />
      default:
        return (
          <HomeScreen
            onNavigate={setCurrentScreen}
            onVoiceActivate={() => setVoiceActive(true)}
          />
        )
    }
  }

  if (!hasSelectedLanguage) {
    return <LanguageSelectionScreen />
  }

  return (
    <div className="flex flex-col min-h-[100dvh] max-w-md mx-auto bg-background relative">
      <TopBar currentScreen={currentScreen} onBack={() => setCurrentScreen("home")} />

      {isOffline && (
        <div className="bg-kisan-warning/20 text-kisan-brown px-4 py-2 text-center text-sm font-semibold">
          {t("offlineWarning")}
        </div>
      )}

      <main className="flex-1 overflow-y-auto pb-20">
        {renderScreen()}
      </main>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />

      <VoiceOverlay active={voiceActive} onClose={() => setVoiceActive(false)} />
    </div>
  )
}
