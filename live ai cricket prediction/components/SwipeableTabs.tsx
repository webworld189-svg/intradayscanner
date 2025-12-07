'use client'

import { useState, useRef, ReactNode, useEffect } from 'react'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

interface SwipeableTabsProps {
  tabs: Tab[]
  defaultTab?: string
}

export default function SwipeableTabs({ tabs, defaultTab }: SwipeableTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const activeTabIndex = tabs.findIndex(tab => tab.id === activeTab)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe && activeTabIndex < tabs.length - 1) {
      setActiveTab(tabs[activeTabIndex + 1].id)
    }
    if (isRightSwipe && activeTabIndex > 0) {
      setActiveTab(tabs[activeTabIndex - 1].id)
    }
  }

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content

  return (
    <div className="w-full">
      {/* Tab Headers */}
      <div className="flex space-x-2 border-b border-neon-blue/20 mb-6 overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 font-heading font-semibold text-sm transition-all duration-300 relative whitespace-nowrap
              ${
                activeTab === tab.id
                  ? 'text-neon-blue neon-text-blue'
                  : 'text-gray-400 hover:text-gray-300'
              }
            `}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary"></span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content - Swipeable */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="animate-fade-in"
      >
        {activeTabContent}
      </div>
    </div>
  )
}

