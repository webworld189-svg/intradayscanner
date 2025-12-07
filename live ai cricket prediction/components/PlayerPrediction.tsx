'use client'

interface PlayerPredictionProps {
  players: {
    batsmen: string[]
    bowlers: string[]
  }
}

export default function PlayerPrediction({ players }: PlayerPredictionProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Top Player Predictions
      </h2>
      
      <div className="space-y-6">
        {/* Batsmen */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <span>🏏</span> Top Batsmen
          </h3>
          <div className="flex flex-col md:flex-row gap-3">
            {players.batsmen.map((player, index) => (
              <div
                key={index}
                className="flex-1 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg border-2 border-orange-200 dark:border-gray-500"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">#{index + 1}</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {player}
                    </div>
                  </div>
                  <div className="text-2xl">⭐</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bowlers */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <span>🎾</span> Top Bowlers
          </h3>
          <div className="flex flex-col md:flex-row gap-3">
            {players.bowlers.map((player, index) => (
              <div
                key={index}
                className="flex-1 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg border-2 border-blue-200 dark:border-gray-500"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">#{index + 1}</div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {player}
                    </div>
                  </div>
                  <div className="text-2xl">🔥</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

