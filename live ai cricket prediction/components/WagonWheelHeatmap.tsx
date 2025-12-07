'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'

interface WagonWheelHeatmapProps {
  data: Array<{
    angle: number // 0-360 degrees
    distance: number // 0-100 (percentage of boundary)
    runs: number
    count: number
  }>
  explanation?: string
}

export default function WagonWheelHeatmap({ data, explanation }: WagonWheelHeatmapProps) {
  const [showTooltip, setShowTooltip] = useState(false)
  const [hoveredSector, setHoveredSector] = useState<number | null>(null)

  // Create 8 sectors (45 degrees each)
  const sectors = Array.from({ length: 8 }, (_, i) => {
    const sectorData = data.filter(
      d => d.angle >= i * 45 && d.angle < (i + 1) * 45
    )
    const totalRuns = sectorData.reduce((sum, d) => sum + d.runs * d.count, 0)
    const totalCount = sectorData.reduce((sum, d) => sum + d.count, 0)
    return {
      angle: i * 45,
      runs: totalRuns,
      count: totalCount,
      intensity: Math.min(totalCount / 10, 1), // Normalize to 0-1
    }
  })

  const getSectorColor = (intensity: number) => {
    const opacity = 0.3 + intensity * 0.7
    return `rgba(0, 255, 138, ${opacity})`
  }

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Wagon Wheel Heatmap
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
        {/* SVG Circle */}
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Background circle */}
          <circle cx="100" cy="100" r="90" fill="#111726" stroke="rgba(0, 180, 255, 0.2)" strokeWidth="2" />
          
          {/* Sectors */}
          {sectors.map((sector, index) => {
            const startAngle = (sector.angle - 90) * (Math.PI / 180)
            const endAngle = ((sector.angle + 45) - 90) * (Math.PI / 180)
            const radius = 90 * (0.3 + sector.intensity * 0.7)
            
            const x1 = 100 + Math.cos(startAngle) * radius
            const y1 = 100 + Math.sin(startAngle) * radius
            const x2 = 100 + Math.cos(endAngle) * radius
            const y2 = 100 + Math.sin(endAngle) * radius
            
            const largeArc = 45 > 180 ? 1 : 0
            
            return (
              <path
                key={index}
                d={`M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={getSectorColor(sector.intensity)}
                stroke="#00FF8A"
                strokeWidth="1"
                opacity={hoveredSector === index ? 1 : 0.7}
                onMouseEnter={() => setHoveredSector(index)}
                onMouseLeave={() => setHoveredSector(null)}
                className="transition-all duration-300 cursor-pointer"
              />
            )
          })}
          
          {/* Center circle */}
          <circle cx="100" cy="100" r="20" fill="#0A0F1F" stroke="#00B4FF" strokeWidth="2" />
          <text x="100" y="105" textAnchor="middle" fill="#00B4FF" fontSize="12" fontFamily="mono">
            🏏
          </text>
        </svg>

        {/* Legend */}
        {hoveredSector !== null && (
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 glass-strong rounded-lg p-3 border border-neon-green/30 animate-slide-up">
            <div className="text-sm font-body text-gray-300">
              Sector {hoveredSector + 1}: {sectors[hoveredSector].runs} runs, {sectors[hoveredSector].count} shots
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  )
}

