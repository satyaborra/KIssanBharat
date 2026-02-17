"use client"

import { useState, useRef } from "react"
import { Camera, Upload, Volume2, AlertTriangle, CheckCircle2, Info, RotateCcw } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n/language-context"

type Severity = "low" | "medium" | "high"

const severityConfig: Record<Severity, { label: string; color: string; bgColor: string; icon: typeof CheckCircle2 }> = {
  low: { label: "Low", color: "text-kisan-success", bgColor: "bg-emerald-50 dark:bg-emerald-950/30", icon: CheckCircle2 },
  medium: { label: "Medium", color: "text-kisan-warning", bgColor: "bg-amber-50 dark:bg-amber-950/30", icon: Info },
  high: { label: "High", color: "text-destructive", bgColor: "bg-red-50 dark:bg-red-950/30", icon: AlertTriangle },
}

const mockDiagnosis = {
  disease: "Leaf Blight",
  severity: "medium" as Severity,
  description: "A fungal infection causing brown spots on leaves. Common in humid conditions.",
  remedies: [
    "Remove and destroy affected leaves",
    "Apply Mancozeb fungicide (2g/L water)",
    "Improve air circulation between plants",
    "Avoid overhead watering",
    "Apply neem oil spray as prevention",
  ],
}

export function CropDoctorScreen() {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [diagnosing, setDiagnosing] = useState(false)
  const [diagnosed, setDiagnosed] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      setImagePreview(result)
      setDiagnosed(false)
      setDiagnosing(true)
      setTimeout(() => {
        setDiagnosing(false)
        setDiagnosed(true)
      }, 1500)
    }
    reader.readAsDataURL(file)
  }

  const handleReset = () => {
    setImagePreview(null)
    setDiagnosing(false)
    setDiagnosed(false)
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (cameraInputRef.current) cameraInputRef.current.value = ""
  }

  const severity = severityConfig[mockDiagnosis.severity]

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
        aria-label="Take a photo of your crop"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label="Upload a crop image from gallery"
      />

      {/* Upload Area */}
      <section aria-label="Upload crop image">
        {!imagePreview ? (
          <div className="flex flex-col gap-3">
            {/* Camera button */}
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-4 w-full h-40 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                <Camera className="w-7 h-7 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-base font-bold text-foreground">
                  {t("takePhoto")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("useCameraCapture")}
                </p>
              </div>
            </button>

            {/* Gallery button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-3 w-full h-14 rounded-2xl border border-border bg-card active:scale-[0.98] transition-transform"
            >
              <Upload className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-semibold text-foreground">
                {t("browseGallery")}
              </span>
            </button>
          </div>
        ) : (
          <div className="relative w-full rounded-2xl overflow-hidden border border-primary/20">
            <div className="relative w-full h-52">
              <Image
                src={imagePreview}
                alt="Uploaded crop image for diagnosis"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Reset button overlay */}
            <button
              onClick={handleReset}
              className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-foreground/80 text-background text-xs font-semibold backdrop-blur-sm active:scale-95 transition-transform"
              aria-label="Remove image and try again"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t("retake")}
            </button>
          </div>
        )}
      </section>

      {/* Diagnosing Animation */}
      {diagnosing && (
        <div className="flex flex-col items-center gap-3 py-6">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-base font-semibold text-foreground">{t("analyzingCrop")}</p>
          <p className="text-sm text-muted-foreground">{t("thisMayTake")}</p>
        </div>
      )}

      {/* Diagnosis Result */}
      {diagnosed && !diagnosing && (
        <>
          <section
            className="p-4 rounded-2xl bg-card border border-border shadow-sm"
            aria-label="Diagnosis result"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground font-medium">{t("detectedDisease")}</p>
                <h3 className="text-xl font-bold text-foreground">{mockDiagnosis.disease}</h3>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${severity.bgColor}`}>
                <severity.icon className={`w-4 h-4 ${severity.color}`} />
                <span className={`text-sm font-bold ${severity.color}`}>
                  {severity.label}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {mockDiagnosis.description}
            </p>
          </section>

          {/* Remedies */}
          <section aria-label="Remedies">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-foreground">{t("remedies")}</h3>
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-95 transition-transform"
                aria-label="Listen to remedies"
              >
                <Volume2 className="w-4 h-4" />
                {t("listen")}
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {mockDiagnosis.remedies.map((remedy, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-sm font-bold shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed pt-0.5">
                    {remedy}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
