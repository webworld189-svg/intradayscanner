'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'

interface NewsSidebarProps {
  categories: Array<{
    id: string
    name: string
    count: number
    icon?: string
  }>
  activeCategory: string
  onCategoryChange: (categoryId: string) => void
}

export default function NewsSidebar({ categories, activeCategory, onCategoryChange }: NewsSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="md:hidden w-full glass border border-border-default text-premium-blue font-heading font-extrabold py-3 px-4 rounded-lg mb-4 hover:bg-premium-blue/10 transition-all duration-300 flex items-center justify-between"
      >
        <span>Categories</span>
        <span>{isExpanded ? '▼' : '▶'}</span>
      </button>

      {/* Sidebar */}
      <div className={`${isExpanded ? 'block' : 'hidden'} md:block`}>
        <GlassCard>
          <h3 className="text-xl font-heading font-extrabold mb-4 text-text-white">
            Categories
          </h3>
          
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  onCategoryChange(category.id)
                  setIsExpanded(false) // Close on mobile after selection
                }}
                className={`
                  w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-between
                  ${
                    activeCategory === category.id
                      ? 'glass-strong border border-premium-blue bg-premium-blue/10 text-premium-blue'
                      : 'glass border border-border-default text-text-muted hover:bg-premium-blue/5 hover:border-premium-blue'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  {category.icon && <span className="text-xl">{category.icon}</span>}
                  <span className="font-body font-semibold">{category.name}</span>
                </div>
                <span className="text-xs font-mono font-bold text-text-muted">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </>
  )
}

