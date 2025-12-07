import Footer from '@/components/Footer'

export default function CookiePolicyPage() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Cookie Policy
            </h1>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
              Last updated: December 2025
            </p>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 md:p-12 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  What Are Cookies?
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Cookies are small text files that are placed on your device when you visit our website. 
                  They help us provide you with a better experience by remembering your preferences and 
                  analyzing how you use our site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  How We Use Cookies
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  We use cookies for the following purposes:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2 ml-4">
                  <li>To remember your preferences and settings</li>
                  <li>To analyze website traffic and usage patterns</li>
                  <li>To improve our services and user experience</li>
                  <li>To provide personalized content and predictions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Managing Cookies
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  You can control and manage cookies through your browser settings. However, disabling 
                  cookies may affect the functionality of our website.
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

