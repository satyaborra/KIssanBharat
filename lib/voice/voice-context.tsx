"use client"

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react"
import { useLanguage } from "@/lib/i18n/language-context"

// Add Web Speech API types
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

interface VoiceContextType {
    isListening: boolean
    isSpeaking: boolean
    transcript: string
    interimTranscript: string
    error: string | null
    startListening: () => void
    stopListening: () => void
    speak: (text: string) => void
    stopSpeaking: () => void
    supported: boolean
    // New fields for HF Mode
    mode: 'native' | 'huggingface'
    setMode: (mode: 'native' | 'huggingface') => void
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined)

export function VoiceProvider({ children }: { children: React.ReactNode }) {
    const [mode, setMode] = useState<'native' | 'huggingface'>('native')
    const [isListening, setIsListening] = useState(false)
    const [isSpeaking, setIsSpeaking] = useState(false)
    const [transcript, setTranscript] = useState("")
    const [interimTranscript, setInterimTranscript] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [supported, setSupported] = useState(false)

    // Native Refs
    const recognitionRef = useRef<any>(null)
    const synthesisRef = useRef<SpeechSynthesis | null>(null)
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])

    // HF Refs
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const audioChunksRef = useRef<Blob[]>([])
    const audioPlayerRef = useRef<HTMLAudioElement | null>(null)

    const { language } = useLanguage()

    // Initialize Web Speech API
    useEffect(() => {
        if (typeof window !== "undefined") {
            // Check STT support
            if ("SpeechRecognition" in window || "webkitSpeechRecognition" in window) {
                setSupported(true)
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
                recognitionRef.current = new SpeechRecognition()
                recognitionRef.current.continuous = true
                recognitionRef.current.interimResults = true
            }

            // Check TTS support
            if ("speechSynthesis" in window) {
                synthesisRef.current = window.speechSynthesis
                const loadVoices = () => {
                    const availableVoices = window.speechSynthesis.getVoices()
                    setVoices(availableVoices)
                }
                if (window.speechSynthesis.onvoiceschanged !== undefined) {
                    window.speechSynthesis.onvoiceschanged = loadVoices
                }
                loadVoices()
            }

            // Init Audio Player for HF
            audioPlayerRef.current = new Audio()
            audioPlayerRef.current.onended = () => setIsSpeaking(false)
            audioPlayerRef.current.onerror = () => {
                console.error("Audio playback error")
                setIsSpeaking(false)
            }
        }
    }, [])

    const getSpeechLanguage = useCallback((langCode: string) => {
        const langMap: Record<string, string> = {
            en: "en-IN", hi: "hi-IN", te: "te-IN", ta: "ta-IN", ml: "ml-IN", kn: "kn-IN",
        }
        return langMap[langCode] || "en-US"
    }, [])

    // Native STT Events
    useEffect(() => {
        if (!recognitionRef.current) return

        recognitionRef.current.onstart = () => {
            if (mode === 'native') setIsListening(true)
            setError(null)
        }

        recognitionRef.current.onend = () => {
            if (mode === 'native') setIsListening(false)
        }

        recognitionRef.current.onresult = (event: any) => {
            if (mode !== 'native') return
            let final = ""
            let interim = ""
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) final += event.results[i][0].transcript
                else interim += event.results[i][0].transcript
            }
            if (final) setTranscript((prev) => prev + " " + final)
            setInterimTranscript(interim)
        }

        recognitionRef.current.onerror = (event: any) => {
            if (mode !== 'native') return
            if (event.error !== 'no-speech') console.error("Speech error:", event.error)
            setIsListening(false)
        }
    }, [mode])

    // --- HF Handlers ---

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder
            audioChunksRef.current = []

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) audioChunksRef.current.push(event.data)
            }

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
                await processAudio(audioBlob)
                stream.getTracks().forEach(track => track.stop()) // Stop mic
            }

            mediaRecorder.start()
            setIsListening(true)
        } catch (err) {
            console.error("Mic access denied:", err)
            setError("Microphone access denied")
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop()
            setIsListening(false)
        }
    }

    const processAudio = async (blob: Blob) => {
        try {
            const formData = new FormData()
            formData.append('file', blob)

            // Optimistic update
            setInterimTranscript("Processing...")

            const res = await fetch('/api/voice/stt', { method: 'POST', body: formData })
            if (!res.ok) throw new Error("STT Failed")

            const data = await res.json()
            setTranscript((prev) => prev + " " + data.text)
            setInterimTranscript("")
        } catch (e) {
            console.error(e)
            setError("Failed to process speech")
            setInterimTranscript("")
        }
    }

    const playAudio = async (text: string) => {
        try {
            setIsSpeaking(true)
            const res = await fetch('/api/voice/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, language })
            })
            if (!res.ok) throw new Error("TTS Failed")

            const audioBlob = await res.blob()
            const url = URL.createObjectURL(audioBlob)

            if (audioPlayerRef.current) {
                audioPlayerRef.current.src = url
                audioPlayerRef.current.play()
            }
        } catch (e) {
            console.error(e)
            setIsSpeaking(false)
            setError("Failed to play audio")
        }
    }

    // --- Unified Interface ---

    const startListening = useCallback(() => {
        setError(null)
        if (mode === 'native') {
            if (recognitionRef.current && !isListening) {
                setTranscript("")
                recognitionRef.current.lang = getSpeechLanguage(language)
                try { recognitionRef.current.start() } catch (e) { console.error(e) }
            }
        } else {
            setTranscript("")
            startRecording()
        }
    }, [isListening, language, mode, getSpeechLanguage])

    const stopListening = useCallback(() => {
        if (mode === 'native') {
            if (recognitionRef.current) recognitionRef.current.stop()
        } else {
            stopRecording()
        }
    }, [isListening, mode])

    const speak = useCallback((text: string) => {
        if (mode === 'native') {
            if (synthesisRef.current) {
                synthesisRef.current.cancel()
                const utterance = new SpeechSynthesisUtterance(text)
                const targetLang = getSpeechLanguage(language)
                utterance.lang = targetLang
                if (voices.length > 0) {
                    const priorityVoices = voices.filter(v =>
                        (v.lang === targetLang || v.lang === targetLang.replace('-', '_')) &&
                        (v.name.includes("Google") || v.name.includes("Microsoft") || v.name.includes("Rishi"))
                    );
                    utterance.voice = priorityVoices[0] || voices.find(v => v.lang === targetLang) || null;
                }
                utterance.onstart = () => setIsSpeaking(true)
                utterance.onend = () => setIsSpeaking(false)
                synthesisRef.current.speak(utterance)
            }
        } else {
            playAudio(text)
        }
    }, [language, mode, voices, getSpeechLanguage])

    const stopSpeaking = useCallback(() => {
        if (mode === 'native') {
            if (synthesisRef.current) {
                synthesisRef.current.cancel()
                setIsSpeaking(false)
            }
        } else {
            if (audioPlayerRef.current) {
                audioPlayerRef.current.pause()
                audioPlayerRef.current.currentTime = 0
                setIsSpeaking(false)
            }
        }
    }, [mode])

    return (
        <VoiceContext.Provider
            value={{
                isListening,
                isSpeaking,
                transcript,
                interimTranscript,
                error,
                startListening,
                stopListening,
                speak,
                stopSpeaking,
                supported,
                mode,
                setMode
            }}
        >
            {children}
        </VoiceContext.Provider>
    )
}

export function useVoice() {
    const context = useContext(VoiceContext)
    if (context === undefined) {
        throw new Error("useVoice must be used within a VoiceProvider")
    }
    return context
}
