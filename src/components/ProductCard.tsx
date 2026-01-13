'use client'; // Client component હોવું જોઈએ

import React from 'react';
import Link from 'next/link'; // Import Link
import { useCart } from '../context/CartContext';

// Types (જો તમે TS વાપરતા હોવ)
interface ProductProps {
    product: {
        id: number;
        name: string;
        price: number;
        image: string;
        category?: string;
    };
}

const ProductCard = ({ product }: ProductProps) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition border relative group">

            {/* 1. આખા કાર્ડ પર ક્લિક કરવાથી Detail Page ખુલશે */}
            <Link href={`/product/${product.id}`}>
                <div className="h-48 bg-gray-100 flex items-center justify-center p-4 cursor-pointer">
                    {product.image ? (
                        <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                    ) : (
                        <span className="text-gray-400">No Image</span>
                    )}
                </div>
            </Link>

            <div className="p-4">
                <Link href={`/product/${product.id}`}>
                    <h3 className="font-bold text-lg mb-1 cursor-pointer hover:text-gray-600">{product.name}</h3>
                </Link>
                <p className="text-gray-600 font-medium mb-3">₹{product.price}</p>

                {/* 2. Add Button અલગ રાખ્યું છે જેથી કાર્ડ ખોલ્યા વગર પણ એડ થાય */}
                <button
                    onClick={(e) => {
                        e.preventDefault(); // લિંક પર ક્લિક થતું અટકાવવા
                        addToCart(product);
                    }}
                    className="w-full bg-yellow-400 text-black font-bold py-2 rounded-lg hover:bg-yellow-500 transition"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;