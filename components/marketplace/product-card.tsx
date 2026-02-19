"use client"

import { Product } from "@/lib/marketplace/data"
import { useCart } from "@/lib/marketplace/cart-context"
import { Star, Plus, Check } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface ProductCardProps {
    product: Product
    onClick: () => void
}

export function ProductCard({ product, onClick }: ProductCardProps) {
    const { addToCart } = useCart()
    const { t } = useLanguage()
    const [isAdded, setIsAdded] = useState(false)

    const handleAdd = (e: React.MouseEvent) => {
        e.stopPropagation()
        addToCart(product)
        setIsAdded(true)
        setTimeout(() => setIsAdded(false), 2000)
    }

    return (
        <div
            onClick={onClick}
            className="group relative flex flex-col bg-card rounded-[1.5rem] border border-border/40 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-1 active:scale-[0.98]"
        >
            {/* Visual Safety Badge */}
            {product.safetyLevel === "danger" && (
                <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {t("dangerous")}
                </div>
            )}
            {product.safetyLevel === "caution" && (
                <div className="absolute top-3 left-3 z-10 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {t("handleWithCare")}
                </div>
            )}

            {/* Image Placeholder */}
            <div className="aspect-square bg-muted/30 relative overflow-hidden">
                {/* In real app, use next/image here */}
                <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-20 group-hover:scale-110 transition-transform duration-500">
                    📦
                </div>
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col flex-1 gap-2">
                <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-foreground leading-tight line-clamp-2 text-sm">{product.name}</h3>
                </div>

                <div className="flex items-center gap-1 text-amber-500 text-xs font-medium">
                    <Star className="w-3 h-3 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-muted-foreground/60">({product.reviews})</span>
                </div>

                <div className="mt-auto pt-2 flex items-center justify-between">
                    <div className="font-bold text-lg text-primary">
                        ₹{product.price}
                    </div>

                    <button
                        onClick={handleAdd}
                        className={cn(
                            "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm",
                            isAdded ? "bg-kisan-success text-white scale-110" : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
                        )}
                    >
                        {isAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    )
}
