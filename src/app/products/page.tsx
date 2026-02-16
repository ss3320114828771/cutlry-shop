'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'
import ProductCard from '@/components/ProductCard'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const products = [
    { id: 1, name: 'Premium Kitchen Knife Set', price: 2999, image: '/n1.jpeg', category: 'knives' },
    { id: 2, name: 'Luxury Dinner Set', price: 4999, image: '/n2.jpeg', category: 'dinner' },
    { id: 3, name: 'Stainless Steel Spoons', price: 999, image: '/n3.jpeg', category: 'spoons' },
    { id: 4, name: 'Chef\'s Special Knife', price: 1999, image: '/n4.jpeg', category: 'knives' },
    { id: 5, name: 'Silverware Collection', price: 3999, image: '/n5.jpeg', category: 'premium' },
    { id: 6, name: 'Premium Fork Set', price: 1499, image: '/n6.jpeg', category: 'forks' },
  ]

  const categories = [
    { id: 'all', name: 'All Products', icon: 'fa-border-all' },
    { id: 'knives', name: 'Knives', icon: 'fa-cut' },
    { id: 'spoons', name: 'Spoons', icon: 'fa-utensils' },
    { id: 'forks', name: 'Forks', icon: 'fa-utensil-fork' },
    { id: 'dinner', name: 'Dinner Sets', icon: 'fa-plate-wheat' },
    { id: 'premium', name: 'Premium', icon: 'fa-crown' }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              Our Products
            </span>
          </h1>
          <p className="text-2xl text-white/80">Discover our premium cutlery collection</p>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative px-6 py-3 rounded-lg overflow-hidden group transition-all duration-300 ${
                  selectedCategory === category.id ? 'scale-110' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  selectedCategory === category.id 
                    ? 'from-yellow-400 to-pink-500' 
                    : 'from-purple-500 to-pink-500 opacity-50'
                }`}></div>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative z-10 text-white font-semibold flex items-center gap-2">
                  <i className={`fas ${category.icon}`}></i>
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="transform transition-all duration-500 hover:scale-105"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <GradientBox>
              <div className="p-12">
                <i className="fas fa-box-open text-6xl text-white/50 mb-4"></i>
                <h3 className="text-2xl font-bold text-white mb-2">No Products Found</h3>
                <p className="text-white/70">Try selecting a different category</p>
              </div>
            </GradientBox>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}