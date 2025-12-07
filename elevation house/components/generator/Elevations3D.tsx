'use client';

import { useState, useEffect } from 'react';
import { API_3D_ELEVATION_GENERATOR } from '@/lib/api/placeholders';
import { HousePlanFormData } from '@/lib/utils/validation';
import { FiDownload, FiLoader } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Props {
  formData: HousePlanFormData;
}

export default function Elevations3D({ formData }: Props) {
  const [loading, setLoading] = useState(true);
  const [elevations, setElevations] = useState<{
    front: string;
    back: string;
    left: string;
    right: string;
    pdf?: string;
  } | null>(null);

  useEffect(() => {
    generateElevations();
  }, []);

  const generateElevations = async () => {
    setLoading(true);
    try {
      const result = await API_3D_ELEVATION_GENERATOR({
        plotSize: formData.plotSize,
        unit: formData.unit,
        floors: formData.floors,
        bedrooms: formData.bedrooms,
        bathrooms: formData.bathrooms,
        rooms: formData.rooms || [],
        ceilingHeight: formData.ceilingHeight,
        roofType: formData.roofType,
        style: formData.style,
        orientation: formData.orientation,
        specialFeatures: formData.specialFeatures,
        customNotes: formData.customNotes,
      });
      setElevations(result);
    } catch (error) {
      toast.error('Failed to generate elevations');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <FiLoader className="animate-spin text-primary-600" size={48} />
        <p className="mt-4 text-gray-600">Generating 3D elevations...</p>
      </div>
    );
  }

  if (!elevations) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">No elevations generated yet</p>
      </div>
    );
  }

  const elevationViews = [
    { name: 'Front', url: elevations.front },
    { name: 'Back', url: elevations.back },
    { name: 'Left', url: elevations.left },
    { name: 'Right', url: elevations.right },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">3D Elevations</h2>
        {elevations.pdf && (
          <button
            onClick={() => handleDownload(elevations.pdf!, 'elevations.pdf')}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FiDownload />
            <span>Download All (PDF)</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {elevationViews.map((view) => (
          <div key={view.name} className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">{view.name} Elevation</h3>
              <button
                onClick={() => handleDownload(view.url, `${view.name.toLowerCase()}-elevation.png`)}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-accent-cyan to-accent-green text-white rounded-lg hover:from-accent-cyan/90 hover:to-accent-green/90 transition shadow-md hover:shadow-lg transform hover:scale-105 text-sm"
              >
                <FiDownload size={16} />
                <span>PNG</span>
              </button>
            </div>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <img
                src={view.url}
                alt={`${view.name} Elevation`}
                className="w-full h-auto"
                onError={() => {
                  // Placeholder if image fails to load
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Elevation Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Style:</span>
            <p className="font-medium capitalize">{formData.style}</p>
          </div>
          <div>
            <span className="text-gray-600">Roof Type:</span>
            <p className="font-medium capitalize">{formData.roofType}</p>
          </div>
          <div>
            <span className="text-gray-600">Floors:</span>
            <p className="font-medium">{formData.floors}</p>
          </div>
          <div>
            <span className="text-gray-600">Orientation:</span>
            <p className="font-medium capitalize">{formData.orientation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

