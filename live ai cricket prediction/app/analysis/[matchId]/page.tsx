'use client'

import { useState, useEffect, Suspense } from 'react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SwipeableTabs from '@/components/SwipeableTabs'
import CollapsibleChart from '@/components/CollapsibleChart'
import PitchReport from '@/components/PitchReport'
import WeatherReport from '@/components/WeatherReport'
import HeadToHead from '@/components/HeadToHead'
import TeamForm from '@/components/TeamForm'
import PlayerVsOpponent from '@/components/PlayerVsOpponent'
import VenueStats from '@/components/VenueStats'
import RunWorm from '@/components/RunWorm'
import ManhattanGraph from '@/components/ManhattanGraph'
import PartnershipGraph from '@/components/PartnershipGraph'

export default function AnalysisPage() {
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
      <AnalysisContent />
    </Suspense>
  )
}

function AnalysisContent() {
  const params = useParams()
  const matchId = params.matchId as string
  const [analysisData, setAnalysisData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalysisData()
  }, [matchId])

  const fetchAnalysisData = async () => {
    try {
      const response = await fetch(`/api/full-match/${matchId}`)
      const data = await response.json()
      
      // Generate analysis data
      setAnalysisData({
        teams: data.teams || ['Team 1', 'Team 2'],
        pitch: {
          type: 'balanced',
          pace: 65,
          spin: 45,
          bounce: 70,
          moisture: 30,
          description: 'The pitch is well-balanced with good pace and bounce. Spinners may find some assistance as the match progresses. Batting first would be advantageous.',
          averageScore: 165,
          firstInningsAvg: 175,
          secondInningsAvg: 155,
        },
        weather: {
          condition: 'sunny',
          temperature: 28,
          humidity: 65,
          windSpeed: 12,
          precipitation: 5,
          description: 'Clear sunny conditions expected throughout the match. Low chance of rain. Perfect conditions for cricket.',
          forecast: [
            { time: '14:00', condition: 'sunny', temperature: 28, precipitation: 0 },
            { time: '15:00', condition: 'sunny', temperature: 29, precipitation: 0 },
            { time: '16:00', condition: 'cloudy', temperature: 27, precipitation: 10 },
            { time: '17:00', condition: 'sunny', temperature: 26, precipitation: 5 },
          ],
        },
        headToHead: {
          team1Wins: 12,
          team2Wins: 8,
          draws: 2,
          totalMatches: 22,
          lastMeeting: {
            date: '2025-12-01',
            winner: data.teams?.[0] || 'Team 1',
            score: `${data.teams?.[0] || 'Team 1'} 150/5 beat ${data.teams?.[1] || 'Team 2'} 145/6`,
          },
        },
        team1Form: {
          last5Matches: [
            { opponent: data.teams?.[1] || 'Team 2', result: 'won', score: '150/5', date: '2025-12-01' },
            { opponent: 'Team X', result: 'lost', score: '120/8', date: '2025-11-28' },
            { opponent: 'Team Y', result: 'won', score: '180/3', date: '2025-11-25' },
            { opponent: 'Team Z', result: 'won', score: '160/4', date: '2025-11-22' },
            { opponent: 'Team W', result: 'lost', score: '140/7', date: '2025-11-19' },
          ],
          winRate: 60,
          averageRuns: 152,
          averageWickets: 5,
          currentStreak: 'W-W-L',
        },
        team2Form: {
          last5Matches: [
            { opponent: data.teams?.[0] || 'Team 1', result: 'lost', score: '145/6', date: '2025-12-01' },
            { opponent: 'Team A', result: 'won', score: '170/2', date: '2025-11-29' },
            { opponent: 'Team B', result: 'lost', score: '130/9', date: '2025-11-26' },
            { opponent: 'Team C', result: 'won', score: '155/5', date: '2025-11-23' },
            { opponent: 'Team D', result: 'won', score: '165/4', date: '2025-11-20' },
          ],
          winRate: 40,
          averageRuns: 153,
          averageWickets: 6,
          currentStreak: 'L-W-L',
        },
        playerStats: [
          {
            player: 'Player 1',
            opponent: data.teams?.[1] || 'Team 2',
            type: 'batsman' as const,
            stats: {
              matches: 8,
              runs: 342,
              wickets: 0,
              average: 42.75,
              strikeRate: 145.5,
              history: Array.from({ length: 8 }, (_, i) => ({
                match: `Match ${i + 1}`,
                runs: Math.floor(Math.random() * 60) + 20,
                performance: Math.floor(Math.random() * 40) + 50,
              })),
            },
          },
          {
            player: 'Bowler 1',
            opponent: data.teams?.[0] || 'Team 1',
            type: 'bowler' as const,
            stats: {
              matches: 6,
              runs: 0,
              wickets: 12,
              average: 18.5,
              strikeRate: 0,
              economy: 6.8,
              history: Array.from({ length: 6 }, (_, i) => ({
                match: `Match ${i + 1}`,
                wickets: Math.floor(Math.random() * 3) + 1,
                performance: Math.floor(Math.random() * 40) + 50,
              })),
            },
          },
        ],
        venueStats: {
          venue: data.venue || 'Wankhede Stadium, Mumbai',
          stats: {
            totalMatches: 45,
            averageRuns: 165,
            averageWickets: 6,
            highestScore: 245,
            lowestScore: 98,
            battingFirstWinRate: 55,
            chasingWinRate: 45,
            history: Array.from({ length: 10 }, () => ({
              match: 1,
              runs: Math.floor(Math.random() * 50) + 140,
              wickets: Math.floor(Math.random() * 4) + 4,
              winner: Math.random() > 0.5 ? data.teams?.[0] : data.teams?.[1],
            })),
          },
        },
        runWorm: Array.from({ length: 20 }, (_, i) => ({
          over: i + 1,
          runs: (i + 1) * 8 + Math.floor(Math.random() * 5),
          wickets: Math.floor(i / 4),
        })),
        manhattan: Array.from({ length: 20 }, (_, i) => ({
          over: i + 1,
          runs: Math.floor(Math.random() * 7),
          isBoundary: Math.random() < 0.2,
          isWicket: Math.random() < 0.1,
        })),
        partnership: Array.from({ length: 20 }, (_, i) => ({
          over: i + 1,
          partnership1: (i + 1) * 5 + Math.floor(Math.random() * 10),
          partnership2: (i + 1) * 4 + Math.floor(Math.random() * 8),
          batsman1: 'Batsman A',
          batsman2: 'Batsman B',
        })),
      })
    } catch (error) {
      console.error('Error fetching analysis data:', error)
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
            <p className="mt-4 text-gray-400 font-body">Loading analysis...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!analysisData) {
    return (
      <div className="min-h-screen bg-premium-bg">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <p className="text-gray-400 font-body">Analysis data not found</p>
          </div>
        </div>
      </div>
    )
  }

  const tabs = [
    {
      id: 'pitch',
      label: 'Pitch Report',
      content: <PitchReport pitch={analysisData.pitch} />,
    },
    {
      id: 'weather',
      label: 'Weather',
      content: <WeatherReport weather={analysisData.weather} />,
    },
    {
      id: 'h2h',
      label: 'Head-to-Head',
      content: (
        <HeadToHead
          team1={analysisData.teams[0]}
          team2={analysisData.teams[1]}
          stats={analysisData.headToHead}
        />
      ),
    },
    {
      id: 'team-form',
      label: 'Team Form',
      content: (
        <div className="space-y-6">
          <TeamForm team={analysisData.teams[0]} form={analysisData.team1Form} />
          <TeamForm team={analysisData.teams[1]} form={analysisData.team2Form} />
        </div>
      ),
    },
    {
      id: 'player-stats',
      label: 'Player Stats',
      content: (
        <div className="space-y-6">
          {analysisData.playerStats.map((player: any, index: number) => (
            <PlayerVsOpponent
              key={index}
              player={player.player}
              opponent={player.opponent}
              stats={player.stats}
              type={player.type}
            />
          ))}
        </div>
      ),
    },
    {
      id: 'venue',
      label: 'Venue Stats',
      content: (
        <VenueStats
          venue={analysisData.venueStats.venue}
          stats={analysisData.venueStats.stats}
        />
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-dark-bg">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 text-text-white">
            Match Analysis & Deep Stats
          </h1>
          <p className="text-lg text-gray-300 font-body">
            Comprehensive analysis and statistics for {analysisData.teams[0]} vs {analysisData.teams[1]}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <SwipeableTabs tabs={tabs} defaultTab="pitch" />
        </div>

        {/* Charts Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-heading font-extrabold mb-6 text-text-white">
            Match Charts
          </h2>

          {/* Run Worm */}
          <CollapsibleChart title="Run Worm" defaultExpanded={true}>
            <RunWorm
              data={analysisData.runWorm}
              team1={analysisData.teams[0]}
              team2={analysisData.teams[1]}
            />
          </CollapsibleChart>

          {/* Manhattan Graph */}
          <CollapsibleChart title="Manhattan Graph" defaultExpanded={true}>
            <ManhattanGraph data={analysisData.manhattan} />
          </CollapsibleChart>

          {/* Partnership Graph */}
          <CollapsibleChart title="Partnership Graph" defaultExpanded={true}>
            <PartnershipGraph
              partnerships={analysisData.partnership}
              team1={analysisData.teams[0]}
              team2={analysisData.teams[1]}
            />
          </CollapsibleChart>
        </div>
      </div>

      <Footer />
    </div>
  )
}

