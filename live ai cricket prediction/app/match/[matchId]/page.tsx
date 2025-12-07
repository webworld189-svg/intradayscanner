'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LiveScoreHeader from '@/components/LiveScoreHeader'
import BallByBallCommentary from '@/components/BallByBallCommentary'
import WinProbabilityGraph from '@/components/WinProbabilityGraph'
import MomentumMeter from '@/components/MomentumMeter'
import PlayerMiniCard from '@/components/PlayerMiniCard'
import PartnershipChart from '@/components/PartnershipChart'
import FullScorecard from '@/components/FullScorecard'
import Last5Matches from '@/components/Last5Matches'
import HeadToHead from '@/components/HeadToHead'
import FantasyTipsPanel from '@/components/FantasyTipsPanel'
import PushNotifications from '@/components/PushNotifications'

interface MatchData {
  teams: string[]
  date: string
  venue: string
  status?: string
  format?: string
  scores: {
    [key: string]: {
      runs: number
      wickets: number
      overs: number
      runRate?: number
    }
  }
  winProbability: { [key: string]: number }
  winProbabilityHistory: Array<{
    over: number
    team1: number
    team2: number
  }>
  currentOver?: number
  currentBall?: number
  commentary: Array<{
    ball: string
    over: number
    ballNumber: number
    commentary: string
    runs: number
    isWicket: boolean
    isBoundary: boolean
    batsman?: string
    bowler?: string
  }>
  aiPrediction: {
    dotBall: number
    runBall: number
    boundary: number
    wicket: number
  }
  momentum: {
    team1: number
    team2: number
  }
  currentBatsmen: Array<{
    name: string
    role: 'batsman'
    runs: number
    balls: number
    strikeRate: number
    form: 'excellent' | 'good' | 'average' | 'poor'
  }>
  currentBowlers: Array<{
    name: string
    role: 'bowler'
    wickets: number
    overs: number
    economy: number
    form: 'excellent' | 'good' | 'average' | 'poor'
  }>
  partnership: {
    runs: number
    balls: number
    history: Array<{
      over: number
      runs: number
      partnership: number
    }>
  }
  scorecard: {
    team1: {
      runs: number
      wickets: number
      overs: number
      players: Array<{
        name: string
        runs: number
        balls: number
        fours: number
        sixes: number
        strikeRate: number
        out?: string
      }>
      bowlers: Array<{
        name: string
        overs: number
        maidens: number
        runs: number
        wickets: number
        economy: number
      }>
    }
    team2: {
      runs: number
      wickets: number
      overs: number
      players: Array<{
        name: string
        runs: number
        balls: number
        fours: number
        sixes: number
        strikeRate: number
        out?: string
      }>
      bowlers: Array<{
        name: string
        overs: number
        maidens: number
        runs: number
        wickets: number
        economy: number
      }>
    }
  }
  last5Matches: {
    team1: Array<{
      opponent: string
      result: 'won' | 'lost' | 'draw'
      score: string
      date: string
    }>
    team2: Array<{
      opponent: string
      result: 'won' | 'lost' | 'draw'
      score: string
      date: string
    }>
  }
  headToHead: {
    team1Wins: number
    team2Wins: number
    draws: number
    totalMatches: number
    lastMeeting?: {
      date: string
      winner: string
      score: string
    }
  }
}

