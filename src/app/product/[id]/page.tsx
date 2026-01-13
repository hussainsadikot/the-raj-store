'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import products from '../../../data/products.json'; // તમારો ડેટા જ્યાં હોય તે પાથ ચેક કરજો
import { useCart } from '../../../context/CartContext';
import Link from 'next/link';

export default function ProductDetail() {
    const params = useParams();
    const { addToCart } = useCart();

    // URL માંથી ID મેળવો અને તેને Number માં ફેરવો
    const id = Number(params.id);

    // ડેટામાંથી પ્રોડક્ટ શોધો
    const product = products.find((p: any) => p.id === id);

    if (!product) {
        return (
            <div className="h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold text-red-500">પ્રોડક્ટ મળી નથી!</h1>
                <Link href="/" className="text-blue-500 underline mt-4">હોમ પેજ પર જાઓ</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 md:p-10">

            {/* Back Button */}
            <Link href="/" className="text-gray-500 hover:text-black mb-6 inline-block">
                ← પાછા જાઓ
            </Link>

            <div className="grid md:grid-cols-2 gap-10">

                {/* Left: Image Area */}
                <div className="bg-gray-100 rounded-xl p-6 flex items-center justify-center h-[400px]">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain shadow-lg rounded-lg"
                        />
                    ) : (
                        <span className="text-gray-400">No Image</span>
                    )}
                </div>

                {/* Right: Details */}
                <div className="flex flex-col justify-center">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
                    <span className="text-gray-500 text-sm mb-4">Category: {product.category || 'Hardware'}</span>

                    <div className="text-2xl font-bold text-black mb-6">
                        ₹{product.price}
                    </div>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {product.description || "આ પ્રોડક્ટ હાર્ડવેર અને સેફ્ટી માટે શ્રેષ્ઠ છે. અત્યારે જ ઓર્ડર કરો."}
                    </p>

                    <div className="flex gap-4">
                        <button
                            onClick={() => addToCart(product)}
                            className="flex-1 bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition shadow-lg active:scale-95"
                        >
                            Add to Cart 🛒
                        </button>
                        {/* Direct Buy Button (Optional) */}
                        <button className="flex-1 border-2 border-black text-black py-4 rounded-xl font-bold hover:bg-gray-100 transition">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}