"use client"

import { useState, useRef } from "react"
import { Mic, Camera, Upload, CheckCircle2, AlertTriangle, Leaf, RotateCcw, Activity, Droplets } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { SoilHealthResult } from "@/lib/soil/types"
import { useToast } from "@/components/ui/use-toast"

export function SoilHealthScreen() {
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<SoilHealthResult | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const { speak } = useVoice()
  const { toast } = useToast()
  const { t, language } = useLanguage()

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please upload an image.", variant: "destructive" })
      return
    }

    // Convert to Base64
    const reader = new FileReader()
    reader.onload = async (event) => {
      const base64 = event.target?.result as string
      setImagePreview(base64)
      analyzeSoil(base64)
    }
    reader.readAsDataURL(file)
  }

  const analyzeSoil = async (imageBase64: string) => {
    setAnalyzing(true)
    setResult(null)

    try {
      const response = await fetch('/api/advisor/soil', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageBase64, language }),
      })

      if (!response.ok) throw new Error("Analysis failed")

      const data: SoilHealthResult = await response.json()
      setResult(data)

      // Voice Feedback
      speak(`Analysis complete. Your soil is ${data.soil_type} with ${data.moisture_level} moisture level. ${data.recommendation}`)

    } catch (error) {
      console.error(error)
      toast({ title: "Analysis Failed", description: "Could not analyze soil. Please try again.", variant: "destructive" })
      setResult(null)
    } finally {
      setAnalyzing(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setAnalyzing(false)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (cameraInputRef.current) cameraInputRef.current.value = ""
  }

  return (
    <div className="flex flex-col gap-6 px-4 py-6 pb-24">
      {/* Hidden Inputs */}
      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />

      {/* Header */}
      {!result && !analyzing && (
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">{t("soilHealthCheck")}</h2>
          <p className="text-muted-foreground">{t("uploadSoilPhoto")}</p>
        </div>
      )}

      {/* Input / Preview Section */}
      <div className="w-full">
        {imagePreview ? (
          <div className="relative rounded-[2rem] overflow-hidden shadow-lg border-4 border-white dark:border-card aspect-video bg-black">
            <Image src={imagePreview} alt="Soil Input" fill className="object-cover opacity-90" />

            {/* Overlay Loading State */}
            {analyzing && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                <p className="font-bold text-lg animate-pulse">{t("analyzingSoilTitle")}</p>
                <p className="text-sm opacity-80">{t("checkingTexture")}</p>
              </div>
            )}

            {!analyzing && result && (
              <button
                onClick={handleReset}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 backdrop-blur-md"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-3 p-8 rounded-[2rem] bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg active:scale-95 transition-all hover:brightness-110"
            >
              <Camera className="w-10 h-10" />
              <span className="font-bold text-lg">{t("camera")}</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-3 p-8 rounded-[2rem] bg-card border border-border text-foreground shadow-card active:scale-95 transition-all hover:border-primary/50"
            >
              <Upload className="w-10 h-10 text-muted-foreground" />
              <span className="font-bold text-lg">{t("gallery")}</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Panel */}
      {!analyzing && result && (
        <div className="space-y-6 animate-enter">
          {/* Type & Moisture Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-100 dark:border-amber-900/50">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">{t("soilTypeLabel")}</p>
              <p className="text-xl font-extrabold text-amber-900 dark:text-amber-100 capitalize">{result.soil_type}</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/50">
              <div className="flex items-center gap-2 mb-1">
                <Droplets className="w-3 h-3 text-blue-500" />
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">{t("moistureLabel")}</p>
              </div>
              <p className="text-xl font-extrabold text-blue-900 dark:text-blue-100 capitalize">{result.moisture_level}</p>
            </div>
          </div>

          {/* Health Score */}
          <div className="p-5 bg-card border border-border rounded-[2rem] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg">{t("overallHealth")}</h3>
              </div>
              <span className="text-2xl font-black text-primary">{result.health_score}/100</span>
            </div>
            <div className="w-full h-3 bg-secondary/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full transition-all duration-1000"
                style={{ width: `${result.health_score}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground font-medium">
              <span>{t("poor")}</span>
              <span>{t("moderate")}</span>
              <span>{t("excellent")}</span>
            </div>
          </div>

          {/* Recommendation */}
          <div className="p-5 bg-green-50 dark:bg-green-950/30 border border-green-100 dark:border-green-900/50 rounded-[2rem]">
            <h3 className="font-bold text-lg text-green-900 dark:text-green-100 mb-2 flex items-center gap-2">
              <Leaf className="w-5 h-5" />
              {t("recommendationLabel")}
            </h3>
            <p className="text-green-800 dark:text-green-200 leading-relaxed font-medium">
              {result.recommendation}
            </p>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-4 rounded-xl bg-secondary text-secondary-foreground font-bold shadow-sm active:scale-95 transition-transform"
          >
            {t("analyzeNewSample")}
          </button>
        </div>
      )}
    </div>
  )
}

