'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

export default function AboutPage() {
  const [particles, setParticles] = useState<Array<{left: string, top: string, delay: string}>>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const newParticles = [...Array(30)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`
    }))
    setParticles(newParticles)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
      
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-float"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              About Us
            </span>
          </h1>
          <p className="text-2xl text-white/80 max-w-3xl mx-auto">
            Crafting Excellence Since 1990
          </p>
        </div>

        <div className="mb-20">
          <GradientBox>
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="relative w-64 h-64 rounded-full overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-2 bg-gradient-to-br from-purple-900 to-pink-900 rounded-full overflow-hidden flex items-center justify-center">
                    <i className="fas fa-user-tie text-8xl text-white/50"></i>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    Hafiz Syed Sajid Hussain
                  </h2>
                  <p className="text-xl text-white/90 mb-6">Founder & Master Craftsman</p>
                  
                  <div className="space-y-4 text-white/80">
                    <p className="flex items-center justify-center md:justify-start gap-3">
                      <i className="fas fa-phone text-yellow-400"></i>
                      <span>0308 4591993</span>
                    </p>
                    <p className="flex items-center justify-center md:justify-start gap-3">
                      <i className="fas fa-envelope text-pink-400"></i>
                      <span>sajidsyedhafizsajidsyed@gmail.com</span>
                    </p>
                    <p className="flex items-center justify-center md:justify-start gap-3">
                      <i className="fas fa-map-marker-alt text-red-400"></i>
                      <span>Village Adlana, Teh Bhawana, Dist Chiniot</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </GradientBox>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <GradientBox>
            <div className="p-8">
              <i className="fas fa-history text-4xl text-yellow-400 mb-4"></i>
              <h3 className="text-2xl font-bold mb-4 text-white">Our Story</h3>
              <p className="text-white/70 leading-relaxed">
                For over three decades, Hafiz Sajid Syed Cutlery has been synonymous with quality and elegance. 
                What started as a small workshop in Village Adlana has grown into a trusted name in premium cutlery, 
                serving customers across Pakistan with the finest kitchenware and dining essentials.
              </p>
            </div>
          </GradientBox>

          <GradientBox>
            <div className="p-8">
              <i className="fas fa-star text-4xl text-yellow-400 mb-4"></i>
              <h3 className="text-2xl font-bold mb-4 text-white">Our Mission</h3>
              <p className="text-white/70 leading-relaxed">
                To provide exceptional quality cutlery that combines traditional craftsmanship with modern design. 
                We believe every meal deserves the perfect accompaniment, and every kitchen deserves tools that 
                inspire culinary creativity.
              </p>
            </div>
          </GradientBox>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: 'fa-calendar', value: '30+', label: 'Years Experience' },
            { icon: 'fa-users', value: '10K+', label: 'Happy Customers' },
            { icon: 'fa-trophy', value: '50+', label: 'Awards Won' },
            { icon: 'fa-cutlery', value: '1000+', label: 'Products' }
          ].map((stat, index) => (
            <GradientBox key={index}>
              <div className="p-6 text-center">
                <i className={`fas ${stat.icon} text-3xl text-yellow-400 mb-3`}></i>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            </GradientBox>
          ))}
        </div>
      </div>
    </div>
  )
}