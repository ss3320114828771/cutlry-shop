'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import GradientBox from '@/components/GradientBox'

interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
  image: string
  inStock: boolean
  rating: number
  reviews: number
  features: string[]
}

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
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

  // Mock product data
  const products: Product[] = [
    { 
      id: 1, 
      name: 'Premium Kitchen Knife Set', 
      price: 2999, 
      description: 'Professional-grade kitchen knife set with ergonomic handles. Includes chef knife, bread knife, utility knife, and paring knife. Made from high-carbon stainless steel for lasting sharpness.',
      category: 'knives',
      image: '/images/n1.jpeg',
      inStock: true,
      rating: 4.8,
      reviews: 128,
      features: [
        'High-carbon stainless steel blades',
        'Ergonomic non-slip handles',
        'Dishwasher safe',
        'Lifetime warranty',
        'Includes sharpening rod'
      ]
    },
    { 
      id: 2, 
      name: 'Luxury Dinner Set', 
      price: 4999, 
      description: 'Elegant 16-piece dinner set for 4 persons. Includes dinner plates, dessert plates, bowls, and mugs. Made from premium porcelain with gold accents.',
      category: 'dinner',
      image: '/images/n2.jpeg',
      inStock: true,
      rating: 4.9,
      reviews: 95,
      features: [
        'Premium porcelain material',
        'Gold-accented design',
        'Microwave safe',
        'Dishwasher safe',
        '16-piece complete set'
      ]
    },
    { 
      id: 3, 
      name: 'Stainless Steel Spoons', 
      price: 999, 
      description: 'Set of 12 premium stainless steel spoons. Perfect for daily use with mirror finish and comfortable grip.',
      category: 'spoons',
      image: '/images/n3.jpeg',
      inStock: true,
      rating: 4.7,
      reviews: 210,
      features: [
        '18/10 stainless steel',
        'Mirror polish finish',
        'Comfortable grip',
        'Set of 12 pieces',
        'Rust-resistant'
      ]
    },
    { 
      id: 4, 
      name: 'Chef\'s Special Knife', 
      price: 1999, 
      description: 'Professional chef knife with 8-inch blade. Perfect for precise cutting, slicing, and dicing.',
      category: 'knives',
      image: '/images/n4.jpeg',
      inStock: true,
      rating: 4.9,
      reviews: 67,
      features: [
        '8-inch high-carbon blade',
        'Full tang construction',
        'Pakkawood handle',
        'Includes protective sheath',
        'Hand-wash recommended'
      ]
    },
    { 
      id: 5, 
      name: 'Silverware Collection', 
      price: 3999, 
      description: 'Luxury silverware set for 6 persons. Includes dinner knives, forks, and spoons in elegant design.',
      category: 'premium',
      image: '/images/n5.jpeg',
      inStock: false,
      rating: 4.8,
      reviews: 43,
      features: [
        'Sterling silver plated',
        '24-piece complete set',
        'Elegant gift box',
        'Tarnish-resistant',
        'Hand-wash recommended'
      ]
    },
    { 
      id: 6, 
      name: 'Premium Fork Set', 
      price: 1499, 
      description: 'Set of 12 premium dinner forks with modern design. Perfect for everyday use and special occasions.',
      category: 'forks',
      image: '/images/n6.jpeg',
      inStock: true,
      rating: 4.6,
      reviews: 89,
      features: [
        '18/10 stainless steel',
        'Modern ergonomic design',
        'Set of 12 pieces',
        'Dishwasher safe',
        '5-year warranty'
      ]
    }
  ]

  useEffect(() => {
    setLoading(true)
    const id = Number(params.id)
    const foundProduct = products.find(p => p.id === id)
    
    if (foundProduct) {
      setProduct(foundProduct)
    } else {
      router.push('/products')
    }
    
    setLoading(false)
  }, [params.id, router])

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  const addToCart = () => {
    if (product) {
      alert(`${quantity} x ${product.name} added to cart!`)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
        <div className="relative z-10 text-center">
          <div className="w-20 h-20 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading product...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 animate-gradient"></div>
      
      {/* Floating Particles - Fixed */}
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

      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Breadcrumb */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-white/60">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link href={`/products?category=${product.category}`} className="hover:text-white transition-colors capitalize">
              {product.category}
            </Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <span className="text-white">{product.name}</span>
          </nav>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <GradientBox>
              <div className="p-4">
                {/* Main Image */}
                <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4 group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority
                  />
                  
                  <div className="absolute bottom-4 right-4 z-20">
                    <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors">
                      <i className="fas fa-search text-white"></i>
                    </button>
                  </div>

                  {!product.inStock && (
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-4 py-2 bg-red-500/90 backdrop-blur-sm text-white rounded-lg font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnail Images */}
                <div className="grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative h-24 rounded-lg overflow-hidden transition-all duration-300 ${
                        selectedImage === index 
                          ? 'ring-2 ring-yellow-400 scale-105' 
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={product.image}
                        alt={`${product.name} view ${index + 1}`}
                        fill
                        sizes="(max-width: 768px) 25vw, 12vw"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </GradientBox>
          </div>

          {/* Product Info */}
          <div>
            <GradientBox>
              <div className="p-8">
                <p className="text-yellow-400 font-semibold mb-2 capitalize">
                  {product.category}
                </p>

                <h1 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  {product.name}
                </h1>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <i
                        key={i}
                        className={`fas fa-star ${
                          i < Math.floor(product.rating) 
                            ? 'text-yellow-400' 
                            : 'text-gray-400'
                        }`}
                      ></i>
                    ))}
                  </div>
                  <span className="text-white/60">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    Rs. {product.price}
                  </p>
                  {product.inStock && (
                    <p className="text-green-400 text-sm mt-1">
                      <i className="fas fa-check-circle mr-1"></i>
                      In Stock
                    </p>
                  )}
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Description</h3>
                  <p className="text-white/70 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-white/70">
                        <i className="fas fa-check-circle text-green-400 mt-1"></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.inStock && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-white/80 mb-2">Quantity</label>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={decrementQuantity}
                          className="w-12 h-12 rounded-lg overflow-hidden group/btn relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-500"></div>
                          <i className="fas fa-minus relative z-10 text-white"></i>
                        </button>
                        
                        <span className="text-2xl font-bold text-white w-16 text-center">
                          {quantity}
                        </span>
                        
                        <button
                          onClick={incrementQuantity}
                          className="w-12 h-12 rounded-lg overflow-hidden group/btn relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-500"></div>
                          <i className="fas fa-plus relative z-10 text-white"></i>
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={addToCart}
                        className="flex-1 relative py-4 overflow-hidden rounded-lg group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10 text-white font-bold text-lg flex items-center justify-center gap-2">
                          <i className="fas fa-shopping-cart"></i>
                          Add to Cart
                        </span>
                      </button>

                      <button className="relative w-14 h-14 rounded-lg overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                        <i className="fas fa-heart relative z-10 text-white text-xl"></i>
                      </button>
                    </div>
                  </div>
                )}

                {!product.inStock && (
                  <button className="w-full relative py-4 overflow-hidden rounded-lg group opacity-50 cursor-not-allowed">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-500 to-gray-600"></div>
                    <span className="relative z-10 text-white font-bold text-lg">
                      Out of Stock
                    </span>
                  </button>
                )}

                <div className="mt-8 pt-8 border-t border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <i className="fas fa-truck text-yellow-400 text-xl"></i>
                      <div>
                        <p className="text-white font-semibold">Free Shipping</p>
                        <p className="text-white/50 text-sm">On orders above Rs. 2000</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <i className="fas fa-rotate-left text-pink-400 text-xl"></i>
                      <div>
                        <p className="text-white font-semibold">Easy Returns</p>
                        <p className="text-white/50 text-sm">7-day return policy</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GradientBox>
          </div>
        </div>
      </div>
    </div>
  )
}