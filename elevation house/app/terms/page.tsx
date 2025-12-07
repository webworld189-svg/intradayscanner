export default function TermsPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms & Conditions</h1>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
          <p className="mb-4">
            By accessing and using this service, you accept and agree to be bound by these terms
            and conditions.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Use of Service</h2>
          <ul className="list-disc list-inside space-y-2 mb-4">
            <li>You must be at least 18 years old to use this service</li>
            <li>You are responsible for maintaining the confidentiality of your account</li>
            <li>You agree not to use the service for any illegal or unauthorized purpose</li>
            <li>You may not reproduce, duplicate, or resell any part of the service</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
          <p className="mb-4">
            All content, features, and functionality of the service are owned by us and are
            protected by international copyright, trademark, and other intellectual property laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
          <p className="mb-4">
            The service is provided "as is" without warranties of any kind. We are not liable
            for any damages arising from the use of the service.
          </p>
        </div>
      </div>
    </div>
  );
}

