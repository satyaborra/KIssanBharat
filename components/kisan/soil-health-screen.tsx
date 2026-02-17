"use client"

import { useState, useRef } from "react"
import { Mic, Camera, Upload, CheckCircle2, AlertTriangle, Leaf, RotateCcw } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n/language-context"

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
  const [analyzing, setAnalyzing] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [checklist, setChecklist] = useState(organicSolutions)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const toggleCheck = (index: number) => {
    setChecklist((prev) =>
      prev.map((item, i) => (i === index ? { ...item, checked: !item.checked } : item))
    )
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) return
    if (file.size > 10 * 1024 * 1024) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImagePreview(result)
      setAnalyzing(true)
      setTimeout(() => {
        setAnalyzing(false)
        setTested(true)
      }, 1500)
    }
    reader.readAsDataURL(file)
  }

  const handleSpeak = () => {
    setImagePreview(null)
    setAnalyzing(true)
    setTimeout(() => {
      setAnalyzing(false)
      setTested(true)
    }, 1500)
  }

  const handleReset = () => {
    setTested(false)
    setAnalyzing(false)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (cameraInputRef.current) cameraInputRef.current.value = ""
  }

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Hidden file inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
        aria-label="Take a photo of your soil"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label="Upload a soil image from gallery"
      />

      {/* Input Card */}
      {!tested && !analyzing ? (
        <section className="flex flex-col gap-3" aria-label="Soil test input">
          {imagePreview ? (
            <div className="relative w-full rounded-2xl overflow-hidden border border-primary/20">
              <div className="relative w-full h-44">
                <Image
                  src={imagePreview}
                  alt="Uploaded soil image for analysis"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <button
                onClick={handleReset}
                className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-foreground/80 text-background text-xs font-semibold backdrop-blur-sm active:scale-95 transition-transform"
                aria-label="Remove image and try again"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake
              </button>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-card border border-border shadow-sm">
              <h3 className="text-base font-bold text-foreground mb-2">Test Your Soil</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Describe your soil condition or upload a soil image
              </p>
              <div className="flex flex-col gap-2.5">
                {/* Speak button */}
                <button
                  onClick={handleSpeak}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
                >
                  <Mic className="w-5 h-5" />
                  Speak about your soil
                </button>
                {/* Camera + Gallery row */}
                <div className="flex gap-2.5">
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
                  >
                    <Camera className="w-5 h-5" />
                    Camera
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold active:scale-[0.98] transition-transform"
                  >
                    <Upload className="w-5 h-5" />
                    Gallery
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      ) : analyzing ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-base font-semibold text-foreground">Analyzing soil...</p>
          <p className="text-sm text-muted-foreground">This may take a moment</p>
        </div>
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

          {/* Reset / Test Again */}
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-border bg-card text-sm font-semibold text-foreground active:scale-[0.98] transition-transform"
          >
            <RotateCcw className="w-4 h-4" />
            Test Again
          </button>
        </>
      )}
    </div>
  )
}
