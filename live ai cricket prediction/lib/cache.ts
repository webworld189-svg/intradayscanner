// Cache management for offline support
export interface CachedMatch {
  id: string
  teams: string[]
  date: string
  venue: string
  status: 'upcoming' | 'live' | 'completed'
  format: string
  score?: any
  winProbability?: any
  lastUpdated: string
}

export class CacheService {
  private static readonly CACHE_KEY = 'cachedMatches'
  private static readonly CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

  static saveMatches(matches: any[]): void {
    if (typeof window === 'undefined') return

    const cachedData = {
      matches: matches.map(match => ({
        ...match,
        lastUpdated: new Date().toISOString(),
      })),
      lastUpdated: new Date().toISOString(),
    }

    try {
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cachedData))
    } catch (error) {
      console.error('Error saving cache:', error)
    }
  }

  static getCachedMatches(): CachedMatch[] | null {
    if (typeof window === 'undefined') return null

    try {
      const cached = localStorage.getItem(this.CACHE_KEY)
      if (!cached) return null

      const data = JSON.parse(cached)
      const lastUpdated = new Date(data.lastUpdated)
      const now = new Date()

      // Check if cache is still valid (within 5 minutes)
      if (now.getTime() - lastUpdated.getTime() > this.CACHE_DURATION) {
        return null
      }

      return data.matches
    } catch (error) {
      console.error('Error reading cache:', error)
      return null
    }
  }

  static clearCache(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(this.CACHE_KEY)
  }

  static getCacheInfo(): { lastUpdated: string; count: number } | null {
    if (typeof window === 'undefined') return null

    try {
      const cached = localStorage.getItem(this.CACHE_KEY)
      if (!cached) return null

      const data = JSON.parse(cached)
      return {
        lastUpdated: data.lastUpdated,
        count: data.matches?.length || 0,
      }
    } catch (error) {
      return null
    }
  }
}

