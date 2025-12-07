'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { FiArrowRight, FiUpload, FiCloud } from 'react-icons/fi';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800 mb-6 leading-tight">
              Professional House Plan Generator
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed font-normal">
              Create stunning 2D floor plans and interactive 3D models for your dream home. Design from scratch or upload existing plans. Export in multiple formats including PDF, DWG, and 3D models.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/generator"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary-600 via-accent-purple to-accent-pink text-white rounded-lg font-medium hover:from-primary-700 hover:via-accent-purple/90 hover:to-accent-pink/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Create Floor Plan
                <FiArrowRight className="ml-2" />
              </Link>
              <Link
                href="/photo-to-elevation"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 rounded-lg font-medium border-2 border-primary-600 hover:bg-gradient-to-r hover:from-accent-cyan hover:to-accent-green hover:text-white hover:border-transparent transition shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Photo to 3D
              </Link>
            </div>
            
            {/* Ratings */}
            <div className="mt-8 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-normal text-gray-600">Trusted by 10,000+ users</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500 font-normal">Professional Tools</span>
                <span className="text-sm text-gray-500 font-normal">Easy to Use</span>
              </div>
            </div>
          </div>

          {/* Right Side - 3D Floor Plan Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-100 via-accent-purple/20 to-accent-pink/20 rounded-2xl p-8 shadow-2xl border-2 border-primary-200">
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <div className="aspect-video bg-gradient-to-br from-primary-50 to-accent-cyan/20 rounded-lg flex items-center justify-center border-2 border-primary-200">
                  <div className="text-center">
                    <FiCloud className="mx-auto text-6xl bg-gradient-to-r from-primary-600 to-accent-purple bg-clip-text text-transparent mb-4" />
                    <p className="text-primary-700 font-medium">3D Floor Plan Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
