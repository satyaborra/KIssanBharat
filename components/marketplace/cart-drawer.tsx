"use client"

import { useCart } from "@/lib/marketplace/cart-context"
import { useLanguage } from "@/lib/i18n/language-context"
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CartDrawer() {
    const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen, clearCart } = useCart()
    const { t } = useLanguage()

    if (!isCartOpen) return null

    return (
        <div className="fixed inset-0 z-[60] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-background h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

                {/* Header */}
                <div className="p-4 md:p-6 border-b flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <ShoppingBag className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-bold">{t("cart")}</h2>
                    </div>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-muted rounded-full">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                            <ShoppingBag className="w-16 h-16 opacity-20" />
                            <p>{t("emptyCart")}</p>
                            <Button variant="outline" onClick={() => setIsCartOpen(false)}>
                                {t("continueShopping")}
                            </Button>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item.id} className="flex gap-4 p-3 bg-card rounded-xl border">
                                <div className="w-20 h-20 bg-muted/30 rounded-lg flex items-center justify-center text-2xl">
                                    📦
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-sm line-clamp-2">{item.name}</h3>
                                        <button onClick={() => removeFromCart(item.id)} className="text-destructive p-1">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="font-bold text-primary">₹{item.price * item.quantity}</div>
                                        <div className="flex items-center gap-3 bg-muted/50 rounded-lg p-1">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm disabled:opacity-50"
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-4 md:p-6 border-t bg-muted/10">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-muted-foreground">{t("total")}</span>
                            <span className="text-2xl font-bold">₹{totalPrice}</span>
                        </div>
                        <Button className="w-full h-12 text-lg rounded-xl shadow-lg shadow-primary/20" onClick={() => {
                            // Mock checkout
                            alert(t("orderPlaced") + "\n" + t("orderPlacedSub"))
                            clearCart()
                            setIsCartOpen(false)
                        }}>
                            {t("checkout")}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
