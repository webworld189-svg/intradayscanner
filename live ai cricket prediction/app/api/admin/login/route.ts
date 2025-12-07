import { NextResponse } from 'next/server'
import { verifyAdmin } from '@/lib/database'

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password required' },
        { status: 400 }
      )
    }

    const isValid = verifyAdmin(username, password)

    if (isValid) {
      return NextResponse.json(
        { success: true, message: 'Login successful' },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'

