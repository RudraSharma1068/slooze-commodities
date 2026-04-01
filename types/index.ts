export type Role = 'MANAGER' | 'STORE_KEEPER'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  token: string
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK'
  unit: string
  supplier: string
  lastUpdated: string
}

export interface ActivityItem {
  id: string
  action: string
  product: string
  user: string
  time: string
  type: 'add' | 'edit' | 'delete' | 'restock'
}