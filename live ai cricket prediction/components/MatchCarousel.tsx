'use client'

import { useRef, useState } from 'react'
import MatchCard from './MatchCard'

interface Match {
  id: string
  teams: string[]
  date: string
  venue: string
  status: 'upcoming' | 'live' | 'completed'
  format: 'T20' | 'ODI' | 'Test'
  tournament?: string
  country?: string
  type?: 'international' | 'league'
  aiPrediction?: number
  winProbability?: { [key: string]: number }
}

interface MatchCarouselProps {
  matches: Match[]
}

export default function MatchCarousel({ matches }: MatchCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320 // Match card width
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="relative">
      {/* Scroll Buttons */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 glass border border-neon-blue/30 text-neon-blue w-10 h-10 rounded-full flex items-center justify-center hover:bg-neon-blue/10 transition-all duration-300 hidden md:flex"
      >
        ←
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 glass border border-neon-blue/30 text-neon-blue w-10 h-10 rounded-full flex items-center justify-center hover:bg-neon-blue/10 transition-all duration-300 hidden md:flex"
      >
        →
      </button>

      {/* Carousel */}
      <div
        ref={scrollRef}
        className="overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        <div className="flex gap-4" style={{ scrollSnapAlign: 'start' }}>
          {matches.map((match) => (
            <div key={match.id} style={{ scrollSnapAlign: 'start' }}>
              <MatchCard
                match={match}
                expanded={expandedMatch === match.id}
                onToggle={() => setExpandedMatch(expandedMatch === match.id ? null : match.id)}
                isMobile={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

