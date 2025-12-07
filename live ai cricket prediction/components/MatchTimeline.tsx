'use client'

interface TimelineEvent {
  time: string
  event: string
  type: 'ball' | 'wicket' | 'milestone'
}

interface MatchTimelineProps {
  events: TimelineEvent[]
}

export default function MatchTimeline({ events }: MatchTimelineProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        ⏱️ Match Timeline
      </h2>
      
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div
                className={`w-3 h-3 rounded-full ${
                  event.type === 'wicket'
                    ? 'bg-red-500'
                    : event.type === 'milestone'
                    ? 'bg-yellow-500'
                    : 'bg-cricket-green'
                }`}
              />
              {index < events.length - 1 && (
                <div className="w-0.5 h-12 bg-gray-300 dark:bg-gray-600 ml-1.5" />
              )}
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  {event.time}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    event.type === 'wicket'
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : event.type === 'milestone'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}
                >
                  {event.type}
                </span>
              </div>
              <p className="text-gray-900 dark:text-white mt-1">{event.event}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

