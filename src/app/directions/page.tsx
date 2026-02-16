'use client'

import { useState } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

interface DirectionStep {
  from: string
  steps: string[]
  duration: string
  distance: string
  icon: string
}

interface Landmark {
  name: string
  description: string
  icon: string
  distance: string
}

export default function DirectionsPage() {
  const [activeRoute, setActiveRoute] = useState('faisalabad')
  const [showMap, setShowMap] = useState(false)

  const routes: DirectionStep[] = [
    {
      from: 'From Faisalabad',
      icon: 'fa-city',
      duration: '1 hour 30 minutes',
      distance: '65 km',
      steps: [
        'Start from Faisalabad Clock Tower',
        'Take Jhang Road (N5) towards Jhang',
        'Continue for approximately 45 km',
        'Take exit toward Bhawana',
        'Drive for 15 km on Bhawana Road',
        'Turn left at Adlana village sign',
        'Shop is on the main road, right side'
      ]
    },
    {
      from: 'From Jhang',
      icon: 'fa-road',
      duration: '45 minutes',
      distance: '35 km',
      steps: [
        'Start from Jhang City Center',
        'Take Faisalabad Road towards Faisalabad',
        'After 15 km, take right turn to Bhawana',
        'Drive for 18 km on Bhawana Road',
        'Enter Adlana village',
        'Shop is on main road, left side'
      ]
    },
    {
      from: 'From Chiniot',
      icon: 'fa-mosque',
      duration: '1 hour 15 minutes',
      distance: '55 km',
      steps: [
        'Start from Chiniot Bridge',
        'Take Sargodha Road for 10 km',
        'Turn right onto Bhawana Road',
        'Continue for 40 km',
        'Pass through Bhawana city',
        'Drive 5 km towards Adlana',
        'Shop on right side before village center'
      ]
    },
    {
      from: 'From Sargodha',
      icon: 'fa-tree',
      duration: '1 hour 45 minutes',
      distance: '80 km',
      steps: [
        'Start from Sargodha City',
        'Take Chiniot Road for 35 km',
        'Enter Chiniot city limits',
        'Turn left onto Bhawana Road',
        'Continue for 40 km',
        'Pass Bhawana, drive 5 km to Adlana',
        'Shop on left side in Adlana'
      ]
    }
  ]

  const landmarks: Landmark[] = [
    {
      name: 'Adlana Village Chowk',
      description: 'Main intersection in the village center',
      icon: 'fa-signs-post',
      distance: '200 meters'
    },
    {
      name: 'Government School Adlana',
      description: 'Landmark school building',
      icon: 'fa-school',
      distance: '300 meters'
    },
    {
      name: 'Adlana Mosque',
      description: 'Central mosque of the village',
      icon: 'fa-mosque',
      distance: '150 meters'
    },
    {
      name: 'Bhawana Bypass',
      description: 'Main bypass road junction',
      icon: 'fa-road-circle-check',
      distance: '5 km'
    },
    {
      name: 'Chenab Bridge',
      description: 'Bridge over River Chenab',
      icon: 'fa-bridge',
      distance: '12 km'
    }
  ]

  const transportation = [
    {
      mode: 'Car',
      icon: 'fa-car',
      available: true,
      details: 'Most convenient, parking available at shop',
      tips: 'Use Google Maps for real-time navigation'
    },
    {
      mode: 'Bus',
      icon: 'fa-bus',
      available: true,
      details: 'Regular service from Faisalabad & Jhang',
      tips: 'Get off at Bhawana bus stand, then local transport'
    },
    {
      mode: 'Taxi/Rickshaw',
      icon: 'fa-taxi',
      available: true,
      details: 'Available from all nearby cities',
      tips: 'Negotiate fare before starting journey'
    },
    {
      mode: 'Motorcycle',
      icon: 'fa-motorcycle',
      available: true,
      details: 'Easy through village roads',
      tips: 'Follow main road through Bhawana'
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 animate-gradient"></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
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
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              Directions
            </span>
          </h1>
          <p className="text-2xl text-white/80 max-w-3xl mx-auto">
            Find your way to Hafiz Sajid Syed Cutlery Shop
          </p>
        </div>

        {/* Address Card */}
        <div className="max-w-3xl mx-auto mb-12">
          <GradientBox>
            <div className="p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-map-pin text-white text-3xl"></i>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Shop Location</h2>
              <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 font-semibold mb-2">
                Village Adlana
              </p>
              <p className="text-xl text-white/80 mb-2">Tehsil Bhawana</p>
              <p className="text-xl text-white/80 mb-6">District Chiniot, Punjab, Pakistan</p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 text-white/70">
                  <i className="fas fa-phone text-yellow-400"></i>
                  <span>0308 4591993</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <i className="fas fa-clock text-pink-400"></i>
                  <span>Open 9 AM - 8 PM</span>
                </div>
              </div>
            </div>
          </GradientBox>
        </div>

        {/* Map Toggle */}
        <div className="text-center mb-12">
          <button
            onClick={() => setShowMap(!showMap)}
            className="relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden rounded-lg group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <i className={`fas fa-${showMap ? 'list' : 'map'} relative z-10 text-white`}></i>
            <span className="relative z-10 text-white font-semibold">
              {showMap ? 'Show Directions' : 'Show Map View'}
            </span>
          </button>
        </div>

        {/* Map View */}
        {showMap && (
          <div className="mb-16">
            <GradientBox>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Location Map
                </h2>
                <div className="relative h-96 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                  {/* Map Placeholder with Interactive Elements */}
                  <div className="absolute inset-0">
                    {/* Grid Pattern */}
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                      backgroundSize: '50px 50px'
                    }}></div>
                    
                    {/* Shop Marker */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group">
                      <div className="relative">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-pulse"></div>
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                          <div className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm">
                            <p className="font-bold">Hafiz Sajid Cutlery</p>
                            <p className="text-white/70">Village Adlana</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* City Markers */}
                    <div className="absolute top-1/4 left-1/4">
                      <div className="relative">
                        <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                        <span className="absolute top-0 left-6 text-white/50 text-xs whitespace-nowrap">Faisalabad</span>
                      </div>
                    </div>
                    <div className="absolute top-1/3 right-1/4">
                      <div className="relative">
                        <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                        <span className="absolute top-0 right-6 text-white/50 text-xs whitespace-nowrap">Jhang</span>
                      </div>
                    </div>
                    <div className="absolute bottom-1/3 left-1/3">
                      <div className="relative">
                        <div className="w-4 h-4 bg-purple-400 rounded-full"></div>
                        <span className="absolute bottom-0 left-6 text-white/50 text-xs whitespace-nowrap">Chiniot</span>
                      </div>
                    </div>

                    {/* Roads */}
                    <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
                      <line x1="25%" y1="25%" x2="50%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                      <line x1="75%" y1="33%" x2="50%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                      <line x1="33%" y1="66%" x2="50%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                    </svg>
                  </div>

                  {/* Map Controls */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                      <i className="fas fa-plus text-white"></i>
                    </button>
                    <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                      <i className="fas fa-minus text-white"></i>
                    </button>
                  </div>

                  {/* Map Attribution */}
                  <div className="absolute bottom-4 left-4 text-white/40 text-xs">
                    <i className="fas fa-info-circle mr-1"></i>
                    Interactive map representation
                  </div>
                </div>
              </div>
            </GradientBox>
          </div>
        )}

        {/* Route Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
            Select Your Starting Point
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {routes.map((route) => (
              <button
                key={route.from}
                onClick={() => setActiveRoute(route.from.split(' ')[1].toLowerCase())}
                className={`relative overflow-hidden rounded-lg transition-all duration-300 ${
                  activeRoute === route.from.split(' ')[1].toLowerCase() ? 'scale-105' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  activeRoute === route.from.split(' ')[1].toLowerCase()
                    ? 'from-yellow-400 to-pink-500'
                    : 'from-gray-700 to-gray-800'
                }`}></div>
                <div className="relative z-10 p-6">
                  <i className={`fas ${route.icon} text-3xl mb-3 text-white`}></i>
                  <h3 className="text-lg font-bold text-white mb-1">{route.from}</h3>
                  <p className="text-white/70 text-sm">{route.duration}</p>
                  <p className="text-white/50 text-xs">{route.distance}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Directions Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Route Steps */}
          <div className="lg:col-span-2">
            <GradientBox>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Step by Step Directions
                </h2>
                
                <div className="space-y-6">
                  {routes
                    .filter(r => r.from.split(' ')[1].toLowerCase() === activeRoute)
                    .map((route, routeIndex) => (
                      <div key={routeIndex}>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center">
                            <i className={`fas ${route.icon} text-white text-xl`}></i>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-white">{route.from}</h3>
                            <p className="text-white/60">{route.duration} • {route.distance}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          {route.steps.map((step, index) => (
                            <div key={index} className="flex items-start gap-4 group">
                              <div className="relative">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                                  {index + 1}
                                </div>
                                {index < route.steps.length - 1 && (
                                  <div className="absolute top-8 left-1/2 w-0.5 h-12 bg-gradient-to-b from-yellow-400 to-pink-500 transform -translate-x-1/2"></div>
                                )}
                              </div>
                              <p className="flex-1 text-white/70 group-hover:text-white transition-colors pt-1">
                                {step}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </GradientBox>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Transportation Options */}
            <GradientBox>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                  <i className="fas fa-bus text-yellow-400"></i>
                  Transportation
                </h3>
                <div className="space-y-4">
                  {transportation.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <i className={`fas ${item.icon} text-white text-sm`}></i>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{item.mode}</h4>
                        <p className="text-white/60 text-sm">{item.details}</p>
                        <p className="text-yellow-400/70 text-xs mt-1">
                          <i className="fas fa-lightbulb mr-1"></i>
                          {item.tips}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GradientBox>

            {/* Nearby Landmarks */}
            <GradientBox>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                  <i className="fas fa-landmark text-pink-400"></i>
                  Nearby Landmarks
                </h3>
                <div className="space-y-3">
                  {landmarks.map((landmark, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                        <i className={`fas ${landmark.icon} text-white text-sm`}></i>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-sm">{landmark.name}</h4>
                        <p className="text-white/50 text-xs">{landmark.description}</p>
                        <p className="text-yellow-400 text-xs mt-1">
                          <i className="fas fa-location-dot mr-1"></i>
                          {landmark.distance} from shop
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GradientBox>

            {/* Quick Info */}
            <GradientBox>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 text-white flex items-center gap-2">
                  <i className="fas fa-circle-info text-blue-400"></i>
                  Quick Tips
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-white/70">
                    <i className="fas fa-check-circle text-green-400 mt-1"></i>
                    <span className="text-sm">Best time to visit: 10 AM - 6 PM</span>
                  </li>
                  <li className="flex items-start gap-3 text-white/70">
                    <i className="fas fa-check-circle text-green-400 mt-1"></i>
                    <span className="text-sm">Parking available at shop</span>
                  </li>
                  <li className="flex items-start gap-3 text-white/70">
                    <i className="fas fa-check-circle text-green-400 mt-1"></i>
                    <span className="text-sm">Friday hours: 2 PM - 8 PM</span>
                  </li>
                  <li className="flex items-start gap-3 text-white/70">
                    <i className="fas fa-check-circle text-green-400 mt-1"></i>
                    <span className="text-sm">Call ahead for bulk purchases</span>
                  </li>
                </ul>
              </div>
            </GradientBox>
          </div>
        </div>

        {/* GPS Coordinates */}
        <div className="text-center">
          <GradientBox>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-white mb-3">GPS Coordinates</h3>
              <div className="flex flex-wrap justify-center gap-6">
                <div>
                  <p className="text-white/50 text-sm">Latitude</p>
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    31.5833° N
                  </p>
                </div>
                <div>
                  <p className="text-white/50 text-sm">Longitude</p>
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    72.9167° E
                  </p>
                </div>
              </div>
              <p className="text-white/40 text-sm mt-4">
                <i className="fas fa-mobile-alt mr-1"></i>
                Open in Google Maps or Apple Maps
              </p>
            </div>
          </GradientBox>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}