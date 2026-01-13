import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-10">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Brand & Address */}
                <div>
                    <h3 className="text-xl font-bold mb-4">The Raj Store</h3>
                    <p className="text-gray-400 text-sm mb-2">
                        Serving Bangalore since 1995.
                    </p>
                    <address className="text-gray-400 text-sm not-italic">
                        Shop No. 4, [Area Name],<br />
                        Near [Landmark],<br />
                        Bangalore - 5600XX
                    </address>
                    <p className="mt-2 text-yellow-500 text-sm">
                        Call/WhatsApp: +91 98XXXXXXXX
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Policies</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white">Shipping Policy (Next Day Delivery)</a></li>
                        <li><a href="#" className="hover:text-white">Return & Refund</a></li>
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                    </ul>
                </div>

                {/* Trust Badge / Map Placeholder */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Visit Our Store</h3>
                    <div className="bg-gray-800 h-32 flex items-center justify-center rounded border border-gray-700">
                        {/* અહી ભવિષ્યમાં Google Map નું iframe આવશે */}
                        <span className="text-gray-500 text-sm">📍 Google Map Location</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Open: Mon-Sat (10 AM - 9 PM)</p>
                </div>

            </div>
            <div className="text-center text-gray-600 text-xs mt-8 border-t border-gray-800 pt-4">
                © {new Date().getFullYear()} Raj Enterprise. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;