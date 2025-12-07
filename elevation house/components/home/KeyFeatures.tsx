'use client';

import Link from 'next/link';
import { FiCloud, FiBox, FiZap, FiTarget } from 'react-icons/fi';

export default function KeyFeatures() {
  const features = [
    {
      icon: FiCloud,
      title: 'Browser-Based Platform',
      description: 'Access from any device - Windows, Mac, or mobile. No software installation needed.',
    },
    {
      icon: FiBox,
      title: 'Professional Quality',
      description: 'Generate architect-grade floor plans with accurate dimensions and detailed specifications.',
    },
    {
      icon: FiZap,
      title: 'Fast Generation',
      description: 'Create complete house plans in minutes. Automated calculations and smart design suggestions.',
    },
    {
      icon: FiTarget,
      title: 'Multiple Export Formats',
      description: 'Download in PNG, PDF, DWG, DXF, OBJ, GLTF formats for professional use.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Why Choose Our Floor Plan Generator?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition"
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg ${
                  index === 0 ? 'bg-gradient-to-br from-primary-500 to-primary-700' :
                  index === 1 ? 'bg-gradient-to-br from-accent-purple to-accent-pink' :
                  index === 2 ? 'bg-gradient-to-br from-accent-orange to-accent-yellow' :
                  'bg-gradient-to-br from-accent-green to-accent-cyan'
                }`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/generator"
            className="inline-flex items-center bg-gradient-to-r from-primary-600 to-accent-purple bg-clip-text text-transparent font-medium text-lg hover:from-primary-700 hover:to-accent-pink transition transform hover:scale-105"
          >
            Start Creating Now →
          </Link>
        </div>
      </div>
    </section>
  );
}

