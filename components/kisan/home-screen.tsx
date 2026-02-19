"use client"

<<<<<<< HEAD
import { useState, useEffect } from "react"
=======
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
  Users,
  Bot,
  RefreshCw,
  Sun,
  CloudRain,
  Cloud,
  ShoppingBag,
} from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { useProfile } from "@/lib/profile/context"
import type { Screen } from "./app-shell"
import { useToast } from "@/components/ui/use-toast"

interface WeatherData {
  main: { temp: number; humidity: number };
  weather: { main: string; description: string; icon: string }[];
  name: string;
}

const featureData: Record<string, {
=======
} from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import type { Screen } from "./app-shell"

const features: {
  screen: Screen
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
  icon: typeof Stethoscope
  titleKey: string
  subtitleKey: string
  color: string
  bgColor: string
<<<<<<< HEAD
}> = {
  "crop-doctor": {
=======
}[] = [
  {
    screen: "crop-doctor",
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    icon: Stethoscope,
    titleKey: "cropDoctor",
    subtitleKey: "diagnose",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-950/30",
  },
<<<<<<< HEAD
  "soil": {
    icon: Sprout,
    titleKey: "soilHealth",
    subtitleKey: "checkNutrients",
    color: "text-kisan-green",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  "growth": {
    icon: BarChart3,
    titleKey: "growthTracker",
    subtitleKey: "trackProgress",
    color: "text-kisan-brown",
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
  },
  "irrigation": {
    icon: Droplets,
    titleKey: "irrigation",
    subtitleKey: "waterSchedule",
    color: "text-cyan-600 dark:text-cyan-400",
    bgColor: "bg-cyan-50 dark:bg-cyan-950/30",
  },
  "market": {
=======
  {
    screen: "market",
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    icon: TrendingUp,
    titleKey: "marketPrices",
    subtitleKey: "latestMandi",
    color: "text-kisan-sky",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
  },
<<<<<<< HEAD
  "marketplace": {
    icon: ShoppingBag,
    titleKey: "farmShop",
    subtitleKey: "searchProducts",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
  },
  "schemes": {
=======
  {
    screen: "schemes",
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    icon: Landmark,
    titleKey: "govtSchemes",
    subtitleKey: "benefitsForYou",
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
  },
<<<<<<< HEAD
  "advisor": {
    icon: Bot,
    titleKey: "advisor",
    subtitleKey: "advisorSubtitle",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-950/30",
  },
  "community": {
    icon: Users,
    titleKey: "community",
    subtitleKey: "askAnything",
    color: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-50 dark:bg-indigo-950/30",
  },
}

const groups = [
  {
    title: "Diagnosis",
    items: ["crop-doctor", "soil"],
  },
  {
    title: "Planning",
    items: ["growth", "irrigation"],
  },
  {
    title: "Market & Finance",
    items: ["market", "marketplace", "schemes"],
  },
  {
    title: "Support",
    items: ["advisor", "community"],
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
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
<<<<<<< HEAD
  const { speak, startListening } = useVoice()
  const { profile } = useProfile()
  const { toast } = useToast()

  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loadingWeather, setLoadingWeather] = useState(false)

  const fetchWeather = () => {
    setLoadingWeather(true)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords
          const res = await fetch('/api/weather', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat: latitude, lon: longitude }),
          })
          if (!res.ok) throw new Error("Weather fetch failed")
          const data = await res.json()
          setWeather(data)
        } catch (error) {
          console.error(error)
          toast({ title: "Weather Error", description: "Could not fetch local weather.", variant: "destructive" })
        } finally {
          setLoadingWeather(false)
        }
      }, (err) => {
        console.error("Geo Error:", err)
        setLoadingWeather(false)
        toast({ title: "Location Access Denied", description: "Please enable location for local weather.", variant: "destructive" })
      })
    } else {
      setLoadingWeather(false)
      toast({ title: "Not Supported", description: "Geolocation is not supported by your browser.", variant: "destructive" })
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [])

  const handleVoiceWeather = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (weather) {
      const desc = weather.weather[0].description;
      const temp = Math.round(weather.main.temp);
      speak(`Today in ${weather.name}, it is ${desc}. The temperature is ${temp} degrees. Humidity is ${weather.main.humidity} percent.`);
    } else {
      speak("I am checking the weather for you, please wait.");
      fetchWeather();
    }
  }

  const getWeatherIcon = (main: string) => {
    switch (main.toLowerCase()) {
      case 'rain': return <CloudRain className="w-8 h-8 text-white" />;
      case 'clouds': return <Cloud className="w-8 h-8 text-white" />;
      case 'clear': return <Sun className="w-8 h-8 text-white" />;
      default: return <CloudSun className="w-8 h-8 text-white" />;
    }
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:p-8 lg:p-10 pb-32 max-w-2xl mx-auto w-full">
      {/* 1. Greeting & Hero */}
      <section className="flex flex-col gap-2 pt-2">
        <h2 className="text-3xl font-extrabold text-foreground tracking-tight animate-in slide-in-from-top-4 duration-700">
          {t("hello")} {profile?.name || t("farmer")}! <span className="text-2xl animate-pulse">🌱</span>
        </h2>
        <p className="text-lg text-muted-foreground font-medium animate-in slide-in-from-top-4 duration-700 delay-100 fill-mode-backwards">
=======

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Greeting */}
      <section className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-foreground text-balance">
          {t("greeting")}
        </h2>
        <p className="text-muted-foreground text-base">
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
          {t("howCanIHelp")}
        </p>
      </section>

