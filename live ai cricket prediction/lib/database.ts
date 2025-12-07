import fs from 'fs'
import path from 'path'

// Only use fs in server-side (Node.js environment)
const isServer = typeof window === 'undefined'
const DB_PATH = isServer ? path.join(process.cwd(), 'data', 'database.json') : ''

// Ensure data directory exists
function ensureDataDir() {
  if (!isServer) return
  const dataDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Initialize database with default structure
function initDatabase() {
  if (!isServer) return
  ensureDataDir()
  if (!fs.existsSync(DB_PATH)) {
    const defaultData = {
      matches: [],
      predictions: {},
      polls: {},
      users: [],
      admin: {
        username: 'admin',
        password: 'admin123', // Change this in production!
        lastLogin: null,
      },
      stats: {
        totalMatches: 0,
        totalPredictions: 0,
        totalPolls: 0,
      },
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2))
  }
}

// Read database
export function readDatabase() {
  if (!isServer) {
    return {
      matches: [],
      predictions: {},
      polls: {},
      users: [],
      admin: { username: 'admin', password: 'admin123', lastLogin: null },
      stats: { totalMatches: 0, totalPredictions: 0, totalPolls: 0 },
    }
  }
  initDatabase()
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading database:', error)
    initDatabase()
    return readDatabase()
  }
}

// Write to database
export function writeDatabase(data: any) {
  if (!isServer) return false
  ensureDataDir()
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
    return true
  } catch (error) {
    console.error('Error writing database:', error)
    return false
  }
}

// Match operations
export function addMatch(match: any) {
  const db = readDatabase()
  const newMatch = {
    id: match.id || Date.now().toString(),
    ...match,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  db.matches.push(newMatch)
  db.stats.totalMatches = db.matches.length
  writeDatabase(db)
  return newMatch
}

export function getAllMatches() {
  const db = readDatabase()
  return db.matches
}

export function getMatchById(id: string) {
  const db = readDatabase()
  return db.matches.find((m: any) => m.id === id)
}

export function updateMatch(id: string, updates: any) {
  const db = readDatabase()
  const index = db.matches.findIndex((m: any) => m.id === id)
  if (index !== -1) {
    db.matches[index] = {
      ...db.matches[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    writeDatabase(db)
    return db.matches[index]
  }
  return null
}

export function deleteMatch(id: string) {
  const db = readDatabase()
  db.matches = db.matches.filter((m: any) => m.id !== id)
  db.stats.totalMatches = db.matches.length
  writeDatabase(db)
  return true
}

// Prediction operations
export function savePrediction(matchId: string, prediction: any) {
  const db = readDatabase()
  if (!db.predictions[matchId]) {
    db.predictions[matchId] = []
  }
  const newPrediction = {
    id: Date.now().toString(),
    ...prediction,
    createdAt: new Date().toISOString(),
  }
  db.predictions[matchId].push(newPrediction)
  db.stats.totalPredictions = Object.values(db.predictions).reduce(
    (sum: number, arr: any) => sum + arr.length,
    0
  )
  writeDatabase(db)
  return newPrediction
}

export function getPredictions(matchId: string) {
  const db = readDatabase()
  return db.predictions[matchId] || []
}

// Poll operations
export function updatePoll(matchId: string, pollIndex: number, option: string) {
  const db = readDatabase()
  if (!db.polls[matchId]) {
    db.polls[matchId] = []
  }
  if (!db.polls[matchId][pollIndex]) {
    return null
  }
  if (!db.polls[matchId][pollIndex].votes[option]) {
    db.polls[matchId][pollIndex].votes[option] = 0
  }
  db.polls[matchId][pollIndex].votes[option]++
  db.stats.totalPolls = Object.keys(db.polls).length
  writeDatabase(db)
  return db.polls[matchId][pollIndex]
}

export function getPolls(matchId: string) {
  const db = readDatabase()
  return db.polls[matchId] || []
}

// Admin operations
export function verifyAdmin(username: string, password: string) {
  const db = readDatabase()
  if (
    db.admin.username === username &&
    db.admin.password === password
  ) {
    db.admin.lastLogin = new Date().toISOString()
    writeDatabase(db)
    return true
  }
  return false
}

export function getDatabaseStats() {
  const db = readDatabase()
  return {
    ...db.stats,
    matches: db.matches.length,
    predictions: Object.keys(db.predictions).length,
    polls: Object.keys(db.polls).length,
    lastLogin: db.admin.lastLogin,
  }
}

// Initialize on first read
if (isServer) {
  initDatabase()
}

