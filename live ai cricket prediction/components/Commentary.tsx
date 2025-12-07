'use client'

import { useState } from 'react'

interface CommentaryProps {
  commentary: string[]
}

export default function Commentary({ commentary }: CommentaryProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
          AI Live Commentary
        </h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="md:hidden text-cricket-green hover:text-green-600 font-semibold"
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>
      
      <div
        className={`${
          isExpanded ? 'block' : 'hidden'
        } md:block space-y-3`}
      >
        {commentary.map((comment, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 p-3 rounded-lg border-l-4 border-cricket-green"
          >
            <p className="text-gray-800 dark:text-gray-200">{comment}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

