'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface NextOverPredictionCardProps {
  prediction: {
    expectedRuns: number
    runRange: { min: number; max: number }
    wicketChance: number
    boundaryChance: number
    explanation: string
    overByOver: Array<{
      over: number
      expectedRuns: number
    }>
  }
}

export default function NextOverPredictionCard({ prediction }: NextOverPredictionCardProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Next Over Prediction
        </h3>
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
              <p className="text-sm font-body text-gray-300">{prediction.explanation}</p>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Expected Runs */}
        <div className="text-center p-4 glass-strong rounded-lg border border-neon-green/30">
          <div className="text-sm font-body text-gray-400 mb-2">Expected Runs</div>
          <div className="text-4xl font-mono font-bold text-neon-green">
            {prediction.expectedRuns}
          </div>
          <div className="text-xs font-mono text-gray-400 mt-1">
            Range: {prediction.runRange.min}-{prediction.runRange.max}
          </div>
        </div>

        {/* Chances */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-purple/30">
            <div className="text-xs font-body text-gray-400 mb-1">Boundary Chance</div>
            <div className="text-2xl font-mono font-bold text-neon-purple">
              {prediction.boundaryChance}%
            </div>
          </div>
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-red/30">
            <div className="text-xs font-body text-gray-400 mb-1">Wicket Chance</div>
            <div className="text-2xl font-mono font-bold text-neon-red">
              {prediction.wicketChance}%
            </div>
          </div>
        </div>

        {/* Over-by-Over Chart */}
        <div className="h-40 md:h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={prediction.overByOver}>
              <Bar dataKey="expectedRuns" fill="#00FF8A" radius={[8, 8, 0, 0]} />
              <XAxis dataKey="over" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111726',
                  border: '1px solid rgba(0, 180, 255, 0.3)',
                  borderRadius: '8px',
                  color: '#fff',
                }}
                formatter={(value: number) => `${value} runs`}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </GlassCard>
  )
}

