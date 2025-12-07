'use client'

import GlassCard from './GlassCard'

interface MomentumMeterProps {
  team1: string
  team2: string
  team1Momentum: number // 0-100
  team2Momentum: number // 0-100
}

export default function MomentumMeter({ team1, team2, team1Momentum, team2Momentum }: MomentumMeterProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Match Momentum
      </h3>
      
      <div className="space-y-4">
        {/* Team 1 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-body font-semibold text-white">{team1}</span>
            <span className="font-mono font-bold text-neon-blue">{team1Momentum}%</span>
          </div>
          <div className="h-4 bg-dark-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
              style={{ width: `${team1Momentum}%` }}
            ></div>
          </div>
        </div>

        {/* Team 2 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-body font-semibold text-white">{team2}</span>
            <span className="font-mono font-bold text-neon-purple">{team2Momentum}%</span>
          </div>
          <div className="h-4 bg-dark-surface rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-purple to-neon-blue transition-all duration-500"
              style={{ width: `${team2Momentum}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Momentum Indicator */}
      <div className="mt-6 p-4 glass-strong rounded-lg border border-neon-blue/20">
        <div className="text-center">
          <div className="text-sm font-body text-gray-400 mb-2">Current Momentum</div>
          <div className={`text-2xl font-mono font-bold ${
            team1Momentum > team2Momentum ? 'text-neon-blue' : 'text-neon-purple'
          }`}>
            {team1Momentum > team2Momentum ? team1 : team2}
          </div>
          <div className="text-xs font-body text-gray-500 mt-1">
            {Math.abs(team1Momentum - team2Momentum)}% advantage
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

