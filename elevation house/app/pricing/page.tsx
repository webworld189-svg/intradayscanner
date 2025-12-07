'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { API_PAYMENT_GATEWAY } from '@/lib/api/placeholders';
import { FiCheck, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const plans = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    features: [
      '3 projects',
      'Basic 2D floor plans',
      'Standard quality downloads',
      'Community support',
      'Watermarked exports',
    ],
    limitations: [
      'No 3D models',
      'No AutoCAD export',
      'Limited downloads',
    ],
  },
  {
    name: 'Premium',
    price: 29,
    period: 'month',
    features: [
      'Unlimited projects',
      '2D & 3D floor plans',
      'High-quality downloads',
      'AutoCAD/DWG export',
      'No watermarks',
      'Priority support',
      'All formats (PNG, PDF, DWG, OBJ, GLTF)',
    ],
    popular: true,
  },
  {
    name: 'Professional',
    price: 99,
    period: 'month',
    features: [
      'Everything in Premium',
      'Commercial license',
      'API access',
      'Custom templates',
      'Dedicated support',
      'White-label options',
    ],
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (plan: typeof plans[0], paymentMethod: 'stripe' | 'razorpay' | 'paypal' = 'stripe') => {
    if (!user) {
      router.push('/login');
      return;
    }

    setLoading(plan.name);
    try {
      const result = await API_PAYMENT_GATEWAY(
        plan.price,
        'USD',
        paymentMethod,
        { plan: plan.name, userId: user.uid }
      );
      
      if (result.success) {
        toast.success(`Successfully subscribed to ${plan.name} plan!`);
        // TODO: Update user subscription in database
      } else {
        toast.error(result.error || 'Payment failed');
      }
    } catch (error: any) {
      toast.error(error.message || 'Payment processing failed');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Plan</h1>
          <p className="text-xl text-gray-600">
            Select the perfect plan for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl shadow-lg p-8 border-2 transition transform hover:scale-105 ${
                plan.popular 
                  ? 'ring-2 ring-primary-600 border-primary-400 scale-105' 
                  : plan.name === 'Free'
                  ? 'border-gray-200 hover:border-primary-300'
                  : 'border-accent-purple/30 hover:border-accent-purple'
              }`}
            >
              {plan.popular && (
                <div className="bg-gradient-to-r from-primary-600 to-accent-purple text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4 shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                {plan.price > 0 && (
                  <span className="text-gray-600">/{plan.period}</span>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheck className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
                {plan.limitations?.map((limitation, index) => (
                  <li key={index} className="flex items-start">
                    <FiX className="text-red-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-gray-500 line-through">{limitation}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan)}
                disabled={loading === plan.name || plan.price === 0}
                className={`w-full py-3 rounded-lg font-semibold transition shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-600 to-accent-purple text-white hover:from-primary-700 hover:to-accent-purple/90'
                    : plan.name === 'Free'
                    ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    : 'bg-gradient-to-r from-accent-purple to-accent-pink text-white hover:from-accent-purple/90 hover:to-accent-pink/90'
                } disabled:opacity-50`}
              >
                {loading === plan.name
                  ? 'Processing...'
                  : plan.price === 0
                  ? 'Current Plan'
                  : `Subscribe Now`}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Secure payment powered by</p>
          <div className="flex justify-center space-x-8 items-center">
            <span className="text-gray-500 font-semibold">Stripe</span>
            <span className="text-gray-500 font-semibold">Razorpay</span>
            <span className="text-gray-500 font-semibold">PayPal</span>
          </div>
        </div>
      </div>
    </div>
  );
}