<<<<<<< HEAD
      {/* 2. Weather Widget (Hero) */}
      <section
        className="
          relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-500 to-blue-700 dark:from-blue-600 dark:to-blue-900 
          shadow-card p-6 text-white min-h-[180px] transition-all duration-300 hover:shadow-overlay hover:scale-[1.01]
          animate-in zoom-in-95 duration-500 delay-200 fill-mode-backwards
        "
        aria-label={t("todaysWeather")}
      >
        <div className="absolute top-0 right-0 p-3 flex gap-2 z-20">
          <button
            onClick={handleVoiceWeather}
            className="bg-white/20 backdrop-blur-md p-2.5 rounded-full hover:bg-white/30 transition-colors active:scale-95"
          >
            <Mic className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={fetchWeather}
            className={`bg-white/20 backdrop-blur-md p-2.5 rounded-full hover:bg-white/30 transition-colors active:scale-95 ${loadingWeather ? 'animate-spin' : ''}`}
          >
            <RefreshCw className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex flex-col justify-between h-full relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1 opacity-90">
              {weather ? getWeatherIcon(weather.weather[0].main) : <CloudSun className="w-5 h-5" />}
              <span className="text-sm font-bold uppercase tracking-wider">
                {weather ? weather.weather[0].description : t("todaysWeather")}
              </span>
            </div>
            {loadingWeather ? (
              <div className="h-14 w-32 bg-white/20 animate-pulse rounded-lg my-2" />
            ) : (
              <div className="text-6xl font-black tracking-tighter">
                {weather ? `${Math.round(weather.main.temp)}°` : "--"}
              </div>
            )}
            <p className="text-blue-100 font-medium text-lg mt-1">
              {weather ? weather.name : "Loading..."}
            </p>
          </div>
        </div>

        {/* Decorative background */}
        <div className="absolute -right-8 -top-8 w-48 h-48 bg-white/10 rounded-full blur-3xl opacity-60" />
        <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl opacity-60" />
      </section>

      {/* 3. Primary Crop Status */}
      <section
        className="
          flex items-center gap-5 p-5 rounded-[2rem] bg-card border border-border/40 shadow-sm hover:shadow-md transition-all
          animate-in slide-in-from-bottom-8 duration-500 delay-300 fill-mode-backwards
        "
        aria-label={t("primaryCrop")}
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-kisan-green-light to-kisan-green text-white shadow-sm shrink-0">
          <Wheat className="w-8 h-8" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-1">{t("primaryCrop")}</p>
          <p className="text-xl font-extrabold text-foreground leading-none truncate">{t("wheatHealthy")}</p>
          <div className="flex items-center gap-2 mt-2 bg-kisan-success/10 w-fit px-2 py-0.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-kisan-success animate-pulse" />
            <p className="text-xs text-kisan-success font-bold">{t("cropStage")}</p>
          </div>
        </div>
      </section>

      {/* 4. Feature Groups */}
      <div className="flex flex-col gap-6">
        {groups.map((group, groupIndex) => (
          <div
            key={group.title}
            className="flex flex-col gap-3 animate-in slide-in-from-bottom-8 fill-mode-backwards"
            style={{ animationDelay: `${400 + (groupIndex * 100)}ms` }}
          >
            <h3 className="text-sm font-bold text-muted-foreground/80 uppercase tracking-widest px-2">
              {group.title}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {group.items.map((key) => {
                const feature = featureData[key];
                return (
                  <button
                    key={key}
                    onClick={() => onNavigate(key as Screen)}
                    className="
                      flex flex-col items-center justify-center text-center gap-3 p-5 h-36
                      rounded-[2rem] bg-card border border-border/40 shadow-sm 
                      active:scale-95 transition-all duration-300 hover:shadow-card hover:-translate-y-1 hover:border-border
                      group
                    "
                  >
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-2xl ${feature.bgColor} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <div className="flex flex-col gap-1 items-center w-full">
                      <p className="text-base font-bold text-foreground leading-tight">
                        {t(feature.titleKey)}
                      </p>
                      <p className="text-xs text-muted-foreground font-medium leading-tight opacity-80 line-clamp-1">
                        {t(feature.subtitleKey)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 5. Spacer */}
      <div className="h-8" />

      {/* FAB */}
      <button
        onClick={() => startListening()}
        className="fixed bottom-24 right-6 w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-fab flex items-center justify-center animate-in zoom-in duration-300 hover:scale-105 active:scale-95 z-40 transition-transform"
        aria-label="Speak to Kisan Assistant"
      >
        <Mic className="w-8 h-8" />
      </button>

=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    </div>
  )
}
