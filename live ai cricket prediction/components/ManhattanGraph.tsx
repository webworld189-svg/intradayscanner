'use client'

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import GlassCard from './GlassCard'

interface ManhattanGraphProps {
  data: Array<{
    over: number
    runs: number
    isBoundary: boolean
    isWicket: boolean
  }>
}

export default function ManhattanGraph({ data }: ManhattanGraphProps) {
  const getBarColor = (item: typeof data[0]) => {
    if (item.isWicket) return '#FF4242' // Red for wickets
    if (item.isBoundary) return '#9B5CFF' // Purple for boundaries
    if (item.runs === 0) return '#00B4FF' // Blue for dot balls
    return '#00FF8A' // Green for runs
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 text-text-white">
        Manhattan Graph
      </h3>
      
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <Bar dataKey="runs" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry)} />
              ))}
            </Bar>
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
              formatter={(value: number, name: string, props: any) => {
                const item = data[props.payload.index]
                let label = `${value} runs`
                if (item.isWicket) label += ' (Wicket)'
                if (item.isBoundary) label += ' (Boundary)'
                if (value === 0) label = 'Dot Ball'
                return [label, 'Runs']
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-green rounded"></div>
          <span className="text-xs font-body text-gray-300">Runs</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-purple rounded"></div>
          <span className="text-xs font-body text-gray-300">Boundary</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-red rounded"></div>
          <span className="text-xs font-body text-gray-300">Wicket</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-neon-blue rounded"></div>
          <span className="text-xs font-body text-gray-300">Dot Ball</span>
        </div>
      </div>
    </GlassCard>
  )
}

