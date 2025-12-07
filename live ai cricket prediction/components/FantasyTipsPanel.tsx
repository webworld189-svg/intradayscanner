'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'
import Tabs from './Tabs'

interface FantasyTip {
  player: string
  role: 'batsman' | 'bowler' | 'all-rounder'
  points: number
  reason: string
  confidence: number
}

interface FantasyTipsPanelProps {
  matchId?: string
  tips?: FantasyTip[]
}

export default function FantasyTipsPanel({ matchId, tips }: FantasyTipsPanelProps) {
  const [selectedRole, setSelectedRole] = useState<'all' | 'batsman' | 'bowler' | 'all-rounder'>('all')

  // Mock tips if not provided
  const defaultTips: FantasyTip[] = [
    {
      player: 'Player 1',
      role: 'batsman',
      points: 85,
      reason: 'Excellent form, high strike rate, good against current bowling attack',
      confidence: 90,
    },
    {
      player: 'Player 2',
      role: 'bowler',
      points: 78,
      reason: 'Strong economy rate, wicket-taking ability, favorable pitch conditions',
      confidence: 85,
    },
    {
      player: 'Player 3',
      role: 'all-rounder',
      points: 92,
      reason: 'Can contribute with both bat and ball, high fantasy value',
      confidence: 95,
    },
    {
      player: 'Player 4',
      role: 'batsman',
      points: 72,
      reason: 'Consistent performer, good recent form',
      confidence: 75,
    },
  ]

  const displayTips = tips || defaultTips

  const filteredTips = selectedRole === 'all'
    ? displayTips
    : displayTips.filter(tip => tip.role === selectedRole)

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return 'text-neon-green'
    if (confidence >= 70) return 'text-neon-blue'
    if (confidence >= 55) return 'text-neon-purple'
    return 'text-gray-400'
  }

  const tabs = [
    {
      id: 'all',
      label: 'All',
      content: (
        <div className="space-y-4">
          {filteredTips.map((tip, index) => (
            <div
              key={index}
              className="glass-strong rounded-lg p-4 border border-neon-blue/20 hover:border-neon-blue/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {tip.role === 'batsman' ? '🏏' : tip.role === 'bowler' ? '🎯' : '⭐'}
                    </span>
                    <div>
                      <div className="font-heading font-extrabold text-white text-lg">
                        {tip.player}
                      </div>
                      <div className="text-xs font-body text-gray-400 capitalize">
                        {tip.role.replace('-', ' ')}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm font-body text-gray-300 mb-2">
                    {tip.reason}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-neon-green mb-1">
                    {tip.points}
                  </div>
                  <div className={`text-xs font-mono font-bold ${getConfidenceColor(tip.confidence)}`}>
                    {tip.confidence}%
                  </div>
                </div>
              </div>
              <div className="h-2 bg-dark-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-success transition-all duration-500"
                  style={{ width: `${tip.confidence}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'batsman',
      label: 'Batsmen',
      content: (
        <div className="space-y-4">
          {filteredTips.filter(t => t.role === 'batsman').map((tip, index) => (
            <div
              key={index}
              className="glass-strong rounded-lg p-4 border border-neon-green/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏏</span>
                  <div>
                    <div className="font-heading font-extrabold text-white">{tip.player}</div>
                    <div className="text-xs font-body text-gray-400">{tip.reason}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-mono font-bold text-neon-green">{tip.points}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'bowler',
      label: 'Bowlers',
      content: (
        <div className="space-y-4">
          {filteredTips.filter(t => t.role === 'bowler').map((tip, index) => (
            <div
              key={index}
              className="glass-strong rounded-lg p-4 border border-neon-red/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <div className="font-heading font-extrabold text-white">{tip.player}</div>
                    <div className="text-xs font-body text-gray-400">{tip.reason}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-mono font-bold text-neon-red">{tip.points}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'all-rounder',
      label: 'All-Rounders',
      content: (
        <div className="space-y-4">
          {filteredTips.filter(t => t.role === 'all-rounder').map((tip, index) => (
            <div
              key={index}
              className="glass-strong rounded-lg p-4 border border-neon-purple/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <div className="font-heading font-extrabold text-white">{tip.player}</div>
                    <div className="text-xs font-body text-gray-400">{tip.reason}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-mono font-bold text-neon-purple">{tip.points}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <GlassCard>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">🎮</span>
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Fantasy Tips
        </h3>
      </div>

      <Tabs tabs={tabs} defaultTab="all" />
    </GlassCard>
  )
}

