'use client';

import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqs = [
  {
    question: 'How accurate are the generated floor plans?',
    answer: 'Our AI-powered system generates highly accurate floor plans based on your specifications. However, we recommend consulting with a professional architect for final construction plans.',
  },
  {
    question: 'Can I edit the generated plans?',
    answer: 'Yes, you can regenerate plans with different parameters. For advanced editing, you can download the AutoCAD files and modify them in CAD software.',
  },
  {
    question: 'What file formats are available for download?',
    answer: 'You can download plans in PNG, PDF, DWG, DXF, OBJ, GLTF, and FBX formats.',
  },
  {
    question: 'Is there a limit on the number of projects?',
    answer: 'Free users can create up to 3 projects. Premium subscribers get unlimited projects and downloads.',
  },
  {
    question: 'How long does it take to generate a plan?',
    answer: 'Typically, 2D floor plans are generated in 1-2 minutes, while 3D models may take 2-3 minutes.',
  },
  {
    question: 'Can I use the plans for construction?',
    answer: 'The generated plans are for visualization and planning purposes. For actual construction, please consult with a licensed architect or engineer.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">Frequently Asked Questions</h1>
        <p className="text-xl text-gray-600 mb-12 text-center">
          Find answers to common questions about our service
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <FiChevronUp className="text-gray-500" />
                ) : (
                  <FiChevronDown className="text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

