"use client"

import { Mic, X } from "lucide-react"
import { useEffect, useState } from "react"

export function VoiceOverlay({
  active,
  onClose,
}: {
  active: boolean
  onClose: () => void
}) {
  const [listening, setListening] = useState(false)

  useEffect(() => {
    if (active) {
      const timer = setTimeout(() => setListening(true), 300)
      return () => clearTimeout(timer)
    } else {
      setListening(false)
    }
  }, [active])

  if (!active) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground active:scale-95 transition-transform"
        aria-label="Close voice assistant"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="flex flex-col items-center gap-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {listening ? "Listening..." : "Starting..."}
          </h2>
          <p className="text-muted-foreground text-lg">
            Speak your question clearly
          </p>
        </div>

        <div className="relative">
          {/* Outer pulse rings */}
          {listening && (
            <>
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "2s" }} />
              <div className="absolute -inset-4 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: "2.5s" }} />
              <div className="absolute -inset-8 rounded-full bg-primary/5 animate-ping" style={{ animationDuration: "3s" }} />
            </>
          )}
          <div
            className={`relative w-28 h-28 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg transition-transform ${
              listening ? "scale-110 animate-mic-glow" : "scale-100"
            }`}
          >
            <Mic className="w-12 h-12" />
          </div>
        </div>

        {/* Simulated waveform */}
        {listening && (
          <div className="flex items-center gap-1 h-12">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 bg-primary rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 32 + 8}px`,
                  animationDelay: `${i * 100}ms`,
                  animationDuration: `${600 + Math.random() * 400}ms`,
                }}
              />
            ))}
          </div>
        )}

        <p className="text-muted-foreground text-base">
          Tap anywhere to stop
        </p>
      </div>

      {/* Click-to-close background */}
      <button
        onClick={onClose}
        className="absolute inset-0 -z-10"
        aria-label="Stop listening"
      />
    </div>
  )
}
