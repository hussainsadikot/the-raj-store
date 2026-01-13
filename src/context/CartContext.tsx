'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

// 1. Cart Item નો ટાઈપ નક્કી કરીએ
interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

// 2. Context માં શું શું હશે તે નક્કી કરીએ (અહીં updateQuantity ઉમેર્યું છે)
interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: any) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void; // <--- આ ખૂટતું હતું
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    // --- Add to Cart ---
    const addToCart = (product: any) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    // --- Remove form Cart ---
    const removeFromCart = (id: number) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    // --- Update Quantity (આ ફંક્શન તમારું ખૂટતું હતું) ---
    const updateQuantity = (id: number, newQuantity: number) => {
        if (newQuantity < 1) return; // 1 થી ઓછી quantity ના થવી જોઈએ

        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    // --- Clear Cart ---
    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};