'use client'

interface PreMatchAnalysisProps {
  preMatch: {
    pitch?: string
    weather?: string
    strength?: string
  }
}

export default function PreMatchAnalysis({ preMatch }: PreMatchAnalysisProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Pre-Match Analysis
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🏏</span>
            <h3 className="font-semibold text-gray-900 dark:text-white">Pitch</h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300">
            {preMatch.pitch || 'Balanced'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">☀️</span>
            <h3 className="font-semibold text-gray-900 dark:text-white">Weather</h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300">
            {preMatch.weather || 'Clear'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">💪</span>
            <h3 className="font-semibold text-gray-900 dark:text-white">Strength</h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300">
            {preMatch.strength || 'Both teams competitive'}
          </p>
        </div>
      </div>
    </div>
  )
}

