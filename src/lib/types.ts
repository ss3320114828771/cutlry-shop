export interface Product {
  id: number
  name: string
  price: number
  description?: string
  category: string
  image: string
  inStock?: boolean
  rating?: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface User {
  id: number
  name: string
  email: string
  phone?: string
  address?: string
}

export interface Order {
  id: string
  userId: number
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  createdAt: Date
}