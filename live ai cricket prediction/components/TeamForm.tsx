'use client'

import GlassCard from './GlassCard'

interface TeamFormProps {
  team: string
  form: {
    last5Matches: Array<{
      opponent: string
      result: 'won' | 'lost' | 'draw'
      score: string
      date: string
    }>
    winRate: number
    averageRuns: number
    averageWickets: number
    currentStreak: string
  }
}

export default function TeamForm({ team, form }: TeamFormProps) {
  const getResultColor = (result: string) => {
    switch (result) {
      case 'won': return 'border-neon-green/50 bg-neon-green/10 text-neon-green'
      case 'lost': return 'border-neon-red/50 bg-neon-red/10 text-neon-red'
      case 'draw': return 'border-gray-400/50 bg-gray-400/10 text-gray-400'
      default: return 'border-neon-blue/20'
    }
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        {team} Form
      </h3>

      <div className="space-y-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="glass-strong rounded-lg p-3 border border-neon-green/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Win Rate</div>
            <div className="text-2xl font-mono font-bold text-neon-green">{form.winRate}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Runs</div>
            <div className="text-2xl font-mono font-bold text-neon-blue">{form.averageRuns}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Wickets</div>
            <div className="text-2xl font-mono font-bold text-neon-purple">{form.averageWickets}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-red/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Streak</div>
            <div className="text-xl font-mono font-bold text-neon-red">{form.currentStreak}</div>
          </div>
        </div>

        {/* Last 5 Matches */}
        <div>
          <div className="text-sm font-body text-gray-400 mb-3">Last 5 Matches</div>
          <div className="space-y-2">
            {form.last5Matches.map((match, index) => (
              <div
                key={index}
                className={`glass-strong rounded-lg p-3 border ${getResultColor(match.result)}`}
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

