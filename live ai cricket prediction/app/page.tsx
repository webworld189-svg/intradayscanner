'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import SearchBar from '@/components/SearchBar'
import LiveMatchCard from '@/components/LiveMatchCard'
import UpcomingMatchCard from '@/components/UpcomingMatchCard'
import NewsCard from '@/components/NewsCard'
import PremiumBanner from '@/components/PremiumBanner'
import Footer from '@/components/Footer'
import NeonButton from '@/components/NeonButton'

interface Match {
  id: string
  teams: string[]
  date: string
  venue: string
  status: 'upcoming' | 'live' | 'completed'
  format: 'T20' | 'ODI' | 'Test'
  tournament?: string
  score?: {
    [key: string]: { runs: number; wickets: number; overs: number }
  }
  winProbability?: { [key: string]: number }
  pitch?: string
  weather?: string
  aiPrediction?: number
}

interface News {
  id: string
  title: string
  excerpt: string
  image?: string
  category: string
  date: string
  author?: string
}

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'today' | 'live' | 'upcoming'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchMatches()
    const interval = setInterval(fetchMatches, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/matches')
      const data = await response.json()
      setMatches(data.matches || [])
    } catch (error) {
      console.error('Error fetching matches:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter matches
  const filteredMatches = matches.filter((match) => {
    if (filter === 'live' && match.status !== 'live') return false
    if (filter === 'upcoming' && match.status !== 'upcoming') return false
    if (filter === 'today') {
      const today = new Date().toDateString()
      const matchDate = new Date(match.date).toDateString()
      if (matchDate !== today) return false
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return match.teams.some(team => team.toLowerCase().includes(query)) ||
             match.tournament?.toLowerCase().includes(query) ||
             match.venue?.toLowerCase().includes(query)
    }
    return true
  })

  const liveMatches = filteredMatches
    .filter(m => m.status === 'live')
    .map(match => ({
      ...match,
      score: match.score || {
        [match.teams[0]]: { runs: Math.floor(Math.random() * 150) + 50, wickets: Math.floor(Math.random() * 5), overs: Math.floor(Math.random() * 15) + 5 },
        [match.teams[1]]: { runs: Math.floor(Math.random() * 150) + 50, wickets: Math.floor(Math.random() * 5), overs: Math.floor(Math.random() * 15) + 5 },
      },
      winProbability: match.winProbability || {
        [match.teams[0]]: Math.floor(Math.random() * 40) + 30,
        [match.teams[1]]: Math.floor(Math.random() * 40) + 30,
      },
    }))

  const upcomingMatches = filteredMatches
    .filter(m => m.status === 'upcoming')
    .map(match => ({
      ...match,
      pitch: match.pitch || ['Batting Friendly', 'Bowling Friendly', 'Balanced'][Math.floor(Math.random() * 3)],
      weather: match.weather || ['Sunny', 'Partly Cloudy', 'Clear'][Math.floor(Math.random() * 3)],
      aiPrediction: match.aiPrediction || Math.floor(Math.random() * 30) + 60,
    }))

  // Mock news data
  const trendingNews: News[] = [
    {
      id: '1',
      title: 'India vs Australia: T20 World Cup Final Preview',
      excerpt: 'Get AI predictions and analysis for the highly anticipated T20 World Cup final match.',
      category: 'Match Preview',
      date: '2 hours ago',
      author: 'AI Cricket Analyst',
    },
    {
      id: '2',
      title: 'Virat Kohli Breaks Another Record',
      excerpt: 'Indian captain achieves new milestone in international cricket with stunning performance.',
      category: 'Player News',
      date: '5 hours ago',
      author: 'Cricket News',
    },
    {
      id: '3',
      title: 'Weather Forecast: Rain Threatens Upcoming Matches',
      excerpt: 'Meteorological analysis shows potential rain delays for weekend matches.',
      category: 'Weather',
      date: '1 day ago',
      author: 'Weather Team',
    },
    {
      id: '4',
      title: 'AI Predicts 85% Win Probability for Home Team',
      excerpt: 'Advanced algorithms analyze team performance and predict match outcomes.',
      category: 'AI Analysis',
      date: '2 days ago',
      author: 'AI System',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center relative overflow-hidden">
        {/* Subtle Gradient Background */}
        <div className="absolute inset-0 bg-gradient-bg"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="text-center max-w-5xl mx-auto animate-fade-in">
            {/* Title */}
            <h1 className="text-responsive-3xl font-heading font-extrabold mb-6 text-text-white animate-slide-up">
              Real-Time AI Cricket Predictions
            </h1>
            
            {/* Subtitle */}
            <p className="text-responsive-lg text-text-muted mb-8 font-body font-semibold animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Live Data + Machine Learning + Ball-by-Ball Insights
            </p>

            {/* Search Bar */}
            <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <SearchBar 
                onSearch={setSearchQuery}
                placeholder="Search Match/Team/Player..."
              />
            </div>

            {/* Quick Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <NeonButton
                variant={filter === 'today' ? 'primary' : 'ghost'}
                size="sm"
                className="btn-responsive text-xs md:text-sm"
                onClick={() => setFilter('today')}
              >
                Today&apos;s Matches
              </NeonButton>
              <NeonButton
                variant={filter === 'live' ? 'primary' : 'ghost'}
                size="sm"
                className="btn-responsive text-xs md:text-sm"
                onClick={() => setFilter('live')}
              >
                Live
              </NeonButton>
              <NeonButton
                variant={filter === 'upcoming' ? 'primary' : 'ghost'}
                size="sm"
                className="btn-responsive text-xs md:text-sm"
                onClick={() => setFilter('upcoming')}
              >
                Upcoming
              </NeonButton>
              <NeonButton
                variant={filter === 'all' ? 'primary' : 'ghost'}
                size="sm"
                className="btn-responsive text-xs md:text-sm"
                onClick={() => setFilter('all')}
              >
                All Matches
              </NeonButton>
            </div>
          </div>
        </div>
      </section>

      {/* Live Matches Slider */}
      {liveMatches.length > 0 && (
        <section className="py-12 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-text-white flex items-center gap-3">
                <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                Live Matches
              </h2>
              <Link
                href="/matches?filter=live"
                className="text-premium-blue font-body hover:text-premium-violet transition-colors"
              >
                View All →
              </Link>
            </div>
            
            {/* Horizontal Scroll */}
            <div className="overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex gap-6 min-w-max">
                {liveMatches.map((match) => (
                  <LiveMatchCard key={match.id} match={match} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Matches Section */}
      {upcomingMatches.length > 0 && (
        <section className="py-12 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-text-white">
                Upcoming Matches
              </h2>
              <Link
                href="/matches?filter=upcoming"
                className="text-premium-blue font-body hover:text-premium-violet transition-colors"
              >
                View All →
              </Link>
            </div>
            
            {/* Grid - Mobile Swipe */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingMatches.slice(0, 6).map((match) => (
                <UpcomingMatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending News Section */}
      <section className="py-12 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-text-white">
              Trending News
            </h2>
            <Link
              href="/news"
              className="text-premium-blue font-body hover:text-premium-violet transition-colors"
            >
              View All →
            </Link>
          </div>
          
          {/* 4-column desktop, 2-column mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Upgrade Banner */}
      <PremiumBanner />

      {/* Footer */}
      <Footer />
    </>
  )
}
