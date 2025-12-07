'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'

interface StrikeZoneData {
  zone: string // 'off', 'leg', 'straight', 'wide'
  runs: number
  strikeRate: number
  count: number
}

interface BattingStrikeZoneProps {
  data: StrikeZoneData[]
  explanation?: string
}

export default function BattingStrikeZone({ data, explanation }: BattingStrikeZoneProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)

  const zones = {
    off: { x: 60, y: 30, width: 30, height: 40, label: 'Off' },
    leg: { x: 10, y: 30, width: 30, height: 40, label: 'Leg' },
    straight: { x: 35, y: 30, width: 30, height: 40, label: 'Straight' },
    wide: { x: 20, y: 70, width: 60, height: 20, label: 'Wide' },
  }

  const getZoneData = (zone: string) => {
    return data.find(d => d.zone === zone) || { runs: 0, strikeRate: 0, count: 0 }
  }

  const getZoneColor = (zone: string) => {
    const zoneData = getZoneData(zone)
    const intensity = Math.min(zoneData.strikeRate / 200, 1)
    return `rgba(0, 180, 255, ${0.3 + intensity * 0.7})`
  }

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Batting Strike Zones
        </h3>
        {explanation && (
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
                <p className="text-sm font-body text-gray-300">{explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="relative w-full aspect-square max-w-md mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Pitch */}
          <rect x="20" y="20" width="60" height="60" fill="#111726" stroke="#00B4FF" strokeWidth="2" />
          
          {/* Strike Zones */}
          {Object.entries(zones).map(([key, zone]) => {
            const zoneData = getZoneData(key)
            return (
              <g key={key}>
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.width}
                  height={zone.height}
                  fill={getZoneColor(key)}
                  stroke={hoveredZone === key ? '#00B4FF' : '#9B5CFF'}
                  strokeWidth={hoveredZone === key ? 3 : 1}
                  opacity={hoveredZone === key ? 1 : 0.7}
                  onMouseEnter={() => setHoveredZone(key)}
                  onMouseLeave={() => setHoveredZone(null)}
                  className="transition-all duration-300 cursor-pointer"
                />
                <text
                  x={zone.x + zone.width / 2}
                  y={zone.y + zone.height / 2}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="10"
                  fontFamily="mono"
                  fontWeight="bold"
                >
                  {zone.label}
                </text>
              </g>
            )
          })}
          
          {/* Stumps */}
          <line x1="50" y1="20" x2="50" y2="25" stroke="#00FF8A" strokeWidth="2" />
          <line x1="48" y1="20" x2="52" y2="20" stroke="#00FF8A" strokeWidth="2" />
        </svg>

        {/* Zone Stats */}
        {hoveredZone && (
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 glass-strong rounded-lg p-3 border border-neon-blue/30 animate-slide-up">
            {(() => {
              const zoneData = getZoneData(hoveredZone)
              return (
                <div className="text-sm font-body text-gray-300 space-y-1">
                  <div>Zone: {zones[hoveredZone as keyof typeof zones]?.label}</div>
                  <div>Runs: <span className="font-mono font-bold text-neon-green">{zoneData.runs}</span></div>
                  <div>Strike Rate: <span className="font-mono font-bold text-neon-blue">{zoneData.strikeRate.toFixed(1)}</span></div>
                  <div>Balls: <span className="font-mono font-bold text-white">{zoneData.count}</span></div>
                </div>
              )
            })()}
          </div>
        )}
      </div>
    </GlassCard>
  )
}

