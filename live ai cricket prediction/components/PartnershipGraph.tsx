'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import GlassCard from './GlassCard'

interface PartnershipGraphProps {
  partnerships: Array<{
    over: number
    partnership1: number
    partnership2: number
    batsman1?: string
    batsman2?: string
  }>
  team1: string
  team2: string
}

export default function PartnershipGraph({ partnerships, team1, team2 }: PartnershipGraphProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 text-text-white">
        Partnership Graph
      </h3>
      
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={partnerships}>
            <Line
              type="monotone"
              dataKey="partnership1"
              stroke="#00B4FF"
              strokeWidth={3}
              name={team1}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="partnership2"
              stroke="#9B5CFF"
              strokeWidth={3}
              name={team2}
              dot={{ r: 4 }}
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
              label={{ value: 'Partnership Runs', angle: -90, position: 'insideLeft', style: { fill: '#999' } }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111726',
                border: '1px solid rgba(0, 180, 255, 0.3)',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number) => [`${value} runs`, 'Partnership']}
            />
            <Legend />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Current Partnerships */}
      {partnerships.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="glass-strong rounded-lg p-3 border border-neon-blue/30">
            <div className="text-xs font-body text-gray-400 mb-1">{team1}</div>
            <div className="text-2xl font-mono font-bold text-neon-blue">
              {partnerships[partnerships.length - 1]?.partnership1 || 0}
            </div>
            {partnerships[partnerships.length - 1]?.batsman1 && (
              <div className="text-xs font-body text-gray-500 mt-1">
                {partnerships[partnerships.length - 1].batsman1}
              </div>
            )}
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-purple/30">
            <div className="text-xs font-body text-gray-400 mb-1">{team2}</div>
            <div className="text-2xl font-mono font-bold text-neon-purple">
              {partnerships[partnerships.length - 1]?.partnership2 || 0}
            </div>
            {partnerships[partnerships.length - 1]?.batsman2 && (
              <div className="text-xs font-body text-gray-500 mt-1">
                {partnerships[partnerships.length - 1].batsman2}
              </div>
            )}
          </div>
        </div>
      )}
    </GlassCard>
  )
}

