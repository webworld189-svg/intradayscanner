'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from 'recharts'
import GlassCard from './GlassCard'

interface RunWormProps {
  data: Array<{
    over: number
    runs: number
    wickets: number
  }>
  team1: string
  team2: string
}

export default function RunWorm({ data, team1, team2 }: RunWormProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Run Worm
      </h3>
      
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRuns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FF8A" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FF8A" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="runs"
              stroke="#00FF8A"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorRuns)"
            />
            <XAxis
              dataKey="over"
              stroke="#666"
              style={{ fontSize: '12px' }}
              label={{ value: 'Overs', position: 'insideBottom', offset: -5, style: { fill: '#999' } }}
            />
            <YAxis
              stroke="#666"
              style={{ fontSize: '12px' }}
              label={{ value: 'Runs', angle: -90, position: 'insideLeft', style: { fill: '#999' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number) => [`${value} runs`, 'Runs']}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-green rounded"></div>
          <span className="text-sm font-body text-gray-300">Runs</span>
        </div>
      </div>
    </GlassCard>
  )
}

