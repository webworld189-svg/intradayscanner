'use client';

import { FiCheck, FiDownload, FiShield, FiZap, FiGlobe, FiSmartphone } from 'react-icons/fi';

export default function Features() {
  const features = [
    {
      icon: FiZap,
      title: 'Fast Generation',
      description: 'Generate professional floor plans in minutes, not hours',
    },
    {
      icon: FiDownload,
      title: 'Multiple Formats',
      description: 'Download in PNG, PDF, DWG, OBJ, GLTF, and more',
    },
    {
      icon: FiShield,
      title: 'Secure & Private',
      description: 'Your designs are encrypted and stored securely',
    },
    {
      icon: FiGlobe,
      title: 'Multi-language',
      description: 'Available in multiple languages for global users',
    },
    {
      icon: FiSmartphone,
      title: 'Mobile Responsive',
      description: 'Works perfectly on all devices - desktop, tablet, mobile',
    },
    {
      icon: FiCheck,
      title: 'Precise Dimensions',
      description: 'Auto-calculated dimensions with detailed summaries',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create professional house plans
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl border-2 ${
                index % 3 === 0 ? 'border-primary-200 hover:border-primary-400' :
                index % 3 === 1 ? 'border-accent-purple/30 hover:border-accent-purple' :
                'border-accent-cyan/30 hover:border-accent-cyan'
              } hover:shadow-xl transition transform hover:scale-105`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-lg ${
                index % 3 === 0 ? 'bg-gradient-to-br from-primary-500 to-primary-700' :
                index % 3 === 1 ? 'bg-gradient-to-br from-accent-purple to-accent-pink' :
                'bg-gradient-to-br from-accent-cyan to-accent-green'
              }`}>
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

