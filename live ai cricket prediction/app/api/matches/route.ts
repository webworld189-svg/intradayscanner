import { NextResponse } from 'next/server'
import { getAllMatches } from '@/lib/matches'

export async function GET() {
  try {
    const matches = getAllMatches()
    return NextResponse.json({ matches }, { status: 200 })
  } catch (error) {
    console.error('Error fetching matches:', error)
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'

