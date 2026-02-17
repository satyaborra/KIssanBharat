"use client"

import { TrendingUp, TrendingDown, Minus, Info } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"

type Trend = "up" | "down" | "stable"

const crops: {
  name: string
  price: string
  change: string
  trend: Trend
  unit: string
}[] = [
  { name: "Wheat", price: "2,350", change: "+120", trend: "up", unit: "/quintal" },
  { name: "Rice (Basmati)", price: "3,800", change: "+85", trend: "up", unit: "/quintal" },
  { name: "Mustard", price: "5,200", change: "-150", trend: "down", unit: "/quintal" },
  { name: "Potato", price: "1,200", change: "+0", trend: "stable", unit: "/quintal" },
  { name: "Tomato", price: "2,800", change: "+320", trend: "up", unit: "/quintal" },
  { name: "Onion", price: "1,850", change: "-90", trend: "down", unit: "/quintal" },
]

const trendConfig: Record<Trend, { icon: typeof TrendingUp; color: string; bgColor: string }> = {
  up: { icon: TrendingUp, color: "text-kisan-success", bgColor: "bg-emerald-50 dark:bg-emerald-950/30" },
  down: { icon: TrendingDown, color: "text-destructive", bgColor: "bg-red-50 dark:bg-red-950/30" },
  stable: { icon: Minus, color: "text-kisan-warning", bgColor: "bg-amber-50 dark:bg-amber-950/30" },
}

const chartData = [
  { label: "Mon", value: 2100 },
  { label: "Tue", value: 2180 },
  { label: "Wed", value: 2150 },
  { label: "Thu", value: 2250 },
  { label: "Fri", value: 2200 },
  { label: "Sat", value: 2310 },
  { label: "Sun", value: 2350 },
]

export function MarketAnalystScreen() {
  const { t } = useLanguage()
  const maxVal = Math.max(...chartData.map((d) => d.value))
  const minVal = Math.min(...chartData.map((d) => d.value))
  const range = maxVal - minVal || 1

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Advice Banner */}
      <section
        className="flex items-start gap-3 p-4 rounded-2xl bg-primary/10 border border-primary/20"
        aria-label="Market advice"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20 shrink-0">
          <Info className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-bold text-primary">{t("recommendation")}</p>
          <p className="text-sm text-foreground leading-relaxed">
            {t("holdWheat")}
          </p>
        </div>
      </section>

      {/* Simple Chart */}
      <section
        className="p-4 rounded-2xl bg-card border border-border shadow-sm"
        aria-label="Wheat price chart"
      >
        <h3 className="text-base font-bold text-foreground mb-1">{t("wheatPriceTrend")}</h3>
        <p className="text-sm text-muted-foreground mb-4">{t("last7Days")}</p>
        <div className="flex items-end gap-2 h-32">
          {chartData.map((d, i) => {
            const height = ((d.value - minVal) / range) * 100
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-muted-foreground font-medium">
                  {d.value}
                </span>
                <div
                  className="w-full rounded-t-lg bg-primary/80 transition-all"
                  style={{ height: `${Math.max(height, 8)}%` }}
                />
                <span className="text-xs text-muted-foreground">{d.label}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Crop Price Cards */}
      <section aria-label="Crop prices">
        <h3 className="text-lg font-bold text-foreground mb-3">{t("todaysMandi")}</h3>
        <div className="flex flex-col gap-3">
          {crops.map((crop) => {
            const trend = trendConfig[crop.trend]
            return (
              <div
                key={crop.name}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-sm"
              >
                <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${trend.bgColor}`}>
                  <trend.icon className={`w-5 h-5 ${trend.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-base font-bold text-foreground">{crop.name}</p>
                  <p className="text-xs text-muted-foreground">{crop.unit}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-foreground">
                    {"Rs."}{crop.price}
                  </p>
                  <p className={`text-sm font-semibold ${trend.color}`}>
                    {crop.change}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
