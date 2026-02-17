"use client"

import {
  Mic,
  Stethoscope,
  TrendingUp,
  Landmark,
  Sprout,
  BarChart3,
  Droplets,
  CloudSun,
  Wheat,
} from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import type { Screen } from "./app-shell"

const features: {
  screen: Screen
  icon: typeof Stethoscope
  titleKey: string
  subtitleKey: string
  color: string
  bgColor: string
}[] = [
  {
    screen: "crop-doctor",
    icon: Stethoscope,
    titleKey: "cropDoctor",
    subtitleKey: "diagnose",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950/30",
  },
  {
    screen: "market",
    icon: TrendingUp,
    titleKey: "marketPrices",
    subtitleKey: "latestMandi",
    color: "text-kisan-sky",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    screen: "schemes",
    icon: Landmark,
    titleKey: "govtSchemes",
    subtitleKey: "benefitsForYou",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    screen: "soil",
    icon: Sprout,
    titleKey: "soilHealth",
    subtitleKey: "checkNutrients",
    color: "text-kisan-green",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    screen: "growth",
    icon: BarChart3,
    titleKey: "growthTracker",
    subtitleKey: "trackProgress",
    color: "text-kisan-brown",
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
  },
  {
    screen: "irrigation",
    icon: Droplets,
    titleKey: "irrigation",
    subtitleKey: "waterSchedule",
    color: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-50 dark:bg-cyan-950/30",
  },
]

export function HomeScreen({
  onNavigate,
  onVoiceActivate,
}: {
  onNavigate: (screen: Screen) => void
  onVoiceActivate: () => void
}) {
  const { t } = useLanguage()

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Greeting */}
      <section className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-foreground text-balance">
          {t("greeting")}
        </h2>
        <p className="text-muted-foreground text-base">
          {t("howCanIHelp")}
        </p>
      </section>

      {/* Weather Card */}
      <section
        className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm"
        aria-label={t("todaysWeather")}
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-kisan-sky/10">
          <CloudSun className="w-8 h-8 text-kisan-sky" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">{t("todaysWeather")}</p>
          <p className="text-2xl font-bold text-foreground">32°C</p>
          <p className="text-sm text-muted-foreground">{t("partlyCloudy")}</p>
        </div>
      </section>

      {/* Crop Status Card */}
      <section
        className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 shadow-sm"
        aria-label={t("primaryCrop")}
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10">
          <Wheat className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-primary font-medium">{t("primaryCrop")}</p>
          <p className="text-xl font-bold text-foreground">{t("wheatHealthy")}</p>
          <p className="text-sm text-muted-foreground">{t("cropStage")}</p>
        </div>
      </section>

      {/* Voice Button */}
      <section className="flex flex-col items-center py-4" aria-label={t("tapAndSpeak")}>
        <button
          onClick={onVoiceActivate}
          className="relative w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg animate-mic-pulse active:scale-95 transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-ring"
          aria-label={t("tapAndSpeak")}
        >
          <Mic className="w-10 h-10" />
        </button>
        <p className="mt-3 text-base font-semibold text-foreground">
          {t("tapAndSpeak")}
        </p>
        <p className="text-sm text-muted-foreground">
          {t("askAnything")}
        </p>
      </section>

      {/* Feature Grid */}
      <section aria-label="Features">
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature) => (
            <button
              key={feature.screen}
              onClick={() => onNavigate(feature.screen)}
              className="flex flex-col items-start gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm active:scale-[0.98] transition-transform text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`${t(feature.titleKey)}: ${t(feature.subtitleKey)}`}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-xl ${feature.bgColor}`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <div>
                <p className="text-base font-bold text-foreground">
                  {t(feature.titleKey)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t(feature.subtitleKey)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
