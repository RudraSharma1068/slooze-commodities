import { Product, ActivityItem } from '@/types'

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Basmati Rice', category: 'Grains', price: 85.00, stock: 450, status: 'IN_STOCK', unit: 'kg', supplier: 'Punjab Agro', lastUpdated: '2024-01-15' },
  { id: '2', name: 'Wheat Flour', category: 'Grains', price: 42.50, stock: 18, status: 'LOW_STOCK', unit: 'kg', supplier: 'Golden Mills', lastUpdated: '2024-01-14' },
  { id: '3', name: 'Refined Sugar', category: 'Sweeteners', price: 55.00, stock: 320, status: 'IN_STOCK', unit: 'kg', supplier: 'Sweet Corp', lastUpdated: '2024-01-13' },
  { id: '4', name: 'Sunflower Oil', category: 'Oils', price: 140.00, stock: 0, status: 'OUT_OF_STOCK', unit: 'litre', supplier: 'Nature Press', lastUpdated: '2024-01-12' },
  { id: '5', name: 'Chickpeas', category: 'Pulses', price: 95.00, stock: 210, status: 'IN_STOCK', unit: 'kg', supplier: 'Farm Direct', lastUpdated: '2024-01-11' },
  { id: '6', name: 'Black Pepper', category: 'Spices', price: 620.00, stock: 12, status: 'LOW_STOCK', unit: 'kg', supplier: 'Kerala Spice', lastUpdated: '2024-01-10' },
  { id: '7', name: 'Turmeric Powder', category: 'Spices', price: 180.00, stock: 88, status: 'IN_STOCK', unit: 'kg', supplier: 'Kerala Spice', lastUpdated: '2024-01-09' },
  { id: '8', name: 'Green Lentils', category: 'Pulses', price: 110.00, stock: 5, status: 'LOW_STOCK', unit: 'kg', supplier: 'Farm Direct', lastUpdated: '2024-01-08' },
  { id: '9', name: 'Mustard Oil', category: 'Oils', price: 165.00, stock: 130, status: 'IN_STOCK', unit: 'litre', supplier: 'Nature Press', lastUpdated: '2024-01-07' },
  { id: '10', name: 'Rock Salt', category: 'Minerals', price: 25.00, stock: 500, status: 'IN_STOCK', unit: 'kg', supplier: 'Salt Lake Co.', lastUpdated: '2024-01-06' },
]

export const MOCK_ACTIVITY: ActivityItem[] = [
  { id: '1', action: 'Restocked', product: 'Basmati Rice', user: 'Alex Manager', time: '2 hours ago', type: 'restock' },
  { id: '2', action: 'Added', product: 'Rock Salt', user: 'Sam Keeper', time: '5 hours ago', type: 'add' },
  { id: '3', action: 'Edited', product: 'Sunflower Oil', user: 'Alex Manager', time: '1 day ago', type: 'edit' },
  { id: '4', action: 'Low stock alert', product: 'Black Pepper', user: 'System', time: '1 day ago', type: 'edit' },
  { id: '5', action: 'Deleted', product: 'Old Corn Stock', user: 'Alex Manager', time: '2 days ago', type: 'delete' },
]

export const MOCK_USERS = [
  { id: '1', email: 'manager@slooze.com', password: 'manager123', role: 'MANAGER' as const, name: 'Alex Manager', token: 'mock-jwt-manager-token' },
  { id: '2', email: 'keeper@slooze.com', password: 'keeper123', role: 'STORE_KEEPER' as const, name: 'Sam Keeper', token: 'mock-jwt-keeper-token' },
]

export const CATEGORIES = ['Grains', 'Pulses', 'Oils', 'Spices', 'Sweeteners', 'Minerals', 'Dairy', 'Beverages']