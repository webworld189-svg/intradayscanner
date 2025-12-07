'use client'

import { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // Check system preference or stored preference
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme')
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      
      if (stored) {
        setIsDark(stored === 'dark')
        document.documentElement.classList.toggle('light', stored === 'light')
      } else {
        setIsDark(prefersDark)
        document.documentElement.classList.toggle('light', !prefersDark)
      }
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme ? 'dark' : 'light')
      document.documentElement.classList.toggle('light', !newTheme)
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="glass border border-neon-blue/20 px-4 py-2 rounded-lg hover:border-neon-blue/50 transition-all duration-300 flex items-center space-x-2"
      aria-label="Toggle dark mode"
    >
      <span className="text-xl">{isDark ? '🌙' : '☀️'}</span>
      <span className="text-sm font-body text-gray-300 hidden md:inline">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  )
}

