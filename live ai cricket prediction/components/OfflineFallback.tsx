'use client'

import { useState, useEffect } from 'react'
import GlassCard from './GlassCard'

interface CachedData {
  matches: any[]
  lastUpdated: string
}

interface OfflineFallbackProps {
  children: React.ReactNode
  cachedData?: CachedData
}

export default function OfflineFallback({ children, cachedData: cachedDataProp }: OfflineFallbackProps) {
  const [isOnline, setIsOnline] = useState(true)
  const [showOfflineBanner, setShowOfflineBanner] = useState(false)
  const [cachedData, setCachedData] = useState<CachedData | undefined>(cachedDataProp)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      setShowOfflineBanner(false)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setShowOfflineBanner(true)
    }

    if (typeof window !== 'undefined') {
      setIsOnline(navigator.onLine)
      
      // Load cached data if not provided
      if (!cachedData) {
        try {
          const cached = localStorage.getItem('cachedMatches')
          if (cached) {
            setCachedData(JSON.parse(cached))
          }
        } catch (error) {
          console.error('Error loading cache:', error)
        }
      }

      window.addEventListener('online', handleOnline)
      window.addEventListener('offline', handleOffline)

      return () => {
        window.removeEventListener('online', handleOnline)
        window.removeEventListener('offline', handleOffline)
      }
    }
  }, [cachedData])

  if (!isOnline && cachedData) {
    return (
      <>
        {/* Offline Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-neon-red/30 bg-neon-red/10 animate-slide-down">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">📡</span>
                <div>
                  <div className="font-heading font-extrabold text-neon-red">Offline Mode</div>
                  <div className="text-xs font-body text-gray-400">
                    Showing cached data from {new Date(cachedData.lastUpdated).toLocaleString()}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowOfflineBanner(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        {/* Cached Data Cards */}
        <div className="container mx-auto px-4 py-6 pt-24">
          <div className="mb-6">
            <h2 className="text-2xl font-heading font-extrabold mb-2 gradient-text">
              Cached Match Data
            </h2>
            <p className="text-gray-400 font-body">
              You&apos;re offline. Here&apos;s the last data we cached:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cachedData.matches.map((match: any) => (
              <GlassCard key={match.id} className="border border-neon-blue/20">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-neon-blue uppercase">
                    {match.format || 'T20'}
                  </span>
                  <span className="text-xs font-body text-gray-400">
                    {match.status || 'upcoming'}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="font-heading font-semibold text-white">
                    {match.teams?.[0] || 'Team 1'}
                  </div>
                  <div className="text-center text-gray-400 text-sm">vs</div>
                  <div className="font-heading font-semibold text-white">
                    {match.teams?.[1] || 'Team 2'}
                  </div>
                </div>
                <div className="text-xs font-body text-gray-400">
                  {match.date || 'Date TBA'}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </>
    )
  }

  return <>{children}</>
}

