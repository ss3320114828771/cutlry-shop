'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import GradientBox from '@/components/GradientBox'
import AnimatedButton from '@/components/AnimatedButton'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

export default function HomePage() {
  const [particles, setParticles] = useState<Array<{left: string, top: string, delay: string}>>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Sirf client par particles generate karo
    const newParticles = [...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`
    }))
    setParticles(newParticles)
  }, [])

  const products: Product[] = [
    { id: 1, name: 'Premium Kitchen Knife Set', price: 2999, image: '/n1.jpeg' },
    { id: 2, name: 'Luxury Dinner Set', price: 4999, image: '/n2.jpeg' },
    { id: 3, name: 'Stainless Steel Spoons', price: 999, image: '/n3.jpeg' },
    { id: 4, name: 'Chef\'s Special Knife', price: 1999, image: '/n4.jpeg' },
    { id: 5, name: 'Silverware Collection', price: 3999, image: '/n5.jpeg' },
    { id: 6, name: 'Premium Fork Set', price: 1499, image: '/n6.jpeg' },
  ]

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
        
        {/* Floating Particles - Fixed Hydration Issue */}
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 transform hover:scale-110 transition-transform duration-500">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 animate-pulse">
                Hafiz Sajid Syed
              </span>
              <br />
              <span className="text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-500">
                Premium Cutlery
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto animate-bounce">
              Experience the finest quality cutlery with elegant designs
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <AnimatedButton href="/products" variant="primary">
                Shop Now
              </AnimatedButton>
              <AnimatedButton href="/about" variant="secondary">
                Learn More
              </AnimatedButton>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
      </section>

      {/* Featured Products Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900"></div>
        
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'linear-gradient(45deg, #fff 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
                Featured Products
              </span>
            </h2>
            <p className="text-xl text-white/80">Discover our premium collection</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="transform transition-all duration-500 hover:scale-105 hover:rotate-1 animate-fadeInUp"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'both'
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'fa-truck', title: 'Fast Delivery', desc: 'Free shipping on orders above Rs. 2000' },
              { icon: 'fa-shield', title: 'Premium Quality', desc: '100% genuine stainless steel' },
              { icon: 'fa-rotate-left', title: 'Easy Returns', desc: '7-day return policy' }
            ].map((feature, index) => (
              <GradientBox key={index}>
                <div className="text-center p-8">
                  <i className={`fas ${feature.icon} text-5xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500`}></i>
                  <h3 className="text-2xl font-bold mb-2 text-white">{feature.title}</h3>
                  <p className="text-white/70">{feature.desc}</p>
                </div>
              </GradientBox>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Info Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-teal-800 to-blue-900"></div>
        
        <div className="relative z-10 container mx-auto px-4">
          <GradientBox>
            <div className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Contact Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-phone text-4xl text-yellow-400 mb-4"></i>
                  <p className="text-2xl font-semibold text-white">0308 4591993</p>
                </div>
                
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-envelope text-4xl text-pink-400 mb-4"></i>
                  <p className="text-xl text-white break-all">sajidsyedhafizsajidsyed@gmail.com</p>
                </div>
                
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-map-marker-alt text-4xl text-red-400 mb-4"></i>
                  <p className="text-xl text-white">Village Adlana, Teh Bhawana, Dist Chiniot</p>
                </div>
              </div>
            </div>
          </GradientBox>
        </div>
      </section>
    </div>
  )
}