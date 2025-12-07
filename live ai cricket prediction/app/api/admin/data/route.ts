import { NextResponse } from 'next/server'
import {
  getAllMatches,
  getDatabaseStats,
  readDatabase,
} from '@/lib/database'

export async function GET() {
  try {
    const matches = getAllMatches()
    const stats = getDatabaseStats()
    const db = readDatabase()

    return NextResponse.json(
      {
        success: true,
        data: {
          matches,
          predictions: db.predictions,
          polls: db.polls,
          stats,
          totalData: {
            matches: matches.length,
            predictions: Object.keys(db.predictions).length,
            polls: Object.keys(db.polls).length,
          },
        },
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error fetching admin data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'

