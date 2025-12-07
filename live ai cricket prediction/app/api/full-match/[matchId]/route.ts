import { NextResponse } from 'next/server'
import { getMatchById } from '@/lib/matches'
import { generatePrediction, generateCommentary, generateMeme } from '@/lib/openai'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ matchId: string }> }
) {
  try {
    const { matchId } = await params
    const match = getMatchById(matchId)
    
    if (!match) {
      return NextResponse.json(
        { error: 'Match not found' },
        { status: 404 }
      )
    }

    // Generate AI predictions
    const predictions = await generatePrediction(match)
    const aiCommentary = await generateCommentary(match)
    const meme1 = await generateMeme(match)
    const meme2 = await generateMeme(match)
    const meme3 = await generateMeme(match)

    // Generate mock live data
    const team1 = match.teams[0]
    const team2 = match.teams[1]
    const currentOver = match.status === 'live' ? Math.floor(Math.random() * 15) + 5 : undefined
    const currentBall = match.status === 'live' ? Math.floor(Math.random() * 6) : undefined
    
    // Generate scores
    const scores = {
      [team1]: {
        runs: match.status === 'live' ? Math.floor(Math.random() * 150) + 50 : 0,
        wickets: match.status === 'live' ? Math.floor(Math.random() * 5) : 0,
        overs: currentOver || 0,
        runRate: match.status === 'live' ? parseFloat((Math.random() * 3 + 6).toFixed(2)) : 0,
      },
      [team2]: {
        runs: match.status === 'live' ? Math.floor(Math.random() * 150) + 50 : 0,
        wickets: match.status === 'live' ? Math.floor(Math.random() * 5) : 0,
        overs: currentOver || 0,
        runRate: match.status === 'live' ? parseFloat((Math.random() * 3 + 6).toFixed(2)) : 0,
      },
    }

    // Generate win probability history
    const winProbabilityHistory = []
    for (let i = 0; i <= (currentOver || 20); i++) {
      winProbabilityHistory.push({
        over: i,
        team1: 50 + Math.sin(i / 2) * 20 + (Math.random() - 0.5) * 10,
        team2: 50 - Math.sin(i / 2) * 20 - (Math.random() - 0.5) * 10,
      })
    }

    // Generate commentary
    const commentary = []
    if (match.status === 'live') {
      for (let i = 0; i < 20; i++) {
        const over = Math.floor(i / 6) + 1
        const ball = (i % 6) + 1
        const runs = Math.floor(Math.random() * 7)
        commentary.push({
          ball: `${over}.${ball}`,
          over,
          ballNumber: ball,
          commentary: `Ball ${ball} of over ${over}: ${runs > 0 ? `${runs} run${runs > 1 ? 's' : ''}` : 'Dot ball'}`,
          runs,
          isWicket: Math.random() < 0.1,
          isBoundary: runs >= 4,
          batsman: `Batsman ${Math.floor(Math.random() * 2) + 1}`,
          bowler: `Bowler ${Math.floor(Math.random() * 3) + 1}`,
        })
      }
    }

    const response = {
      teams: match.teams,
      date: match.date,
      venue: match.venue,
      status: match.status,
      format: match.format,
      tournament: match.tournament,
      scores,
      currentOver,
      currentBall,
      winProbability: {
        [team1]: predictions.winProbability?.team1 || 50,
        [team2]: predictions.winProbability?.team2 || 50,
      },
      winProbabilityHistory,
      commentary,
      aiPrediction: {
        dotBall: 30,
        runBall: 45,
        boundary: 20,
        wicket: 5,
      },
      momentum: {
        team1: 50 + (Math.random() - 0.5) * 20,
        team2: 50 - (Math.random() - 0.5) * 20,
      },
      currentBatsmen: [
        {
          name: 'Batsman 1',
          role: 'batsman' as const,
          runs: Math.floor(Math.random() * 50) + 20,
          balls: Math.floor(Math.random() * 30) + 15,
          strikeRate: (Math.random() * 50 + 100).toFixed(2),
          form: ['excellent', 'good', 'average', 'poor'][Math.floor(Math.random() * 4)] as any,
        },
        {
          name: 'Batsman 2',
          role: 'batsman' as const,
          runs: Math.floor(Math.random() * 50) + 20,
          balls: Math.floor(Math.random() * 30) + 15,
          strikeRate: (Math.random() * 50 + 100).toFixed(2),
          form: ['excellent', 'good', 'average', 'poor'][Math.floor(Math.random() * 4)] as any,
        },
      ],
      currentBowlers: [
        {
          name: 'Bowler 1',
          role: 'bowler' as const,
          wickets: Math.floor(Math.random() * 3),
          overs: Math.floor(Math.random() * 4) + 1,
          economy: (Math.random() * 3 + 6).toFixed(2),
          form: ['excellent', 'good', 'average', 'poor'][Math.floor(Math.random() * 4)] as any,
        },
      ],
      partnership: {
        runs: Math.floor(Math.random() * 50) + 20,
        balls: Math.floor(Math.random() * 30) + 15,
        history: winProbabilityHistory.map((item, i) => ({
          over: item.over,
          runs: Math.floor(Math.random() * 10),
          partnership: (i + 1) * 5 + Math.floor(Math.random() * 10),
        })),
      },
      scorecard: {
        team1: {
          runs: scores[team1].runs,
          wickets: scores[team1].wickets,
          overs: scores[team1].overs,
          players: [
            {
              name: 'Player 1',
              runs: Math.floor(Math.random() * 50) + 20,
              balls: Math.floor(Math.random() * 30) + 15,
              fours: Math.floor(Math.random() * 5),
              sixes: Math.floor(Math.random() * 3),
              strikeRate: (Math.random() * 50 + 100).toFixed(2),
              out: Math.random() > 0.5 ? 'c Player b Bowler' : undefined,
            },
            {
              name: 'Player 2',
              runs: Math.floor(Math.random() * 50) + 20,
              balls: Math.floor(Math.random() * 30) + 15,
              fours: Math.floor(Math.random() * 5),
              sixes: Math.floor(Math.random() * 3),
              strikeRate: (Math.random() * 50 + 100).toFixed(2),
            },
          ],
          bowlers: [
            {
              name: 'Bowler 1',
              overs: Math.floor(Math.random() * 4) + 1,
              maidens: Math.floor(Math.random() * 2),
              runs: Math.floor(Math.random() * 30) + 10,
              wickets: Math.floor(Math.random() * 3),
              economy: (Math.random() * 3 + 6).toFixed(2),
            },
          ],
        },
        team2: {
          runs: scores[team2].runs,
          wickets: scores[team2].wickets,
          overs: scores[team2].overs,
          players: [
            {
              name: 'Player 1',
              runs: Math.floor(Math.random() * 50) + 20,
              balls: Math.floor(Math.random() * 30) + 15,
              fours: Math.floor(Math.random() * 5),
              sixes: Math.floor(Math.random() * 3),
              strikeRate: (Math.random() * 50 + 100).toFixed(2),
            },
          ],
          bowlers: [
            {
              name: 'Bowler 1',
              overs: Math.floor(Math.random() * 4) + 1,
              maidens: Math.floor(Math.random() * 2),
              runs: Math.floor(Math.random() * 30) + 10,
              wickets: Math.floor(Math.random() * 3),
              economy: (Math.random() * 3 + 6).toFixed(2),
            },
          ],
        },
      },
      last5Matches: {
        team1: [
          { opponent: team2, result: 'won' as const, score: '150/5', date: '2025-12-01' },
          { opponent: 'Team X', result: 'lost' as const, score: '120/8', date: '2025-11-28' },
          { opponent: 'Team Y', result: 'won' as const, score: '180/3', date: '2025-11-25' },
          { opponent: 'Team Z', result: 'won' as const, score: '160/4', date: '2025-11-22' },
          { opponent: 'Team W', result: 'lost' as const, score: '140/7', date: '2025-11-19' },
        ],
        team2: [
          { opponent: team1, result: 'lost' as const, score: '145/6', date: '2025-12-01' },
          { opponent: 'Team A', result: 'won' as const, score: '170/2', date: '2025-11-29' },
          { opponent: 'Team B', result: 'lost' as const, score: '130/9', date: '2025-11-26' },
          { opponent: 'Team C', result: 'won' as const, score: '155/5', date: '2025-11-23' },
          { opponent: 'Team D', result: 'won' as const, score: '165/4', date: '2025-11-20' },
        ],
      },
      headToHead: {
        team1Wins: 12,
        team2Wins: 8,
        draws: 2,
        totalMatches: 22,
        lastMeeting: {
          date: '2025-12-01',
          winner: team1,
          score: `${team1} 150/5 beat ${team2} 145/6`,
        },
      },
      preMatch: predictions.preMatch || {
        pitch: 'Balanced',
        weather: 'Clear',
        strength: 'Both teams competitive',
      },
      nextBall: predictions.nextBall || [],
      nextOver: predictions.nextOver || [],
      players: predictions.players || {
        batsmen: ['Player 1', 'Player 2', 'Player 3'],
        bowlers: ['Bowler 1', 'Bowler 2', 'Bowler 3'],
      },
      commentary: commentary,
      polls: [
        {
          question: `Will ${match.teams[0]} win?`,
          options: ['Yes', 'No'],
          votes: { Yes: 0, No: 0 },
        },
        {
          question: `Will there be a century?`,
          options: ['Yes', 'No'],
          votes: { Yes: 0, No: 0 },
        },
        {
          question: `Total runs over 300?`,
          options: ['Yes', 'No'],
          votes: { Yes: 0, No: 0 },
        },
      ],
      memes: [meme1, meme2, meme3],
      team1Stats: {
        wins: 12,
        losses: 8,
        draws: 2,
        last5Matches: ['W', 'L', 'W', 'W', 'L'],
      },
      team2Stats: {
        wins: 10,
        losses: 10,
        draws: 2,
        last5Matches: ['L', 'W', 'L', 'W', 'W'],
      },
      timeline: [
        { time: '14:00', event: 'Match started', type: 'milestone' },
        { time: '14:15', event: 'First boundary scored', type: 'ball' },
        { time: '14:30', event: 'Wicket! Batsman dismissed', type: 'wicket' },
        { time: '14:45', event: '50 runs milestone', type: 'milestone' },
      ],
      predictionHistory: [
        {
          date: '2025-12-05',
          prediction: 'India to win by 5 wickets',
          actual: 'India won by 6 wickets',
          accuracy: 'correct',
        },
        {
          date: '2025-12-04',
          prediction: 'Australia to score 280+',
          actual: 'Australia scored 275',
          accuracy: 'partial',
        },
      ],
    }

    return NextResponse.json(response, { status: 200 })
  } catch (error) {
    console.error('Error fetching match data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch match data' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'

