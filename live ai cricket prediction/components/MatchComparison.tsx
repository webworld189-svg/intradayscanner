'use client'

interface MatchComparisonProps {
  team1: string
  team2: string
  team1Stats: {
    wins: number
    losses: number
    draws: number
    last5Matches: string[]
  }
  team2Stats: {
    wins: number
    losses: number
    draws: number
    last5Matches: string[]
  }
}

export default function MatchComparison({
  team1,
  team2,
  team1Stats,
  team2Stats,
}: MatchComparisonProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        📊 Head-to-Head Comparison
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Team 1 Stats */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            {team1}
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Wins:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team1Stats.wins}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Losses:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team1Stats.losses}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Draws:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team1Stats.draws}</span>
            </div>
            <div className="mt-4">
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Last 5 Matches:</div>
              <div className="flex gap-2">
                {team1Stats.last5Matches.map((result, i) => (
                  <span
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      result === 'W'
                        ? 'bg-green-500 text-white'
                        : result === 'L'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-400 text-white'
                    }`}
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team 2 Stats */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-700 dark:to-gray-600 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            {team2}
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Wins:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team2Stats.wins}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Losses:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team2Stats.losses}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Draws:</span>
              <span className="font-bold text-gray-900 dark:text-white">{team2Stats.draws}</span>
            </div>
            <div className="mt-4">
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Last 5 Matches:</div>
              <div className="flex gap-2">
                {team2Stats.last5Matches.map((result, i) => (
                  <span
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      result === 'W'
                        ? 'bg-green-500 text-white'
                        : result === 'L'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-400 text-white'
                    }`}
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

