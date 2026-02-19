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
import { TopBar } from "./top-bar"
import { useLanguage } from "@/lib/i18n/language-context"

import { useVoiceRouter } from "@/lib/voice/use-voice-router"
import { CommunityScreen } from "../community/community-screen"
import { MarketplaceScreen } from "../marketplace/marketplace-screen"
import { ProfileScreen } from "../profile/profile-screen"
import { AdvisorDashboard } from "../advisor/AdvisorDashboard"
import { VoiceOverlay } from "@/components/ui/voice-overlay"

export type Screen =
  | "home"
  | "advisor"
  | "crop-doctor"
  | "market"
  | "schemes"
  | "soil"
  | "growth"
  | "irrigation"
  | "marketplace"
  | "community"
  | "profile"

export function AppShell() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [voiceActive, setVoiceActive] = useState(false)
  const [isOffline, setIsOffline] = useState(false)
  const { hasSelectedLanguage, t } = useLanguage()

  // Initialize Voice Router
  useVoiceRouter({ onNavigate: setCurrentScreen })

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
      case "advisor":
        return <AdvisorDashboard />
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
      case "marketplace":
        return <MarketplaceScreen />
      case "community":
        return <CommunityScreen />
      case "profile":
        return <ProfileScreen />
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
    <div className="flex flex-col min-h-[100dvh] w-full md:max-w-3xl lg:max-w-5xl mx-auto bg-background relative transition-all duration-300">
      <TopBar currentScreen={currentScreen} onBack={() => setCurrentScreen("home")} onNavigate={setCurrentScreen} />

      {isOffline && (
        <div className="bg-kisan-warning/20 text-kisan-brown px-4 py-2 text-center text-sm font-semibold">
          {t("offlineWarning")}
        </div>
      )}

      <main className="flex-1 overflow-y-auto pb-28 relative">
        {renderScreen()}
      </main>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />

      <VoiceOverlay />
    </div>
  )
}
