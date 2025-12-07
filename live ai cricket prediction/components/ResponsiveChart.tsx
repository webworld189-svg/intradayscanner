'use client'

import { ReactNode } from 'react'

interface ResponsiveChartProps {
  children: ReactNode
  minHeight?: string
  maxHeight?: string
  className?: string
}

export default function ResponsiveChart({ 
  children, 
  minHeight = '200px', 
  maxHeight = '400px',
  className = '' 
}: ResponsiveChartProps) {
  return (
    <div 
      className={`chart-responsive ${className}`}
      style={{
        height: `clamp(${minHeight}, 40vw, ${maxHeight})`,
      }}
    >
      {children}
    </div>
  )
}

