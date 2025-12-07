// AMP-compatible mobile version
export default function AMPPage() {
  return (
    <div className="min-h-screen bg-premium-bg">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-heading font-extrabold mb-4 text-text-white">
          Cricket AI Prediction
        </h1>
        <p className="text-gray-300 font-body mb-6">
          AMP-optimized mobile version for faster loading
        </p>
        
        <div className="space-y-4">
          <a href="/matches" className="block glass rounded-xl p-6 hover:scale-105 transition-all duration-300">
            <h2 className="text-xl font-heading font-extrabold text-white mb-2">Matches</h2>
            <p className="text-gray-400 font-body">View all cricket matches</p>
          </a>
          
          <a href="/predictions" className="block glass rounded-xl p-6 hover:scale-105 transition-all duration-300">
            <h2 className="text-xl font-heading font-extrabold text-white mb-2">Predictions</h2>
            <p className="text-gray-400 font-body">AI-powered predictions</p>
          </a>
          
          <a href="/news" className="block glass rounded-xl p-6 hover:scale-105 transition-all duration-300">
            <h2 className="text-xl font-heading font-extrabold text-white mb-2">News</h2>
            <p className="text-gray-400 font-body">Latest cricket news</p>
          </a>
        </div>
      </div>
    </div>
  )
}

