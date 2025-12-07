'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'

interface ThreatArc {
  bowler: string
  angle: number // 0-360 degrees
  threat: number // 0-100
  wicketChance: number
  dotBallChance: number
}

interface BowlerThreatArcsProps {
  arcs: ThreatArc[]
  explanation?: string
}

export default function BowlerThreatArcs({ arcs, explanation }: BowlerThreatArcsProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const [hoveredArc, setHoveredArc] = useState<number | null>(null)

  const getThreatColor = (threat: number) => {
    if (threat > 70) return '#FF4242' // Red - High threat
    if (threat > 40) return '#9B5CFF' // Purple - Medium threat
    return '#00B4FF' // Blue - Low threat
  }

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Bowler Threat Arcs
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

      <div className="space-y-4">
        {/* Threat Visualization */}
        <div className="relative w-full aspect-square max-w-md mx-auto">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Background circle */}
            <circle cx="100" cy="100" r="90" fill="#111726" stroke="rgba(0, 180, 255, 0.2)" strokeWidth="2" />
            
            {/* Threat Arcs */}
            {arcs.map((arc, index) => {
              const startAngle = (arc.angle - 90) * (Math.PI / 180)
              const endAngle = ((arc.angle + 30) - 90) * (Math.PI / 180)
              const radius = 90
              
              const x1 = 100 + Math.cos(startAngle) * radius
              const y1 = 100 + Math.sin(startAngle) * radius
              const x2 = 100 + Math.cos(endAngle) * radius
              const y2 = 100 + Math.sin(endAngle) * radius
              
              const largeArc = 30 > 180 ? 1 : 0
              const color = getThreatColor(arc.threat)
              
              return (
                <g key={index}>
                  <path
                    d={`M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                    fill={color}
                    opacity={hoveredArc === index ? 0.8 : 0.4}
                    stroke={color}
                    strokeWidth={hoveredArc === index ? 3 : 1}
                    onMouseEnter={() => setHoveredArc(index)}
                    onMouseLeave={() => setHoveredArc(null)}
                    className="transition-all duration-300 cursor-pointer"
                  />
                  <text
                    x={100 + Math.cos((startAngle + endAngle) / 2) * (radius * 0.7)}
                    y={100 + Math.sin((startAngle + endAngle) / 2) * (radius * 0.7)}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="10"
                    fontFamily="mono"
                    fontWeight="bold"
                  >
                    {arc.bowler.substring(0, 3)}
                  </text>
                </g>
              )
            })}
            
            {/* Center */}
            <circle cx="100" cy="100" r="20" fill="#0A0F1F" stroke="#00B4FF" strokeWidth="2" />
            <text x="100" y="105" textAnchor="middle" fill="#00B4FF" fontSize="12" fontFamily="mono">
              🎯
            </text>
          </svg>
        </div>

        {/* Arc Details */}
        {hoveredArc !== null && (
          <div className="glass-strong rounded-lg p-4 border border-neon-red/30 animate-slide-up">
            <div className="text-sm font-body text-gray-300 space-y-2">
              <div className="font-heading font-semibold text-white">
                {arcs[hoveredArc].bowler}
              </div>
              <div>Threat Level: <span className="font-mono font-bold text-neon-red">{arcs[hoveredArc].threat}%</span></div>
              <div>Wicket Chance: <span className="font-mono font-bold text-neon-red">{arcs[hoveredArc].wicketChance}%</span></div>
              <div>Dot Ball Chance: <span className="font-mono font-bold text-neon-blue">{arcs[hoveredArc].dotBallChance}%</span></div>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  )
}

