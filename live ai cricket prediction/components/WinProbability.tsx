'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface WinProbabilityProps {
  winProbability: { [key: string]: number }
  teams: string[]
}

export default function WinProbability({
  winProbability,
  teams,
}: WinProbabilityProps) {
  const data = [
    { name: teams[0], value: winProbability[teams[0]] || 50 },
    { name: teams[1], value: winProbability[teams[1]] || 50 },
  ]

  const COLORS = ['#00A651', '#3B82F6']

  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Win Probability
      </h2>
      
      {/* Mobile: Horizontal Bar */}
      <div className="md:hidden space-y-4">
        {teams.map((team, index) => (
          <div key={team}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {team}
              </span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">
                {winProbability[team] || 50}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${
                  index === 0 ? 'bg-cricket-green' : 'bg-blue-500'
                }`}
                style={{ width: `${winProbability[team] || 50}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: Donut Chart */}
      <div className="hidden md:block">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-8 mt-4">
          {teams.map((team, index) => (
            <div key={team} className="text-center">
              <div
                className={`text-2xl font-bold ${
                  index === 0 ? 'text-cricket-green' : 'text-blue-500'
                }`}
              >
                {winProbability[team] || 50}%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{team}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

