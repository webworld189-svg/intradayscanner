'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'

interface CommentaryItem {
  ball: string
  over: number
  ballNumber: number
  commentary: string
  runs: number
  isWicket: boolean
  isBoundary: boolean
  batsman?: string
  bowler?: string
}

interface BallByBallCommentaryProps {
  commentary: CommentaryItem[]
  aiPrediction?: {
    dotBall: number
    runBall: number
    boundary: number
    wicket: number
  }
}

export default function BallByBallCommentary({ commentary, aiPrediction }: BallByBallCommentaryProps) {
  const [expanded, setExpanded] = useState(true)

  return (
    <GlassCard className="h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-heading font-extrabold gradient-text">
          Ball-by-Ball Commentary
        </h2>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-neon-blue hover:text-neon-purple transition-colors"
        >
          {expanded ? '▼' : '▶'}
        </button>
      </div>

      {/* AI Prediction Stats */}
      {aiPrediction && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-blue/20">
            <div className="text-xs font-body text-gray-400 mb-1">Dot Ball</div>
            <div className="text-2xl font-mono font-bold text-neon-blue">{aiPrediction.dotBall}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-green/20">
            <div className="text-xs font-body text-gray-400 mb-1">Run Ball</div>
            <div className="text-2xl font-mono font-bold text-neon-green">{aiPrediction.runBall}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-purple/20">
            <div className="text-xs font-body text-gray-400 mb-1">Boundary</div>
            <div className="text-2xl font-mono font-bold text-neon-purple">{aiPrediction.boundary}%</div>
          </div>
          <div className="glass-strong rounded-lg p-3 text-center border border-neon-red/20">
            <div className="text-xs font-body text-gray-400 mb-1">Wicket</div>
            <div className="text-2xl font-mono font-bold text-neon-red">{aiPrediction.wicket}%</div>
          </div>
        </div>
      )}

      {/* Commentary List */}
      {expanded && (
        <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-hide">
          {commentary.length > 0 ? (
            commentary.map((item, index) => (
              <div
                key={index}
                className={`glass-strong rounded-lg p-4 border transition-all duration-300 ${
                  item.isWicket
                    ? 'border-neon-red/30 bg-neon-red/5'
                    : item.isBoundary
                    ? 'border-neon-purple/30 bg-neon-purple/5'
                    : 'border-neon-blue/20'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-neon-blue">
                      {item.over}.{item.ballNumber}
                    </span>
                    {item.isWicket && (
                      <span className="text-xs px-2 py-1 glass rounded-full text-neon-red font-mono font-bold">
                        WICKET
                      </span>
                    )}
                    {item.isBoundary && (
                      <span className="text-xs px-2 py-1 glass rounded-full text-neon-purple font-mono font-bold">
                        {item.runs === 4 ? 'FOUR' : 'SIX'}
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-mono font-bold text-white">
                    {item.runs > 0 ? `+${item.runs}` : item.runs}
                  </div>
                </div>
                <p className="text-sm font-body text-gray-300 leading-relaxed">
                  {item.commentary}
                </p>
                {(item.batsman || item.bowler) && (
                  <div className="mt-2 text-xs text-gray-500 font-body">
                    {item.batsman && <span>Bat: {item.batsman}</span>}
                    {item.batsman && item.bowler && <span className="mx-2">•</span>}
                    {item.bowler && <span>Bowl: {item.bowler}</span>}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400 font-body">
              No commentary available yet
            </div>
          )}
        </div>
      )}
    </GlassCard>
  )
}

