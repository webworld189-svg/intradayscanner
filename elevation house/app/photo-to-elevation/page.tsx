'use client';

import { useState } from 'react';
import PhotoToElevation from '@/components/generator/PhotoToElevation';
import { API_PHOTO_TO_ELEVATION } from '@/lib/api/placeholders';
import { FiDownload, FiLoader } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function PhotoToElevationPage() {
  const [loading, setLoading] = useState(false);
  const [elevations, setElevations] = useState<{
    front: string;
    back: string;
    left: string;
    right: string;
    pdf?: string;
    modelUrl?: string;
  } | null>(null);

  const handleGenerate = async (imageFile: File, description: string) => {
    setLoading(true);
    try {
      const result = await API_PHOTO_TO_ELEVATION(imageFile, description);
      setElevations(result);
      toast.success('3D Elevation generated successfully!');
    } catch (error) {
      toast.error('Failed to generate elevation. Please try again.');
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

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6">
          {!elevations ? (
            <>
              <PhotoToElevation onGenerate={handleGenerate} />
              
              {loading && (
                <div className="mt-8 flex flex-col items-center justify-center py-12 border-t border-gray-200">
                  <FiLoader className="animate-spin text-primary-600" size={48} />
                  <p className="mt-4 text-gray-600 font-medium">Generating 3D Elevation from Photo...</p>
                  <p className="mt-2 text-sm text-gray-500">This may take 2-5 minutes</p>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold text-gray-800">Generated 3D Elevations</h2>
                {elevations.pdf && (
                  <button
                    onClick={() => handleDownload(elevations.pdf!, 'elevations.pdf')}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <FiDownload />
                    <span>Download All (PDF)</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: 'Front', url: elevations.front },
                  { name: 'Back', url: elevations.back },
                  { name: 'Left', url: elevations.left },
                  { name: 'Right', url: elevations.right },
                ].map((view) => (
                  <div key={view.name} className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-medium text-gray-800">{view.name} Elevation</h3>
                      <button
                        onClick={() => handleDownload(view.url, `${view.name.toLowerCase()}-elevation.png`)}
                        className="flex items-center space-x-2 px-3 py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition text-sm"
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
                      />
                    </div>
                  </div>
                ))}
              </div>

              {elevations.modelUrl && (
                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">3D Model</h3>
                  <button
                    onClick={() => handleDownload(elevations.modelUrl!, '3d-model.gltf')}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    <FiDownload />
                    <span>Download 3D Model (GLTF)</span>
                  </button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setElevations(null)}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition"
                >
                  Generate Another Elevation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

