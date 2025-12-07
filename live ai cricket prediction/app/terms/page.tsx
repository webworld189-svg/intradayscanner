import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Terms of Service
            </h1>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
              Last updated: December 2025
            </p>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Acceptance of Terms
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  By accessing and using Cricket AI Prediction, you accept and agree to be bound by 
                  these Terms of Service. If you do not agree, please do not use our service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Use of Service
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  You agree to use our service only for lawful purposes and in accordance with these terms. 
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 ml-4">
                  <li>Use the service for any illegal purpose</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with or disrupt the service</li>
                  <li>Reproduce or redistribute our content without permission</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Predictions Disclaimer
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Our predictions are for informational purposes only. We do not guarantee the accuracy 
                  of predictions. Predictions should not be used as the sole basis for betting or gambling 
                  decisions. We are not responsible for any losses incurred based on our predictions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Intellectual Property
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  All content on this website, including predictions, analysis, and design, is the property 
                  of Cricket AI Prediction and protected by copyright laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Limitation of Liability
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Cricket AI Prediction shall not be liable for any indirect, incidental, special, or 
                  consequential damages arising from your use of the service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Changes to Terms
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  We reserve the right to modify these terms at any time. Continued use of the service 
                  after changes constitutes acceptance of the new terms.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

