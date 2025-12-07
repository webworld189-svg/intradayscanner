'use client'

import { useState, ReactNode } from 'react'
import GlassCard from './GlassCard'

interface CollapsibleSidebarProps {
  title: string
  children: ReactNode
  defaultExpanded?: boolean
  mobileOnly?: boolean
}

export default function CollapsibleSidebar({ 
  title, 
  children, 
  defaultExpanded = false,
  mobileOnly = true 
}: CollapsibleSidebarProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)

  return (
    <>
      {/* Mobile Toggle Button */}
      {(mobileOnly || !isExpanded) && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`${mobileOnly ? 'md:hidden' : ''} w-full glass border border-neon-blue/30 text-neon-blue font-heading font-extrabold py-3 px-4 rounded-lg mb-4 hover:bg-neon-blue/10 transition-smooth flex items-center justify-between`}
        >
          <span>{title}</span>
          <span className="transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            ▼
          </span>
        </button>
      )}

      {/* Sidebar Content */}
      <div className={`${isExpanded || !mobileOnly ? 'block' : 'hidden'} ${mobileOnly ? 'md:block' : ''}`}>
        <GlassCard>
          <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
            {title}
          </h3>
          {children}
        </GlassCard>
      </div>
    </>
  )
}

