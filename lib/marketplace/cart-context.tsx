"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { Product } from "./data"
import { useToast } from "@/components/ui/use-toast"

interface CartItem extends Product {
    quantity: number
}

interface CartContextType {
    items: CartItem[]
    addToCart: (product: Product, quantity?: number) => void
    removeFromCart: (productId: string) => void
    updateQuantity: (productId: string, quantity: number) => void
    clearCart: () => void
    totalItems: number
    totalPrice: number
    isCartOpen: boolean // For drawer/modal control
    setIsCartOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isCartOpen, setIsCartOpen] = useState(false)
    const { toast } = useToast()

    // Load from local storage
    useEffect(() => {
        const savedCart = localStorage.getItem("kisan-cart")
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart))
            } catch (e) {
                console.error("Failed to parse cart", e)
            }
        }
    }, [])

    // Save to local storage
    useEffect(() => {
        localStorage.setItem("kisan-cart", JSON.stringify(items))
    }, [items])

    const addToCart = (product: Product, quantity = 1) => {
        const existing = items.find((item) => item.id === product.id)

        if (existing) {
            toast({ title: "Updated Cart", description: `Added more ${product.name}` })
            setItems((prev) => prev.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ))
        } else {
            toast({ title: "Added to Cart", description: `${product.name} added.` })
            setItems((prev) => [...prev, { ...product, quantity }])
        }
    }

    const removeFromCart = (productId: string) => {
        setItems((prev) => prev.filter((item) => item.id !== productId))
    }

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(productId)
            return
        }
        setItems((prev) =>
            prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
        )
    }

    const clearCart = () => {
        setItems([])
        localStorage.removeItem("kisan-cart")
    }

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
    const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalItems,
                totalPrice,
                isCartOpen,
                setIsCartOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
