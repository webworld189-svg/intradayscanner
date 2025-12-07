export default function DisclaimerPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Disclaimer</h1>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">General Information</h2>
          <p className="mb-4">
            The information provided by this service is for general informational purposes only.
            All information is provided in good faith, however we make no representation or
            warranty of any kind, express or implied, regarding the accuracy, adequacy, validity,
            reliability, availability, or completeness of any information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Professional Advice</h2>
          <p className="mb-4">
            The generated floor plans and 3D models are for visualization and planning purposes
            only. They should not be used as final construction documents without review and
            approval by a licensed architect or engineer.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p className="mb-4">
            In no event shall we be liable for any special, direct, indirect, consequential, or
            incidental damages or any damages whatsoever, whether in an action of contract, negligence,
            or other tort, arising out of or in connection with the use of the service or the contents
            of the service.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Accuracy</h2>
          <p className="mb-4">
            While we strive to provide accurate and up-to-date information, we make no warranties
            about the completeness, reliability, and accuracy of the generated plans. Always consult
            with a professional before making construction decisions.
          </p>
        </div>
      </div>
    </div>
  );
}

