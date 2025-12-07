'use client'

import GlassCard from './GlassCard'
import Tabs from './Tabs'

interface Player {
  name: string
  runs: number
  balls: number
  fours: number
  sixes: number
  strikeRate: number
  out?: string
  bowler?: string
}

interface Bowler {
  name: string
  overs: number
  maidens: number
  runs: number
  wickets: number
  economy: number
}

interface FullScorecardProps {
  team1: string
  team2: string
  team1Score: {
    runs: number
    wickets: number
    overs: number
    players: Player[]
    bowlers: Bowler[]
  }
  team2Score: {
    runs: number
    wickets: number
    overs: number
    players: Player[]
    bowlers: Bowler[]
  }
}

export default function FullScorecard({ team1, team2, team1Score, team2Score }: FullScorecardProps) {
  const tabs = [
    {
      id: 'team1',
      label: team1,
      content: (
        <div className="space-y-6">
          {/* Batting */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-3 text-neon-blue">Batting</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neon-blue/20">
                    <th className="text-left py-2 px-3 font-body text-sm text-gray-400">Batsman</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">R</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">B</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">4s</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">6s</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">SR</th>
                  </tr>
                </thead>
                <tbody>
                  {team1Score.players.map((player, index) => (
                    <tr key={index} className="border-b border-neon-blue/10 hover:bg-neon-blue/5 transition-colors">
                      <td className="py-2 px-3">
                        <div className="font-body text-white">{player.name}</div>
                        {player.out && (
                          <div className="text-xs text-gray-500 font-body">{player.out}</div>
                        )}
                      </td>
                      <td className="text-right py-2 px-3 font-mono font-bold text-neon-blue">{player.runs}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{player.balls}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-green">{player.fours}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-purple">{player.sixes}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-blue">
                        {typeof player.strikeRate === 'number' ? player.strikeRate.toFixed(2) : player.strikeRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bowling */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-3 text-neon-purple">Bowling</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neon-purple/20">
                    <th className="text-left py-2 px-3 font-body text-sm text-gray-400">Bowler</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">O</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">M</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">R</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">W</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">Econ</th>
                  </tr>
                </thead>
                <tbody>
                  {team1Score.bowlers.map((bowler, index) => (
                    <tr key={index} className="border-b border-neon-purple/10 hover:bg-neon-purple/5 transition-colors">
                      <td className="py-2 px-3 font-body text-white">{bowler.name}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{bowler.overs}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{bowler.maidens}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-red">{bowler.runs}</td>
                      <td className="text-right py-2 px-3 font-mono font-bold text-neon-green">{bowler.wickets}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-purple">
                        {typeof bowler.economy === 'number' ? bowler.economy.toFixed(2) : bowler.economy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'team2',
      label: team2,
      content: (
        <div className="space-y-6">
          {/* Batting */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-3 text-neon-purple">Batting</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neon-purple/20">
                    <th className="text-left py-2 px-3 font-body text-sm text-gray-400">Batsman</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">R</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">B</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">4s</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">6s</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">SR</th>
                  </tr>
                </thead>
                <tbody>
                  {team2Score.players.map((player, index) => (
                    <tr key={index} className="border-b border-neon-purple/10 hover:bg-neon-purple/5 transition-colors">
                      <td className="py-2 px-3">
                        <div className="font-body text-white">{player.name}</div>
                        {player.out && (
                          <div className="text-xs text-gray-500 font-body">{player.out}</div>
                        )}
                      </td>
                      <td className="text-right py-2 px-3 font-mono font-bold text-neon-purple">{player.runs}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{player.balls}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-green">{player.fours}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-purple">{player.sixes}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-purple">
                        {typeof player.strikeRate === 'number' ? player.strikeRate.toFixed(2) : player.strikeRate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bowling */}
          <div>
            <h4 className="text-lg font-heading font-semibold mb-3 text-neon-blue">Bowling</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neon-blue/20">
                    <th className="text-left py-2 px-3 font-body text-sm text-gray-400">Bowler</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">O</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">M</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">R</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">W</th>
                    <th className="text-right py-2 px-3 font-body text-sm text-gray-400">Econ</th>
                  </tr>
                </thead>
                <tbody>
                  {team2Score.bowlers.map((bowler, index) => (
                    <tr key={index} className="border-b border-neon-blue/10 hover:bg-neon-blue/5 transition-colors">
                      <td className="py-2 px-3 font-body text-white">{bowler.name}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{bowler.overs}</td>
                      <td className="text-right py-2 px-3 font-mono text-gray-300">{bowler.maidens}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-red">{bowler.runs}</td>
                      <td className="text-right py-2 px-3 font-mono font-bold text-neon-green">{bowler.wickets}</td>
                      <td className="text-right py-2 px-3 font-mono text-neon-blue">{bowler.economy.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <GlassCard>
      <h2 className="text-2xl font-heading font-extrabold mb-6 text-text-white">
        Full Scorecard
      </h2>
      <Tabs tabs={tabs} defaultTab="team1" />
    </GlassCard>
  )
}

