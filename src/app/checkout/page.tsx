'use client';

import React, { useState } from 'react';
import { useCart } from '../../context/CartContext'; // પાથ બરાબર ચેક કરજો
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
    const { cartItems, clearCart } = useCart();
    const router = useRouter();

    // ફોર્મ માટેના સ્ટેટ
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: '',
        pincode: '',
    });

    // ટોટલ ગણતરી
    const subtotal = cartItems.reduce((acc: number, item: any) => acc + (Number(item.price) * item.quantity), 0);
    const deliveryCharge = 50; // ફિક્સ ડિલિવરી ચાર્જ
    const finalTotal = subtotal + deliveryCharge;

    // ઇનપુટ હેન્ડલ કરવા
    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // ઓર્ડર સબમિટ કરવા
    const handlePlaceOrder = (e: any) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert("તમારું કાર્ટ ખાલી છે!");
            router.push('/');
            return;
        }

        // અહીંયા તમે ભવિષ્યમાં ડેટાબેઝમાં ઓર્ડર સેવ કરી શકો છો
        console.log("Order Details:", { ...formData, cartItems, finalTotal });

        // alert('ઓર્ડર સફળતાપૂર્વક લેવાયો છે! આભાર.');

        clearCart(); // ઓર્ડર પત્યા પછી કાર્ટ ખાલી કરવું
        router.push('/order-success'); // હોમ પેજ પર પાછા મોકલો
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-center">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-10">

                {/* ડાબી બાજુ: વિગત ભરવાનું ફોર્મ */}
                <div className="bg-white p-6 rounded-lg shadow-md border">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">ડિલિવરી વિગતો</h2>
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">પૂરું નામ</label>
                            <input
                                type="text" name="fullName" required
                                placeholder="દા.ત. રાજ પટેલ"
                                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">મોબાઇલ નંબર</label>
                            <input
                                type="tel" name="phone" required
                                placeholder="10 અંકનો મોબાઈલ નંબર"
                                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">સરનામું (Address)</label>
                            <textarea
                                name="address" required rows={3}
                                placeholder="ઘર નં, સોસાયટી, વિસ્તાર..."
                                className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 font-medium mb-1">શહેર</label>
                                <input
                                    type="text" name="city" required
                                    className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 font-medium mb-1">પીનકોડ</label>
                                <input
                                    type="text" name="pincode" required
                                    className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-black"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg hover:bg-gray-800 transition mt-4"
                        >
                            ઓર્ડર કન્ફર્મ કરો (₹{finalTotal})
                        </button>
                    </form>
                </div>

                {/* જમણી બાજુ: ઓર્ડર સમરી */}
                <div className="bg-gray-50 p-6 rounded-lg shadow-inner h-fit border">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">ઓર્ડર સમરી</h2>

                    <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
                        {cartItems.length === 0 ? (
                            <p className="text-gray-500">કાર્ટ ખાલી છે.</p>
                        ) : (
                            cartItems.map((item: any) => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-gray-600">{item.quantity}x</span>
                                        <span>{item.name}</span>
                                    </div>
                                    <span className="font-medium">₹{item.price * item.quantity}</span>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="border-t pt-3 space-y-2 text-gray-700">
                        <div className="flex justify-between">
                            <span>સબટોટલ</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-green-600">
                            <span>ડિલિવરી ચાર્જ</span>
                            <span>₹{deliveryCharge}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold text-black border-t pt-2 mt-2">
                            <span>કુલ ચૂકવવાના</span>
                            <span>₹{finalTotal}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}