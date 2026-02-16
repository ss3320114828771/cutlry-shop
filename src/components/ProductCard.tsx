'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface Product {
  id: number
  name: string
  price: number
  image: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glowing Border */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-2xl blur-xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      
      {/* Card Content */}
      <div className="relative bg-gradient-to-br from-purple-900/90 to-pink-900/90 backdrop-blur-xl rounded-xl overflow-hidden border border-white/20">
        
        {/* Image Container with 3D Effect */}
        <div className="relative h-64 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-all duration-700 ${isHovered ? 'scale-110 rotate-2' : 'scale-100'}`}
          />
          
          {/* Overlay with Shimmer Effect */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ${isHovered ? 'translate-x-full' : '-translate-x-full'}`}></div>
          
          {/* Price Tag */}
          <div className="absolute top-4 right-4 z-20">
            <div className="relative px-4 py-2 overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
              <span className="relative z-10 text-white font-bold">Rs. {product.price}</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
            {product.name}
          </h3>
          
          {/* Rating Stars */}
          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="fas fa-star text-yellow-400 text-sm"></i>
            ))}
            <span className="text-white/60 text-sm ml-2">(50 reviews)</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Link
              href={`/product/${product.id}`}
              className="flex-1 relative px-4 py-2 overflow-hidden rounded-lg group/btn"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10 text-white font-semibold text-sm">View Details</span>
            </Link>
            
            <button className="relative w-12 h-10 overflow-hidden rounded-lg group/cart">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
              <i className="fas fa-shopping-cart relative z-10 text-white"></i>
              
              {/* Pulse Effect */}
              <span className="absolute inset-0 bg-white/30 rounded-lg animate-ping"></span>
            </button>
          </div>
        </div>

        {/* Floating Badge */}
        <div className="absolute -top-2 -left-2 w-16 h-16 transform -rotate-12">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-lg"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-xs">NEW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}