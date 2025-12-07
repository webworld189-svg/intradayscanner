'use client';

import Link from 'next/link';
import { FiUpload, FiGrid, FiEye, FiArrowRight } from 'react-icons/fi';

export default function WorkflowSection() {
  const steps = [
    {
      number: 1,
      icon: FiUpload,
      title: 'Design Your Floor Plan',
      description: 'Enter your requirements using our intuitive form. Specify plot size, rooms, dimensions, and style preferences. Our system generates accurate floor plans based on your inputs.',
      link: 'Start Designing',
      image: '/api/placeholder-upload.png',
    },
    {
      number: 2,
      icon: FiGrid,
      title: 'Generate 2D & 3D Models',
      description: 'Get high-quality 2D floor plans with precise dimensions and interactive 3D models. Customize furniture placement, materials, and architectural styles to match your vision.',
      link: 'View Models',
      image: '/api/placeholder-furniture.png',
    },
    {
      number: 3,
      icon: FiEye,
      title: 'Export & Download',
      description: 'Download your designs in multiple formats including PNG, PDF, DWG, and 3D model files. Get professional elevations and AutoCAD-compatible files for construction.',
      link: 'Download Plans',
      image: '/api/placeholder-3d.png',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Simple 3-Step Process
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto font-normal">
            Our intelligent system transforms your 2D layouts into detailed 3D models automatically. Design, customize, and visualize your perfect home in minutes.
          </p>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 1;
            
            return (
              <div
                key={step.number}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Text Content */}
                <div className={isEven ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg ${
                      step.number === 1 ? 'bg-gradient-to-br from-primary-600 to-primary-800' :
                      step.number === 2 ? 'bg-gradient-to-br from-accent-purple to-accent-pink' :
                      'bg-gradient-to-br from-accent-orange to-accent-yellow'
                    }`}>
                      {step.number}
                    </div>
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center shadow-md ${
                      step.number === 1 ? 'bg-primary-100' :
                      step.number === 2 ? 'bg-accent-purple/20' :
                      'bg-accent-orange/20'
                    }`}>
                      <Icon className={`${
                        step.number === 1 ? 'text-primary-600' :
                        step.number === 2 ? 'text-accent-purple' :
                        'text-accent-orange'
                      }`} size={24} />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed font-normal">
                    {step.description}
                  </p>
                  <Link
                    href="/generator"
                    className={`inline-flex items-center font-medium transition transform hover:scale-105 ${
                      step.number === 1 ? 'text-primary-600 hover:text-primary-700' :
                      step.number === 2 ? 'text-accent-purple hover:text-accent-pink' :
                      'text-accent-orange hover:text-accent-yellow'
                    }`}
                  >
                    {step.link}
                    <FiArrowRight className="ml-2" />
                  </Link>
                </div>

                {/* Image/Visual */}
                <div className={isEven ? 'lg:order-1' : ''}>
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 shadow-xl">
                    <div className="bg-white rounded-lg p-6 aspect-video flex items-center justify-center">
                      <div className="text-center">
                        <Icon className="mx-auto text-6xl text-primary-600 mb-4" />
                        <p className="text-gray-600 font-medium">Step {step.number} Preview</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

