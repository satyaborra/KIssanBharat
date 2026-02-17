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
import type { Screen } from "./app-shell"

const features: {
  screen: Screen
  icon: typeof Stethoscope
  title: string
  subtitle: string
  color: string
  bgColor: string
}[] = [
  {
    screen: "crop-doctor",
    icon: Stethoscope,
    title: "Crop Doctor",
    subtitle: "Diagnose diseases",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950/30",
  },
  {
    screen: "market",
    icon: TrendingUp,
    title: "Market Prices",
    subtitle: "Latest mandi rates",
    color: "text-kisan-sky",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    screen: "schemes",
    icon: Landmark,
    title: "Govt Schemes",
    subtitle: "Benefits for you",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
  },
  {
    screen: "soil",
    icon: Sprout,
    title: "Soil Health",
    subtitle: "Check nutrients",
    color: "text-kisan-green",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  {
    screen: "growth",
    icon: BarChart3,
    title: "Growth Tracker",
    subtitle: "Track progress",
    color: "text-kisan-brown",
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
  },
  {
    screen: "irrigation",
    icon: Droplets,
    title: "Irrigation",
    subtitle: "Water schedule",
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
  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Greeting */}
      <section className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-foreground text-balance">
          Hello Farmer!
        </h2>
        <p className="text-muted-foreground text-base">
          How can I help you today?
        </p>
      </section>

      {/* Weather Card */}
      <section
        className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm"
        aria-label="Weather information"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-kisan-sky/10">
          <CloudSun className="w-8 h-8 text-kisan-sky" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground font-medium">Today&apos;s Weather</p>
          <p className="text-2xl font-bold text-foreground">32°C</p>
          <p className="text-sm text-muted-foreground">Partly cloudy, Humidity 65%</p>
        </div>
      </section>

      {/* Crop Status Card */}
      <section
        className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 shadow-sm"
        aria-label="Crop status"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10">
          <Wheat className="w-8 h-8 text-primary" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-primary font-medium">Primary Crop</p>
          <p className="text-xl font-bold text-foreground">Wheat - Healthy</p>
          <p className="text-sm text-muted-foreground">Stage: Flowering | Day 45</p>
        </div>
      </section>

      {/* Voice Button */}
      <section className="flex flex-col items-center py-4" aria-label="Voice assistant">
        <button
          onClick={onVoiceActivate}
          className="relative w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg animate-mic-pulse active:scale-95 transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-ring"
          aria-label="Tap and speak to ask a question"
        >
          <Mic className="w-10 h-10" />
        </button>
        <p className="mt-3 text-base font-semibold text-foreground">
          Tap and Speak
        </p>
        <p className="text-sm text-muted-foreground">
          Ask anything about farming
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
              aria-label={`${feature.title}: ${feature.subtitle}`}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-xl ${feature.bgColor}`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <div>
                <p className="text-base font-bold text-foreground">
                  {feature.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {feature.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
