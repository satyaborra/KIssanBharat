
"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { useVoice } from "@/lib/voice/voice-context"
import { useLanguage } from "@/lib/i18n/language-context"
import { FarmerProfile } from "@/lib/advisor/types"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area" // Correct import path
import { Input } from "@/components/ui/input"
import { Mic, Send, Volume2, StopCircle, AlertTriangle, ImagePlus, Bot } from "lucide-react"

interface Props {
    profile: FarmerProfile
}

export function AdvisorChat({ profile }: Props) {
    const { t, language } = useLanguage()
    const [initialMessages, setInitialMessages] = useState<any[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('kisan-chat-history');
        if (saved) {
            try {
                setInitialMessages(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load chat history", e);
            }
        }
        setIsLoaded(true);
    }, []);

    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: '/api/advisor/chat',
        body: { profile, language },
        initialMessages: initialMessages,
        onFinish: (message: any) => { // Use 'any' temporarily if type is complex, or use correct Message type from ai-sdk
            // Save full history when new message arrives
        }
    })

    // Save messages whenever they change
    useEffect(() => {
        if (isLoaded && messages.length > 0) {
            localStorage.setItem('kisan-chat-history', JSON.stringify(messages));
        }
    }, [messages, isLoaded]);

    const { isListening, startListening, stopListening, transcript, speak, stopSpeaking, isSpeaking } = useVoice()
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const [isEmergency, setIsEmergency] = useState(false)

    // Sync voice transcript to input
    useEffect(() => {
        if (transcript && isListening) {
            const event = {
                target: { value: transcript }
            } as React.ChangeEvent<HTMLInputElement>
            handleInputChange(event)
        }
    }, [transcript, isListening, handleInputChange])

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages, isLoading])

    const handleVoiceToggle = () => {
        if (isListening) {
            stopListening()
        } else {
            startListening()
        }
    }

    const toggleEmergency = () => {
        setIsEmergency(!isEmergency)
    }

    return (
        <div className={`flex flex-col h-full relative ${isEmergency ? 'bg-red-50 dark:bg-red-950/30' : 'bg-transparent'}`}>
            {/* SOS Header Overlay if Active */}
            <div className={`transition-all duration-300 ${isEmergency ? 'bg-red-600 text-white p-4 shadow-overlay' : 'bg-transparent p-2'}`}>
                <div className="flex items-center justify-between">
                    {isEmergency ? (
                        <div className="flex items-center gap-2 animate-pulse">
                            <AlertTriangle className="fill-current" />
                            <span className="font-bold uppercase tracking-wider">{t("emergencyActive")}</span>
                        </div>
                    ) : (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                if (confirm(t("clearHistoryConfirm"))) {
                                    localStorage.removeItem('kisan-chat-history');
                                    window.location.reload();
                                }
                            }}
                            className="text-xs text-muted-foreground hover:text-foreground"
                        >
                            {t("clearHistory")}
                        </Button>
                    )}

                    <Button
                        variant={isEmergency ? "secondary" : "ghost"}
                        size="sm"
                        onClick={toggleEmergency}
                        className={`rounded-full text-xs font-bold ${isEmergency ? 'bg-white text-red-600 hover:bg-white/90' : 'text-red-500 bg-red-50 hover:bg-red-100'}`}
                    >
                        {isEmergency ? t("exitEmergency") : t("sosMode")}
                    </Button>
                </div>
                {isEmergency && <p className="text-xs text-white/90 mt-1 px-8">{t("emergencyDescription")}</p>}
            </div>

            {/* Messages Area */}
            <ScrollArea className="flex-1 px-4 py-4">
                <div className="space-y-6 pb-4">
                    {messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4 opacity-0 animate-enter" style={{ animationDelay: '0.2s' }}>
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                                <Bot className="w-10 h-10 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground">{t("howCanIHelp")} {t(profile.primaryCrop.toLowerCase()) || profile.primaryCrop}?</h3>
                                <p className="text-muted-foreground text-sm max-w-[250px] mx-auto mt-2">
                                    {t("tryAskingAbout")} <span className="text-primary font-medium">{t("pestControl")}</span>, <span className="text-primary font-medium">{t("weatherRisks")}</span>.
                                </p>
                            </div>
                        </div>
                    )}

                    {messages.map((m: any, i: number) => (
                        <div
                            key={m.id}
                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-enter`}
                            style={{ animationDelay: `${i * 0.1}s` }}
                        >
                            <div className={`
                                max-w-[85%] rounded-[1.5rem] p-4 shadow-sm relative group
                                ${m.role === 'user'
                                    ? 'bg-primary text-primary-foreground rounded-br-none'
                                    : isEmergency
                                        ? 'bg-white border-2 border-red-100 text-gray-900 rounded-bl-none shadow-md'
                                        : 'bg-white dark:bg-card text-foreground rounded-bl-none'
                                }
                            `}>
                                <div className="text-[15px] leading-relaxed whitespace-pre-wrap">{m.content}</div>

                                {/* Assistant Actions */}
                                {m.role === 'assistant' && (
                                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-black/5 dark:border-white/5 opacity-80">
                                        <button
                                            onClick={() => isSpeaking ? stopSpeaking() : speak(m.content)}
                                            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                                            aria-label={isSpeaking ? "Stop speaking" : "Read aloud"}
                                        >
                                            {isSpeaking ? <StopCircle className="w-4 h-4 text-primary" /> : <Volume2 className="w-4 h-4" />}
                                        </button>
                                        <span className="text-[10px] font-medium uppercase text-muted-foreground">{t("advisorTitle")}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start animate-pulse">
                            <div className="bg-white dark:bg-card rounded-[1.5rem] rounded-bl-none p-4 shadow-sm flex items-center gap-2">
                                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                <span className="text-xs text-muted-foreground ml-2">{t("thinking")}</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} className="h-4" />
                </div>
            </ScrollArea >

            {/* Premium Input Area */}
            < div className="p-4 bg-background/80 backdrop-blur-md sticky bottom-0 z-20" >
                <form onSubmit={handleSubmit} className="flex items-end gap-2 relative">
                    <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="rounded-full w-12 h-12 bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground shrink-0"
                    >
                        <ImagePlus className="w-6 h-6" />
                    </Button>

                    <div className="flex-1 bg-card border border-border/50 shadow-sm rounded-[2rem] flex items-center px-4 py-3 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <Input
                            value={input}
                            onChange={handleInputChange}
                            placeholder={isListening ? t("listening") : t("askQuestion")}
                            className="border-none shadow-none focus-visible:ring-0 p-0 text-base bg-transparent placeholder:text-muted-foreground/50 h-auto"
                            disabled={isListening}
                        />
                    </div>

                    {(input || '').trim() ? (
                        <Button
                            type="submit"
                            size="icon"
                            className="rounded-full w-12 h-12 bg-primary text-primary-foreground shadow-lg shrink-0 animate-enter"
                            disabled={isLoading}
                        >
                            <Send className="w-5 h-5" />
                        </Button>
                    ) : (
                        <Button
                            type="button"
                            size="icon"
                            className={`rounded-full w-12 h-12 shrink-0 shadow-lg transition-all duration-300 ${isListening
                                ? "bg-red-500 text-white animate-pulse-ring scale-110"
                                : "bg-primary text-primary-foreground"
                                }`}
                            onClick={handleVoiceToggle}
                        >
                            {isListening ? <StopCircle className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                        </Button>
                    )}
                </form>
                {
                    isListening && (
                        <p className="text-center text-xs text-primary font-medium mt-2 animate-pulse">
                            {t("listening")}
                        </p>
                    )
                }
            </div >
        </div >
    )
}
