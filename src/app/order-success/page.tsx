'use client';

import React from 'react';
import Link from 'next/link';

export default function OrderSuccess() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">

            {/* Success Card */}
            <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full border">

                {/* Animated Checkmark (Emoji for simplicity) */}
                <div className="text-6xl mb-4 animate-bounce">
                    ✅
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mb-2">ઓર્ડર સફળ!</h1>
                <p className="text-gray-600 mb-6">
                    તમારો ઓર્ડર કન્ફર્મ થઈ ગયો છે. અમે તમને જલ્દી જ સંપર્ક કરીશું.
                </p>

                {/* Order Details (Optional - static text for now) */}
                <div className="bg-green-50 text-green-800 p-4 rounded-lg text-sm mb-6">
                    <p>ઓર્ડર ID: <span className="font-bold">#ORD-{Math.floor(Math.random() * 10000)}</span></p>
                    <p>તમને SMS/Email દ્વારા અપડેટ મળશે.</p>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <Link
                        href="/"
                        className="block w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
                    >
                        વધુ ખરીદી કરો (Shop More)
                    </Link>

                    <Link
                        href="/contact"
                        className="block w-full text-gray-500 hover:text-black font-medium text-sm"
                    >
                        કોઈ પ્રશ્ન છે? અમારો સંપર્ક કરો
                    </Link>
                </div>

            </div>
        </div>
    );
}