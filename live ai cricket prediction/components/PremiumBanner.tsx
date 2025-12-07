'use client'

import Link from 'next/link'

export default function PremiumBanner() {
  return (
    <section className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="glass-strong rounded-2xl p-8 md:p-12 border-2 border-neon-blue/50 relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">✨</span>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold gradient-text">
                  Unlock AI Accuracy 85%+
                </h2>
              </div>
              <p className="text-lg font-body text-gray-300 mb-2">
                Get premium predictions with advanced AI algorithms
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-gray-300 font-body">
                  <span className="text-neon-green">✓</span>
                  Advanced ball-by-ball predictions
                </li>
                <li className="flex items-center gap-2 text-gray-300 font-body">
                  <span className="text-neon-green">✓</span>
                  Real-time win probability updates
                </li>
                <li className="flex items-center gap-2 text-gray-300 font-body">
                  <span className="text-neon-green">✓</span>
                  Player performance analytics
                </li>
                <li className="flex items-center gap-2 text-gray-300 font-body">
                  <span className="text-neon-green">✓</span>
                  Exclusive match insights
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="text-center">
                <div className="text-6xl font-mono font-bold gradient-text mb-2">
                  85%
                </div>
                <div className="text-sm font-body text-gray-400 uppercase tracking-wider">
                  Accuracy Rate
                </div>
              </div>
              <Link
                href="/premium"
                className="bg-gradient-primary text-white font-heading font-extrabold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-neon-blue hover:shadow-glow-blue whitespace-nowrap"
              >
                Upgrade to Premium
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

