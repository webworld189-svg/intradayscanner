'use client'

import GlassCard from './GlassCard'

interface WeatherReportProps {
  weather: {
    condition: string // 'sunny', 'cloudy', 'rainy', 'overcast'
    temperature: number
    humidity: number
    windSpeed: number
    precipitation: number // 0-100
    description: string
    forecast?: Array<{
      time: string
      condition: string
      temperature: number
      precipitation: number
    }>
  }
}

export default function WeatherReport({ weather }: WeatherReportProps) {
  const getConditionIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return '☀️'
      case 'cloudy': return '☁️'
      case 'rainy': return '🌧️'
      case 'overcast': return '⛅'
      default: return '🌤️'
    }
  }

  const getConditionColor = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return 'text-neon-green'
      case 'cloudy': return 'text-gray-400'
      case 'rainy': return 'text-neon-blue'
      case 'overcast': return 'text-neon-purple'
      default: return 'text-gray-300'
    }
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 gradient-text">
        Weather Report
      </h3>

      <div className="space-y-6">
        {/* Current Weather */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/30 text-center">
          <div className="text-6xl mb-2">{getConditionIcon(weather.condition)}</div>
          <div className={`text-2xl font-heading font-extrabold ${getConditionColor(weather.condition)} mb-2`}>
            {weather.condition.toUpperCase()}
          </div>
          <div className="text-3xl font-mono font-bold text-neon-blue">
            {weather.temperature}°C
          </div>
        </div>

        {/* Weather Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-strong rounded-lg p-3 border border-neon-blue/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Humidity</div>
            <div className="text-xl font-mono font-bold text-neon-blue">{weather.humidity}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-purple/30 text-center">
            <div className="text-xs font-body text-gray-400 mb-1">Wind Speed</div>
            <div className="text-xl font-mono font-bold text-neon-purple">{weather.windSpeed} km/h</div>
          </div>
          <div className="glass-strong rounded-lg p-3 border border-neon-red/30 text-center col-span-2">
            <div className="text-xs font-body text-gray-400 mb-1">Precipitation Chance</div>
            <div className="text-xl font-mono font-bold text-neon-red">{weather.precipitation}%</div>
          </div>
        </div>

        {/* Description */}
        <div className="glass-strong rounded-lg p-4 border border-neon-blue/20">
          <div className="text-sm font-body text-gray-400 mb-2">Forecast</div>
          <p className="text-sm font-body text-gray-300 leading-relaxed">
            {weather.description}
          </p>
        </div>

        {/* Hourly Forecast */}
        {weather.forecast && weather.forecast.length > 0 && (
          <div>
            <div className="text-sm font-body text-gray-400 mb-3">Hourly Forecast</div>
            <div className="space-y-2">
              {weather.forecast.map((item, index) => (
                <div
                  key={index}
                  className="glass-strong rounded-lg p-3 border border-neon-blue/20 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getConditionIcon(item.condition)}</span>
                    <div>
                      <div className="font-body font-semibold text-white">{item.time}</div>
                      <div className="text-xs font-body text-gray-400">{item.condition}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-neon-blue">{item.temperature}°C</div>
                    {item.precipitation > 0 && (
                      <div className="text-xs font-mono text-neon-blue">{item.precipitation}% rain</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  )
}

