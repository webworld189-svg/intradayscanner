'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsSidebar from '@/components/NewsSidebar'
import NewsCard from '@/components/NewsCard'

interface NewsItem {
  id: string
  title: string
  excerpt: string
  image?: string
  category: string
  date: string
  author?: string
}

const categories = [
  { id: 'all', name: 'All News', count: 24, icon: '📰' },
  { id: 'predictions', name: 'Predictions', count: 8, icon: '🎯' },
  { id: 'analysis', name: 'Analysis', count: 6, icon: '📊' },
  { id: 'updates', name: 'Updates', count: 4, icon: '🔄' },
  { id: 'ipl', name: 'IPL', count: 3, icon: '💎' },
  { id: 'world-cup', name: 'World Cup', count: 2, icon: '🏆' },
  { id: 'womens-cricket', name: 'Women\'s Cricket', count: 1, icon: '👩' },
]

const newsItems: NewsItem[] = [
  {
    id: '1',
    title: 'India vs Australia T20 Series: AI Predictions Favor India',
    excerpt: 'Our AI analysis shows India has a 65% win probability in the upcoming T20 series against Australia. The analysis considers team form, player performance, and historical data.',
    date: '2 hours ago',
    category: 'predictions',
    author: 'AI Cricket Analyst',
    image: undefined,
  },
  {
    id: '2',
    title: 'World Cup 2025: Top 5 Teams According to AI Analysis',
    excerpt: 'AI predictions reveal the top contenders for the 2025 Cricket World Cup based on current form and statistics. India, Australia, and England lead the pack.',
    date: '5 hours ago',
    category: 'analysis',
    author: 'Cricket News',
    image: undefined,
  },
  {
    id: '3',
    title: 'New AI Model Improves Prediction Accuracy to 96%',
    excerpt: 'We\'ve upgraded our AI model, resulting in even more accurate match predictions and analysis. The new model uses advanced machine learning algorithms.',
    date: '1 day ago',
    category: 'updates',
    author: 'Tech Team',
    image: undefined,
  },
  {
    id: '4',
    title: 'IPL 2026: Early Predictions and Team Analysis',
    excerpt: 'Get early insights into IPL 2026 with our AI-powered team analysis and player performance predictions. See which teams are favorites for the upcoming season.',
    date: '2 days ago',
    category: 'ipl',
    author: 'IPL Analyst',
    image: undefined,
  },
  {
    id: '5',
    title: 'Women\'s Cricket: Growing Coverage and Predictions',
    excerpt: 'We\'re expanding our coverage of women\'s cricket matches with dedicated predictions and analysis. Follow all major women\'s cricket tournaments.',
    date: '3 days ago',
    category: 'womens-cricket',
    author: 'Women\'s Cricket Team',
    image: undefined,
  },
  {
    id: '6',
    title: 'T20 World Cup: AI Predicts Final Four Teams',
    excerpt: 'Our AI model has analyzed all teams and predicted the four most likely finalists for T20 World Cup. Check out the detailed analysis and predictions.',
    date: '4 days ago',
    category: 'world-cup',
    author: 'World Cup Analyst',
    image: undefined,
  },
  {
    id: '7',
    title: 'Player Performance Analysis: Top Batsmen of 2025',
    excerpt: 'Comprehensive analysis of the top performing batsmen in 2025. AI-powered insights into batting averages, strike rates, and match-winning performances.',
    date: '5 days ago',
    category: 'analysis',
    author: 'Performance Analyst',
    image: undefined,
  },
  {
    id: '8',
    title: 'Bowling Strategies: AI Recommendations',
    excerpt: 'Discover AI-recommended bowling strategies based on pitch conditions, opponent analysis, and historical data. Improve your understanding of cricket tactics.',
    date: '6 days ago',
    category: 'analysis',
    author: 'Strategy Team',
    image: undefined,
  },
]

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredNews = activeCategory === 'all'
    ? newsItems
    : newsItems.filter(item => item.category === activeCategory)

  return (
    <div className="min-h-screen bg-premium-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 text-text-white">
            Cricket News & Articles
          </h1>
          <p className="text-lg text-text-muted font-body">
            Latest predictions, analysis, and cricket news from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar: Categories */}
          <div className="lg:col-span-1">
            <NewsSidebar
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Right Grid: News Cards */}
          <div className="lg:col-span-3">
            {filteredNews.length === 0 ? (
              <div className="text-center py-20 glass rounded-xl">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-xl text-text-muted font-body">No news found in this category</p>
              </div>
            ) : (
              <>
                {/* Desktop: 4 Cards Grid */}
                <div className="hidden lg:grid grid-cols-4 gap-6">
                  {filteredNews.map((item) => (
                    <NewsCard key={item.id} news={item} />
                  ))}
                </div>
                
                {/* Mobile: Horizontal Scroll */}
                <div className="lg:hidden overflow-x-auto scrollbar-hide -mx-4 px-4">
                  <div className="flex gap-4" style={{ width: 'max-content' }}>
                    {filteredNews.map((item) => (
                      <div key={item.id} className="w-[320px] flex-shrink-0">
                        <NewsCard news={item} />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
