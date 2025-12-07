export default function PrivacyPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Introduction</h2>
          <p className="mb-4">
            We respect your privacy and are committed to protecting your personal data. This privacy
            policy explains how we collect, use, and safeguard your information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Information We Collect</h2>
          <ul className="list-disc list-inside space-y-2 mb-4">
            <li>Personal information (name, email, phone number)</li>
            <li>Account credentials</li>
            <li>Project data and preferences</li>
            <li>Payment information (processed securely through third-party providers)</li>
            <li>Usage data and analytics</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2 mb-4">
            <li>To provide and improve our services</li>
            <li>To process payments and subscriptions</li>
            <li>To communicate with you about your account</li>
            <li>To send marketing communications (with your consent)</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Data Security</h2>
          <p className="mb-4">
            We implement industry-standard security measures to protect your data, including
            encryption, secure servers, and regular security audits.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Your Rights</h2>
          <p className="mb-4">
            You have the right to access, update, or delete your personal information at any time.
            Contact us at privacy@houseplan.com to exercise these rights.
          </p>
        </div>
      </div>
    </div>
  );
}

