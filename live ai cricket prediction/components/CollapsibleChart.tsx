'use client'

import { useState, ReactNode } from 'react'
import GlassCard from './GlassCard'

interface CollapsibleChartProps {
  title: string
  children: ReactNode
  defaultExpanded?: boolean
}

export default function CollapsibleChart({ title, children, defaultExpanded = true }: CollapsibleChartProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          {title}
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-neon-blue hover:text-neon-purple transition-colors text-xl"
        >
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>
      
      {isExpanded && (
        <div className="animate-slide-up">
          {children}
        </div>
      )}
    </GlassCard>
  )
}

