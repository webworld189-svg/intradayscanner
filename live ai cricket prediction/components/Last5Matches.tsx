'use client'

import GlassCard from './GlassCard'

interface MatchResult {
  opponent: string
  result: 'won' | 'lost' | 'draw'
  score: string
  date: string
}

interface Last5MatchesProps {
  team1: string
  team2: string
  team1Last5: MatchResult[]
  team2Last5: MatchResult[]
}

export default function Last5Matches({ team1, team2, team1Last5, team2Last5 }: Last5MatchesProps) {
  const getResultColor = (result: string) => {
    switch (result) {
      case 'won': return 'text-neon-green border-neon-green/30 bg-neon-green/10'
      case 'lost': return 'text-neon-red border-neon-red/30 bg-neon-red/10'
      case 'draw': return 'text-gray-400 border-gray-400/30 bg-gray-400/10'
      default: return 'text-gray-400'
    }
  }

  return (
    <GlassCard>
      <h2 className="text-2xl font-heading font-extrabold mb-6 gradient-text">
        Last 5 Matches
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Team 1 */}
        <div>
          <h3 className="text-lg font-heading font-semibold mb-4 text-neon-blue">{team1}</h3>
          <div className="space-y-3">
            {team1Last5.map((match, index) => (
              <div
                key={index}
                className={`glass-strong rounded-lg p-4 border ${getResultColor(match.result)}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-body font-semibold text-white">{match.opponent}</div>
                  <div className={`text-xs font-mono font-bold px-2 py-1 rounded ${getResultColor(match.result)}`}>
                    {match.result.toUpperCase()}
                  </div>
                </div>
                <div className="text-sm font-mono text-gray-300 mb-1">{match.score}</div>
                <div className="text-xs font-body text-gray-500">{match.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team 2 */}
        <div>
          <h3 className="text-lg font-heading font-semibold mb-4 text-neon-purple">{team2}</h3>
          <div className="space-y-3">
            {team2Last5.map((match, index) => (
              <div
                key={index}
                className={`glass-strong rounded-lg p-4 border ${getResultColor(match.result)}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-body font-semibold text-white">{match.opponent}</div>
                  <div className={`text-xs font-mono font-bold px-2 py-1 rounded ${getResultColor(match.result)}`}>
                    {match.result.toUpperCase()}
                  </div>
                </div>
                <div className="text-sm font-mono text-gray-300 mb-1">{match.score}</div>
                <div className="text-xs font-body text-gray-500">{match.date}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

