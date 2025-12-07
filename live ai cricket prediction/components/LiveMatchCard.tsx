'use client'

import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

interface LiveMatchCardProps {
  match: {
    id: string
    teams: string[]
    status: 'live' | 'upcoming' | 'completed'
    format: string
    tournament?: string
    score?: {
      [key: string]: { runs: number; wickets: number; overs: number }
    }
    winProbability?: { [key: string]: number }
  }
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

export default function LiveMatchCard({ match }: LiveMatchCardProps) {
  const team1 = match.teams[0]
  const team2 = match.teams[1]
  const team1Score = match.score?.[team1] || { runs: 0, wickets: 0, overs: 0 }
  const team2Score = match.score?.[team2] || { runs: 0, wickets: 0, overs: 0 }
  const team1Prob = match.winProbability?.[team1] || 50
  const team2Prob = match.winProbability?.[team2] || 50

  // Mini graph data
  const graphData = [
    { over: '0', team1: 0, team2: 0 },
    { over: '5', team1: 30, team2: 25 },
    { over: '10', team1: 45, team2: 40 },
    { over: '15', team1: 60, team2: 55 },
    { over: '20', team1: team1Score.runs || 0, team2: team2Score.runs || 0 },
  ]

  return (
    <Link href={`/match/${match.id}`}>
      <div className="glass rounded-xl p-6 min-w-[320px] hover:scale-105 transition-all duration-300 border-neon-blue/20 hover:border-neon-blue/50 hover:shadow-neon-blue">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {match.status === 'live' && (
              <span className="w-2 h-2 bg-neon-red rounded-full animate-pulse"></span>
            )}
            <span className="text-xs font-mono font-bold text-neon-blue uppercase">
              {match.status === 'live' ? 'LIVE' : match.format}
            </span>
          </div>
          {match.tournament && (
            <span className="text-xs font-body text-gray-400">{match.tournament}</span>
          )}
        </div>

        {/* Teams & Scores */}
        <div className="space-y-4 mb-4">
          {/* Team 1 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{countryFlags[team1] || '🏏'}</span>
                <span className="font-heading font-semibold text-white">{team1}</span>
              </div>
              {match.status === 'live' && (
                <div className="text-right">
                  <div className="font-mono font-bold text-neon-blue text-lg">
                    {team1Score.runs}/{team1Score.wickets}
                  </div>
                  <div className="text-xs text-gray-400">({team1Score.overs} ov)</div>
                </div>
              )}
            </div>
            <div className="h-2 bg-dark-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500"
                style={{ width: `${team1Prob}%` }}
              ></div>
            </div>
            <div className="text-xs font-mono font-bold text-neon-blue mt-1">
              {team1Prob}% Win
            </div>
          </div>

          {/* Team 2 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{countryFlags[team2] || '🏏'}</span>
                <span className="font-heading font-semibold text-white">{team2}</span>
              </div>
              {match.status === 'live' && (
                <div className="text-right">
                  <div className="font-mono font-bold text-neon-purple text-lg">
                    {team2Score.runs}/{team2Score.wickets}
                  </div>
                  <div className="text-xs text-gray-400">({team2Score.overs} ov)</div>
                </div>
              )}
            </div>
            <div className="h-2 bg-dark-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neon-purple to-neon-blue transition-all duration-500"
                style={{ width: `${team2Prob}%` }}
              ></div>
            </div>
            <div className="text-xs font-mono font-bold text-neon-purple mt-1">
              {team2Prob}% Win
            </div>
          </div>
        </div>

        {/* Mini Graph */}
        <div className="h-24 mb-4 glass-strong rounded-lg p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={graphData}>
              <defs>
                <linearGradient id="colorTeam1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00B4FF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00B4FF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTeam2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9B5CFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#9B5CFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="team1" stroke="#00B4FF" fillOpacity={1} fill="url(#colorTeam1)" />
              <Area type="monotone" dataKey="team2" stroke="#9B5CFF" fillOpacity={1} fill="url(#colorTeam2)" />
              <XAxis dataKey="over" hide />
              <YAxis hide />
              <Tooltip contentStyle={{ display: 'none' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* CTA */}
        <button className="w-full bg-gradient-primary text-white font-heading font-extrabold py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow-neon-blue">
          {match.status === 'live' ? 'Watch Live' : 'View Details'}
        </button>
      </div>
    </Link>
  )
}

