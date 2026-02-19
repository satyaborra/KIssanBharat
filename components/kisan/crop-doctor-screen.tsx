"use client"

<<<<<<< HEAD
import { useState, useRef, useEffect } from "react"
import { Camera, Upload, Volume2, AlertTriangle, CheckCircle2, Info, RotateCcw, ShieldCheck, Leaf, Skull } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"

type Severity = "low" | "medium" | "high"

const severityConfig: Record<Severity, { label: string; color: string; bgColor: string; icon: any }> = {
  low: { label: "Low Risk", color: "text-kisan-success", bgColor: "bg-emerald-50 dark:bg-emerald-950/30", icon: CheckCircle2 },
  medium: { label: "Moderate Risk", color: "text-amber-600", bgColor: "bg-amber-50 dark:bg-amber-950/30", icon: Info },
  high: { label: "High Danger", color: "text-destructive", bgColor: "bg-red-50 dark:bg-red-950/30", icon: Skull },
}

interface DiagnosisResult {
  crop: string
  disease: string
  confidence: number
  treatment: string
  organic_option: string
  prevention: string
  severity: Severity
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
}

export function CropDoctorScreen() {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [diagnosing, setDiagnosing] = useState(false)
<<<<<<< HEAD
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const { t, language } = useLanguage()
  const { speak } = useVoice()

  // Auto-speak results when diagnosis arrives
  useEffect(() => {
    if (diagnosis) {
      // Basic sentence
      let text = `Detected ${diagnosis.disease} on your ${diagnosis.crop}. Severity is ${diagnosis.severity}.`
      // Add treatment
      text += ` Treatment: ${diagnosis.treatment}`
      speak(text)
    }
  }, [diagnosis, speak])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file")
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size too large (max 10MB)")
      return
    }

    setError(null)
    const reader = new FileReader()

    reader.onload = async (event) => {
      const result = event.target?.result as string
      // Compress if needed, but for now send raw (Next.js limits apply)
      setImagePreview(result)
      setDiagnosis(null)
      setDiagnosing(true)

      try {
        const response = await fetch("/api/crop-doctor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: result, language }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `Analysis failed: ${response.statusText}`);
        }
        const data = await response.json()
        setDiagnosis(data)
      } catch (err) {
        console.error("Diagnosis error:", err)
        setError("Could not analyze image. Please try again.")
      } finally {
        setDiagnosing(false)
      }
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    }
    reader.readAsDataURL(file)
  }

  const handleReset = () => {
    setImagePreview(null)
    setDiagnosing(false)
<<<<<<< HEAD
    setDiagnosis(null)
    setError(null)
=======
    setDiagnosed(false)
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (cameraInputRef.current) cameraInputRef.current.value = ""
  }

