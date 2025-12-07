'use client'

import { useState, useEffect } from 'react'

const timezones = [
  { name: 'IST', offset: '+05:30', label: 'India Standard Time' },
  { name: 'PKT', offset: '+05:00', label: 'Pakistan Standard Time' },
  { name: 'BST', offset: '+06:00', label: 'Bangladesh Standard Time' },
  { name: 'GMT', offset: '+00:00', label: 'Greenwich Mean Time' },
  { name: 'EST', offset: '-05:00', label: 'Eastern Standard Time' },
  { name: 'AEST', offset: '+10:00', label: 'Australian Eastern Time' },
]

export default function TimezoneDisplay() {
  const [selectedTz, setSelectedTz] = useState('IST')
  const [currentTime, setCurrentTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const tz = timezones.find(t => t.name === selectedTz)
      const now = new Date()
      const timeString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour12: true,
      })
      setCurrentTime(timeString)
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [selectedTz])

  return (
    <div className="flex items-center space-x-2 text-sm">
      <select
        value={selectedTz}
        onChange={(e) => setSelectedTz(e.target.value)}
        className="glass border border-neon-blue/20 px-3 py-1 rounded-lg text-sm font-mono text-neon-blue focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-neon-blue transition-all duration-300 bg-dark-surface"
      >
        {timezones.map((tz) => (
          <option key={tz.name} value={tz.name}>
            {tz.name} ({tz.label})
          </option>
        ))}
      </select>
      <span className="text-neon-blue font-mono font-semibold">
        {currentTime}
      </span>
    </div>
  )
}

