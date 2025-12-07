'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiHome, FiSearch, FiFilter, FiStar, FiArrowRight } from 'react-icons/fi';
import { useRouter } from 'next/navigation';

interface Template {
  id: string;
  title: string;
  description: string;
  type: 'house' | 'apartment';
  style: 'modern' | 'luxury' | 'minimal' | 'traditional';
  bedrooms: number;
  bathrooms: number;
  area: number;
  floors: number;
  image: string;
  rating: number;
  uses: number;
}

const templates: Template[] = [
  {
    id: '1',
    title: '3 Bedroom Modern House',
    description: 'Contemporary design with open floor plan',
    type: 'house',
    style: 'modern',
    bedrooms: 3,
    bathrooms: 2,
    area: 2500,
    floors: 2,
    image: '/api/placeholder-template-1.png',
    rating: 4.8,
    uses: 1250,
  },
  {
    id: '2',
    title: 'Luxury 4 BHK Villa',
    description: 'Spacious luxury home with premium features',
    type: 'house',
    style: 'luxury',
    bedrooms: 4,
    bathrooms: 3,
    area: 4500,
    floors: 2,
    image: '/api/placeholder-template-2.png',
    rating: 4.9,
    uses: 890,
  },
  {
    id: '3',
    title: 'Minimalist 2 BHK Apartment',
    description: 'Clean and simple design for modern living',
    type: 'apartment',
    style: 'minimal',
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    floors: 1,
    image: '/api/placeholder-template-3.png',
    rating: 4.7,
    uses: 2100,
  },
  {
    id: '4',
    title: 'Traditional 3 BHK Home',
    description: 'Classic design with traditional elements',
    type: 'house',
    style: 'traditional',
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    floors: 1,
    image: '/api/placeholder-template-4.png',
    rating: 4.6,
    uses: 1560,
  },
  {
    id: '5',
    title: 'Modern Studio Apartment',
    description: 'Compact and efficient studio design',
    type: 'apartment',
    style: 'modern',
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    floors: 1,
    image: '/api/placeholder-template-5.png',
    rating: 4.5,
    uses: 3200,
  },
  {
    id: '6',
    title: 'Luxury Penthouse',
    description: 'Premium apartment with stunning views',
    type: 'apartment',
    style: 'luxury',
    bedrooms: 3,
    bathrooms: 3,
    area: 3500,
    floors: 1,
    image: '/api/placeholder-template-6.png',
    rating: 5.0,
    uses: 450,
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [bedroomFilter, setBedroomFilter] = useState<string>('all');

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(search.toLowerCase()) ||
      template.description.toLowerCase().includes(search.toLowerCase());
    const matchesStyle = styleFilter === 'all' || template.style === styleFilter;
    const matchesType = typeFilter === 'all' || template.type === typeFilter;
    const matchesBedroom = bedroomFilter === 'all' || template.bedrooms.toString() === bedroomFilter;

    return matchesSearch && matchesStyle && matchesType && matchesBedroom;
  });

  const handleUseTemplate = (template: Template) => {
    // Navigate to generator with template data
    router.push(`/generator?template=${template.id}`);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Floor Plan Templates</h1>
          <p className="text-gray-600">Browse and use professional templates to get started quickly</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Style Filter */}
            <select
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Styles</option>
              <option value="modern">Modern</option>
              <option value="luxury">Luxury</option>
              <option value="minimal">Minimal</option>
              <option value="traditional">Traditional</option>
            </select>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Types</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
            </select>

            {/* Bedroom Filter */}
            <select
              value={bedroomFilter}
              onChange={(e) => setBedroomFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All BHK</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
            </select>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-xl transition group"
            >
              <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
                <FiHome className="text-6xl text-gray-400 group-hover:text-primary-600 transition" />
                <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 px-2 py-1 rounded">
                  <FiStar className="text-yellow-400 fill-current" size={16} />
                  <span className="text-sm font-medium">{template.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{template.title}</h3>
                  <span className="px-2 py-1 bg-primary-100 text-primary-600 text-xs rounded">
                    {template.type}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span>{template.bedrooms} BHK</span>
                  <span>{template.bathrooms} Bath</span>
                  <span>{template.area} sqft</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{template.uses} uses</span>
                  <button
                    onClick={() => handleUseTemplate(template)}
                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
                  >
                    <span>Use Template</span>
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FiFilter className="mx-auto text-gray-400" size={48} />
            <p className="mt-4 text-gray-600">No templates found</p>
            <p className="text-sm text-gray-500 mt-2">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

