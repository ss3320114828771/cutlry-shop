'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'Premium Kitchen Knife Set', price: 2999, quantity: 1, image: '/n1.jpeg' },
    { id: 2, name: 'Stainless Steel Spoons', price: 999, quantity: 2, image: '/n3.jpeg' },
  ])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = 200
  const total = subtotal + shipping

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 animate-gradient"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              Shopping Cart
            </span>
          </h1>
          <p className="text-2xl text-white/80">{cartItems.length} items in your cart</p>
        </div>

        {cartItems.length === 0 ? (
          // Empty Cart
          <div className="max-w-2xl mx-auto text-center">
            <GradientBox>
              <div className="p-16">
                <i className="fas fa-shopping-cart text-8xl text-white/30 mb-6"></i>
                <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
                <p className="text-white/70 mb-8">Looks like you haven't added anything to your cart yet</p>
                <Link
                  href="/products"
                  className="relative inline-block px-8 py-4 overflow-hidden rounded-lg group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                  <span className="relative z-10 text-white font-bold text-lg flex items-center gap-2">
                    <i className="fas fa-shopping-bag"></i>
                    Continue Shopping
                  </span>
                </Link>
              </div>
            </GradientBox>
          </div>
        ) : (
          // Cart with Items
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <GradientBox key={item.id}>
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      {/* Product Image */}
                      <div className="relative w-full sm:w-32 h-32 rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 128px"
                          className="object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                              Rs. {item.price}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="relative w-10 h-10 rounded-lg overflow-hidden group/btn"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-pink-500"></div>
                              <i className="fas fa-minus relative z-10 text-white"></i>
                            </button>
                            
                            <span className="text-xl font-bold text-white w-12 text-center">
                              {item.quantity}
                            </span>
                            
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="relative w-10 h-10 rounded-lg overflow-hidden group/btn"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-500"></div>
                              <i className="fas fa-plus relative z-10 text-white"></i>
                            </button>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="relative w-10 h-10 rounded-lg overflow-hidden group/btn ml-2"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500"></div>
                              <i className="fas fa-trash relative z-10 text-white"></i>
                            </button>
                          </div>
                        </div>

                        {/* Item Total */}
                        <div className="mt-4 text-right">
                          <p className="text-white/70">Item Total:</p>
                          <p className="text-2xl font-bold text-yellow-400">
                            Rs. {item.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </GradientBox>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <GradientBox>
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-white/80">
                      <span>Subtotal</span>
                      <span>Rs. {subtotal}</span>
                    </div>
                    <div className="flex justify-between text-white/80">
                      <span>Shipping</span>
                      <span>Rs. {shipping}</span>
                    </div>
                    <div className="border-t border-white/20 pt-4">
                      <div className="flex justify-between text-white font-bold text-xl">
                        <span>Total</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                          Rs. {total}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button className="relative w-full py-4 overflow-hidden rounded-lg group">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10 text-white font-bold text-lg flex items-center justify-center gap-2">
                      <i className="fas fa-lock"></i>
                      Proceed to Checkout
                    </span>
                  </button>

                  {/* Continue Shopping Link */}
                  <Link
                    href="/products"
                    className="block text-center mt-4 text-white/60 hover:text-white transition-colors"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Continue Shopping
                  </Link>
                </div>
              </GradientBox>

              {/* Payment Methods */}
              <div className="mt-6">
                <GradientBox>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">We Accept</h3>
                    <div className="flex justify-center gap-4">
                      <i className="fab fa-cc-visa text-3xl text-white/60 hover:text-white transition-colors"></i>
                      <i className="fab fa-cc-mastercard text-3xl text-white/60 hover:text-white transition-colors"></i>
                      <i className="fab fa-cc-amex text-3xl text-white/60 hover:text-white transition-colors"></i>
                      <i className="fab fa-cc-paypal text-3xl text-white/60 hover:text-white transition-colors"></i>
                    </div>
                  </div>
                </GradientBox>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}