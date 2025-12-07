import { NextResponse } from 'next/server'
import { addMatch, updateMatch, deleteMatch, getAllMatches } from '@/lib/database'

export async function GET() {
  try {
    const matches = getAllMatches()
    return NextResponse.json({ success: true, matches }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const matchData = await request.json()
    const newMatch = addMatch(matchData)
    return NextResponse.json({ success: true, match: newMatch }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create match' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...updates } = await request.json()
    const updated = updateMatch(id, updates)
    if (updated) {
      return NextResponse.json({ success: true, match: updated }, { status: 200 })
    }
    return NextResponse.json({ error: 'Match not found' }, { status: 404 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update match' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json()
    const deleted = deleteMatch(id)
    if (deleted) {
      return NextResponse.json({ success: true, message: 'Match deleted' }, { status: 200 })
    }
    return NextResponse.json({ error: 'Match not found' }, { status: 404 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete match' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'

