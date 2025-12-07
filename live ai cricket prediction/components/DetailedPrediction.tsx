'use client'

interface DetailedPredictionProps {
  title: string
  predictions: Array<{
    scenario: string
    probability: number
    description: string
  }>
}

export default function DetailedPrediction({ title, predictions }: DetailedPredictionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        {title}
      </h2>
      <div className="space-y-4">
        {predictions.map((pred, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {pred.scenario}
              </h3>
              <span className="text-lg font-bold text-cricket-green">
                {pred.probability}%
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {pred.description}
            </p>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-cricket-green h-2 rounded-full transition-all duration-500"
                style={{ width: `${pred.probability}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

