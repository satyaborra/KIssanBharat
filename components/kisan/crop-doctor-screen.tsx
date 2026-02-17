"use client"

import { useState } from "react"
import { Camera, Upload, Volume2, AlertTriangle, CheckCircle2, Info } from "lucide-react"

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
  const [uploaded, setUploaded] = useState(false)
  const [diagnosing, setDiagnosing] = useState(false)
  const [diagnosed, setDiagnosed] = useState(false)

  const handleUpload = () => {
    setUploaded(true)
    setDiagnosing(true)
    setTimeout(() => {
      setDiagnosing(false)
      setDiagnosed(true)
    }, 1500)
  }

  const severity = severityConfig[mockDiagnosis.severity]

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      {/* Upload Area */}
      <section aria-label="Upload crop image">
        {!uploaded ? (
          <button
            onClick={handleUpload}
            className="flex flex-col items-center justify-center gap-4 w-full h-52 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-foreground">
                Take Photo or Upload
              </p>
              <p className="text-sm text-muted-foreground">
                Tap to capture your crop image
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Upload className="w-4 h-4" />
              <span>Or browse from gallery</span>
            </div>
          </button>
        ) : (
          <div className="w-full h-52 rounded-2xl bg-kisan-green/10 border border-primary/20 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm font-semibold text-primary">Image uploaded</p>
            </div>
          </div>
        )}
      </section>

      {/* Diagnosing Animation */}
      {diagnosing && (
        <div className="flex flex-col items-center gap-3 py-6">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <p className="text-base font-semibold text-foreground">Analyzing your crop...</p>
          <p className="text-sm text-muted-foreground">This may take a moment</p>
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
                <p className="text-sm text-muted-foreground font-medium">Detected Disease</p>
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
              <h3 className="text-lg font-bold text-foreground">Remedies</h3>
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold active:scale-95 transition-transform"
                aria-label="Listen to remedies"
              >
                <Volume2 className="w-4 h-4" />
                Listen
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
