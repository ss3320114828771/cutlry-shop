'use client'

import Link from 'next/link'
import { ReactNode } from 'react'

interface AnimatedButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function AnimatedButton({ 
  href, 
  children, 
  variant = 'primary',
  className = '' 
}: AnimatedButtonProps) {
  
  const variants = {
    primary: 'from-yellow-400 via-orange-500 to-pink-500',
    secondary: 'from-blue-400 via-purple-500 to-pink-500'
  }

  return (
    <Link href={href} className={`relative inline-block group ${className}`}>
      {/* Glow Effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${variants[variant]} rounded-lg blur-xl opacity-75 group-hover:opacity-100 transition duration-500`}></div>
      
      {/* Button Content */}
      <div className={`relative px-8 py-4 bg-gradient-to-r ${variants[variant]} rounded-lg leading-none flex items-center overflow-hidden`}>
        {/* Shimmer Effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        
        {/* Text */}
        <span className="relative z-10 text-white font-bold text-lg flex items-center gap-2">
          {children}
          <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
        </span>
        
        {/* Pulse Animation */}
        <span className="absolute inset-0 bg-white/20 rounded-lg animate-ping"></span>
      </div>
    </Link>
  )
}