"use client"

import { useState } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { useCart } from "@/lib/marketplace/cart-context"
import { CATEGORIES, getProducts, Product, CategoryId } from "@/lib/marketplace/data"
import { ProductCard } from "./product-card"
import { ProductDetail } from "./product-detail"
import { CartDrawer } from "./cart-drawer"
import { Search, ShoppingBag, Filter } from "lucide-react"

export function MarketplaceScreen() {
    const { t, language } = useLanguage()
    const { totalItems, setIsCartOpen } = useCart()
    const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all")
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [searchQuery, setSearchQuery] = useState("")

    const filteredProducts = getProducts(language).filter(p => {
        const matchesCategory = activeCategory === "all" || p.category === activeCategory
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <div className="flex flex-col h-full bg-background relative">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b pb-4 pt-2">
                <div className="px-4 md:px-8 mb-4 flex items-center gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder={t("searchProducts")}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 rounded-2xl bg-muted/40 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                        />
                    </div>
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                        <ShoppingBag className="w-6 h-6" />
                        {totalItems > 0 && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm animate-in zoom-in">
                                {totalItems}
                            </div>
                        )}
                    </button>
                </div>

                {/* Categories Tab */}
                <div className="flex gap-2 overflow-x-auto px-4 md:px-8 scrollbar-hide snap-x">
                    <button
                        onClick={() => setActiveCategory("all")}
                        className={`
                    px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border snap-start
                    ${activeCategory === "all" ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border/50 text-muted-foreground hover:bg-muted"}
                `}
                    >
                        {t("all")}
                    </button>
                    {CATEGORIES.map(cat => {
                        const Icon = cat.icon
                        const isActive = activeCategory === cat.id
                        return (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`
                            flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all border snap-start
                            ${isActive ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border/50 text-muted-foreground hover:bg-muted"}
                        `}
                            >
                                <Icon className="w-4 h-4" />
                                {t(cat.id) || cat.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Grid */}
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-24">
                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onClick={() => setSelectedProduct(product)}
                        />
                    ))}
                </div>
                {filteredProducts.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        <p>{t("noProductsFound")}</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
            <CartDrawer />
        </div>
    )
}
