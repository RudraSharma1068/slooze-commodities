'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { Product } from '@/types'
import { MOCK_PRODUCTS } from '@/utils/mockData'

interface ProductsContextType {
  products: Product[]
  addProduct: (p: Omit<Product, 'id' | 'lastUpdated'>) => void
  updateProduct: (id: string, p: Partial<Product>) => void
  deleteProduct: (id: string) => void
}

const ProductsContext = createContext<ProductsContextType | null>(null)

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)

  const addProduct = (p: Omit<Product, 'id' | 'lastUpdated'>) => {
    const newProduct: Product = {
      ...p,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split('T')[0],
    }
    setProducts(prev => [newProduct, ...prev])
  }

  const updateProduct = (id: string, p: Partial<Product>) => {
    setProducts(prev =>
      prev.map(prod =>
        prod.id === id
          ? { ...prod, ...p, lastUpdated: new Date().toISOString().split('T')[0] }
          : prod
      )
    )
  }

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(prod => prod.id !== id))
  }

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider')
  return ctx
}