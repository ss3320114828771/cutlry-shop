'use client'

import { useState } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

interface FAQItem {
  question: string
  answer: string
  category: string
}

interface InfoSection {
  title: string
  icon: string
  content: string[]
  color: string
}

export default function InfoPage() {
  const [activeTab, setActiveTab] = useState('about')
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const infoSections: InfoSection[] = [
    {
      title: 'Our Story',
      icon: 'fa-history',
      color: 'from-yellow-400 to-orange-500',
      content: [
        'Founded in 1990 by Hafiz Syed Sajid Hussain, Hafiz Sajid Syed Cutlery has been serving quality cutlery for over three decades.',
        'What started as a small workshop in Village Adlana has grown into a trusted name in premium cutlery, serving customers across Pakistan.',
        'We combine traditional craftsmanship with modern technology to create products that last a lifetime.'
      ]
    },
    {
      title: 'Our Mission',
      icon: 'fa-bullseye',
      color: 'from-green-400 to-teal-500',
      content: [
        'To provide exceptional quality cutlery that combines traditional craftsmanship with modern design.',
        'To ensure customer satisfaction through premium products and excellent service.',
        'To maintain the highest standards of quality in every product we create.'
      ]
    },
    {
      title: 'Our Vision',
      icon: 'fa-eye',
      color: 'from-blue-400 to-indigo-500',
      content: [
        'To become Pakistan\'s most trusted name in premium cutlery.',
        'To expand our reach globally while maintaining our commitment to quality.',
        'To innovate and bring modern designs while preserving traditional craftsmanship.'
      ]
    },
    {
      title: 'Our Values',
      icon: 'fa-heart',
      color: 'from-pink-400 to-rose-500',
      content: [
        'Quality: We never compromise on the quality of our products.',
        'Integrity: We conduct business with honesty and transparency.',
        'Customer First: Our customers are at the heart of everything we do.',
        'Innovation: We continuously improve and innovate our products.'
      ]
    }
  ]

  const faqs: FAQItem[] = [
    {
      question: 'What payment methods do you accept?',
      category: 'payment',
      answer: 'We accept various payment methods including Cash on Delivery, Bank Transfer, JazzCash, and EasyPaisa. For online orders, we also accept credit/debit cards.'
    },
    {
      question: 'How long does delivery take?',
      category: 'shipping',
      answer: 'Delivery typically takes 3-5 business days within major cities, and 5-7 business days for other areas. We offer express delivery options at additional cost.'
    },
    {
      question: 'What is your return policy?',
      category: 'returns',
      answer: 'We offer a 7-day return policy on all products. Items must be unused and in original packaging. Return shipping costs are borne by the customer unless the product is defective.'
    },
    {
      question: 'Do you offer warranty on products?',
      category: 'warranty',
      answer: 'Yes, all our products come with a minimum 1-year warranty against manufacturing defects. Premium products have extended warranty up to 5 years.'
    },
    {
      question: 'How should I care for my cutlery?',
      category: 'care',
      answer: 'Hand wash recommended with mild soap and dry immediately. Avoid abrasive cleaners and prolonged soaking. Store in a dry place to maintain shine.'
    },
    {
      question: 'Do you offer wholesale prices?',
      category: 'wholesale',
      answer: 'Yes, we offer special wholesale prices for bulk orders. Please contact our sales team at 0308 4591993 for wholesale inquiries.'
    },
    {
      question: 'Can I customize cutlery sets?',
      category: 'custom',
      answer: 'Yes, we offer customization services for bulk orders including engraving and custom designs. Minimum order quantity applies.'
    },
    {
      question: 'What areas do you deliver to?',
      category: 'delivery',
      answer: 'We deliver across Pakistan. Our products reach all major cities and most smaller towns through our reliable courier partners.'
    }
  ]

  const categories = [...new Set(faqs.map(faq => faq.category))]
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const filteredFAQs = selectedCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory)

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 animate-gradient"></div>
      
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
              Information Center
            </span>
          </h1>
          <p className="text-2xl text-white/80 max-w-3xl mx-auto">
            Everything you need to know about Hafiz Sajid Syed Cutlery
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-white/10 backdrop-blur-sm rounded-2xl">
            {['about', 'faq', 'shipping', 'terms'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-4 rounded-xl font-semibold capitalize transition-all duration-300 ${
                  activeTab === tab 
                    ? 'text-white' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-xl"></div>
                )}
                <span className="relative z-10">
                  {tab === 'faq' ? 'FAQ' : tab}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* About Tab Content */}
        {activeTab === 'about' && (
          <div className="space-y-12">
            {/* Owner Info Card */}
            <GradientBox>
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Owner Avatar */}
                  <div className="relative w-48 h-48 rounded-full overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-pulse"></div>
                    <div className="absolute inset-2 bg-gradient-to-br from-purple-900 to-pink-900 rounded-full overflow-hidden flex items-center justify-center">
                      <i className="fas fa-user-tie text-7xl text-white/50"></i>
                    </div>
                  </div>

                  {/* Owner Details */}
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                      Hafiz Syed Sajid Hussain
                    </h2>
                    <p className="text-xl text-yellow-400 mb-4">Founder & CEO</p>
                    <p className="text-white/80 mb-6">
                      With over 30 years of experience in the cutlery industry, Hafiz Syed Sajid Hussain has built a legacy of quality and trust. His vision and dedication have made Hafiz Sajid Syed Cutlery a household name in premium kitchenware.
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                      <div className="flex items-center gap-2">
                        <i className="fas fa-phone text-yellow-400"></i>
                        <span className="text-white">0308 4591993</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <i className="fas fa-envelope text-pink-400"></i>
                        <span className="text-white break-all">sajidsyedhafizsajidsyed@gmail.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GradientBox>

            {/* Info Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {infoSections.map((section, index) => (
                <GradientBox key={index}>
                  <div className="p-8">
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center mb-6`}>
                      <i className={`fas ${section.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{section.title}</h3>
                    <div className="space-y-3">
                      {section.content.map((text, idx) => (
                        <p key={idx} className="text-white/70 leading-relaxed">
                          {text}
                        </p>
                      ))}
                    </div>
                  </div>
                </GradientBox>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: 'fa-calendar', value: '30+', label: 'Years', color: 'from-yellow-400 to-orange-500' },
                { icon: 'fa-users', value: '10K+', label: 'Customers', color: 'from-green-400 to-teal-500' },
                { icon: 'fa-trophy', value: '50+', label: 'Awards', color: 'from-blue-400 to-indigo-500' },
                { icon: 'fa-smile', value: '98%', label: 'Satisfaction', color: 'from-pink-400 to-rose-500' }
              ].map((stat, index) => (
                <GradientBox key={index}>
                  <div className="p-6 text-center">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                      <i className={`fas ${stat.icon} text-white`}></i>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                </GradientBox>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Tab Content */}
        {activeTab === 'faq' && (
          <div className="max-w-4xl mx-auto">
            {/* Category Filter */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`relative px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 ${
                    selectedCategory === 'all' ? 'scale-105' : ''
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${
                    selectedCategory === 'all' 
                      ? 'from-yellow-400 to-pink-500' 
                      : 'from-gray-700 to-gray-800'
                  }`}></div>
                  <span className="relative z-10 text-white font-semibold capitalize">
                    All Questions
                  </span>
                </button>
                
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 ${
                      selectedCategory === category ? 'scale-105' : ''
                    }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${
                      selectedCategory === category 
                        ? 'from-yellow-400 to-pink-500' 
                        : 'from-gray-700 to-gray-800'
                    }`}></div>
                    <span className="relative z-10 text-white font-semibold capitalize">
                      {category}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* FAQ Items */}
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <GradientBox key={index}>
                  <div className="p-6">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <h3 className="text-xl font-semibold text-white pr-8">
                        {faq.question}
                      </h3>
                      <div className={`relative w-8 h-8 rounded-lg overflow-hidden transition-transform duration-300 ${
                        openFAQ === index ? 'rotate-180' : ''
                      }`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                        <i className="fas fa-chevron-down relative z-10 text-white flex items-center justify-center h-full"></i>
                      </div>
                    </button>
                    
                    <div className={`mt-4 transition-all duration-300 ${
                      openFAQ === index ? 'block' : 'hidden'
                    }`}>
                      <p className="text-white/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </GradientBox>
              ))}
            </div>

            {/* Still Have Questions */}
            <div className="mt-12 text-center">
              <GradientBox>
                <div className="p-8">
                  <i className="fas fa-question-circle text-5xl text-yellow-400 mb-4"></i>
                  <h3 className="text-2xl font-bold text-white mb-2">Still Have Questions?</h3>
                  <p className="text-white/70 mb-6">
                    Can't find the answer you're looking for? Please contact our support team.
                  </p>
                  <Link
                    href="/contact"
                    className="relative inline-block px-8 py-4 overflow-hidden rounded-lg group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"></div>
                    <span className="relative z-10 text-white font-semibold flex items-center gap-2">
                      <i className="fas fa-headset"></i>
                      Contact Support
                    </span>
                  </Link>
                </div>
              </GradientBox>
            </div>
          </div>
        )}

        {/* Shipping Tab Content */}
        {activeTab === 'shipping' && (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  icon: 'fa-truck',
                  title: 'Standard Delivery',
                  time: '3-5 Business Days',
                  cost: 'Rs. 150',
                  note: 'Free on orders above Rs. 2000'
                },
                {
                  icon: 'fa-rocket',
                  title: 'Express Delivery',
                  time: '1-2 Business Days',
                  cost: 'Rs. 350',
                  note: 'Available in major cities'
                },
                {
                  icon: 'fa-store',
                  title: 'Store Pickup',
                  time: 'Same Day',
                  cost: 'Free',
                  note: 'Village Adlana, Bhawana'
                },
                {
                  icon: 'fa-ship',
                  title: 'International',
                  time: '7-14 Business Days',
                  cost: 'Varies by location',
                  note: 'Contact for details'
                }
              ].map((method, index) => (
                <GradientBox key={index}>
                  <div className="p-8">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center mb-6">
                      <i className={`fas ${method.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{method.title}</h3>
                    <p className="text-yellow-400 font-semibold mb-2">{method.time}</p>
                    <p className="text-white text-xl font-bold mb-2">{method.cost}</p>
                    <p className="text-white/60 text-sm">{method.note}</p>
                  </div>
                </GradientBox>
              ))}
            </div>

            {/* Shipping Policy */}
            <GradientBox>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Shipping Policy
                </h2>
                <div className="space-y-4 text-white/70">
                  <p>• Orders are processed within 24 hours of confirmation.</p>
                  <p>• Delivery times are estimates and may vary based on location.</p>
                  <p>• Tracking information is provided via SMS once order ships.</p>
                  <p>• Delivery partners include Leopards, TCS, and M&P.</p>
                  <p>• International shipping available on request (additional charges apply).</p>
                </div>
              </div>
            </GradientBox>
          </div>
        )}

        {/* Terms Tab Content */}
        {activeTab === 'terms' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                title: 'Terms of Service',
                icon: 'fa-file-contract',
                content: [
                  'By using our website and services, you agree to these terms.',
                  'All products are subject to availability and prices may change without notice.',
                  'We reserve the right to refuse service to anyone for any reason.',
                  'Your use of any information on this website is at your own risk.'
                ]
              },
              {
                title: 'Privacy Policy',
                icon: 'fa-shield',
                content: [
                  'We collect personal information only when necessary to provide our services.',
                  'Your information is kept secure and never sold to third parties.',
                  'We use cookies to improve your browsing experience.',
                  'You may request deletion of your personal data at any time.'
                ]
              },
              {
                title: 'Return & Refund Policy',
                icon: 'fa-rotate-left',
                content: [
                  'Returns accepted within 7 days of delivery.',
                  'Items must be unused and in original packaging.',
                  'Refunds processed within 5-7 business days after inspection.',
                  'Exchange available for defective products.'
                ]
              },
              {
                title: 'Warranty Terms',
                icon: 'fa-certificate',
                content: [
                  'All products covered by manufacturer warranty.',
                  'Warranty valid against manufacturing defects only.',
                  'Normal wear and tear not covered.',
                  'Proof of purchase required for warranty claims.'
                ]
              }
            ].map((section, index) => (
              <GradientBox key={index}>
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-yellow-400 to-pink-500 flex items-center justify-center">
                      <i className={`fas ${section.icon} text-white text-xl`}></i>
                    </div>
                    <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {section.content.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/70">
                        <i className="fas fa-check-circle text-green-400 mt-1"></i>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GradientBox>
            ))}

            {/* Contact for Legal */}
            <div className="text-center">
              <p className="text-white/60">
                For legal inquiries, please contact:{' '}
                <a href="mailto:sajidsyedhafizsajidsyed@gmail.com" className="text-yellow-400 hover:underline">
                  sajidsyedhafizsajidsyed@gmail.com
                </a>
              </p>
            </div>
          </div>
        )}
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