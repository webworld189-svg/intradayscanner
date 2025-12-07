'use client'

interface NextOverPredictionProps {
  nextOver: Array<{
    over: number
    expectedRuns: string
  }>
}

export default function NextOverPrediction({ nextOver }: NextOverPredictionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Next Over Prediction
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {nextOver.map((over, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg text-center border-2 border-indigo-200 dark:border-gray-500"
          >
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Over {over.over}</div>
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {over.expectedRuns}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">Expected Runs</div>
          </div>
        ))}
      </div>
    </div>
  )
}

