'use client'

import { useState } from 'react'

interface Poll {
  question: string
  options: string[]
  votes: { [key: string]: number }
}

interface FanPollsProps {
  polls: Poll[]
}

export default function FanPolls({ polls: initialPolls }: FanPollsProps) {
  const [polls, setPolls] = useState(initialPolls)

  const handleVote = (pollIndex: number, option: string) => {
    setPolls(prevPolls => {
      const newPolls = [...prevPolls]
      newPolls[pollIndex] = {
        ...newPolls[pollIndex],
        votes: {
          ...newPolls[pollIndex].votes,
          [option]: (newPolls[pollIndex].votes[option] || 0) + 1,
        },
      }
      return newPolls
    })
  }

  const getTotalVotes = (poll: Poll) => {
    return Object.values(poll.votes).reduce((sum, votes) => sum + votes, 0) || 1
  }

  const getPercentage = (votes: number, total: number) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Fan Polls
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {polls.map((poll, pollIndex) => {
          const totalVotes = getTotalVotes(poll)
          return (
            <div
              key={pollIndex}
              className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg border-2 border-purple-200 dark:border-gray-500"
            >
              <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                {poll.question}
              </h3>
              <div className="space-y-2">
                {poll.options.map((option, optionIndex) => {
                  const votes = poll.votes[option] || 0
                  const percentage = getPercentage(votes, totalVotes)
                  return (
                    <div key={optionIndex}>
                      <button
                        onClick={() => handleVote(pollIndex, option)}
                        className="w-full text-left bg-white dark:bg-gray-600 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-500 transition-colors mb-1"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {option}
                          </span>
                          <span className="text-xs text-gray-600 dark:text-gray-400">
                            {votes} votes
                          </span>
                        </div>
                      </button>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-cricket-green h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        {percentage}%
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

