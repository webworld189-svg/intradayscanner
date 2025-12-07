'use client';

import { FiStar } from 'react-icons/fi';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'John Smith',
      role: 'Architect',
      content: 'This tool has revolutionized how I create floor plans. The 3D models are incredibly detailed and accurate.',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      content: 'I was able to visualize my dream home before construction. The elevations helped me make better decisions.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Contractor',
      content: 'The AutoCAD export feature is a game-changer. It saves me hours of manual work.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by architects, homeowners, and contractors worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white p-6 rounded-xl shadow-lg border-2 ${
                index === 0 ? 'border-primary-200 hover:border-primary-400' :
                index === 1 ? 'border-accent-purple/30 hover:border-accent-purple' :
                'border-accent-pink/30 hover:border-accent-pink'
              } hover:shadow-xl transition transform hover:scale-105`}
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

