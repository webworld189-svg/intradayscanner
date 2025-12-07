'use client';

import { useState } from 'react';
import { FiHelpCircle, FiVideo, FiBook, FiMessageCircle, FiSearch, FiChevronDown, FiChevronUp, FiPlay } from 'react-icons/fi';
import Link from 'next/link';

const categories = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: FiPlay,
    articles: [
      { id: '1', title: 'How to create your first floor plan', video: true },
      { id: '2', title: 'Understanding the generator form', video: false },
      { id: '3', title: 'Uploading photos for 3D elevation', video: true },
    ],
  },
  {
    id: 'features',
    title: 'Features & Tools',
    icon: FiBook,
    articles: [
      { id: '4', title: '2D Floor Plan generation', video: false },
      { id: '5', title: '3D Model viewer controls', video: true },
      { id: '6', title: 'Downloading your plans', video: false },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    icon: FiHelpCircle,
    articles: [
      { id: '7', title: 'Plans not generating?', video: false },
      { id: '8', title: 'Download issues', video: false },
      { id: '9', title: 'Account problems', video: false },
    ],
  },
];

const videoTutorials = [
  {
    id: '1',
    title: 'Complete Guide to Creating Floor Plans',
    duration: '5:30',
    thumbnail: '/api/placeholder-video-1.png',
  },
  {
    id: '2',
    title: 'Using the AI Chatbot Assistant',
    duration: '3:15',
    thumbnail: '/api/placeholder-video-2.png',
  },
  {
    id: '3',
    title: 'Photo to 3D Elevation Tutorial',
    duration: '4:20',
    thumbnail: '/api/placeholder-video-3.png',
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [openCategory, setOpenCategory] = useState<string | null>('getting-started');

  const toggleCategory = (id: string) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
            <FiHelpCircle className="text-primary-600 text-2xl" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions and learn how to use our platform
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for help articles..."
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* Video Tutorials */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-6">
            <FiVideo className="text-primary-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Video Tutorials</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoTutorials.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition group cursor-pointer"
              >
                <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
                  <FiPlay className="text-white text-4xl z-10 group-hover:scale-110 transition" />
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Categories */}
        <div className="space-y-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isOpen = openCategory === category.id;
            
            return (
              <div key={category.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="text-primary-600" size={24} />
                    <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                    <span className="text-sm text-gray-500">({category.articles.length})</span>
                  </div>
                  {isOpen ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                {isOpen && (
                  <div className="px-6 py-4 border-t border-gray-200 space-y-2 animate-fadeIn">
                    {category.articles.map((article) => (
                      <Link
                        key={article.id}
                        href={`/help/article/${article.id}`}
                        className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition group"
                      >
                        <div className="flex items-center space-x-3">
                          {article.video ? (
                            <FiVideo className="text-primary-600" size={18} />
                          ) : (
                            <FiBook className="text-gray-400" size={18} />
                          )}
                          <span className="text-gray-700 group-hover:text-primary-600">
                            {article.title}
                          </span>
                        </div>
                        <FiChevronDown className="text-gray-400 transform -rotate-90" size={18} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Support */}
        <div className="mt-12 bg-gradient-to-br from-primary-50 via-accent-purple/10 to-accent-pink/10 rounded-lg p-8 text-center border-2 border-primary-200">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-purple rounded-full mb-4">
            <FiMessageCircle className="text-white" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Still Need Help?</h3>
          <p className="text-gray-600 mb-6">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

