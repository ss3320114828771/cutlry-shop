'use client'

import { ReactNode } from 'react'

interface GradientBoxProps {
  children: ReactNode
  className?: string
}

export default function GradientBox({ children, className = '' }: GradientBoxProps) {
  return (
    <div className={`relative group ${className}`}>
      {/* Animated Gradient Border */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient"></div>
      
      {/* Inner Content */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 h-full">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        
        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  )
}