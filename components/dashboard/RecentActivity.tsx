'use client'
import { MOCK_ACTIVITY } from '@/utils/mockData'
import { PlusCircleIcon, PencilIcon, TrashIcon, ArrowPathIcon } from '@heroicons/react/24/outline'

const iconMap = {
  add:     { icon: PlusCircleIcon, color: 'text-green-500 bg-green-50 dark:bg-green-950' },
  edit:    { icon: PencilIcon,     color: 'text-blue-500 bg-blue-50 dark:bg-blue-950' },
  delete:  { icon: TrashIcon,      color: 'text-red-500 bg-red-50 dark:bg-red-950' },
  restock: { icon: ArrowPathIcon,  color: 'text-purple-500 bg-purple-50 dark:bg-purple-950' },
}

export default function RecentActivity() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
      <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {MOCK_ACTIVITY.map((item) => {
          const { icon: Icon, color } = iconMap[item.type]
          return (
            <div key={item.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 dark:text-gray-200 font-medium truncate">
                  <span className="text-gray-500 dark:text-gray-400 font-normal">{item.action} </span>
                  {item.product}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{item.user} · {item.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}