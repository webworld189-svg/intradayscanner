import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function generatePrediction(matchData: any) {
  const prompt = `You are a cricket prediction AI. Analyze this match:
Teams: ${matchData.teams?.join(' vs ') || 'Unknown'}
Venue: ${matchData.venue || 'Unknown'}
Date: ${matchData.date || 'Unknown'}

Generate predictions in JSON format:
{
  "nextBall": [{"ballType": "Yorker", "runProbability": 78, "wicketProbability": 15}],
  "nextOver": [{"over": 15, "expectedRuns": "6-12"}],
  "winProbability": {"team1": 62, "team2": 38},
  "preMatch": {"pitch": "Flat", "weather": "Sunny", "strength": "Team analysis"},
  "players": {"batsmen": ["Player1", "Player2", "Player3"], "bowlers": ["Bowler1", "Bowler2", "Bowler3"]}
}

Return only valid JSON.`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const content = completion.choices[0]?.message?.content || '{}'
    return JSON.parse(content)
  } catch (error) {
    console.error('OpenAI API Error:', error)
    return getDefaultPrediction(matchData)
  }
}

export async function generateCommentary(matchData: any) {
  const prompt = `Generate 3-5 lines of AI cricket commentary for this match:
Teams: ${matchData.teams?.join(' vs ') || 'Unknown'}
Venue: ${matchData.venue || 'Unknown'}

Generate engaging, non-copyrighted commentary. Return as JSON array of strings.`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 500,
    })

    const content = completion.choices[0]?.message?.content || '[]'
    const parsed = JSON.parse(content)
    return Array.isArray(parsed) ? parsed : ['Exciting match ahead!', 'Both teams look strong.']
  } catch (error) {
    console.error('OpenAI Commentary Error:', error)
    return ['Exciting match ahead!', 'Both teams look strong.', 'Momentum shifts expected.']
  }
}

export async function generateMeme(matchData: any) {
  const prompt = `Generate a creative, funny cricket meme idea for:
Teams: ${matchData.teams?.join(' vs ') || 'Unknown'}

Return a short meme description (text only, no image URLs).`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.9,
      max_tokens: 200,
    })

    return completion.choices[0]?.message?.content || 'Cricket meme'
  } catch (error) {
    console.error('OpenAI Meme Error:', error)
    return 'Cricket meme'
  }
}

function getDefaultPrediction(matchData: any) {
  return {
    nextBall: [
      { ballType: 'Yorker', runProbability: 75, wicketProbability: 12 },
      { ballType: 'Bouncer', runProbability: 60, wicketProbability: 20 },
    ],
    nextOver: [
      { over: 15, expectedRuns: '6-12' },
      { over: 16, expectedRuns: '8-14' },
    ],
    winProbability: { team1: 50, team2: 50 },
    preMatch: {
      pitch: 'Balanced',
      weather: 'Clear',
      strength: 'Both teams competitive',
    },
    players: {
      batsmen: ['Player 1', 'Player 2', 'Player 3'],
      bowlers: ['Bowler 1', 'Bowler 2', 'Bowler 3'],
    },
  }
}

