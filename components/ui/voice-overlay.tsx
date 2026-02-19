"use client"

import { X, Mic, Volume2, AlertTriangle } from "lucide-react"
import { useVoice } from "@/lib/voice/voice-context"
import { cn } from "@/lib/utils"
import { useEffect, useRef } from "react"

export function VoiceOverlay() {
    const {
        isListening,
        isSpeaking,
        transcript,
        interimTranscript,
        error,
        stopListening,
        stopSpeaking,
        startListening,
    } = useVoice()

    const transcriptRef = useRef<HTMLDivElement>(null)

    // Auto-scroll transcript
    useEffect(() => {
        if (transcriptRef.current) {
            transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight
        }
    }, [transcript, interimTranscript])

    if (!isListening && !isSpeaking && !error) return null

    const handleClose = () => {
        stopListening()
        stopSpeaking()
    }

    const handleRetry = () => {
        stopListening()
        setTimeout(() => startListening(), 100)
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div
                className={cn(
                    "w-full max-w-lg bg-background rounded-3xl shadow-2xl overflow-hidden border border-border animate-in slide-in-from-bottom-10 duration-300",
                    error
                        ? "border-destructive"
                        : isSpeaking
                            ? "border-primary/50"
                            : "border-red-500/50"
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                        <div
                            className={cn(
                                "flex items-center justify-center w-10 h-10 rounded-full",
                                error
                                    ? "bg-destructive/10 text-destructive"
                                    : isSpeaking
                                        ? "bg-primary/10 text-primary"
                                        : "bg-red-500/10 text-red-500"
                            )}
                        >
                            {error ? (
                                <AlertTriangle className="w-5 h-5" />
                            ) : isSpeaking ? (
                                <Volume2 className="w-5 h-5 animate-pulse" />
                            ) : (
                                <Mic className="w-5 h-5 animate-bounce" />
                            )}
                        </div>

                        <div>
                            <h3 className="font-bold text-lg">
                                {error
                                    ? "Error"
                                    : isSpeaking
                                        ? "Kisan Assistant"
                                        : "Listening..."}
                            </h3>
                            <p className="text-xs text-muted-foreground font-medium">
                                {error
                                    ? "Something went wrong"
                                    : isSpeaking
                                        ? "Speaking"
                                        : "Speak now"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleClose}
                        className="p-2 rounded-full hover:bg-muted transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Transcript Area */}
                <div
                    ref={transcriptRef}
                    className="p-6 h-48 overflow-y-auto flex flex-col justify-center text-center space-y-2"
                >
                    {error ? (
                        <div className="flex flex-col items-center gap-4">
                            <p className="text-lg font-medium text-destructive">{error}</p>
                            <button
                                onClick={handleRetry}
                                className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-primary/90"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : transcript ? (
                        <p className="text-xl font-medium text-foreground leading-relaxed">
                            {transcript}
                            <span className="text-muted-foreground">
                                {interimTranscript}
                            </span>
                        </p>
                    ) : (
                        <p className="text-xl text-muted-foreground font-medium animate-pulse">
                            {isSpeaking ? "..." : "Say something..."}
                        </p>
                    )}
                </div>

                {/* Visualizer / Footer */}
                <div
                    className={cn(
                        "h-2 w-full transition-colors duration-500",
                        isSpeaking ? "bg-primary/20" : "bg-red-500/20"
                    )}
                >
                    <div
                        className={cn(
                            "h-full w-1/3 animate-loading-bar",
                            isSpeaking ? "bg-primary" : "bg-red-500"
                        )}
                    />
                </div>
            </div>
        </div>
    )
}
