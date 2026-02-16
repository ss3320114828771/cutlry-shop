'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="relative z-50">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 animate-gradient"></div>
      
      {/* Glassmorphism Overlay */}
      <div className="relative backdrop-blur-xl bg-white/10 border-b border-white/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo with 3D Animation */}
            <Link href="/" className="group">
              <div className="relative transform transition-all duration-500 hover:scale-110 hover:rotate-2">
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 animate-pulse">
                  Hafiz Sajid
                </h1>
                <p className="text-xs text-white/80">Premium Cutlery</p>
                
                {/* Glowing Ring */}
                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Contact', 'Info', 'Directions', 'Products', 'Cart'].map((item) => (
                <Link
                  key={item}
                  href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  className="relative group px-3 py-2"
                >
                  <span className="relative z-10 text-white font-semibold transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-pink-500">
                    {item}
                  </span>
                  
                  {/* Animated Underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
                  
                  {/* Glow Effect */}
                  <span className="absolute inset-0 bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></span>
                </Link>
              ))}
              
              {/* Admin Button with Pulse Animation */}
              <Link
                href="/admin/login"
                className="relative px-6 py-2 overflow-hidden rounded-lg group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 text-white font-bold">Admin</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-12 h-12 rounded-lg overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 flex flex-col items-center justify-center space-y-1.5">
                <span className={`block w-6 h-0.5 bg-white transform transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-white transform transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="container mx-auto px-4 py-6 space-y-4 bg-gradient-to-b from-purple-600/90 to-pink-600/90 backdrop-blur-xl">
            {['Home', 'About', 'Contact', 'Info', 'Directions', 'Products', 'Cart', 'Admin'].map((item, index) => (
              <Link
                key={item}
                href={item === 'Home' ? '/' : item === 'Admin' ? '/admin/login' : `/${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="block relative group"
                style={{
                  animation: `slideIn 0.3s ease-out ${index * 0.1}s`
                }}
              >
                <div className="relative px-4 py-3 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white font-semibold text-lg">{item}</span>
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </nav>
  )
}