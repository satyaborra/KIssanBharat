"use client"

import { Product } from "@/lib/marketplace/data"
import { useCart } from "@/lib/marketplace/cart-context"
import { useLanguage } from "@/lib/i18n/language-context"
import { useVoice } from "@/lib/voice/voice-context"
import { X, Star, ShieldAlert, ShieldCheck, Leaf, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface ProductDetailProps {
    product: Product | null
    onClose: () => void
}

export function ProductDetail({ product, onClose }: ProductDetailProps) {
    const { addToCart, setIsCartOpen } = useCart()
    const { t } = useLanguage()
    const { speak } = useVoice()
    const [qty, setQty] = useState(1)

    if (!product) return null

    const handleSpeak = (e: React.MouseEvent) => {
        e.stopPropagation()
        const text = `${product.name}. Price ${product.price} rupees. ${product.description}. Usage: ${product.usageInstructions}. Safety: ${product.safetyNotes || "It is safe to use."}`
        speak(text)
    }

    const handleAddToCart = () => {
        addToCart(product, qty)
        onClose()
        setIsCartOpen(true)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in" onClick={onClose} />

            <div className="relative bg-card w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">

                {/* Image Header */}
                <div className="h-64 bg-muted/30 relative flex items-center justify-center">
                    <div className="text-8xl">📦</div>
                    <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 p-2 rounded-full text-white backdrop-blur-md hover:bg-black/30">
                        <X className="w-6 h-6" />
                    </button>
                    <button onClick={handleSpeak} className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full text-primary shadow-lg hover:scale-105 transition-transform">
                        <Volume2 className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 overflow-y-auto">
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <h2 className="text-2xl font-bold leading-tight">{product.name}</h2>
                        <div className="text-2xl font-bold text-primary shrink-0">₹{product.price}</div>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-50 px-2 py-1 rounded-full text-xs">
                            <Star className="w-3 h-3 fill-current" />
                            <span>{product.rating}</span>
                        </div>
                        {product.certification && (
                            <div className="flex items-center gap-1 text-kisan-success font-bold bg-green-50 px-2 py-1 rounded-full text-xs">
                                <Leaf className="w-3 h-3" />
                                <span>{product.certification}</span>
                            </div>
                        )}
                    </div>

                    {/* Safety Warning */}
                    {product.safetyLevel !== "safe" && (
                        <div className={`p-4 rounded-xl mb-6 flex items-start gap-3 ${product.safetyLevel === "danger" ? "bg-red-50 text-red-800" : "bg-amber-50 text-amber-800"}`}>
                            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                            <div className="text-sm">
                                <strong className="block mb-1">{t("handleWithCare")}</strong>
                                {product.safetyNotes || t("dangerous")}
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <h3 className="font-bold text-lg mb-1">{t("description")}</h3>
                            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-lg mb-1">{t("usageGuide")}</h3>
                            <div className="bg-muted/30 p-4 rounded-xl text-sm italic border-l-4 border-primary">
                                {product.usageInstructions}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 md:p-6 border-t bg-muted/10 flex gap-4">
                    <div className="flex items-center gap-3 bg-card border rounded-xl px-2 h-14">
                        <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-full flex items-center justify-center text-xl hover:bg-muted/50 rounded">-</button>
                        <div className="font-bold text-lg w-8 text-center">{qty}</div>
                        <button onClick={() => setQty(qty + 1)} className="w-10 h-full flex items-center justify-center text-xl hover:bg-muted/50 rounded">+</button>
                    </div>
                    <Button className="flex-1 h-14 text-lg rounded-xl shadow-lg shadow-primary/20" onClick={handleAddToCart}>
                        {t("addToCart")} - ₹{product.price * qty}
                    </Button>
                </div>

            </div>
        </div>
    )
}
