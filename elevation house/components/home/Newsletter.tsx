'use client';

import { useState } from 'react';
import { FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { subscribeToNewsletter } from '@/lib/database';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await subscribeToNewsletter(email);
        toast.success('Thank you for subscribing!');
        setEmail('');
      } catch (error) {
        toast.error('Failed to subscribe. Please try again.');
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 via-accent-purple to-accent-pink">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <FiMail className="text-white" size={32} />
          </div>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Stay Updated
        </h2>
        <p className="text-xl text-primary-100 mb-8">
          Subscribe to our newsletter for the latest features and updates
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            required
          />
          <button
            type="submit"
            className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-accent-yellow hover:text-white transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