<<<<<<< HEAD
  const handleListen = () => {
    if (diagnosis) {
      speak(`Treatment: ${diagnosis.treatment}. Organic option: ${diagnosis.organic_option}. Prevention: ${diagnosis.prevention}`)
    }
  }

  const severity = diagnosis ? severityConfig[diagnosis.severity] : severityConfig.low

  return (
    <div className="flex flex-col gap-6 px-4 py-6 pb-24 h-full overflow-y-auto">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Crop Doctor</h2>
          <p className="text-sm text-muted-foreground">AI Disease Diagnosis</p>
        </div>
        <button className="p-2 rounded-full bg-secondary">
          <Info className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

=======
  const severity = severityConfig[mockDiagnosis.severity]

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Hidden file inputs */}
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
<<<<<<< HEAD
=======
        aria-label="Take a photo of your crop"
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
<<<<<<< HEAD
      />

      {/* Upload Section */}
      <section aria-label="Upload crop image">
        {!imagePreview ? (
          <div className="flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-300">
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-4 w-full h-48 rounded-[2rem] border-2 border-dashed border-primary/30 bg-primary/5 active:scale-[0.98] transition-transform hover:bg-primary/10"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 shadow-sm animate-pulse">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
                  {t("takePhoto")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t("useCameraCapture")}
                </p>
              </div>
            </button>
<<<<<<< HEAD
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-3 w-full h-16 rounded-2xl border border-border bg-card active:scale-[0.98] transition-transform font-semibold text-foreground shadow-sm"
            >
              <Upload className="w-5 h-5 text-muted-foreground" />
              {t("browseGallery")}
            </button>
          </div>
        ) : (
          <div className="relative w-full rounded-[2rem] overflow-hidden border border-border shadow-md">
            <div className="relative w-full h-64">
              <Image
                src={imagePreview}
                alt="Uploaded crop"
=======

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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
                fill
                className="object-cover"
                unoptimized
              />
<<<<<<< HEAD
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <button
              onClick={handleReset}
              className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 text-white text-xs font-bold backdrop-blur-md active:scale-95 transition-transform"
            >
              <RotateCcw className="w-4 h-4" />
              {t("retake")}
            </button>

            {/* Loading State Overlay */}
            {diagnosing && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-10">
                <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                <p className="text-lg font-bold text-foreground animate-pulse">{t("analyzingCrop")}</p>
              </div>
            )}
=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
          </div>
        )}
      </section>

<<<<<<< HEAD
      {error && (
        <div className="p-4 rounded-xl bg-red-50 text-red-600 border border-red-100 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Result Section */}
      {diagnosis && !diagnosing && (
        <div className="flex flex-col gap-5 animate-in slide-in-from-bottom-6 duration-500">

          {/* Main Card */}
          <section className="p-5 rounded-[2rem] bg-card border border-border shadow-card relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-2 h-full ${severity.bgColor.split(' ')[0].replace('bg-', 'bg-')}`} />

            <div className="flex justify-between items-start mb-4 pl-3">
              <div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("detectedDiseaseLabel")}</span>
                <h3 className="text-2xl font-extrabold text-foreground leading-tight">{diagnosis.disease}</h3>
                <p className="text-sm font-medium text-primary">{diagnosis.crop}</p>
              </div>
              <div className={`flex flex-col items-end`}>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${severity.bgColor} mb-1`}>
                  <severity.icon className={`w-4 h-4 ${severity.color}`} />
                  <span className={`text-xs font-bold ${severity.color}`}>{severity.label}</span>
                </div>
                <span className="text-xs font-bold text-muted-foreground">{diagnosis.confidence}% {t("confidence")}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pl-3">
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <h4 className="text-sm font-bold text-foreground mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" /> {t("treatment")}
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed">{diagnosis.treatment}</p>
              </div>

              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-100 dark:border-green-900/50">
                <h4 className="text-sm font-bold text-green-800 dark:text-green-200 mb-1 flex items-center gap-2">
                  <Leaf className="w-4 h-4" /> {t("organicOption")}
                </h4>
                <p className="text-sm text-green-700 dark:text-green-300 leading-relaxed">{diagnosis.organic_option}</p>
              </div>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleListen}
              className="flex-1 py-4 rounded-2xl bg-secondary text-foreground font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Volume2 className="w-5 h-5" /> {t("readAloud")}
            </button>
            <button
              className="flex-1 py-4 rounded-2xl bg-primary text-primary-foreground font-bold active:scale-95 transition-transform"
            >
              {t("saveScan")}
            </button>
          </div>

          {/* Safety Warning */}
          <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/50 flex gap-3 items-start">
            <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-orange-800 dark:text-orange-200 uppercase mb-0.5">{t("safetyFirst")}</p>
              <p className="text-xs text-orange-700 dark:text-orange-300 leading-relaxed">
                {t("safetyWarning")}
              </p>
            </div>
          </div>

        </div>
      )}

=======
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
>>>>>>> 6e100d8e38f324aae4be8c17650e268538ef474b
    </div>
  )
}
