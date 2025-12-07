// Match data from database
import { getAllMatches as getDBMatches, getMatchById as getDBMatchById } from './database'

export interface Match {
  id: string
  teams: string[]
  date: string
  venue: string
  status: 'upcoming' | 'live' | 'completed'
  format: 'T20' | 'ODI' | 'Test'
  tournament?: string
  createdAt?: string
  updatedAt?: string
}

// Initialize with default matches if database is empty
export function initializeDefaultMatches() {
  const dbMatches = getDBMatches()
  if (dbMatches.length === 0) {
    const defaultMatches: Match[] = [
      {
        id: '1',
        teams: ['India', 'Australia'],
        date: '2025-12-10 14:00 IST',
        venue: 'Wankhede Stadium, Mumbai',
        status: 'live',
        format: 'T20',
        tournament: 'ICC T20 World Cup',
      },
      {
        id: '2',
        teams: ['England', 'Pakistan'],
        date: '2025-12-11 18:00 IST',
        venue: 'Lord\'s, London',
        status: 'upcoming',
        format: 'ODI',
        tournament: 'Bilateral Series',
      },
      {
        id: '3',
        teams: ['New Zealand', 'South Africa'],
        date: '2025-12-12 10:00 IST',
        venue: 'Eden Park, Auckland',
        status: 'upcoming',
        format: 'T20',
        tournament: 'T20 Series',
      },
      {
        id: '4',
        teams: ['West Indies', 'Bangladesh'],
        date: '2025-12-13 15:30 IST',
        venue: 'Kensington Oval, Barbados',
        status: 'upcoming',
        format: 'ODI',
        tournament: 'ODI Series',
      },
      {
        id: '5',
        teams: ['Sri Lanka', 'Afghanistan'],
        date: '2025-12-14 19:00 IST',
        venue: 'R. Premadasa Stadium, Colombo',
        status: 'upcoming',
        format: 'T20',
        tournament: 'T20 Series',
      },
    ]
    
    // Import addMatch function
    const { addMatch } = require('./database')
    defaultMatches.forEach(match => addMatch(match))
  }
}

export function getMatchById(id: string): Match | undefined {
  return getDBMatchById(id) as Match | undefined
}

export function getAllMatches(): Match[] {
  const matches = getDBMatches()
  if (matches.length === 0) {
    initializeDefaultMatches()
    return getDBMatches() as Match[]
  }
  return matches as Match[]
}

