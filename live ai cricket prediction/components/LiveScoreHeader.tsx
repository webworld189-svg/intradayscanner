'use client'

interface LiveScoreHeaderProps {
  teams: string[]
  scores: {
    [key: string]: {
      runs: number
      wickets: number
      overs: number
      runRate?: number
    }
  }
  winProbability: { [key: string]: number }
  currentOver?: number
  currentBall?: number
}

const countryFlags: { [key: string]: string } = {
  'India': '🇮🇳',
  'Australia': '🇦🇺',
  'England': '🇬🇧',
  'Pakistan': '🇵🇰',
  'New Zealand': '🇳🇿',
  'South Africa': '🇿🇦',
  'West Indies': '🇯🇲',
  'Bangladesh': '🇧🇩',
  'Sri Lanka': '🇱🇰',
  'Afghanistan': '🇦🇫',
}

export default function LiveScoreHeader({ teams, scores, winProbability, currentOver, currentBall }: LiveScoreHeaderProps) {
  const team1 = teams[0]
  const team2 = teams[1]
  const team1Score = scores[team1] || { runs: 0, wickets: 0, overs: 0, runRate: 0 }
  const team2Score = scores[team2] || { runs: 0, wickets: 0, overs: 0, runRate: 0 }
  const team1Prob = winProbability[team1] || 50
  const team2Prob = winProbability[team2] || 50

  return (
    <div className="sticky top-0 z-50 glass-strong border-b border-neon-blue/30 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        {/* Current Over Indicator */}
        {currentOver !== undefined && (
          <div className="text-center mb-3">
            <span className="text-xs font-mono font-bold text-neon-blue uppercase">
              Over {currentOver}.{currentBall || 0}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Team 1 */}
          <div className="glass rounded-xl p-4 border border-neon-blue/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{countryFlags[team1] || '🏏'}</span>
                <div>
                  <h3 className="font-heading font-extrabold text-white text-lg">{team1}</h3>
                  <div className="text-xs font-mono text-neon-blue">
                    {team1Score.runs}/{team1Score.wickets} ({team1Score.overs} ov)
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-neon-blue mb-1">
                  {team1Score.runs}
                </div>
                {team1Score.runRate && (
                  <div className="text-xs font-mono text-gray-400">
                    RR: {typeof team1Score.runRate === 'number' ? team1Score.runRate.toFixed(2) : team1Score.runRate}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-dark-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
                  style={{ width: `${team1Prob}%` }}
                ></div>
              </div>
              <div className="text-xs font-mono font-bold text-neon-blue min-w-[50px] text-right">
                {team1Prob}%
              </div>
            </div>
          </div>

          {/* Team 2 */}
          <div className="glass rounded-xl p-4 border border-neon-purple/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{countryFlags[team2] || '🏏'}</span>
                <div>
                  <h3 className="font-heading font-extrabold text-white text-lg">{team2}</h3>
                  <div className="text-xs font-mono text-neon-purple">
                    {team2Score.runs}/{team2Score.wickets} ({team2Score.overs} ov)
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-mono font-bold text-neon-purple mb-1">
                  {team2Score.runs}
                </div>
                {team2Score.runRate && (
                  <div className="text-xs font-mono text-gray-400">
                    RR: {typeof team2Score.runRate === 'number' ? team2Score.runRate.toFixed(2) : team2Score.runRate}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-dark-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neon-purple to-neon-blue transition-all duration-500"
                  style={{ width: `${team2Prob}%` }}
                ></div>
              </div>
              <div className="text-xs font-mono font-bold text-neon-purple min-w-[50px] text-right">
                {team2Prob}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

