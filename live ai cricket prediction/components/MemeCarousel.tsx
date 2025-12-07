'use client'

import { useState, useEffect } from 'react'

interface MemeCarouselProps {
  memes: string[]
}

export default function MemeCarousel({ memes }: MemeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % memes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [memes.length])

  const nextMeme = () => {
    setCurrentIndex(prev => (prev + 1) % memes.length)
  }

  const prevMeme = () => {
    setCurrentIndex(prev => (prev - 1 + memes.length) % memes.length)
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        AI Meme Carousel
      </h2>
      
      <div className="relative">
        {/* Mobile: Swipeable */}
        <div className="md:hidden overflow-hidden rounded-lg">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {memes.map((meme, index) => (
              <div
                key={index}
                className="min-w-full bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 p-6 rounded-lg border-2 border-yellow-200 dark:border-gray-500"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">😂</div>
                  <p className="text-gray-800 dark:text-gray-200 font-medium">{meme}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: Large Carousel */}
        <div className="hidden md:block">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 p-8 rounded-lg border-2 border-yellow-200 dark:border-gray-500 min-h-[200px] flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">😂</div>
              <p className="text-xl text-gray-800 dark:text-gray-200 font-medium">
                {memes[currentIndex]}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-4">
          <button
            onClick={prevMeme}
            className="bg-cricket-green hover:bg-green-600 text-white p-2 rounded-full transition-colors"
            aria-label="Previous meme"
          >
            ←
          </button>
          <div className="flex gap-2">
            {memes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex
                    ? 'bg-cricket-green'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
                aria-label={`Go to meme ${index + 1}`}
              />
            ))}
          </div>
          <button
            onClick={nextMeme}
            className="bg-cricket-green hover:bg-green-600 text-white p-2 rounded-full transition-colors"
            aria-label="Next meme"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}

