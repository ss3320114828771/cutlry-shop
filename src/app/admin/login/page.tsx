'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

export default function AdminLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simple admin authentication (for demo purposes)
    if (formData.username === 'admin' && formData.password === 'admin123') {
      router.push('/admin/dashboard')
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 animate-gradient"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
                Admin Login
              </span>
            </h1>
            <p className="text-white/80">Access the admin dashboard</p>
          </div>

          <GradientBox>
            <form onSubmit={handleSubmit} className="p-8">
              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center">
                  {error}
                </div>
              )}

              <div className="space-y-6">
                {/* Username Input */}
                <div>
                  <label className="block text-white/80 mb-2">Username</label>
                  <div className="relative group">
                    <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400"></i>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 transition-colors"
                      placeholder="Enter username"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div>
                  <label className="block text-white/80 mb-2">Password</label>
                  <div className="relative group">
                    <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"></i>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-pink-400 transition-colors"
                      placeholder="Enter password"
                      required
                    />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 accent-pink-500" />
                    <span className="text-white/70">Remember me</span>
                  </label>
                  <Link href="#" className="text-pink-400 hover:text-pink-300 transition-colors">
                    Forgot password?
                  </Link>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="relative w-full py-4 overflow-hidden rounded-lg group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white font-bold text-lg flex items-center justify-center gap-2">
                    <i className="fas fa-sign-in-alt"></i>
                    Login to Dashboard
                  </span>
                </button>

                {/* Demo Credentials */}
                <div className="mt-6 p-4 bg-white/5 rounded-lg">
                  <p className="text-white/60 text-sm text-center">
                    Demo Credentials:<br />
                    Username: admin<br />
                    Password: admin123
                  </p>
                </div>
              </div>
            </form>
          </GradientBox>

          {/* Back to Home */}
          <div className="text-center mt-8">
            <Link
              href="/"
              className="text-white/60 hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}