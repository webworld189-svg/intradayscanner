'use client';

import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How accurate are the generated floor plans?',
      answer: 'Our system generates highly accurate floor plans based on your specifications. All dimensions are calculated precisely, and you can export professional-grade CAD files for construction use.',
    },
    {
      question: 'What file formats can I download?',
      answer: 'You can download your designs in multiple formats including PNG, PDF for presentations, DWG/DXF for AutoCAD, and 3D models in OBJ, GLTF, and FBX formats.',
    },
    {
      question: 'Do I need to install any software?',
      answer: 'No installation required! Our platform runs entirely in your web browser. Simply create an account and start designing your house plans immediately.',
    },
    {
      question: 'Can I edit my designs later?',
      answer: 'Yes, all your projects are saved in your dashboard. You can edit, regenerate, or download your designs anytime. Premium users get unlimited project storage.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg shadow-sm border-2 overflow-hidden transition ${
                openIndex === index 
                  ? 'border-primary-400 shadow-md' 
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={`w-full px-6 py-5 flex justify-between items-center text-left transition ${
                  openIndex === index ? 'bg-primary-50' : 'hover:bg-primary-50/50'
                }`}
              >
                <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <FiChevronUp className="text-gray-500 flex-shrink-0" />
                ) : (
                  <FiChevronDown className="text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

