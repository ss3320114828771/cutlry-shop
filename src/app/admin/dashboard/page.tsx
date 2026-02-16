'use client'

import { useState } from 'react'
import Link from 'next/link'
import GradientBox from '@/components/GradientBox'

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { icon: 'fa-box', label: 'Total Products', value: '156', color: 'from-yellow-400 to-orange-500' },
    { icon: 'fa-shopping-cart', label: 'Total Orders', value: '2,345', color: 'from-green-400 to-teal-500' },
    { icon: 'fa-users', label: 'Total Customers', value: '1,289', color: 'from-blue-400 to-indigo-500' },
    { icon: 'fa-dollar-sign', label: 'Revenue', value: 'Rs. 567K', color: 'from-purple-400 to-pink-500' }
  ]

  const recentOrders = [
    { id: '#ORD001', customer: 'Ali Khan', amount: 'Rs. 2,999', status: 'Delivered', date: '2024-01-15' },
    { id: '#ORD002', customer: 'Sara Ahmed', amount: 'Rs. 4,999', status: 'Processing', date: '2024-01-14' },
    { id: '#ORD003', customer: 'Bilal Shah', amount: 'Rs. 1,499', status: 'Shipped', date: '2024-01-14' },
    { id: '#ORD004', customer: 'Fatima Ali', amount: 'Rs. 3,999', status: 'Pending', date: '2024-01-13' }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 animate-gradient"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 md:mb-0">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
              Admin Dashboard
            </span>
          </h1>
          
          <Link
            href="/"
            className="relative px-6 py-3 overflow-hidden rounded-lg group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700"></div>
            <span className="relative z-10 text-white flex items-center gap-2">
              <i className="fas fa-home"></i>
              View Website
            </span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <GradientBox key={index}>
              <div className="p-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mb-4`}>
                  <i className={`fas ${stat.icon} text-white text-xl`}></i>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-white/60">{stat.label}</p>
              </div>
            </GradientBox>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            {['overview', 'products', 'orders', 'customers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 ${
                  activeTab === tab ? 'scale-105' : ''
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${
                  activeTab === tab 
                    ? 'from-yellow-400 to-pink-500' 
                    : 'from-gray-700 to-gray-800'
                }`}></div>
                <span className="relative z-10 text-white font-semibold capitalize">
                  {tab}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <GradientBox>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  Recent Orders
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/20">
                        <th className="text-left py-3 text-white/70">Order ID</th>
                        <th className="text-left py-3 text-white/70">Customer</th>
                        <th className="text-left py-3 text-white/70">Amount</th>
                        <th className="text-left py-3 text-white/70">Status</th>
                        <th className="text-left py-3 text-white/70">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-white/10">
                          <td className="py-3 text-white">{order.id}</td>
                          <td className="py-3 text-white">{order.customer}</td>
                          <td className="py-3 text-yellow-400">{order.amount}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs ${
                              order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                              order.status === 'Processing' ? 'bg-blue-500/20 text-blue-400' :
                              order.status === 'Shipped' ? 'bg-purple-500/20 text-purple-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3 text-white/70">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </GradientBox>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <GradientBox>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 text-white">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full relative px-4 py-3 overflow-hidden rounded-lg group">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-500"></div>
                    <span className="relative z-10 text-white flex items-center gap-2">
                      <i className="fas fa-plus"></i>
                      Add New Product
                    </span>
                  </button>
                  <button className="w-full relative px-4 py-3 overflow-hidden rounded-lg group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                    <span className="relative z-10 text-white flex items-center gap-2">
                      <i className="fas fa-truck"></i>
                      Update Orders
                    </span>
                  </button>
                  <button className="w-full relative px-4 py-3 overflow-hidden rounded-lg group">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500"></div>
                    <span className="relative z-10 text-white flex items-center gap-2">
                      <i className="fas fa-chart-line"></i>
                      View Reports
                    </span>
                  </button>
                </div>
              </div>
            </GradientBox>

            {/* Admin Info */}
            <GradientBox>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 text-white">Admin Info</h3>
                <div className="space-y-3">
                  <p className="flex items-center gap-3 text-white/80">
                    <i className="fas fa-user-circle text-yellow-400"></i>
                    Hafiz Sajid Syed
                  </p>
                  <p className="flex items-center gap-3 text-white/80">
                    <i className="fas fa-envelope text-pink-400"></i>
                    admin@cutlery.com
                  </p>
                  <p className="flex items-center gap-3 text-white/80">
                    <i className="fas fa-clock text-blue-400"></i>
                    Last login: 2 hours ago
                  </p>
                </div>
              </div>
            </GradientBox>
          </div>
        </div>
      </div>
    </div>
  )
}