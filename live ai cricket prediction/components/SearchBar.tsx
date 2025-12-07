'use client'

import { useState } from 'react'

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

export default function SearchBar({ onSearch, placeholder = 'Search matches, teams, players...' }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(query)
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full px-6 py-4 pl-14 rounded-xl glass border border-neon-blue/20 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all duration-300 font-body text-lg"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neon-blue text-xl">
          🔍
        </div>
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-neon-red transition-colors"
          >
            ✕
          </button>
        )}
      </div>
      <button
        type="submit"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-primary text-white font-heading font-extrabold px-6 py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow-neon-blue hidden sm:block"
      >
        Search
      </button>
    </form>
  )
}

