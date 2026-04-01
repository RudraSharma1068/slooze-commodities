'use client'
import ProtectedRoute from '@/components/ui/ProtectedRoute'
import AppShell from '@/components/layout/AppShell'
import DashboardCards from '@/components/dashboard/DashboardCards'
import RecentActivity from '@/components/dashboard/RecentActivity'
import { useProducts } from '@/context/ProductsContext'

function DashboardContent() {
  const { products } = useProducts()

  const lowStockProducts = products.filter(
    p => p.status === 'LOW_STOCK' || p.status === 'OUT_OF_STOCK'
  )

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">

        {/* Page header */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Overview</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Here&apos;s what&apos;s happening with your inventory today.
          </p>
        </div>

        {/* Stats cards */}
        <DashboardCards />

        {/* Bottom section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Recent activity */}
          <div className="lg:col-span-1">
            <RecentActivity />
          </div>

          {/* Low stock alerts */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
                Low Stock Alerts
              </h3>
              {lowStockProducts.length === 0 ? (
                <p className="text-sm text-gray-400 dark:text-gray-500">All products are well stocked 🎉</p>
              ) : (
                <div className="space-y-3">
                  {lowStockProducts.map(p => (
                    <div key={p.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{p.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{p.category} · {p.supplier}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {p.stock} {p.unit}
                        </p>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full
                          ${p.status === 'OUT_OF_STOCK'
                            ? 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400'
                            : 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                          }`}>
                          {p.status === 'OUT_OF_STOCK' ? 'Out of Stock' : 'Low Stock'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </AppShell>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['MANAGER']}>
      <DashboardContent />
    </ProtectedRoute>
  )
}