export default function MatchPage() {
  const params = useParams()
  const matchId = params.matchId as string
  const [matchData, setMatchData] = useState<MatchData | null>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Generate default history if not available
  const generateDefaultHistory = (teams: string[]) => {
    const history = []
    for (let i = 0; i <= 20; i++) {
      history.push({
        over: i,
        team1: 50 + Math.sin(i / 2) * 20,
        team2: 50 - Math.sin(i / 2) * 20,
      })
    }
    return history
  }

  // Generate default scorecard
  const generateDefaultScorecard = (teams: string[]) => {
    return {
      team1: {
        runs: 0,
        wickets: 0,
        overs: 0,
        players: [],
        bowlers: [],
      },
      team2: {
        runs: 0,
        wickets: 0,
        overs: 0,
        players: [],
        bowlers: [],
      },
    }
  }

  const fetchMatchData = async () => {
    try {
      const response = await fetch(`/api/full-match/${matchId}`)
      const data = await response.json()
      
      // Transform data to match our interface
      const transformedData: MatchData = {
        teams: data.teams || [],
        date: data.date || '',
        venue: data.venue || '',
        status: data.status || 'live',
        format: data.format || 'T20',
        scores: data.scores || {},
        winProbability: data.winProbability || {},
        winProbabilityHistory: data.winProbabilityHistory || generateDefaultHistory(data.teams || []),
        currentOver: data.currentOver,
        currentBall: data.currentBall,
        commentary: data.commentary || [],
        aiPrediction: data.aiPrediction || {
          dotBall: 30,
          runBall: 45,
          boundary: 20,
          wicket: 5,
        },
        momentum: data.momentum || {
          team1: 50,
          team2: 50,
        },
        currentBatsmen: data.currentBatsmen || [],
        currentBowlers: data.currentBowlers || [],
        partnership: data.partnership || {
          runs: 0,
          balls: 0,
          history: [],
        },
        scorecard: data.scorecard || generateDefaultScorecard(data.teams || []),
        last5Matches: data.last5Matches || {
          team1: [],
          team2: [],
        },
        headToHead: data.headToHead || {
          team1Wins: 0,
          team2Wins: 0,
          draws: 0,
          totalMatches: 0,
        },
      }
      
      setMatchData(transformedData)
    } catch (error) {
      console.error('Error fetching match data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMatchData()
    const interval = setInterval(() => {
      fetchMatchData()
      setLastUpdated(new Date())
    }, 30000) // Auto-refresh every 30 seconds
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchId])

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neon-blue"></div>
            <p className="mt-4 text-gray-400 font-body">Loading match data...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!matchData) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-400 font-body">Match not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      {/* Sticky Top Score Header */}
      <LiveScoreHeader
        teams={matchData.teams}
        scores={matchData.scores}
        winProbability={matchData.winProbability}
        currentOver={matchData.currentOver}
        currentBall={matchData.currentBall}
      />

      <div className="container mx-auto px-4 py-6">
        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Panel: Commentary + AI Prediction */}
          <div className="lg:col-span-2 space-y-6">
            <BallByBallCommentary
              commentary={matchData.commentary}
              aiPrediction={matchData.aiPrediction}
            />
          </div>

          {/* Right Panel: Stats */}
          <div className="space-y-6">
            <WinProbabilityGraph
              team1={matchData.teams[0]}
              team2={matchData.teams[1]}
              probabilityHistory={matchData.winProbabilityHistory}
            />
            <MomentumMeter
              team1={matchData.teams[0]}
              team2={matchData.teams[1]}
              team1Momentum={matchData.momentum.team1}
              team2Momentum={matchData.momentum.team2}
            />
            {matchData.currentBatsmen.length > 0 && (
              <PlayerMiniCard
                players={matchData.currentBatsmen}
                title="Current Batsmen"
              />
            )}
            {matchData.currentBowlers.length > 0 && (
              <PlayerMiniCard
                players={matchData.currentBowlers}
                title="Current Bowlers"
              />
            )}
            <PartnershipChart
              partnership={matchData.partnership.history}
              currentPartnership={matchData.partnership.runs}
              balls={matchData.partnership.balls}
            />
            <FantasyTipsPanel matchId={matchId} />
            <PushNotifications />
          </div>
        </div>

        {/* Bottom Section: Scorecard, Stats, Head-to-Head */}
        <div className="space-y-6">
          <FullScorecard
            team1={matchData.teams[0]}
            team2={matchData.teams[1]}
            team1Score={matchData.scorecard.team1}
            team2Score={matchData.scorecard.team2}
          />
          <Last5Matches
            team1={matchData.teams[0]}
            team2={matchData.teams[1]}
            team1Last5={matchData.last5Matches.team1}
            team2Last5={matchData.last5Matches.team2}
          />
          <HeadToHead
            team1={matchData.teams[0]}
            team2={matchData.teams[1]}
            stats={matchData.headToHead}
          />
        </div>

        {/* Last Updated */}
        <div className="mt-6 text-center text-sm text-gray-500 font-body">
          Last updated: {lastUpdated.toLocaleTimeString()} (Auto-refreshes every 30 seconds)
        </div>
      </div>

      <Footer />
    </div>
  )
}
