'use client'

import { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  neon?: 'blue' | 'purple' | 'green' | 'red'
}

export default function GlassCard({ children, className = '', hover = true, neon = 'blue' }: GlassCardProps) {
  return (
    <div
      className={`
        glass rounded-xl p-6
        ${hover ? '' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}

