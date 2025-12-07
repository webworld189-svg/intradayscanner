'use client'

interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  color?: 'blue' | 'purple' | 'green' | 'red'
  showValue?: boolean
  animated?: boolean
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  color = 'blue',
  showValue = true,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const colorClasses = {
    blue: 'bg-neon-blue shadow-neon-blue',
    purple: 'bg-neon-purple shadow-neon-purple',
    green: 'bg-neon-green shadow-neon-green',
    red: 'bg-neon-red shadow-neon-red',
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-body text-gray-300">{label}</span>
          {showValue && (
            <span className="text-sm font-mono font-bold text-neon-blue">
              {value}%
            </span>
          )}
        </div>
      )}
      <div className="w-full h-3 bg-dark-surface rounded-full overflow-hidden border border-neon-blue/20">
        <div
          className={`h-full ${colorClasses[color]} transition-all duration-1000 ${
            animated ? 'ease-out' : ''
          }`}
          style={{ width: `${percentage}%` }}
        >
          <div className="h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

