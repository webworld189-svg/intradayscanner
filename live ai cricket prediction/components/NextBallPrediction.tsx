'use client'

interface NextBallPredictionProps {
  nextBall: Array<{
    ballType: string
    runProbability: number
    wicketProbability: number
  }>
}

export default function NextBallPrediction({ nextBall }: NextBallPredictionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Next Ball Prediction
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {nextBall.map((ball, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg border-2 border-purple-200 dark:border-gray-500"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {ball.ballType}
              </h3>
              <span className="text-2xl">⚾</span>
            </div>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">Run Probability</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {ball.runProbability}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${ball.runProbability}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">Wicket Probability</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {ball.wicketProbability}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${ball.wicketProbability}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

