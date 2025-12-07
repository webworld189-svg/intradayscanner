import Footer from '@/components/Footer'

const faqs = [
  {
    question: 'How accurate are the AI predictions?',
    answer: 'Our AI predictions have an accuracy rate of over 95% based on historical data analysis. We use advanced machine learning algorithms and real-time match statistics to ensure the highest possible accuracy.',
  },
  {
    question: 'Which cricket matches are covered?',
    answer: 'We cover all major cricket tournaments and matches worldwide, including ICC World Cup, T20 World Cup, IPL, BBL, CPL, and international bilateral series from over 50 countries.',
  },
  {
    question: 'How often are predictions updated?',
    answer: 'Predictions are automatically updated every 30 seconds during live matches. Pre-match predictions are updated daily as new information becomes available.',
  },
  {
    question: 'Is the service free?',
    answer: 'Yes, our basic prediction service is completely free. We may introduce premium features in the future, but core predictions will always remain free.',
  },
  {
    question: 'Can I use predictions for betting?',
    answer: 'Our predictions are for informational purposes only. We do not encourage or endorse betting. Please gamble responsibly and check local laws.',
  },
  {
    question: 'How does the AI generate predictions?',
    answer: 'Our AI analyzes multiple factors including team performance, player statistics, pitch conditions, weather forecasts, historical match data, and current form to generate predictions.',
  },
  {
    question: 'Do you cover women\'s cricket?',
    answer: 'Yes, we cover both men\'s and women\'s cricket matches from around the world, including all major tournaments.',
  },
  {
    question: 'How can I contact support?',
    answer: 'You can reach us through our contact page or email us at support@cricketai.com. We typically respond within 24 hours.',
  },
]

export default function FAQPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 text-center mb-12">
              Everything you need to know about Cricket AI Prediction
            </p>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8"
                >
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {faq.question}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-cricket-green text-white rounded-xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
              <p className="mb-6">Contact our support team for more information</p>
              <a
                href="/contact"
                className="bg-white text-cricket-green font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-block"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

