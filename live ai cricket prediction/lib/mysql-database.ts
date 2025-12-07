import mysql from 'mysql2/promise'

// MySQL Database Configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'cricket_ai_prediction',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}

// Create connection pool
let pool: mysql.Pool | null = null

function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig)
  }
  return pool
}

// Match operations
export async function getAllMatches() {
  const connection = await getPool().getConnection()
  try {
    const [rows] = await connection.execute('SELECT * FROM matches ORDER BY created_at DESC')
    return rows
  } finally {
    connection.release()
  }
}

export async function getMatchById(id: string) {
  const connection = await getPool().getConnection()
  try {
    const [rows]: any = await connection.execute(
      'SELECT * FROM matches WHERE id = ?',
      [id]
    )
    return rows[0] || null
  } finally {
    connection.release()
  }
}

export async function addMatch(match: any) {
  const connection = await getPool().getConnection()
  try {
    const [result]: any = await connection.execute(
      `INSERT INTO matches (id, team1, team2, date, venue, status, format, tournament) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE 
       team1=VALUES(team1), team2=VALUES(team2), date=VALUES(date), 
       venue=VALUES(venue), status=VALUES(status), format=VALUES(format), 
       tournament=VALUES(tournament)`,
      [
        match.id || Date.now().toString(),
        match.teams?.[0] || match.team1,
        match.teams?.[1] || match.team2,
        match.date,
        match.venue,
        match.status || 'upcoming',
        match.format || 'T20',
        match.tournament || null,
      ]
    )
    return { id: match.id || result.insertId, ...match }
  } finally {
    connection.release()
  }
}

export async function updateMatch(id: string, updates: any) {
  const connection = await getPool().getConnection()
  try {
    const fields: string[] = []
    const values: any[] = []

    if (updates.team1) {
      fields.push('team1 = ?')
      values.push(updates.team1)
    }
    if (updates.team2) {
      fields.push('team2 = ?')
      values.push(updates.team2)
    }
    if (updates.date) {
      fields.push('date = ?')
      values.push(updates.date)
    }
    if (updates.venue) {
      fields.push('venue = ?')
      values.push(updates.venue)
    }
    if (updates.status) {
      fields.push('status = ?')
      values.push(updates.status)
    }
    if (updates.format) {
      fields.push('format = ?')
      values.push(updates.format)
    }
    if (updates.tournament) {
      fields.push('tournament = ?')
      values.push(updates.tournament)
    }

    if (fields.length === 0) return null

    values.push(id)
    await connection.execute(
      `UPDATE matches SET ${fields.join(', ')} WHERE id = ?`,
      values
    )
    return getMatchById(id)
  } finally {
    connection.release()
  }
}

export async function deleteMatch(id: string) {
  const connection = await getPool().getConnection()
  try {
    await connection.execute('DELETE FROM matches WHERE id = ?', [id])
    return true
  } finally {
    connection.release()
  }
}

// Admin operations
export async function verifyAdmin(username: string, password: string) {
  const connection = await getPool().getConnection()
  try {
    const [rows]: any = await connection.execute(
      'SELECT * FROM admin WHERE username = ? AND password = ?',
      [username, password]
    )
    if (rows.length > 0) {
      await connection.execute(
        'UPDATE admin SET last_login = NOW() WHERE username = ?',
        [username]
      )
      return true
    }
    return false
  } finally {
    connection.release()
  }
}

// Statistics
export async function getDatabaseStats() {
  const connection = await getPool().getConnection()
  try {
    const [matchCount]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM matches'
    )
    const [predictionCount]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM predictions'
    )
    const [pollCount]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM polls'
    )
    const [lastLogin]: any = await connection.execute(
      'SELECT last_login FROM admin LIMIT 1'
    )

    return {
      totalMatches: matchCount[0]?.count || 0,
      totalPredictions: predictionCount[0]?.count || 0,
      totalPolls: pollCount[0]?.count || 0,
      matches: matchCount[0]?.count || 0,
      predictions: predictionCount[0]?.count || 0,
      polls: pollCount[0]?.count || 0,
      lastLogin: lastLogin[0]?.last_login || null,
    }
  } finally {
    connection.release()
  }
}

// Predictions
export async function savePrediction(matchId: string, prediction: any) {
  const connection = await getPool().getConnection()
  try {
    const [result]: any = await connection.execute(
      'INSERT INTO predictions (match_id, prediction_type, prediction_data) VALUES (?, ?, ?)',
      [matchId, prediction.type || 'next_ball', JSON.stringify(prediction)]
    )
    return { id: result.insertId, ...prediction }
  } finally {
    connection.release()
  }
}

// Polls
export async function updatePoll(matchId: string, pollIndex: number, option: string) {
  const connection = await getPool().getConnection()
  try {
    const [polls]: any = await connection.execute(
      'SELECT * FROM polls WHERE match_id = ? ORDER BY id LIMIT 1 OFFSET ?',
      [matchId, pollIndex]
    )
    if (polls.length === 0) return null

    const poll = polls[0]
    const votes = poll.votes ? JSON.parse(poll.votes) : {}
    votes[option] = (votes[option] || 0) + 1

    await connection.execute(
      'UPDATE polls SET votes = ? WHERE id = ?',
      [JSON.stringify(votes), poll.id]
    )
    return { ...poll, votes }
  } finally {
    connection.release()
  }
}

