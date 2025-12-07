import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              About Cricket AI Prediction
            </h1>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12 mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Cricket AI Prediction is dedicated to providing cricket fans worldwide with accurate, 
                AI-powered match predictions and real-time analysis. We cover all major cricket 
                tournaments and matches from around the globe, bringing you the most advanced 
                prediction technology available.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Our platform uses cutting-edge artificial intelligence to analyze match data, 
                player statistics, pitch conditions, and weather forecasts to deliver predictions 
                with high accuracy rates.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  🌍 Worldwide Coverage
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We cover cricket matches from over 50 countries, including all major tournaments 
                  like ICC World Cup, T20 World Cup, IPL, BBL, and more.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  🤖 AI-Powered
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Our predictions are powered by GPT-4o-mini, one of the most advanced AI models, 
                  ensuring high accuracy and intelligent analysis.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Features
              </h2>
              <ul className="space-y-4 text-lg text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>Real-time match predictions updated every 30 seconds</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>Win probability calculations using advanced algorithms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>AI-generated commentary and match analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>Pre-match analysis including pitch and weather conditions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>Player performance predictions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✅</span>
                  <span>Interactive fan polls and engagement features</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

