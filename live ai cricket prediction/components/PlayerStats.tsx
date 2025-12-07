'use client'

interface Player {
  name: string
  role: 'batsman' | 'bowler' | 'all-rounder'
  runs?: number
  wickets?: number
  average?: number
  strikeRate?: number
}

interface PlayerStatsProps {
  players: Player[]
  title: string
}

export default function PlayerStats({ players, title }: PlayerStatsProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {title}
      </h3>
      <div className="space-y-4">
        {players.map((player, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg border-l-4 border-cricket-green"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-bold text-cricket-green">
                  #{index + 1}
                </span>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">
                    {player.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {player.role}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              {player.runs !== undefined && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Runs: </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {player.runs}
                  </span>
                </div>
              )}
              {player.wickets !== undefined && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Wickets: </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {player.wickets}
                  </span>
                </div>
              )}
              {player.average !== undefined && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Avg: </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {player.average}
                  </span>
                </div>
              )}
              {player.strikeRate !== undefined && (
                <div>
                  <span className="text-gray-600 dark:text-gray-400">SR: </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {player.strikeRate}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

