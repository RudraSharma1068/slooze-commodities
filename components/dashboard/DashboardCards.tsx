'use client'
import { CubeIcon, ExclamationTriangleIcon, TagIcon, CurrencyRupeeIcon } from '@heroicons/react/24/outline'
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/20/solid'
import { useProducts } from '@/context/ProductsContext'

export default function DashboardCards() {
  const { products } = useProducts()

  const totalProducts = products.length
  const lowStock = products.filter(p => p.status === 'LOW_STOCK' || p.status === 'OUT_OF_STOCK').length
  const categories = new Set(products.map(p => p.category)).size
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

  const cards = [
    {
      title: 'Total Products',
      value: totalProducts.toString(),
      change: '+2 this week',
      up: true,
      icon: CubeIcon,
      color: 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400',
      ring: 'ring-1 ring-blue-100 dark:ring-blue-900',
    },
    {
      title: 'Low / Out of Stock',
      value: lowStock.toString(),
      change: 'Needs attention',
      up: false,
      icon: ExclamationTriangleIcon,
      color: 'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400',
      ring: 'ring-1 ring-red-100 dark:ring-red-900',
    },
    {
      title: 'Categories',
      value: categories.toString(),
      change: 'Active categories',
      up: true,
      icon: TagIcon,
      color: 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400',
      ring: 'ring-1 ring-purple-100 dark:ring-purple-900',
    },
    {
      title: 'Inventory Value',
      value: `₹${(totalValue / 1000).toFixed(1)}K`,
      change: '+12% vs last month',
      up: true,
      icon: CurrencyRupeeIcon,
      color: 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400',
      ring: 'ring-1 ring-green-100 dark:ring-green-900',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card) => (
        <div key={card.title}
          className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{card.title}</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1.5">{card.value}</p>
            </div>
            <div className={`p-2.5 rounded-xl ${card.color} ${card.ring}`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1">
            {card.up
              ? <ArrowUpIcon className="w-3.5 h-3.5 text-green-500" />
              : <ArrowDownIcon className="w-3.5 h-3.5 text-red-500" />
            }
            <span className={`text-xs font-medium ${card.up ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {card.change}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}