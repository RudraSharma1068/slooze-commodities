'use client'
import { useState } from 'react'
import ProtectedRoute from '@/components/ui/ProtectedRoute'
import AppShell from '@/components/layout/AppShell'
import ProductTable from '@/components/products/ProductTable'
import ProductForm from '@/components/products/ProductForm'
import { useProducts } from '@/context/ProductsContext'
import { Product } from '@/types'
import { PlusIcon } from '@heroicons/react/24/outline'

function ProductsContent() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()
  const [showForm, setShowForm] = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)

  const handleEdit = (product: Product) => {
    setEditProduct(product)
    setShowForm(true)
  }

  const handleClose = () => {
    setShowForm(false)
    setEditProduct(null)
  }

  const handleSubmit = (data: Omit<Product, 'id' | 'lastUpdated'>) => {
    if (editProduct) updateProduct(editProduct.id, data)
    else addProduct(data)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
    }
  }

  return (
    <AppShell title="Products">
      <div className="space-y-5">

        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Products</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Manage your commodity inventory
            </p>
          </div>
          <button
            onClick={() => { setEditProduct(null); setShowForm(true) }}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl transition-colors">
            <PlusIcon className="w-4 h-4" />
            Add Product
          </button>
        </div>

        {/* Table */}
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Modal */}
        {showForm && (
          <ProductForm
            product={editProduct}
            onSubmit={handleSubmit}
            onClose={handleClose}
          />
        )}

      </div>
    </AppShell>
  )
}

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductsContent />
    </ProtectedRoute>
  )
}