'use client'

import GlassCard from './GlassCard'

interface TimelineItem {
  ball: string
  over: number
  ballNumber: number
  prediction: {
    runs: number
    wicket: boolean
    boundary: boolean
  }
  actual?: {
    runs: number
    wicket: boolean
    boundary: boolean
  }
  accuracy: 'correct' | 'incorrect' | 'partial'
  timestamp: string
}

interface PredictionTimelineProps {
  predictions: TimelineItem[]
  newestFirst?: boolean
}

export default function PredictionTimeline({ predictions, newestFirst = true }: PredictionTimelineProps) {
  const sortedPredictions = newestFirst
    ? [...predictions].reverse()
    : predictions

  const getAccuracyColor = (accuracy: string) => {
    switch (accuracy) {
      case 'correct': return 'border-neon-green/50 bg-neon-green/10'
      case 'incorrect': return 'border-neon-red/50 bg-neon-red/10'
      case 'partial': return 'border-neon-blue/50 bg-neon-blue/10'
      default: return 'border-neon-blue/20'
    }
  }

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Prediction Timeline
        </h3>
        <div className="text-xs font-body text-gray-400">
          {newestFirst ? 'Newest First' : 'Oldest First'}
        </div>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-hide">
        {sortedPredictions.map((item, index) => (
          <div
            key={index}
            className={`glass-strong rounded-lg p-4 border transition-all duration-300 ${getAccuracyColor(item.accuracy)}`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-neon-blue">
                  {item.over}.{item.ballNumber}
                </span>
                <span className="text-xs font-body text-gray-400">{item.timestamp}</span>
              </div>
              <div className={`text-xs font-mono font-bold px-2 py-1 rounded ${
                item.accuracy === 'correct' ? 'bg-neon-green/20 text-neon-green' :
                item.accuracy === 'incorrect' ? 'bg-neon-red/20 text-neon-red' :
                'bg-neon-blue/20 text-neon-blue'
              }`}>
                {item.accuracy.toUpperCase()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Prediction */}
              <div>
                <div className="text-xs font-body text-gray-400 mb-1">Prediction</div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-neon-blue">
                    {item.prediction.runs} {item.prediction.runs === 1 ? 'run' : 'runs'}
                  </span>
                  {item.prediction.wicket && (
                    <span className="text-xs px-2 py-1 glass rounded-full text-neon-red font-mono font-bold">
                      W
                    </span>
                  )}
                  {item.prediction.boundary && (
                    <span className="text-xs px-2 py-1 glass rounded-full text-neon-purple font-mono font-bold">
                      {item.prediction.runs === 4 ? '4' : '6'}
                    </span>
                  )}
                </div>
              </div>

              {/* Actual */}
              {item.actual && (
                <div>
                  <div className="text-xs font-body text-gray-400 mb-1">Actual</div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-white">
                      {item.actual.runs} {item.actual.runs === 1 ? 'run' : 'runs'}
                    </span>
                    {item.actual.wicket && (
                      <span className="text-xs px-2 py-1 glass rounded-full text-neon-red font-mono font-bold">
                        W
                      </span>
                    )}
                    {item.actual.boundary && (
                      <span className="text-xs px-2 py-1 glass rounded-full text-neon-purple font-mono font-bold">
                        {item.actual.runs === 4 ? '4' : '6'}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}

