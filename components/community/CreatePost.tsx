
"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { CreatePostInput } from '@/lib/community/types'
import { Mic, Image as ImageIcon, Send, X, Loader2 } from 'lucide-react'
import { useVoice } from '@/lib/voice/voice-context'
import { useToast } from "@/components/ui/use-toast"
import { useLanguage } from '@/lib/i18n/language-context'

interface CreatePostProps {
    onPostCreated: () => void
}

export function CreatePost({ onPostCreated }: CreatePostProps) {
    const [content, setContent] = useState("")
    const [isExpanded, setIsExpanded] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [cropTag, setCropTag] = useState("General")

    const { isListening, startListening, stopListening, transcript } = useVoice()
    const { toast } = useToast()
    const { t } = useLanguage()
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Sync transcript to content
    useEffect(() => {
        if (transcript && isListening) {
            setContent(transcript)
        }
    }, [transcript, isListening])


    const handleSubmit = async () => {
        if (!content.trim()) return

        setIsSubmitting(true)
        try {
            // 1. Moderate Content
            const modResponse = await fetch('/api/community/moderate', {
                method: 'POST',
                body: JSON.stringify({ text: content })
            })
            const modResult = await modResponse.json()

            if (!modResult.safe) {
                toast({
                    title: t("safetyWarning"),
                    description: modResult.reason || t("unsafeContent"),
                    variant: "destructive"
                })
                setIsSubmitting(false)
                return
            }

            // 2. Create Post
            const postResponse = await fetch('/api/community/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content,
                    cropTag,
                    image: selectedImage
                })
            })

            if (postResponse.ok) {
                toast({ title: t("postCreated") })
                setContent("")
                setSelectedImage(null)
                setIsExpanded(false)
                onPostCreated()
            }
        } catch (e) {
            toast({ title: t("error"), description: t("postCreationError"), variant: "destructive" })
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (e) => setSelectedImage(e.target?.result as string)
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className={`bg-card border border-border rounded-2xl p-4 shadow-md transition-all duration-300 ${isExpanded ? 'mb-6' : 'mb-4'}`}>
            {!isExpanded ? (
                <div
                    onClick={() => setIsExpanded(true)}
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground font-bold text-lg">
                        ?
                    </div>
                    <div className="flex-1 bg-muted/50 h-10 rounded-full flex items-center px-4 text-muted-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
                        {t("askQuestionPlaceholder")}
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full text-primary">
                        <Mic className="w-5 h-5" />
                    </Button>
                </div>
            ) : (
                <div className="animate-in fade-in zoom-in-95 duration-200">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={t("postPlaceholder")}
                        className="w-full bg-transparent border-none resize-none outline-none text-base min-h-[100px] placeholder:text-muted-foreground/70"
                        autoFocus
                    />

                    {selectedImage && (
                        <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden bg-black/5">
                            <img src={selectedImage} alt={t("preview")} className="h-full object-contain mx-auto" />
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                size="icon"
                                variant={isListening ? "destructive" : "outline"}
                                className={`rounded-full h-10 w-10 ${isListening ? 'animate-pulse' : ''}`}
                                onClick={isListening ? stopListening : startListening}
                            >
                                <Mic className="w-5 h-5" />
                            </Button>
                            <Button
                                type="button"
                                size="icon"
                                variant="outline"
                                className="rounded-full h-10 w-10"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <ImageIcon className="w-5 h-5" />
                            </Button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageSelect}
                            />

                            {/* Simple Crop Selector */}
                            <select
                                value={cropTag}
                                onChange={(e) => setCropTag(e.target.value)}
                                className="h-10 px-3 rounded-full bg-muted/50 text-sm font-medium outline-none border-transparent focus:ring-1 focus:ring-primary"
                            >
                                <option value="Tomato">{t("tomato") || "Tomato"}</option>
                                <option value="Rice">{t("rice") || "Rice"}</option>
                                <option value="Wheat">{t("wheat") || "Wheat"}</option>
                                <option value="Cotton">{t("cotton") || "Cotton"}</option>
                                <option value="General">{t("general") || "General"}</option>
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <Button
                                variant="ghost"
                                onClick={() => setIsExpanded(false)}
                                className="rounded-full"
                            >
                                {t("cancel")}
                            </Button>
                            <Button
                                onClick={handleSubmit}
                                disabled={!content.trim() || isSubmitting}
                                className="rounded-full px-6 gap-2"
                            >
                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                {t("post")}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
