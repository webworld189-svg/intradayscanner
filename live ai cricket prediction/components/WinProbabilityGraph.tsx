'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from 'recharts'
import GlassCard from './GlassCard'

interface WinProbabilityGraphProps {
  team1: string
  team2: string
  probabilityHistory: Array<{
    over: number
    team1: number
    team2: number
  }>
}

export default function WinProbabilityGraph({ team1, team2, probabilityHistory }: WinProbabilityGraphProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 text-text-white">
        Win Probability Graph
      </h3>
      
      <div className="h-48 md:h-64 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={probabilityHistory}>
            <defs>
              <linearGradient id="colorTeam1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00B4FF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00B4FF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorTeam2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9B5CFF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#9B5CFF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="team1"
              stroke="#00B4FF"
              fillOpacity={1}
              fill="url(#colorTeam1)"
            />
            <Area
              type="monotone"
              dataKey="team2"
              stroke="#9B5CFF"
              fillOpacity={1}
              fill="url(#colorTeam2)"
            />
            <XAxis
              dataKey="over"
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#666"
              style={{ fontSize: '12px' }}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number) => `${value}%`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-blue rounded"></div>
          <span className="text-sm font-body text-gray-300">{team1}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-purple rounded"></div>
          <span className="text-sm font-body text-gray-300">{team2}</span>
        </div>
      </div>
    </GlassCard>
  )
}

