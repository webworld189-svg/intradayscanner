'use client'

import GlassCard from './GlassCard'

interface Player {
  name: string
  role: 'batsman' | 'bowler'
  runs?: number
  balls?: number
  wickets?: number
  overs?: number
  strikeRate?: number
  economy?: number
  form: 'excellent' | 'good' | 'average' | 'poor'
}

interface PlayerMiniCardProps {
  players: Player[]
  title: string
}

export default function PlayerMiniCard({ players, title }: PlayerMiniCardProps) {
  const getFormColor = (form: string) => {
    switch (form) {
      case 'excellent': return 'text-neon-green'
      case 'good': return 'text-neon-blue'
      case 'average': return 'text-gray-400'
      case 'poor': return 'text-neon-red'
      default: return 'text-gray-400'
    }
  }

  return (
    <GlassCard>
      <h3 className="text-xl font-heading font-extrabold mb-4 text-text-white">
        {title}
      </h3>
      
      <div className="space-y-3">
        {players.map((player, index) => (
          <div
            key={index}
            className="glass-strong rounded-lg p-4 border border-neon-blue/20 hover:border-neon-blue/50 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-heading font-semibold text-white">{player.name}</div>
                <div className="text-xs font-body text-gray-400 capitalize">{player.role}</div>
              </div>
              <div className={`text-sm font-mono font-bold ${getFormColor(player.form)}`}>
                {player.form.toUpperCase()}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-sm">
              {player.role === 'batsman' ? (
                <>
                  {player.runs !== undefined && (
                    <div>
                      <span className="text-gray-400 font-body">Runs: </span>
                      <span className="font-mono font-bold text-neon-blue">{player.runs}</span>
                    </div>
                  )}
                  {player.balls !== undefined && (
                    <div>
                      <span className="text-gray-400 font-body">Balls: </span>
                      <span className="font-mono font-bold text-white">{player.balls}</span>
                    </div>
                  )}
                  {player.strikeRate !== undefined && (
                    <div className="col-span-2">
                      <span className="text-gray-400 font-body">SR: </span>
                      <span className="font-mono font-bold text-neon-green">
                        {typeof player.strikeRate === 'number' ? player.strikeRate.toFixed(2) : player.strikeRate}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {player.wickets !== undefined && (
                    <div>
                      <span className="text-gray-400 font-body">Wickets: </span>
                      <span className="font-mono font-bold text-neon-red">{player.wickets}</span>
                    </div>
                  )}
                  {player.overs !== undefined && (
                    <div>
                      <span className="text-gray-400 font-body">Overs: </span>
                      <span className="font-mono font-bold text-white">{player.overs}</span>
                    </div>
                  )}
                  {player.economy !== undefined && (
                    <div className="col-span-2">
                      <span className="text-gray-400 font-body">Econ: </span>
                      <span className="font-mono font-bold text-neon-purple">
                        {typeof player.economy === 'number' ? player.economy.toFixed(2) : player.economy}
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}

