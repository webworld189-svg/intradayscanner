'use client'

interface PredictionHistoryProps {
  history: Array<{
    date: string
    prediction: string
    actual: string
    accuracy: 'correct' | 'incorrect' | 'partial'
  }>
}

export default function PredictionHistory({ history }: PredictionHistoryProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        📈 Prediction History
      </h2>
      
      <div className="space-y-4">
        {history.map((item, index) => (
          <div
            key={index}
            className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 py-2"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">{item.date}</span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  item.accuracy === 'correct'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : item.accuracy === 'partial'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}
              >
                {item.accuracy === 'correct' ? '✅ Correct' : item.accuracy === 'partial' ? '⚠️ Partial' : '❌ Incorrect'}
              </span>
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-300">
              <strong>Predicted:</strong> {item.prediction}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Actual:</strong> {item.actual}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          <strong>Overall Accuracy:</strong>{' '}
          <span className="text-cricket-green font-bold">
            {Math.round(
              (history.filter(h => h.accuracy === 'correct').length / history.length) * 100
            )}%
          </span>
        </div>
      </div>
    </div>
  )
}

