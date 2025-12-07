'use client'

import Link from 'next/link'

interface UpcomingMatchCardProps {
  match: {
    id: string
    teams: string[]
    date: string
    venue: string
    format: string
    tournament?: string
    pitch?: string
    weather?: string
    aiPrediction?: number
  }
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

export default function UpcomingMatchCard({ match }: UpcomingMatchCardProps) {
  return (
    <Link href={`/match/${match.id}`}>
      <div className="glass rounded-xl p-6 hover:scale-105 transition-all duration-300 border-neon-blue/20 hover:border-neon-blue/50 hover:shadow-neon-blue h-full">
        {/* Format Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono font-bold text-neon-blue uppercase px-3 py-1 glass-strong rounded-full">
            {match.format}
          </span>
          {match.tournament && (
            <span className="text-xs font-body text-gray-400">{match.tournament}</span>
          )}
        </div>

        {/* Teams */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{countryFlags[match.teams[0]] || '🏏'}</span>
            <span className="font-heading font-semibold text-white text-lg">{match.teams[0]}</span>
          </div>
          <div className="text-center text-gray-400 font-body">vs</div>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{countryFlags[match.teams[1]] || '🏏'}</span>
            <span className="font-heading font-semibold text-white text-lg">{match.teams[1]}</span>
          </div>
        </div>

        {/* Match Info */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span>🕐</span>
            <span className="font-body">{match.date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span>📍</span>
            <span className="font-body">{match.venue}</span>
          </div>
          {match.pitch && (
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span>🏏</span>
              <span className="font-body">Pitch: {match.pitch}</span>
            </div>
          )}
          {match.weather && (
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span>🌤️</span>
              <span className="font-body">Weather: {match.weather}</span>
            </div>
          )}
        </div>

        {/* AI Prediction */}
        {match.aiPrediction && (
          <div className="mb-4 p-3 glass-strong rounded-lg border border-neon-green/30">
            <div className="flex items-center justify-between">
              <span className="text-xs font-body text-gray-300">AI Pre-Match Prediction</span>
              <span className="font-mono font-bold text-neon-green text-lg">
                {match.aiPrediction}%
              </span>
            </div>
            <div className="h-2 bg-dark-surface rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-success transition-all duration-500"
                style={{ width: `${match.aiPrediction}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* CTA */}
        <button className="w-full glass border border-neon-blue/30 text-neon-blue font-heading font-extrabold py-2 rounded-lg hover:bg-neon-blue/10 transition-all duration-300">
          View Prediction
        </button>
      </div>
    </Link>
  )
}

