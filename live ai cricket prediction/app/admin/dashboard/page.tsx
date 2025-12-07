'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'

interface Match {
  id: string
  teams: string[]
  date: string
  venue: string
  status: string
  format: string
  createdAt?: string
  updatedAt?: string
}

interface Stats {
  matches: number
  predictions: number
  polls: number
  totalMatches: number
  totalPredictions: number
  totalPolls: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [matches, setMatches] = useState<Match[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null)
  const [showAddMatch, setShowAddMatch] = useState(false)

  useEffect(() => {
    // Check if admin is logged in
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }

    fetchData()
    const interval = setInterval(fetchData, 10000) // Refresh every 10s
    return () => clearInterval(interval)
  }, [router])

  const fetchData = async () => {
    try {
      const response = await fetch('/api/admin/data')
      const data = await response.json()
      if (data.success) {
        setMatches(data.data.matches || [])
        setStats(data.data.stats || {})
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminLoggedIn')
    router.push('/admin/login')
  }

  const handleDeleteMatch = async (id: string) => {
    if (!confirm('Are you sure you want to delete this match?')) return

    try {
      const response = await fetch('/api/admin/matches', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })

      if (response.ok) {
        fetchData()
        alert('Match deleted successfully')
      }
    } catch (error) {
      alert('Failed to delete match')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cricket-green"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              📊 Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage matches, predictions, and polls
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-4 md:mt-0 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-3xl mb-2">🏏</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalMatches || stats.matches}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Matches</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-3xl mb-2">🎯</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalPredictions || stats.predictions}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Predictions</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-3xl mb-2">📊</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {stats.totalPolls || stats.polls}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Polls</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="text-3xl mb-2">📈</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {matches.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Matches</div>
            </div>
          </div>
        )}

        {/* Matches Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              All Matches
            </h2>
            <button
              onClick={() => setShowAddMatch(!showAddMatch)}
              className="bg-cricket-green hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            >
              {showAddMatch ? 'Cancel' : '+ Add Match'}
            </button>
          </div>

          {/* Add Match Form */}
          {showAddMatch && (
            <AddMatchForm onSuccess={() => {
              setShowAddMatch(false)
              fetchData()
            }} />
          )}

          {/* Matches List */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">ID</th>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">Teams</th>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">Date</th>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">Venue</th>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">Status</th>
                  <th className="px-4 py-3 text-gray-700 dark:text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {matches.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                      No matches found
                    </td>
                  </tr>
                ) : (
                  matches.map((match) => (
                    <tr
                      key={match.id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-4 py-3 text-gray-900 dark:text-white">
                        {match.id}
                      </td>
                      <td className="px-4 py-3 text-gray-900 dark:text-white">
                        {match.teams?.join(' vs ') || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                        {match.date || 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">
                        {match.venue || 'N/A'}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            match.status === 'live'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              : match.status === 'upcoming'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                          }`}
                        >
                          {match.status || 'N/A'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDeleteMatch(match.id)}
                          className="text-red-500 hover:text-red-700 font-semibold text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Database File Info */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            📁 Database File Location
          </h2>
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <code className="text-sm text-gray-800 dark:text-gray-200">
              /data/database.json
            </code>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            All data is stored in JSON format. You can view/edit the file directly.
          </p>
        </div>
      </div>
    </div>
  )
}

// Add Match Form Component
function AddMatchForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    teams: ['', ''],
    date: '',
    venue: '',
    status: 'upcoming',
    format: 'T20',
    tournament: '',
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/admin/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teams: formData.teams.filter(t => t.trim()),
          date: formData.date,
          venue: formData.venue,
          status: formData.status,
          format: formData.format,
          tournament: formData.tournament,
        }),
      })

      if (response.ok) {
        alert('Match added successfully!')
        onSuccess()
        setFormData({
          teams: ['', ''],
          date: '',
          venue: '',
          status: 'upcoming',
          format: 'T20',
          tournament: '',
        })
      } else {
        alert('Failed to add match')
      }
    } catch (error) {
      alert('Error adding match')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Team 1
          </label>
          <input
            type="text"
            value={formData.teams[0]}
            onChange={(e) =>
              setFormData({ ...formData, teams: [e.target.value, formData.teams[1]] })
            }
            required
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Team 2
          </label>
          <input
            type="text"
            value={formData.teams[1]}
            onChange={(e) =>
              setFormData({ ...formData, teams: [formData.teams[0], e.target.value] })
            }
            required
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Date & Time
          </label>
          <input
            type="text"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
            placeholder="2025-12-10 14:00 IST"
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Venue
          </label>
          <input
            type="text"
            value={formData.venue}
            onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
            required
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          >
            <option value="upcoming">Upcoming</option>
            <option value="live">Live</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
            Format
          </label>
          <select
            value={formData.format}
            onChange={(e) => setFormData({ ...formData, format: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
          >
            <option value="T20">T20</option>
            <option value="ODI">ODI</option>
            <option value="Test">Test</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-cricket-green hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Add Match'}
      </button>
    </form>
  )
}

