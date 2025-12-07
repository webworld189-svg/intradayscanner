'use client';

import Link from 'next/link';
import { FiHome, FiLayers } from 'react-icons/fi';

export default function TemplatesSection() {
  const templates = [
    {
      title: '3 Bedroom 2 Bath Single-Family Home Floor Plan Layout',
      description: 'A modern single-family home with open floor plan',
      image: '/api/placeholder-template-1.png',
      type: 'house',
    },
    {
      title: 'Open-Concept Loft Apartment Floor Plan with Flexible Space',
      description: 'A compact studio floor plan featuring a sleeping divider',
      image: '/api/placeholder-template-2.png',
      type: 'apartment',
    },
    {
      title: '4 Bedroom Modern House Floor Plan with Great-Room Design',
      description: 'A simple apartment floor plan with a private bedroom',
      image: '/api/placeholder-template-3.png',
      type: 'house',
    },
    {
      title: '3 Bedroom Home Floor Plan with Open Living and Garage',
      description: 'A compact studio floor plan featuring a sleeping divider',
      image: '/api/placeholder-template-4.png',
      type: 'house',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Popular Floor Plan Templates
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto font-normal">
            Browse our collection of professionally designed templates. Customize any template to match your requirements and create your perfect home design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {templates.map((template, index) => (
            <Link
              key={index}
              href="/generator"
              className={`group bg-white border-2 rounded-xl overflow-hidden hover:shadow-xl transition transform hover:scale-105 ${
                index % 2 === 0 ? 'border-primary-200 hover:border-primary-500' : 'border-accent-purple/30 hover:border-accent-purple'
              }`}
            >
              <div className={`aspect-video flex items-center justify-center ${
                index % 2 === 0 ? 'bg-gradient-to-br from-primary-50 to-primary-100' : 'bg-gradient-to-br from-accent-purple/10 to-accent-pink/10'
              }`}>
                <div className="text-center">
                  {template.type === 'house' ? (
                    <FiHome className={`mx-auto text-6xl transition ${
                      index % 2 === 0 ? 'text-primary-400 group-hover:text-primary-600' : 'text-accent-purple/50 group-hover:text-accent-purple'
                    }`} />
                  ) : (
                    <FiLayers className={`mx-auto text-6xl transition ${
                      index % 2 === 0 ? 'text-primary-400 group-hover:text-primary-600' : 'text-accent-purple/50 group-hover:text-accent-purple'
                    }`} />
                  )}
                  <p className="mt-4 text-gray-500 text-sm">Floor Plan Preview</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{template.description}</p>
                <h3 className={`text-lg font-medium transition ${
                  index % 2 === 0 ? 'text-gray-800 group-hover:text-primary-600' : 'text-gray-800 group-hover:text-accent-purple'
                }`}>
                  {template.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

