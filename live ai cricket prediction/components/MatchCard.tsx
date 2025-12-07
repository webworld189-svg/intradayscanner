'use client'

import { useState } from 'react'
import Link from 'next/link'
import GlassCard from './GlassCard'
import ProgressBar from './ProgressBar'

interface MatchCardProps {
  match: {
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
  expanded?: boolean
  onToggle?: () => void
  isMobile?: boolean
}

const countryFlags: { [key: string]: string } = {
  'India': '🇮🇳',
  'Australia': '🇦🇺',
  'England': '🇬🇧',
  'Pakistan': '🇵🇰',
  'New Zealand': '🇳🇿',
  'South Africa': '🇿🇦',
  'West Indies': '🇯🇲',
  'Bangladesh': '🇧🇩',
  'Sri Lanka': '🇱🇰',
  'Afghanistan': '🇦🇫',
}

export default function MatchCard({ match, expanded = false, onToggle, isMobile = false }: MatchCardProps) {
  const team1 = match.teams[0]
  const team2 = match.teams[1]
  const team1Prob = match.winProbability?.[team1] || 50
  const team2Prob = match.winProbability?.[team2] || 50

  const cardClassName = `h-full ${isMobile ? 'min-w-[320px]' : ''} ${expanded ? 'border-2 border-neon-blue/50' : ''} transition-smooth`

  const CardContent = (
    <GlassCard className={cardClassName} hover>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {match.status === 'live' && (
            <span className="w-2 h-2 bg-neon-red rounded-full animate-pulse"></span>
          )}
          <span className="text-xs font-mono font-bold text-neon-blue uppercase">
            {match.status === 'live' ? 'LIVE' : match.format}
          </span>
          {match.type && (
            <span className="text-xs font-body text-gray-400">
              {match.type === 'international' ? '🌍 Intl' : '🏆 League'}
            </span>
          )}
        </div>
        {match.aiPrediction && (
          <div className="glass-strong rounded-lg px-3 py-1 border border-neon-green/30">
            <span className="text-xs font-body text-gray-400">AI: </span>
            <span className="text-sm font-mono font-bold text-neon-green">{match.aiPrediction}%</span>
          </div>
        )}
      </div>

      {/* Teams */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{countryFlags[team1] || '🏏'}</span>
            <span className="font-heading font-semibold text-white">{team1}</span>
          </div>
          {match.status === 'live' && match.winProbability && (
            <span className="text-sm font-mono font-bold text-neon-blue">{team1Prob}%</span>
          )}
        </div>
        <div className="text-center text-gray-400 font-body text-sm">vs</div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{countryFlags[team2] || '🏏'}</span>
            <span className="font-heading font-semibold text-white">{team2}</span>
          </div>
          {match.status === 'live' && match.winProbability && (
            <span className="text-sm font-mono font-bold text-neon-purple">{team2Prob}%</span>
          )}
        </div>
      </div>

      {/* Win Probability Bars (Live matches) */}
      {match.status === 'live' && match.winProbability && (
        <div className="space-y-2 mb-4">
          <div className="h-2 bg-dark-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
              style={{ width: `${team1Prob}%` }}
            ></div>
          </div>
          <div className="h-2 bg-dark-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-purple to-neon-blue transition-all duration-500"
              style={{ width: `${team2Prob}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* AI Prediction (Upcoming) */}
      {match.status === 'upcoming' && match.aiPrediction && (
        <div className="mb-4">
          <ProgressBar
            value={match.aiPrediction}
            max={100}
            label="AI Prediction Confidence"
            color="green"
            showValue
            animated
          />
        </div>
      )}

      {/* Match Info */}
      <div className="space-y-2 text-sm text-gray-300 mb-4">
        {match.tournament && (
          <div className="flex items-center gap-2">
            <span>🏆</span>
            <span className="font-body">{match.tournament}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span>🕐</span>
          <span className="font-body">{match.date}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>📍</span>
          <span className="font-body truncate">{match.venue}</span>
        </div>
        {match.country && (
          <div className="flex items-center gap-2">
            <span>🌍</span>
            <span className="font-body">{match.country}</span>
          </div>
        )}
      </div>

      {/* Expandable Details (Mobile) */}
      {isMobile && onToggle && (
        <button
          onClick={onToggle}
          className="w-full glass border border-neon-blue/30 text-neon-blue font-body font-semibold py-2 rounded-lg hover:bg-neon-blue/10 transition-all duration-300 mb-3"
        >
          {expanded ? 'Show Less' : 'Show Details'}
        </button>
      )}

      {(!isMobile || expanded) && (
        <div className="space-y-2 text-xs text-gray-400">
          <div className="flex items-center justify-between">
            <span className="font-body">Format:</span>
            <span className="font-mono font-bold text-neon-blue">{match.format}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body">Status:</span>
            <span className={`font-mono font-bold ${
              match.status === 'live' ? 'text-neon-red' :
              match.status === 'upcoming' ? 'text-neon-green' :
              'text-gray-400'
            }`}>
              {match.status.toUpperCase()}
            </span>
          </div>
        </div>
      )}

      {/* CTA */}
      <Link
        href={`/match/${match.id}`}
        className="block w-full mt-4 bg-gradient-primary text-white font-heading font-extrabold py-3 px-4 rounded-lg text-center hover:scale-105 transition-all duration-300 shadow-neon-blue"
        onClick={(e) => {
          if (isMobile && expanded && onToggle) {
            e.preventDefault()
            onToggle()
          }
        }}
      >
        {match.status === 'live' ? 'Watch Live' : 'View Predictions'}
      </Link>
    </GlassCard>
  )

  if (isMobile) {
    return CardContent
  }

  return (
    <Link href={`/match/${match.id}`} className="block h-full">
      {CardContent}
    </Link>
  )
}

