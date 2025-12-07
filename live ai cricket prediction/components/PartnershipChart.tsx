'use client'

import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import GlassCard from './GlassCard'

interface PartnershipChartProps {
  partnership: Array<{
    over: number
    runs: number
    partnership: number
  }>
  currentPartnership: number
  balls: number
}

export default function PartnershipChart({ partnership, currentPartnership, balls }: PartnershipChartProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Partnership
      </h3>
      
      <div className="mb-4 p-4 glass-strong rounded-lg border border-neon-green/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-body text-gray-400 mb-1">Current Partnership</div>
            <div className="text-3xl font-mono font-bold text-neon-green">{currentPartnership}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-body text-gray-400 mb-1">Balls</div>
            <div className="text-2xl font-mono font-bold text-neon-blue">{balls}</div>
          </div>
        </div>
      </div>

      <div className="h-48 md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={partnership}>
            <defs>
              <linearGradient id="colorPartnership" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FF8A" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00FF8A" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="partnership"
              stroke="#00FF8A"
              fillOpacity={1}
              fill="url(#colorPartnership)"
            />
            <XAxis
              dataKey="over"
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  )
}

