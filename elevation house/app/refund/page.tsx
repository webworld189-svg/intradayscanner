export default function RefundPage() {
  return (
    <div className="pt-16 min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Refund Policy</h1>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Refund Eligibility</h2>
          <p className="mb-4">
            We offer refunds for subscription payments within 30 days of purchase, provided that
            the service has not been extensively used.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How to Request a Refund</h2>
          <p className="mb-4">
            To request a refund, please contact us at refunds@houseplan.com with your order
            number and reason for the refund request.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Processing Time</h2>
          <p className="mb-4">
            Refunds are typically processed within 5-10 business days. The refund will be
            credited to the original payment method.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Non-Refundable Items</h2>
          <ul className="list-disc list-inside space-y-2 mb-4">
            <li>One-time purchases after 7 days</li>
            <li>Subscriptions after 30 days</li>
            <li>Custom services and consultations</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

