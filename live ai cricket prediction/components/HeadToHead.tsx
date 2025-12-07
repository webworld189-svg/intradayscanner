'use client'

import GlassCard from './GlassCard'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface HeadToHeadProps {
  team1: string
  team2: string
  stats: {
    team1Wins: number
    team2Wins: number
    draws: number
    totalMatches: number
    lastMeeting?: {
      date: string
      winner: string
      score: string
    }
  }
}

export default function HeadToHead({ team1, team2, stats }: HeadToHeadProps) {
  const chartData = [
    { name: team1, wins: stats.team1Wins, color: '#00B4FF' },
    { name: team2, wins: stats.team2Wins, color: '#9B5CFF' },
    { name: 'Draws', wins: stats.draws, color: '#666' },
  ]

  return (
    <GlassCard>
      <h2 className="text-2xl font-heading font-extrabold mb-6 text-text-white">
        Head-to-Head
      </h2>
      
      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass-strong rounded-lg p-4 text-center border border-neon-blue/30">
          <div className="text-3xl font-mono font-bold text-neon-blue mb-1">{stats.team1Wins}</div>
          <div className="text-xs font-body text-gray-400">{team1} Wins</div>
        </div>
        <div className="glass-strong rounded-lg p-4 text-center border border-gray-400/30">
          <div className="text-3xl font-mono font-bold text-gray-400 mb-1">{stats.draws}</div>
          <div className="text-xs font-body text-gray-400">Draws</div>
        </div>
        <div className="glass-strong rounded-lg p-4 text-center border border-neon-purple/30">
          <div className="text-3xl font-mono font-bold text-neon-purple mb-1">{stats.team2Wins}</div>
          <div className="text-xs font-body text-gray-400">{team2} Wins</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-48 md:h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#666" style={{ fontSize: '12px' }} />
            <YAxis stroke="#666" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Bar dataKey="wins" fill="#00B4FF" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Last Meeting */}
      {stats.lastMeeting && (
        <div className="glass-strong rounded-lg p-4 border border-neon-green/30">
          <div className="text-sm font-body text-gray-400 mb-2">Last Meeting</div>
          <div className="font-heading font-semibold text-white mb-1">{stats.lastMeeting.winner} won</div>
          <div className="text-sm font-mono text-gray-300 mb-1">{stats.lastMeeting.score}</div>
          <div className="text-xs font-body text-gray-500">{stats.lastMeeting.date}</div>
        </div>
      )}

      {/* Total Matches */}
      <div className="mt-4 text-center">
        <div className="text-sm font-body text-gray-400">Total Matches Played</div>
        <div className="text-2xl font-mono font-bold text-neon-blue">{stats.totalMatches}</div>
      </div>
    </GlassCard>
  )
}

