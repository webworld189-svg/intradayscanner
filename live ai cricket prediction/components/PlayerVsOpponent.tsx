'use client'

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, Cell } from 'recharts'
import GlassCard from './GlassCard'

interface PlayerVsOpponentProps {
  player: string
  opponent: string
  stats: {
    matches: number
    runs: number
    wickets: number
    average: number
    strikeRate: number
    economy?: number
    history: Array<{
      match: string
      runs?: number
      wickets?: number
      performance: number // 0-100
    }>
  }
  type: 'batsman' | 'bowler'
}

export default function PlayerVsOpponent({ player, opponent, stats, type }: PlayerVsOpponentProps) {
  const chartData = stats.history.map((item, index) => ({
    match: `M${index + 1}`,
    performance: item.performance,
    runs: item.runs || 0,
    wickets: item.wickets || 0,
  }))

  const getBarColor = (performance: number) => {
    if (performance >= 70) return '#00FF8A' // Green - Excellent
    if (performance >= 50) return '#00B4FF' // Blue - Good
    if (performance >= 30) return '#9B5CFF' // Purple - Average
    return '#FF4242' // Red - Poor
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        {player} vs {opponent}
      </h3>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
          <div className="text-xs font-body text-gray-400 mb-1">Matches</div>
          <div className="text-xl font-mono font-bold text-neon-blue">{stats.matches}</div>
        </div>
        {type === 'batsman' ? (
          <>
            <div className="glass-strong rounded-lg p-3 border border-neon-green/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Runs</div>
              <div className="text-xl font-mono font-bold text-neon-green">{stats.runs}</div>
            </div>
            <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Average</div>
              <div className="text-xl font-mono font-bold text-neon-purple">{stats.average.toFixed(1)}</div>
            </div>
            <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Strike Rate</div>
              <div className="text-xl font-mono font-bold text-neon-blue">{stats.strikeRate.toFixed(1)}</div>
            </div>
          </>
        ) : (
          <>
            <div className="glass-strong rounded-lg p-3 border border-neon-red/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Wickets</div>
              <div className="text-xl font-mono font-bold text-neon-red">{stats.wickets}</div>
            </div>
            <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Average</div>
              <div className="text-xl font-mono font-bold text-neon-purple">{stats.average.toFixed(1)}</div>
            </div>
            <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
              <div className="text-xs font-body text-gray-400 mb-1">Economy</div>
              <div className="text-xl font-mono font-bold text-neon-blue">{stats.economy?.toFixed(2) || 'N/A'}</div>
            </div>
          </>
        )}
      </div>

      {/* Performance Chart */}
      <div className="h-48 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <Bar dataKey="performance" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.performance)} />
              ))}
            </Bar>
            <XAxis
              dataKey="match"
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#666"
              style={{ fontSize: '12px' }}
              domain={[0, 100]}
              label={{ value: 'Performance %', angle: -90, position: 'insideLeft', style: { fill: '#999' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number, name: string, props: any) => {
                const item = stats.history[props.payload.index]
                let label = `Performance: ${value}%`
                if (type === 'batsman' && item.runs) {
                  label += `\nRuns: ${item.runs}`
                }
                if (type === 'bowler' && item.wickets) {
                  label += `\nWickets: ${item.wickets}`
                }
                return [label, 'Performance']
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

