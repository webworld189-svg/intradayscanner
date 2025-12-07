'use client'

interface MeterProps {
  value: number
  max?: number
  label: string
  color?: 'blue' | 'purple' | 'green' | 'red'
  showValue?: boolean
}

export default function Meter({ value, max = 100, label, color = 'blue', showValue = true }: MeterProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const colorClasses = {
    blue: 'from-neon-blue to-neon-purple',
    purple: 'from-neon-purple to-neon-blue',
    green: 'from-neon-green to-neon-blue',
    red: 'from-neon-red to-neon-purple',
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-body text-gray-300">{label}</span>
        {showValue && (
          <span className="text-sm font-mono font-bold text-neon-blue">
            {value}/{max}
          </span>
        )}
      </div>
      <div className="relative w-full h-4 bg-dark-surface rounded-full overflow-hidden border border-neon-blue/20">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} transition-all duration-1000 ease-out relative`}
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-mono font-bold text-white drop-shadow-lg">
            {Math.round(percentage)}%
          </span>
        </div>
      </div>
    </div>
  )
}

