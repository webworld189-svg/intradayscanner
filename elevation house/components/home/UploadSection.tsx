'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiUpload, FiFile, FiImage, FiFileText } from 'react-icons/fi';

export default function UploadSection() {
  const [isDragging, setIsDragging] = useState(false);

  const fileTypes = [
    { name: 'JPG', icon: FiImage, color: 'bg-accent-purple/20 text-accent-purple' },
    { name: 'PNG', icon: FiImage, color: 'bg-accent-green/20 text-accent-green' },
    { name: 'PDF', icon: FiFileText, color: 'bg-accent-orange/20 text-accent-orange' },
    { name: 'CAD', icon: FiFile, color: 'bg-accent-pink/20 text-accent-pink' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-purple rounded-full mb-6 shadow-lg">
            <FiUpload className="text-white text-2xl" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Upload or Create Floor Plans
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto font-normal">
            Transform your 2D layouts into professional 3D designs. Use our intuitive tools to create house plans, modify existing blueprints, or start from scratch with our smart design assistant.
          </p>
        </div>

        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition ${
            isDragging ? 'border-primary-500 bg-primary-50' : 'border-gray-300 bg-white'
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
        >
          <div className="flex justify-center gap-8 mb-6">
            {fileTypes.map((fileType, index) => {
              const Icon = fileType.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-20 h-20 ${fileType.color} rounded-xl flex items-center justify-center mb-2 mx-auto`}>
                    <Icon size={32} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{fileType.name}</span>
                </div>
              );
            })}
          </div>
          
          <p className="text-lg font-medium text-gray-800 mb-2">
            Click to upload your file
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Supported formats: .jpg, .jpeg, .png, .dwg, .dxf, .pdf, .webp
          </p>
          
          <Link
            href="/generator"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FiUpload className="mr-2" />
            Create Floor Plan
          </Link>
        </div>
      </div>
    </section>
  );
}

