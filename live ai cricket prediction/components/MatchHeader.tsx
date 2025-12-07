'use client'

interface MatchHeaderProps {
  teams: string[]
  date: string
  venue: string
  status?: string
  format?: string
}

export default function MatchHeader({
  teams,
  date,
  venue,
  status,
  format,
}: MatchHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 md:p-6 rounded-lg shadow-lg mb-6 sticky top-16 md:top-20 z-40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              {teams[0]} vs {teams[1]}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>{date}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>{venue}</span>
              </div>
              {format && (
                <div className="flex items-center gap-2">
                  <span>🏆</span>
                  <span>{format}</span>
                </div>
              )}
              {status && (
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      status === 'live' ? 'bg-red-500 animate-pulse' : 'bg-gray-300'
                    }`}
                  ></span>
                  <span className="uppercase">{status}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

