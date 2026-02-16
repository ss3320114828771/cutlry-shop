'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

interface Particle {
  left: string
  top: string
  delay: string
}

interface FormData {
  name: string
  email: string
  phone: string
  message: string
}

export default function ContactPage() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  useEffect(() => {
    setMounted(true)
    const newParticles = [...Array(30)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`
    }))
    setParticles(newParticles)
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 animate-gradient"></div>
      
      {/* Floating Particles */}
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
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              Contact Us
            </span>
          </h1>
          <p className="text-2xl text-white/80">Get in touch with us</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <GradientBox>
            <form onSubmit={handleSubmit} className="p-8">
              <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Send Message
              </h2>

              <div className="space-y-6">
                {/* Name Input */}
                <div>
                  <label className="block text-white/80 mb-2">Your Name</label>
                  <div className="relative group">
                    <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400"></i>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-white/80 mb-2">Email Address</label>
                  <div className="relative group">
                    <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"></i>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-pink-400 transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div>
                  <label className="block text-white/80 mb-2">Phone Number</label>
                  <div className="relative group">
                    <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-purple-400"></i>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-400 transition-colors"
                      placeholder="0308 4591993"
                      required
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-white/80 mb-2">Your Message</label>
                  <div className="relative group">
                    <i className="fas fa-comment absolute left-4 top-4 text-blue-400"></i>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-colors"
                      placeholder="Write your message here..."
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="relative w-full py-4 overflow-hidden rounded-lg group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white font-bold text-lg flex items-center justify-center gap-2">
                    Send Message
                    <i className="fas fa-paper-plane group-hover:translate-x-2 transition-transform"></i>
                  </span>
                </button>
              </div>
            </form>
          </GradientBox>

          {/* Contact Info */}
          <div className="space-y-6">
            <GradientBox>
              <div className="p-8">
                <h2 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4 group">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                      <i className="fas fa-phone absolute inset-0 flex items-center justify-center text-white"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Phone</h3>
                      <p className="text-white/70">0308 4591993</p>
                      <p className="text-white/50 text-sm">24/7 Available</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 group">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500"></div>
                      <i className="fas fa-envelope absolute inset-0 flex items-center justify-center text-white"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                      <p className="text-white/70 break-all">sajidsyedhafizsajidsyed@gmail.com</p>
                      <p className="text-white/50 text-sm">Reply within 24 hours</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4 group">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-teal-500"></div>
                      <i className="fas fa-map-marker-alt absolute inset-0 flex items-center justify-center text-white"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Address</h3>
                      <p className="text-white/70">Village Adlana, Teh Bhawana</p>
                      <p className="text-white/70">Dist Chiniot, Pakistan</p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4 group">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                      <i className="fas fa-clock absolute inset-0 flex items-center justify-center text-white"></i>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">Business Hours</h3>
                      <p className="text-white/70">Monday - Saturday: 9:00 AM - 8:00 PM</p>
                      <p className="text-white/70">Sunday: 10:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </GradientBox>

            {/* Map Placeholder */}
            <GradientBox>
              <div className="p-8">
                <h3 className="text-xl font-semibold mb-4 text-white">Find Us Here</h3>
                <div className="relative h-64 rounded-lg overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <i className="fas fa-map-marked-alt text-6xl text-white/30"></i>
                  <p className="absolute bottom-4 left-4 text-white/50 text-sm">Village Adlana, Teh Bhawana, Dist Chiniot</p>
                </div>
              </div>
            </GradientBox>
          </div>
        </div>
      </div>
    </div>
  )
}