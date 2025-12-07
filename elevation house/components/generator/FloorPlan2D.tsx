'use client';

import { useState, useEffect } from 'react';
import { API_2D_FLOORPLAN_GENERATOR } from '@/lib/api/placeholders';
import { HousePlanFormData } from '@/lib/utils/validation';
import { FiDownload, FiLoader } from 'react-icons/fi';
import toast from 'react-hot-toast';
import SocialShare from '@/components/common/SocialShare';
import PrintButton from '@/components/common/PrintButton';

interface Props {
  formData: HousePlanFormData;
}

export default function FloorPlan2D({ formData }: Props) {
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    generateFloorPlan();
  }, []);

  const generateFloorPlan = async () => {
    setLoading(true);
    try {
      const result = await API_2D_FLOORPLAN_GENERATOR({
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
      setImageUrl(result.imageUrl);
      setPdfUrl(result.pdfUrl);
    } catch (error) {
      toast.error('Failed to generate floor plan');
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
        <p className="mt-4 text-gray-600">Generating 2D floor plan...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-2xl font-bold text-gray-900">2D Floor Plan</h2>
        <div className="flex gap-4 items-center flex-wrap">
          {imageUrl && (
            <button
              onClick={() => handleDownload(imageUrl, 'floor-plan.png')}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <FiDownload />
              <span>Download PNG</span>
            </button>
          )}
          {pdfUrl && (
            <>
              <button
                onClick={() => handleDownload(pdfUrl, 'floor-plan.pdf')}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <FiDownload />
                <span>Download PDF</span>
              </button>
              <PrintButton elementId="floor-plan-2d" title="2D Floor Plan" />
              <SocialShare title="My 2D Floor Plan" />
            </>
          )}
        </div>
      </div>

      {imageUrl ? (
        <div id="floor-plan-2d" className="border border-gray-200 rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt="2D Floor Plan"
            className="w-full h-auto"
            onError={() => {
              // Placeholder if image fails to load
              setImageUrl('/api/placeholder-2d.png');
            }}
          />
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-20 text-center">
          <p className="text-gray-500">No floor plan generated yet</p>
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Plan Details</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Plot Size:</span>
            <p className="font-medium">{formData.plotSize} {formData.unit === 'sqft' ? 'sq.ft' : 'sq.m'}</p>
          </div>
          <div>
            <span className="text-gray-600">Floors:</span>
            <p className="font-medium">{formData.floors}</p>
          </div>
          <div>
            <span className="text-gray-600">Bedrooms:</span>
            <p className="font-medium">{formData.bedrooms}</p>
          </div>
          <div>
            <span className="text-gray-600">Bathrooms:</span>
            <p className="font-medium">{formData.bathrooms}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

