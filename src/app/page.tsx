'use client'; // આ લાઈન બહુ મહત્વની છે

import React, { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import Footer from '@/components/Footer'; // Footer ભૂલતા નહિ
import productsData from '@/data/products.json';
import { Product } from '@/types';

export default function Home() {
  // બધી પ્રોડક્ટ્સ
  const products: Product[] = productsData;

  // કઈ કેટેગરી સિલેક્ટ છે તે યાદ રાખવા માટે (શરૂઆતમાં 'all')
  const [activeCategory, setActiveCategory] = useState('all');

  // ડેટામાંથી ડાયરેક્ટ કેટેગરીનું લિસ્ટ બનાવીએ (Duplicate કાઢીને)
  const categories = ['all', ...new Set(products.map((p) => p.category))];

  // ફિલ્ટર કરેલી પ્રોડક્ટ્સ (જો 'all' હોય તો બધી, નહિતર મેચ થતી હોય તે જ)
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((product) => product.category === activeCategory);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-12 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2 tracking-wide">The Raj Store</h1>
        <p className="text-blue-200 text-lg">Your Weekly Wholesale Packs</p>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 flex-grow">

        {/* Category Filter Buttons */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          // જો કોઈ પ્રોડક્ટ ના મળે તો
          <div className="text-center text-gray-500 py-10">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>

      {/* Footer (layout.tsx માં મૂક્યું હોય તો અહીં જરૂર નથી, પણ ચેક કરી લેજે) */}
    </main>
  );
}