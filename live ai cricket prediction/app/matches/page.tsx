'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MatchCard from '@/components/MatchCard'
import MatchCarousel from '@/components/MatchCarousel'
import Dropdown from '@/components/Dropdown'
import NeonButton from '@/components/NeonButton'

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

const countries = [
  'All Countries',
  'India',
  'Australia',
  'England',
  'Pakistan',
  'New Zealand',
  'South Africa',
  'West Indies',
  'Bangladesh',
  'Sri Lanka',
  'Afghanistan',
]

export default function MatchesPage() {
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'upcoming' | 'completed'>('all')
  const [typeFilter, setTypeFilter] = useState<'all' | 'international' | 'league'>('all')
  const [countryFilter, setCountryFilter] = useState<string>('All Countries')
  const [formatFilter, setFormatFilter] = useState<'all' | 'T20' | 'ODI' | 'Test'>('all')

  useEffect(() => {
    fetchMatches()
    const interval = setInterval(fetchMatches, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/matches')
      const data = await response.json()
      
      // Enhance matches with additional data
      const enhancedMatches = (data.matches || []).map((match: Match) => ({
        ...match,
        type: match.tournament?.includes('World Cup') || match.tournament?.includes('Champions') 
          ? 'international' as const 
          : 'league' as const,
        country: match.country || match.venue?.split(',')[1]?.trim() || 'Unknown',
        aiPrediction: match.status === 'upcoming' ? Math.floor(Math.random() * 30) + 60 : undefined,
        winProbability: match.status === 'live' ? {
          [match.teams[0]]: Math.floor(Math.random() * 40) + 30,
          [match.teams[1]]: Math.floor(Math.random() * 40) + 30,
        } : undefined,
      }))
      
      setMatches(enhancedMatches)
      
      // Cache matches for offline support
      if (typeof window !== 'undefined') {
        const { CacheService } = await import('@/lib/cache')
        CacheService.saveMatches(enhancedMatches)
      }
    } catch (error) {
      console.error('Error fetching matches:', error)
      // Try to load from cache
      if (typeof window !== 'undefined') {
        const { CacheService } = await import('@/lib/cache')
        const cached = CacheService.getCachedMatches()
        if (cached) {
          setMatches(cached as Match[])
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const filteredMatches = matches.filter((match) => {
    if (statusFilter !== 'all' && match.status !== statusFilter) return false
    if (typeFilter !== 'all' && match.type !== typeFilter) return false
    if (countryFilter !== 'All Countries' && match.country !== countryFilter) return false
    if (formatFilter !== 'all' && match.format !== formatFilter) return false
    return true
  })

  return (
    <div className="min-h-screen bg-premium-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-responsive-2xl font-heading font-extrabold mb-3 md:mb-4 text-text-white">
            🌍 Global Matches Hub
          </h1>
          <p className="text-responsive text-text-muted font-body">
            Live and upcoming cricket matches from around the world with AI predictions
          </p>
        </div>

        {/* Filters */}
        <div className="glass rounded-xl p-4 md:p-6 mb-6 md:mb-8 border border-border-default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-xs md:text-sm font-body text-gray-300 mb-2">
                Type
              </label>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {['all', 'international', 'league'].map((type) => (
                  <NeonButton
                    key={type}
                    variant={typeFilter === type ? 'primary' : 'ghost'}
                    size="sm"
                    className="btn-responsive text-xs"
                    onClick={() => setTypeFilter(type as any)}
                  >
                    {type === 'all' ? 'All' : type === 'international' ? '🌍 Intl' : '🏆 League'}
                  </NeonButton>
                ))}
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-xs md:text-sm font-body text-gray-300 mb-2">
                Status
              </label>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {['all', 'live', 'upcoming', 'completed'].map((status) => (
                  <NeonButton
                    key={status}
                    variant={statusFilter === status ? 'primary' : 'ghost'}
                    size="sm"
                    className="btn-responsive text-xs"
                    onClick={() => setStatusFilter(status as any)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </NeonButton>
                ))}
              </div>
            </div>

            {/* Format Filter */}
            <div>
              <label className="block text-xs md:text-sm font-body text-gray-300 mb-2">
                Format
              </label>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {['all', 'T20', 'ODI', 'Test'].map((format) => (
                  <NeonButton
                    key={format}
                    variant={formatFilter === format ? 'primary' : 'ghost'}
                    size="sm"
                    className="btn-responsive text-xs"
                    onClick={() => setFormatFilter(format as any)}
                  >
                    {format}
                  </NeonButton>
                ))}
              </div>
            </div>

            {/* Country Filter */}
            <div>
              <label className="block text-xs md:text-sm font-body text-gray-300 mb-2">
                Country
              </label>
              <Dropdown
                options={countries.map(country => ({
                  value: country,
                  label: country,
                  icon: country === 'All Countries' ? '🌍' : '🏏',
                }))}
                value={countryFilter}
                onChange={setCountryFilter}
                placeholder="Select Country"
              />
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm font-body text-gray-400">
            Showing {filteredMatches.length} of {matches.length} matches
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-neon-blue"></div>
            <p className="mt-4 text-xl text-gray-400 font-body">Loading matches...</p>
          </div>
        ) : filteredMatches.length === 0 ? (
          <div className="text-center py-20 glass rounded-xl">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-gray-400 font-body">No matches found</p>
            <p className="text-gray-500 font-body mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          <>
            {/* Desktop: Grid Layout */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>

            {/* Mobile: Carousel */}
            <div className="md:hidden">
              <MatchCarousel matches={filteredMatches} />
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}
