"use client"

import { Mic } from "lucide-react"
import { useVoice } from "@/lib/voice/voice-context"
import { cn } from "@/lib/utils"

export function VoiceButton() {
    const { isListening, startListening, supported } = useVoice()

    if (!supported) return null

    return (
        <button
            onClick={startListening}
            className={cn(
                "fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-lg transition-all duration-300 active:scale-95",
                isListening
                    ? "bg-red-500 text-white animate-pulse shadow-red-500/20"
                    : "bg-primary text-primary-foreground shadow-primary/20 hover:scale-105"
            )}
            aria-label="Start voice assistant"
        >
            <Mic className={cn("w-8 h-8", isListening && "animate-bounce")} />
            {/* Ripple effect rings when listening */}
            {isListening && (
                <>
                    <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75 animate-ping"></span>
                </>
            )}
        </button>
    )
}
