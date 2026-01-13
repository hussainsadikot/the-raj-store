import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext"; // આ Import કરજે
import FloatingCart from "@/components/FloatingCart";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Raj Store",
  description: "Weekly Wholesale Packs in Bangalore",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* આખું એપ CartProvider ની અંદર હોવું જોઈએ */}
        <CartProvider>
          {children}
          <FloatingCart /> {/* આ અહીંયા ઉમેરજે */}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}