'use client'

import GlassCard from './GlassCard'
import Meter from './Meter'

interface RiskMomentumBarsProps {
  risk: {
    batting: number // 0-100
    bowling: number // 0-100
    fielding: number // 0-100
  }
  momentum: {
    batting: number // 0-100
    bowling: number // 0-100
    overall: number // 0-100
  }
}

export default function RiskMomentumBars({ risk, momentum }: RiskMomentumBarsProps) {
  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-6 gradient-text">
        Risk & Momentum Analysis
      </h3>

      <div className="space-y-6">
        {/* Risk Section */}
        <div>
          <h4 className="text-lg font-heading font-semibold mb-4 text-neon-red">Risk Assessment</h4>
          <div className="space-y-4">
            <Meter
              value={risk.batting}
              max={100}
              label="Batting Risk"
              color="red"
              showValue
            />
            <Meter
              value={risk.bowling}
              max={100}
              label="Bowling Risk"
              color="red"
              showValue
            />
            <Meter
              value={risk.fielding}
              max={100}
              label="Fielding Risk"
              color="red"
              showValue
            />
          </div>
        </div>

        {/* Momentum Section */}
        <div>
          <h4 className="text-lg font-heading font-semibold mb-4 text-neon-green">Momentum</h4>
          <div className="space-y-4">
            <Meter
              value={momentum.batting}
              max={100}
              label="Batting Momentum"
              color="green"
              showValue
            />
            <Meter
              value={momentum.bowling}
              max={100}
              label="Bowling Momentum"
              color="green"
              showValue
            />
            <Meter
              value={momentum.overall}
              max={100}
              label="Overall Momentum"
              color="blue"
              showValue
            />
          </div>
        </div>

        {/* Summary */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/30">
          <div className="text-sm font-body text-gray-400 mb-2">Current Status</div>
          <div className="text-lg font-heading font-semibold text-white">
            {momentum.overall > 60 ? 'High Momentum' : momentum.overall > 40 ? 'Moderate Momentum' : 'Low Momentum'}
          </div>
          <div className="text-sm font-body text-gray-400 mt-1">
            Risk Level: {risk.batting + risk.bowling + risk.fielding > 150 ? 'High' : 'Moderate'}
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

