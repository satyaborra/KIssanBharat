"use client"

import { useState } from "react"
import { Mic, Camera, CheckCircle2, AlertTriangle, Leaf } from "lucide-react"

type NutrientLevel = "good" | "low" | "deficient"

const nutrients: {
  name: string
  level: NutrientLevel
  value: string
  optimal: string
}[] = [
  { name: "Nitrogen (N)", level: "good", value: "280 kg/ha", optimal: "250-350" },
  { name: "Phosphorus (P)", level: "low", value: "15 kg/ha", optimal: "25-40" },
  { name: "Potassium (K)", level: "good", value: "180 kg/ha", optimal: "150-250" },
  { name: "Organic Carbon", level: "deficient", value: "0.3%", optimal: "0.5-0.8%" },
  { name: "pH Level", level: "good", value: "6.8", optimal: "6.0-7.5" },
  { name: "Zinc", level: "low", value: "0.4 mg/kg", optimal: "0.6-1.2" },
]

const levelConfig: Record<NutrientLevel, { color: string; bgColor: string; label: string }> = {
  good: { color: "text-kisan-success", bgColor: "bg-emerald-50 dark:bg-emerald-950/30", label: "Good" },
  low: { color: "text-kisan-warning", bgColor: "bg-amber-50 dark:bg-amber-950/30", label: "Low" },
  deficient: { color: "text-destructive", bgColor: "bg-red-50 dark:bg-red-950/30", label: "Deficient" },
}

const organicSolutions = [
  { name: "Add vermicompost (2 tons/acre)", checked: false },
  { name: "Apply green manure crop", checked: false },
  { name: "Use bone meal for phosphorus", checked: true },
  { name: "Mix neem cake in soil", checked: false },
  { name: "Add wood ash for potassium", checked: true },
]

export function SoilHealthScreen() {
  const [tested, setTested] = useState(false)
  const [checklist, setChecklist] = useState(organicSolutions)

  const toggleCheck = (index: number) => {
    setChecklist((prev) =>
      prev.map((item, i) => (i === index ? { ...item, checked: !item.checked } : item))
    )
  }

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Input Card */}
      {!tested ? (
        <section className="flex flex-col gap-3" aria-label="Soil test input">
          <div className="p-4 rounded-2xl bg-card border border-border shadow-sm">
            <h3 className="text-base font-bold text-foreground mb-2">Test Your Soil</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Describe your soil condition or upload a soil image
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setTested(true)}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
              >
                <Mic className="w-5 h-5" />
                Speak
              </button>
              <button
                onClick={() => setTested(true)}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
              >
                <Camera className="w-5 h-5" />
                Upload
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Deficiency Results */}
          <section aria-label="Soil nutrient results">
            <h3 className="text-lg font-bold text-foreground mb-3">Soil Nutrient Report</h3>
            <div className="flex flex-col gap-2.5">
              {nutrients.map((nutrient) => {
                const level = levelConfig[nutrient.level]
                return (
                  <div
                    key={nutrient.name}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border"
                  >
                    <div className={`flex items-center justify-center w-9 h-9 rounded-lg ${level.bgColor} shrink-0`}>
                      {nutrient.level === "good" ? (
                        <CheckCircle2 className={`w-4.5 h-4.5 ${level.color}`} />
                      ) : (
                        <AlertTriangle className={`w-4.5 h-4.5 ${level.color}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-foreground">{nutrient.name}</p>
                      <p className="text-xs text-muted-foreground">Optimal: {nutrient.optimal}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-foreground">{nutrient.value}</p>
                      <p className={`text-xs font-semibold ${level.color}`}>{level.label}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Organic Solutions Checklist */}
          <section aria-label="Organic solutions">
            <div className="flex items-center gap-2 mb-3">
              <Leaf className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">Organic Solutions</h3>
            </div>
            <div className="flex flex-col gap-2">
              {checklist.map((item, i) => (
                <button
                  key={i}
                  onClick={() => toggleCheck(i)}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-card border border-border text-left active:bg-secondary/50 transition-colors"
                  role="checkbox"
                  aria-checked={item.checked}
                >
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-lg border-2 transition-colors shrink-0 ${
                      item.checked
                        ? "bg-primary border-primary"
                        : "border-border"
                    }`}
                  >
                    {item.checked && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                  </div>
                  <p
                    className={`text-sm font-medium ${
                      item.checked ? "text-muted-foreground line-through" : "text-foreground"
                    }`}
                  >
                    {item.name}
                  </p>
                </button>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
