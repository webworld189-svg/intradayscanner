'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    setSubscribed(true)
    setTimeout(() => {
      setSubscribed(false)
      setEmail('')
    }, 3000)
  }

  return (
    <div className="relative py-20 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-20"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-4 gradient-text">
          📧 Stay Updated with Cricket Predictions
        </h2>
        <p className="text-lg mb-8 text-gray-300">
          Get daily match predictions, AI analysis, and cricket news delivered to your inbox.
        </p>
        {!subscribed ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 rounded-lg glass border border-neon-blue/30 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:shadow-neon-blue transition-all duration-300 font-mono"
            />
            <button
              type="submit"
              className="bg-gradient-primary text-white font-heading font-extrabold px-8 py-4 rounded-lg hover:scale-105 transition-all duration-300 shadow-neon-blue hover:shadow-glow-blue"
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div className="glass border border-neon-green/50 text-neon-green px-8 py-4 rounded-lg inline-block shadow-neon-green">
            ✅ Thank you for subscribing!
          </div>
        )}
        <p className="text-sm mt-6 text-gray-400 font-mono">
          Join 10,000+ cricket fans getting AI predictions daily
        </p>
      </div>
    </div>
  )
}

