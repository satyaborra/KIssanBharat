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
<<<<<<< HEAD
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
=======
import { VoiceOverlay } from "./voice-overlay"
import { TopBar } from "./top-bar"
import { useLanguage } from "@/lib/i18n/language-context"

export type Screen =
  | "home"
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
  | "crop-doctor"
  | "market"
  | "schemes"
  | "soil"
  | "growth"
  | "irrigation"
<<<<<<< HEAD
  | "marketplace"
  | "community"
  | "profile"
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b

export function AppShell() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [voiceActive, setVoiceActive] = useState(false)
  const [isOffline, setIsOffline] = useState(false)
  const { hasSelectedLanguage, t } = useLanguage()

<<<<<<< HEAD
  // Initialize Voice Router
  useVoiceRouter({ onNavigate: setCurrentScreen })

=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
      case "advisor":
        return <AdvisorDashboard />
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
      case "marketplace":
        return <MarketplaceScreen />
      case "community":
        return <CommunityScreen />
      case "profile":
        return <ProfileScreen />
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
    <div className="flex flex-col min-h-[100dvh] w-full md:max-w-3xl lg:max-w-5xl mx-auto bg-background relative transition-all duration-300">
      <TopBar currentScreen={currentScreen} onBack={() => setCurrentScreen("home")} onNavigate={setCurrentScreen} />
=======
    <div className="flex flex-col min-h-[100dvh] max-w-md mx-auto bg-background relative">
      <TopBar currentScreen={currentScreen} onBack={() => setCurrentScreen("home")} />
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b

      {isOffline && (
        <div className="bg-kisan-warning/20 text-kisan-brown px-4 py-2 text-center text-sm font-semibold">
          {t("offlineWarning")}
        </div>
      )}

<<<<<<< HEAD
      <main className="flex-1 overflow-y-auto pb-28 relative">
=======
      <main className="flex-1 overflow-y-auto pb-20">
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
        {renderScreen()}
      </main>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />

<<<<<<< HEAD
      <VoiceOverlay />
=======
      <VoiceOverlay active={voiceActive} onClose={() => setVoiceActive(false)} />
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    </div>
  )
}
