'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200"
    >
      <span className="sr-only">Enable dark mode</span>
      <span
        className={`${
          theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
        } inline-block h-4 w-4 transform rounded-full bg-white transition`}
      />
      <span className="absolute left-1 top-1 text-sm text-gray-500">
        <Sun className="h-4 w-4" />
      </span>
      <span className="absolute right-1 top-1 text-sm text-gray-500">
        <Moon className="h-4 w-4" />
      </span>
    </button>
  )
}
