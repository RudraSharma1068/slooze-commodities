'use client'
import { SunIcon, MoonIcon, BellIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import { useState } from 'react'

interface NavbarProps {
  title: string
  onMenuClick?: () => void
}

export default function Navbar({ title, onMenuClick }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-20">

      <div className="flex items-center gap-3">
        <button onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          <Bars3Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h1>
      </div>

      <div className="flex items-center gap-2">

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <BellIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl p-4 z-50">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Notifications</p>
              <div className="space-y-2">
                {[
                  'Black Pepper is running low (12 kg left)',
                  'Green Lentils almost out of stock',
                  'Sunflower Oil is out of stock',
                ].map((msg, i) => (
                  <div key={i} className="flex gap-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-950">
                    <span className="text-amber-500 text-sm">⚠</span>
                    <p className="text-xs text-gray-700 dark:text-gray-300">{msg}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {theme === 'dark'
            ? <SunIcon className="w-5 h-5 text-amber-500" />
            : <MoonIcon className="w-5 h-5 text-gray-600" />}
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-700 dark:text-green-300 font-bold text-sm ml-1">
          {user?.name?.[0] ?? 'U'}
        </div>

      </div>
    </header>
  )
}