"use client"

import { useState, useEffect, useRef } from "react"
import { Send, Mic, User, Bot, Sparkles, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useVoice } from "@/lib/voice/voice-context"
import { Button } from "@/components/ui/button"
import { useChat } from '@ai-sdk/react'

export function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    const { isListening, stopListening, startListening, transcript } = useVoice()

    const { messages, input, handleInputChange, handleSubmit, setInput, isLoading, append } = useChat({
        api: '/api/agent',
        initialMessages: [
            {
                id: 'welcome',
                role: 'assistant',
                content: "Namaste! I am Kisan Mitra. How can I help you with your farming today?"
            }
        ]
    });

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    // Handle Voice Input
    useEffect(() => {
        if (transcript && isListening) {
            setInput(transcript)
        }
    }, [transcript, isListening, setInput])

    const toggleChat = () => setIsOpen(!isOpen)

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={toggleChat}
                className={cn(
                    "fixed bottom-24 right-6 z-40 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 hover:scale-105 transition-all duration-300",
                    isOpen ? "scale-0" : "scale-100"
                )}
            >
                <Sparkles className="w-6 h-6" />
            </button>

            {/* Main Chat Interface */}
            <div className={cn(
                "fixed bottom-0 right-0 z-50 w-full sm:w-[400px] h-[600px] sm:h-[80vh] max-h-screen bg-background border sm:border-t sm:border-l border-border shadow-2xl transition-transform duration-300 transform",
                isOpen ? "translate-y-0" : "translate-y-[110%]",
                "sm:rounded-tl-2xl"
            )}>
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground sm:rounded-tl-2xl">
                    <div className="flex items-center gap-2">
                        <Bot className="w-6 h-6" />
                        <span className="font-bold text-lg">Kisan Mitra</span>
                    </div>
                    <button onClick={toggleChat} className="p-1 hover:bg-primary-foreground/20 rounded-full">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 h-[calc(100%-130px)] overflow-y-auto p-4 space-y-4 bg-muted/20">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex gap-2 max-w-[85%]",
                                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                msg.role === 'user' ? "bg-primary/20 text-primary" : "bg-green-100 text-green-700"
                            )}>
                                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                            </div>
                            <div className={cn(
                                "p-3 rounded-2xl text-sm",
                                msg.role === 'user'
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-white border shadow-sm rounded-tl-none"
                            )}>
                                {msg.content}
                                {/* Render Tool Invocations (Optional visual feedback) */}
                                {msg.toolInvocations?.map((toolInvocation) => {
                                    const { toolName, toolCallId, state } = toolInvocation;
                                    if (state === 'result') return null; // Don't show completed calls excessively
                                    return (
                                        <div key={toolCallId} className="text-xs text-muted-foreground mt-1 italic">
                                            Running {toolName}...
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-2 mr-auto max-w-[85%]">
                            <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center shrink-0">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div className="p-3 rounded-2xl rounded-tl-none bg-white border shadow-sm">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="absolute bottom-0 w-full p-4 bg-background border-t">
                    <form className="flex gap-2" onSubmit={handleSubmit}>
                        <Button
                            type="button"
                            size="icon"
                            variant="outline"
                            className={cn("shrink-0", isListening && "bg-red-100 text-red-500 border-red-200")}
                            onClick={isListening ? stopListening : startListening}
                        >
                            <Mic className={cn("w-5 h-5", isListening && "animate-pulse")} />
                        </Button>
                        <input
                            type="text"
                            value={input ?? ''}
                            onChange={(e) => {
                                if (handleInputChange) handleInputChange(e);
                            }}
                            placeholder="Ask anything..."
                            className="flex-1 bg-muted/50 border-0 rounded-full px-4 focus:ring-1 focus:ring-primary outline-none"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={!input?.trim() || isLoading}
                            className="shrink-0 rounded-full"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </form>
                </div>
            </div>
        </>
    )
}
