'use client'

import GlassCard from './GlassCard'
import Meter from './Meter'

interface PitchReportProps {
  pitch: {
    type: string // 'batting', 'bowling', 'balanced'
    pace: number // 0-100
    spin: number // 0-100
    bounce: number // 0-100
    moisture: number // 0-100
    description: string
    averageScore?: number
    firstInningsAvg?: number
    secondInningsAvg?: number
  }
}

export default function PitchReport({ pitch }: PitchReportProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'batting': return 'text-neon-green'
      case 'bowling': return 'text-neon-red'
      case 'balanced': return 'text-neon-blue'
      default: return 'text-gray-300'
    }
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Pitch Report
      </h3>

      <div className="space-y-6">
        {/* Pitch Type */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/30 text-center">
          <div className="text-sm font-body text-gray-400 mb-2">Pitch Type</div>
          <div className={`text-3xl font-heading font-extrabold ${getTypeColor(pitch.type)}`}>
            {pitch.type.toUpperCase()}
          </div>
          {pitch.averageScore && (
            <div className="text-sm font-mono text-gray-400 mt-2">
              Average Score: {pitch.averageScore}
            </div>
          )}
        </div>

        {/* Pitch Characteristics */}
        <div className="space-y-4">
          <Meter
            value={pitch.pace}
            max={100}
            label="Pace Friendly"
            color="blue"
            showValue
          />
          <Meter
            value={pitch.spin}
            max={100}
            label="Spin Friendly"
            color="purple"
            showValue
          />
          <Meter
            value={pitch.bounce}
            max={100}
            label="Bounce"
            color="green"
            showValue
          />
          <Meter
            value={pitch.moisture}
            max={100}
            label="Moisture"
            color="blue"
            showValue
          />
        </div>

        {/* Description */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/20">
          <div className="text-sm font-body text-gray-400 mb-2">Analysis</div>
          <p className="text-sm font-body text-gray-300 leading-relaxed">
            {pitch.description}
          </p>
        </div>

        {/* Innings Averages */}
        {(pitch.firstInningsAvg || pitch.secondInningsAvg) && (
          <div className="grid grid-cols-2 gap-3">
            {pitch.firstInningsAvg && (
              <div className="glass-strong rounded-lg p-3 border border-neon-green/30 text-center">
                <div className="text-xs font-body text-gray-400 mb-1">1st Innings Avg</div>
                <div className="text-xl font-mono font-bold text-neon-green">{pitch.firstInningsAvg}</div>
              </div>
            )}
            {pitch.secondInningsAvg && (
              <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
                <div className="text-xs font-body text-gray-400 mb-1">2nd Innings Avg</div>
                <div className="text-xl font-mono font-bold text-neon-purple">{pitch.secondInningsAvg}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </GlassCard>
  )
}

