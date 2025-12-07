'use client'

import { useState, useEffect } from 'react'
import GlassCard from './GlassCard'

interface AISummarizedInsightsProps {
  articleId: string
  content: string
}

export default function AISummarizedInsights({ articleId, content }: AISummarizedInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateInsights()
  }, [articleId, content])

  const generateInsights = async () => {
    try {
      // Simulate AI insight generation
      // In production, this would call an API
      setTimeout(() => {
        setInsights(
          `Key Insights:\n\n` +
          `• This article discusses important developments in cricket predictions and AI technology.\n` +
          `• The main focus is on improving prediction accuracy through advanced machine learning models.\n` +
          `• Key statistics and trends are highlighted that impact match outcomes.\n` +
          `• The analysis provides actionable insights for cricket enthusiasts and analysts.`
        )
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error generating insights:', error)
      setLoading(false)
    }
  }

  return (
    <GlassCard>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">🤖</span>
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          AI Summarized Insights
        </h3>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-neon-blue"></div>
          <p className="mt-4 text-sm text-gray-400 font-body">Generating insights...</p>
        </div>
      ) : insights ? (
        <div className="space-y-3">
          {insights.split('\n').map((line, index) => {
            if (line.trim() === '') return null
            if (line.startsWith('•')) {
              return (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-neon-green mt-1">•</span>
                  <p className="text-sm font-body text-gray-300 leading-relaxed flex-1">
                    {line.substring(1).trim()}
                  </p>
                </div>
              )
            }
            return (
              <p key={index} className="text-sm font-body text-gray-300 leading-relaxed">
                {line}
              </p>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400 font-body">
          Unable to generate insights
        </div>
      )}
    </GlassCard>
  )
}

