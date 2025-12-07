'use client'

import GlassCard from './GlassCard'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface VenueStatsProps {
  venue: string
  stats: {
    totalMatches: number
    averageRuns: number
    averageWickets: number
    highestScore: number
    lowestScore: number
    battingFirstWinRate: number
    chasingWinRate: number
    history: Array<{
      match: number
      runs: number
      wickets: number
      winner: string
    }>
  }
}

export default function VenueStats({ venue, stats }: VenueStatsProps) {
  const chartData = stats.history.map((item, index) => ({
    match: `M${index + 1}`,
    runs: item.runs,
    wickets: item.wickets,
  }))

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Venue Statistics
      </h3>

      <div className="space-y-6">
        {/* Venue Name */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/30 text-center">
          <div className="text-sm font-body text-gray-400 mb-2">Venue</div>
          <div className="text-xl font-heading font-semibold text-white">{venue}</div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Total Matches</div>
            <div className="text-xl font-mono font-bold text-neon-blue">{stats.totalMatches}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-green/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Runs</div>
            <div className="text-xl font-mono font-bold text-neon-green">{stats.averageRuns}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-red/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Wickets</div>
            <div className="text-xl font-mono font-bold text-neon-red">{stats.averageWickets}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-green/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Highest Score</div>
            <div className="text-xl font-mono font-bold text-neon-green">{stats.highestScore}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-red/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Lowest Score</div>
            <div className="text-xl font-mono font-bold text-neon-red">{stats.lowestScore}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Matches</div>
            <div className="text-xl font-mono font-bold text-neon-purple">{stats.totalMatches}</div>
          </div>
        </div>

        {/* Win Rates */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-4 border border-neon-blue/30 text-center">
            <div className="text-sm font-body text-gray-400 mb-2">Batting First Win Rate</div>
            <div className="text-3xl font-mono font-bold text-neon-blue">{stats.battingFirstWinRate}%</div>
          </div>
          <div className="glass-strong rounded-lg p-4 border border-neon-purple/30 text-center">
            <div className="text-sm font-body text-gray-400 mb-2">Chasing Win Rate</div>
            <div className="text-3xl font-mono font-bold text-neon-purple">{stats.chasingWinRate}%</div>
          </div>
        </div>

        {/* History Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <Bar dataKey="runs" fill="#00FF8A" radius={[8, 8, 0, 0]} name="Runs" />
              <Bar dataKey="wickets" fill="#FF4242" radius={[8, 8, 0, 0]} name="Wickets" />
              <XAxis dataKey="match" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111726',
                  border: '1px solid rgba(0, 180, 255, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassCard>
  )
}

