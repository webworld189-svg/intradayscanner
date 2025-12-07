'use client'

import { useState } from 'react'
import GlassCard from './GlassCard'
import ProgressBar from './ProgressBar'

interface NextBallPredictionCardProps {
  prediction: {
    ballType: string
    runProbability: number
    wicketProbability: number
    boundaryProbability: number
    dotBallProbability: number
    explanation: string
  }
}

export default function NextBallPredictionCard({ prediction }: NextBallPredictionCardProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <GlassCard className="relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-heading font-extrabold gradient-text">
          Next Ball Prediction
        </h3>
        <div
          className="relative"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        >
          <button className="text-neon-blue hover:text-neon-purple transition-colors text-xl">
            ℹ️
          </button>
          {showTooltip && (
            <div className="absolute right-0 top-8 w-64 glass-strong rounded-lg p-3 border border-neon-blue/30 z-50 animate-slide-up">
              <p className="text-sm font-body text-gray-300">{prediction.explanation}</p>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Ball Type */}
        <div className="text-center p-4 glass-strong rounded-lg border border-neon-blue/30">
          <div className="text-sm font-body text-gray-400 mb-2">Predicted Ball Type</div>
          <div className="text-3xl font-mono font-bold text-neon-blue">{prediction.ballType}</div>
        </div>

        {/* Probabilities */}
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-body text-gray-300">Run Probability</span>
              <span className="text-sm font-mono font-bold text-neon-green">
                {prediction.runProbability}%
              </span>
            </div>
            <ProgressBar
              value={prediction.runProbability}
              color="green"
              animated
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-body text-gray-300">Boundary Probability</span>
              <span className="text-sm font-mono font-bold text-neon-purple">
                {prediction.boundaryProbability}%
              </span>
            </div>
            <ProgressBar
              value={prediction.boundaryProbability}
              color="purple"
              animated
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-body text-gray-300">Wicket Probability</span>
              <span className="text-sm font-mono font-bold text-neon-red">
                {prediction.wicketProbability}%
              </span>
            </div>
            <ProgressBar
              value={prediction.wicketProbability}
              color="red"
              animated
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-body text-gray-300">Dot Ball Probability</span>
              <span className="text-sm font-mono font-bold text-neon-blue">
                {prediction.dotBallProbability}%
              </span>
            </div>
            <ProgressBar
              value={prediction.dotBallProbability}
              color="blue"
              animated
            />
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

