'use client'

import { useState, useEffect, Suspense } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AISummarizedInsights from '@/components/AISummarizedInsights'
import ShareButtons from '@/components/ShareButtons'
import GlassCard from '@/components/GlassCard'

interface NewsArticle {
  id: string
  title: string
  content: string
  excerpt: string
  image?: string
  category: string
  date: string
  author?: string
  tags: string[]
}

const newsArticles: { [key: string]: NewsArticle } = {
  '1': {
    id: '1',
    title: 'India vs Australia T20 Series: AI Predictions Favor India',
    excerpt: 'Our AI analysis shows India has a 65% win probability in the upcoming T20 series against Australia.',
    content: `
      <p>The highly anticipated T20 series between India and Australia is set to begin next week, and our AI prediction model has analyzed both teams' recent performances, player statistics, and historical head-to-head records.</p>
      
      <h2>AI Analysis Results</h2>
      <p>Based on comprehensive data analysis, India holds a 65% win probability for the series. This prediction is based on several key factors:</p>
      
      <ul>
        <li><strong>Recent Form:</strong> India has won 8 out of their last 10 T20 matches, showing excellent form in the format.</li>
        <li><strong>Home Advantage:</strong> Playing in India gives the home team a significant advantage, especially in T20 cricket.</li>
        <li><strong>Player Performance:</strong> Key Indian players have been in exceptional form, with several batsmen averaging over 40 in recent matches.</li>
        <li><strong>Bowling Attack:</strong> India's bowling unit has been particularly effective in T20 conditions, with an economy rate of 7.2.</li>
      </ul>
      
      <h2>Australia's Strengths</h2>
      <p>Despite being the underdog, Australia cannot be underestimated:</p>
      
      <ul>
        <li>Strong batting lineup with power hitters capable of scoring quickly</li>
        <li>Experienced bowling attack with variety in pace and spin</li>
        <li>Good record in Indian conditions in recent years</li>
      </ul>
      
      <h2>Key Players to Watch</h2>
      <p>For India, watch out for their top-order batsmen who have been scoring consistently. Australia's key players include their all-rounders who can contribute with both bat and ball.</p>
      
      <h2>Match-by-Match Predictions</h2>
      <p>Our AI model predicts India to win the series 3-2, with close contests expected in all matches. The first match is crucial, as it sets the tone for the series.</p>
      
      <p>Stay tuned for live updates and real-time predictions as the series progresses!</p>
    `,
    category: 'predictions',
    date: '2 hours ago',
    author: 'AI Cricket Analyst',
    tags: ['India', 'Australia', 'T20', 'Predictions', 'AI Analysis'],
  },
  '2': {
    id: '2',
    title: 'World Cup 2025: Top 5 Teams According to AI Analysis',
    excerpt: 'AI predictions reveal the top contenders for the 2025 Cricket World Cup based on current form and statistics.',
    content: `
      <p>As the 2025 Cricket World Cup approaches, our advanced AI model has analyzed all participating teams to identify the top contenders for the championship.</p>
      
      <h2>Top 5 Teams</h2>
      <ol>
        <li><strong>India (Win Probability: 28%)</strong> - Strong batting lineup and balanced bowling attack</li>
        <li><strong>Australia (Win Probability: 24%)</strong> - Excellent all-round team with depth</li>
        <li><strong>England (Win Probability: 20%)</strong> - Defending champions with aggressive approach</li>
        <li><strong>New Zealand (Win Probability: 15%)</strong> - Consistent performers in major tournaments</li>
        <li><strong>Pakistan (Win Probability: 13%)</strong> - Unpredictable but dangerous on their day</li>
      </ol>
      
      <h2>Analysis Methodology</h2>
      <p>Our AI model considers multiple factors including team rankings, recent form, player statistics, head-to-head records, and tournament history.</p>
    `,
    category: 'analysis',
    date: '5 hours ago',
    author: 'Cricket News',
    tags: ['World Cup', 'Analysis', 'Predictions', 'Teams'],
  },
}

function NewsArticleContent() {
  const params = useParams()
  const articleId = params.id as string
  const [article, setArticle] = useState<NewsArticle | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching article
    setTimeout(() => {
      const foundArticle = newsArticles[articleId] || newsArticles['1']
      setArticle(foundArticle)
      setLoading(false)
    }, 500)
  }, [articleId])

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
            <p className="mt-4 text-gray-400 font-body">Loading article...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-400 font-body">Article not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        {/* Image Banner */}
        {article.image ? (
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-6">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="mb-2">
                <span className="px-3 py-1 glass-strong rounded-full text-xs font-mono font-bold text-neon-blue uppercase">
                  {article.category}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
                {article.title}
              </h1>
            </div>
          </div>
        ) : (
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-6 bg-gradient-primary flex items-center justify-center">
            <span className="text-9xl">📰</span>
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="mb-2">
                <span className="px-3 py-1 glass-strong rounded-full text-xs font-mono font-bold text-neon-blue uppercase">
                  {article.category}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
                {article.title}
              </h1>
            </div>
          </div>
        )}

        {/* Article Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400 font-body">
          <div className="flex items-center gap-2">
            <span>🕐</span>
            <span>{article.date}</span>
          </div>
          {article.author && (
            <div className="flex items-center gap-2">
              <span>✍️</span>
              <span>By {article.author}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span>📂</span>
            <span className="capitalize">{article.category}</span>
          </div>
        </div>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 glass-strong rounded-full text-xs font-body text-neon-blue border border-neon-blue/30"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <GlassCard>
              <div
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: article.content }}
                style={{
                  color: '#E0E0E0',
                }}
              />
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Summarized Insights */}
            <AISummarizedInsights
              articleId={article.id}
              content={article.content}
            />

            {/* Share Buttons */}
            <ShareButtons
              title={article.title}
              type="article"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function NewsArticlePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
            <p className="mt-4 text-gray-400 font-body">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <NewsArticleContent />
    </Suspense>
  )
}

