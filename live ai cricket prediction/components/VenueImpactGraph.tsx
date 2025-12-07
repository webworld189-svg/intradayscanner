'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface VenueImpactData {
  venue: string
  averageRuns: number
  averageWickets: number
  battingFirstWinRate: number
  chasingWinRate: number
  history: Array<{
    match: number
    runs: number
    wickets: number
  }>
}

interface VenueImpactGraphProps {
  data: VenueImpactData
  explanation?: string
}

export default function VenueImpactGraph({ data, explanation }: VenueImpactGraphProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  const chartData = data.history.map((item, index) => ({
    match: `M${index + 1}`,
    runs: item.runs,
    wickets: item.wickets,
  }))

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Venue Impact Analysis
        </h3>
        {explanation && (
          <div
            className="relative"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <button className="text-neon-blue hover:text-neon-purple transition-colors text-xl">
              ℹ️
            </button>
            {showTooltip && (
              <div className="absolute right-0 top-8 w-64 glass-strong rounded-lg p-3 border border-neon-blue/30 z-50 animate-slide-up">
                <p className="text-sm font-body text-gray-300">{explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {/* Venue Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-3 border border-neon-green/30">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Runs</div>
            <div className="text-2xl font-mono font-bold text-neon-green">{data.averageRuns}</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-red/30">
            <div className="text-xs font-body text-gray-400 mb-1">Avg Wickets</div>
            <div className="text-2xl font-mono font-bold text-neon-red">{data.averageWickets}</div>
          </div>
        </div>

        {/* Win Rates */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-3 border border-neon-blue/30">
            <div className="text-xs font-body text-gray-400 mb-1">Batting First Win</div>
            <div className="text-xl font-mono font-bold text-neon-blue">{data.battingFirstWinRate}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-purple/30">
            <div className="text-xs font-body text-gray-400 mb-1">Chasing Win</div>
            <div className="text-xl font-mono font-bold text-neon-purple">{data.chasingWinRate}%</div>
          </div>
        </div>

        {/* History Chart */}
        <div className="h-48 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line
                type="monotone"
                dataKey="runs"
                stroke="#00FF8A"
                strokeWidth={2}
                name="Runs"
              />
              <Line
                type="monotone"
                dataKey="wickets"
                stroke="#FF4242"
                strokeWidth={2}
                name="Wickets"
              />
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
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Venue Name */}
        <div className="text-center">
          <div className="text-sm font-body text-gray-400">Venue</div>
          <div className="text-lg font-heading font-semibold text-white">{data.venue}</div>
        </div>
      </div>
    </GlassCard>
  )
}

