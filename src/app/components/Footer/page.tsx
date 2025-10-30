'use client';
// components/Footer.js
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
            
            {/* Brand Info */}
            <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-xl font-bold">ShopEasy</h3>
            <p className="text-sm text-gray-400 mt-1">
                &copy; {new Date().getFullYear()} ShopEasy. All rights reserved.
            </p>
            </div>

            {/* Social Media Links */}
            <div className="flex space-x-6 text-xl text-gray-400">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <FaFacebookF />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <FaInstagram />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <FaTwitter />
            </a>
            </div>

        </div>
        </footer>
    );
}
