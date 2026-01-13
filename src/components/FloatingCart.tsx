'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
// અહી મેં lucide-react કાઢી નાખ્યું છે.
import { useRouter } from 'next/navigation';

const FloatingCart = () => {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();

    // ડેટા આવે છે કે નહિ તે ચેક કરવા માટે
    const cartData = useCart();

    // કન્સોલ માં પ્રિન્ટ થશે (F12 દબાવીને Console માં જોજો)
    console.log("Cart Context Value:", cartData);

    // જો ભૂલથી ડેટા ન આવે તો એપ ક્રેશ ના થાય એના માટે સેફ્ટી
    const { cartItems = [], removeFromCart, updateQuantity } = cartData || {};

    const subtotal = cartItems.reduce((acc: number, item: any) => acc + (Number(item.price || 0) * item.quantity), 0);

    return (
        <>
            {/* --- Floating Button (Emojis વાપર્યા છે) --- */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-24 right-6 bg-black text-white p-4 rounded-full shadow-2xl hover:bg-gray-800 z-50 flex items-center gap-2 border-2 border-white"
            >
                <span className="text-2xl">🛒</span> {/* Cart Emoji */}
                {cartItems.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border border-white">
                        {cartItems.length}
                    </span>
                )}
            </button>

            {/* --- Overlay --- */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-50"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* --- Sliding Drawer --- */}
            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-[60] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >

                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b bg-gray-50">
                    <h2 className="text-xl font-bold">તમારું કાર્ટ ({cartItems.length})</h2>
                    <button onClick={() => setIsOpen(false)} className="text-xl font-bold p-2 hover:bg-gray-200 rounded-full">
                        ✕ {/* Close Icon as Text */}
                    </button>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-5 space-y-6 h-[calc(100vh-220px)]">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <span className="text-6xl mb-4">🛒</span>
                            <p className="text-lg">કાર્ટ ખાલી છે.</p>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="mt-4 text-black underline font-semibold"
                            >
                                શોર્પિંગ ચાલુ કરો
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item: any) => (
                            <div key={item.id} className="flex gap-4 border-b pb-4 last:border-0">
                                {/* Image Placeholder */}
                                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-500 overflow-hidden">
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span>No Image</span>
                                    )}
                                </div>

                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-bold text-gray-900 line-clamp-2">{item.name}</h3>
                                        <p className="text-gray-600 font-medium">₹{item.price}</p>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center border border-gray-300 rounded-md">
                                            <button
                                                onClick={() => updateQuantity && updateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-1 hover:bg-gray-100 border-r font-bold"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity && updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-gray-100 border-l font-bold"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart && removeFromCart(item.id)}
                                            className="text-red-500 hover:bg-red-50 p-2 font-bold"
                                        >
                                            DELETE
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="absolute bottom-0 w-full bg-white border-t p-5">
                        <div className="flex justify-between mb-4 text-xl font-bold text-gray-900">
                            <span>કુલ રકમ:</span>
                            <span>₹{subtotal.toLocaleString()}</span>
                        </div>
                        <button
                            onClick={() => {
                                setIsOpen(false); // ડ્રોઅર બંધ કરો
                                router.push('/checkout'); // ચેકઆઉટ પેજ પર જાઓ
                            }}
                            className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition"
                        >
                            ઓર્ડર કન્ફર્મ કરો
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default FloatingCart;