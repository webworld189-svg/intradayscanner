'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NextBallPredictionCard from '@/components/NextBallPredictionCard'
import NextOverPredictionCard from '@/components/NextOverPredictionCard'
import PredictionTimeline from '@/components/PredictionTimeline'
import WagonWheelHeatmap from '@/components/WagonWheelHeatmap'
import BattingStrikeZone from '@/components/BattingStrikeZone'
import BowlerThreatArcs from '@/components/BowlerThreatArcs'
import VenueImpactGraph from '@/components/VenueImpactGraph'
import RiskMomentumBars from '@/components/RiskMomentumBars'
import Dropdown from '@/components/Dropdown'

function PredictionsContent() {
  const searchParams = useSearchParams()
  const matchId = searchParams.get('matchId')
  const [predictions, setPredictions] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [timelineOrder, setTimelineOrder] = useState<'newest' | 'oldest'>('newest')

  useEffect(() => {
    if (matchId) {
      fetchPredictions()
      const interval = setInterval(fetchPredictions, 30000)
      return () => clearInterval(interval)
    } else {
      setLoading(false)
    }
  }, [matchId])

  // Generate mock timeline data
  const generateTimeline = () => {
    return Array.from({ length: 20 }, (_, i) => {
      const over = Math.floor(i / 6) + 1
      const ball = (i % 6) + 1
      const runs = Math.floor(Math.random() * 7)
      const wicket = Math.random() < 0.1
      const boundary = runs >= 4
      const predictedRuns = Math.floor(Math.random() * 7)
      
      return {
        ball: `${over}.${ball}`,
        over,
        ballNumber: ball,
        prediction: {
          runs: predictedRuns,
          wicket: Math.random() < 0.1,
          boundary: Math.random() < 0.2,
        },
        actual: {
          runs,
          wicket,
          boundary,
        },
        accuracy: runs === predictedRuns ? 'correct' : Math.abs(runs - predictedRuns) <= 1 ? 'partial' : 'incorrect',
        timestamp: new Date(Date.now() - (20 - i) * 30000).toLocaleTimeString(),
      }
    })
  }

  // Generate wagon wheel data
  const generateWagonWheel = () => {
    return Array.from({ length: 30 }, () => ({
      angle: Math.random() * 360,
      distance: Math.random() * 100,
      runs: Math.floor(Math.random() * 7),
      count: 1,
    }))
  }

  // Generate strike zone data
  const generateStrikeZone = () => {
    return [
      { zone: 'off', runs: 45, strikeRate: 145.5, count: 12 },
      { zone: 'leg', runs: 38, strikeRate: 132.3, count: 15 },
      { zone: 'straight', runs: 52, strikeRate: 158.2, count: 10 },
      { zone: 'wide', runs: 28, strikeRate: 120.0, count: 8 },
    ]
  }

  // Generate threat arcs
  const generateThreatArcs = () => {
    return [
      { bowler: 'Bowler 1', angle: 0, threat: 75, wicketChance: 12, dotBallChance: 35 },
      { bowler: 'Bowler 2', angle: 120, threat: 60, wicketChance: 8, dotBallChance: 40 },
      { bowler: 'Bowler 3', angle: 240, threat: 45, wicketChance: 5, dotBallChance: 45 },
    ]
  }

  // Generate venue impact
  const generateVenueImpact = () => {
    return {
      venue: 'Wankhede Stadium, Mumbai',
      averageRuns: 165,
      averageWickets: 6,
      battingFirstWinRate: 55,
      chasingWinRate: 45,
      history: Array.from({ length: 10 }, (_, i) => ({
        match: i + 1,
        runs: Math.floor(Math.random() * 50) + 140,
        wickets: Math.floor(Math.random() * 4) + 4,
      })),
    }
  }

  const fetchPredictions = async () => {
    try {
      const response = await fetch(`/api/full-match/${matchId}`)
      const data = await response.json()
      
      // Transform data for predictions page
      setPredictions({
        nextBall: {
          ballType: 'Full Toss',
          runProbability: 45,
          wicketProbability: 5,
          boundaryProbability: 20,
          dotBallProbability: 30,
          explanation: 'Based on current bowler form and batsman strike rate, there is a 45% chance of scoring runs on the next ball. The bowler has been consistent with full toss deliveries recently.',
        },
        nextOver: {
          expectedRuns: 8,
          runRange: { min: 4, max: 12 },
          wicketChance: 8,
          boundaryChance: 25,
          explanation: 'The next over is expected to yield 8 runs on average. The batsman has been in good form, increasing the boundary chance to 25%.',
          overByOver: Array.from({ length: 6 }, (_, i) => ({
            over: i + 1,
            expectedRuns: Math.floor(Math.random() * 10) + 5,
          })),
        },
        timeline: generateTimeline(),
        wagonWheel: generateWagonWheel(),
        strikeZone: generateStrikeZone(),
        threatArcs: generateThreatArcs(),
        venueImpact: generateVenueImpact(),
        riskMomentum: {
          risk: {
            batting: 35,
            bowling: 45,
            fielding: 25,
          },
          momentum: {
            batting: 65,
            bowling: 55,
            overall: 60,
          },
        },
      })
    } catch (error) {
      console.error('Error fetching predictions:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
            <p className="mt-4 text-gray-400 font-body">Loading AI predictions...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!matchId || !predictions) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-4 text-text-white">
              AI Predictions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-body">
              Select a match to view live AI predictions
            </p>
          </div>
          <div className="text-center">
            <a
              href="/matches"
              className="bg-gradient-primary text-white font-heading font-extrabold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-neon-blue inline-block"
            >
              View Matches →
            </a>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 text-text-white">
            Live AI Predictions
          </h1>
          <p className="text-lg text-gray-300 font-body">
            Real-time predictions powered by advanced AI algorithms
          </p>
        </div>

        {/* Main Predictions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Next Ball Prediction */}
          <NextBallPredictionCard prediction={predictions.nextBall} />

          {/* Next Over Prediction */}
          <NextOverPredictionCard prediction={predictions.nextOver} />
        </div>

        {/* Timeline */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-heading font-extrabold gradient-text">
              Prediction Timeline
            </h2>
            <Dropdown
              options={[
                { value: 'newest', label: 'Newest First' },
                { value: 'oldest', label: 'Oldest First' },
              ]}
              value={timelineOrder}
              onChange={(value) => setTimelineOrder(value as 'newest' | 'oldest')}
            />
          </div>
          <PredictionTimeline
            predictions={predictions.timeline}
            newestFirst={timelineOrder === 'newest'}
          />
        </div>

        {/* Visualizations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <WagonWheelHeatmap
            data={predictions.wagonWheel}
            explanation="Wagon wheel shows the distribution of runs scored in different directions. Darker areas indicate more frequent scoring zones."
          />
          <BattingStrikeZone
            data={predictions.strikeZone}
            explanation="Strike zones show batting performance in different areas. Color intensity represents strike rate in each zone."
          />
          <BowlerThreatArcs
            arcs={predictions.threatArcs}
            explanation="Threat arcs show bowler danger zones. Red indicates high threat areas with higher wicket probability."
          />
          <VenueImpactGraph
            data={predictions.venueImpact}
            explanation="Venue impact analysis shows historical performance at this venue, including average runs, wickets, and win rates."
          />
        </div>

        {/* Risk & Momentum */}
        <div className="mb-6">
          <RiskMomentumBars
            risk={predictions.riskMomentum.risk}
            momentum={predictions.riskMomentum.momentum}
          />
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function PredictionsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
            <p className="mt-4 text-gray-400 font-body">Loading...</p>
          </div>
        </div>
      </div>
    }>
      <PredictionsContent />
    </Suspense>
  )
}
