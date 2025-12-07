'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import HousePlanForm from '@/components/generator/HousePlanForm';
import FloorPlan2D from '@/components/generator/FloorPlan2D';
import Model3D from '@/components/generator/Model3D';
import Elevations3D from '@/components/generator/Elevations3D';
import DimensionsSummary from '@/components/generator/DimensionsSummary';
import { HousePlanFormData } from '@/lib/utils/validation';
import { createProject } from '@/lib/database';
import { calculateDimensions } from '@/lib/utils/dimensions';
import toast from 'react-hot-toast';

export default function GeneratorPage() {
  const { user } = useAuth();
  const [formData, setFormData] = useState<HousePlanFormData | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | '2d' | '3d' | 'elevations' | 'dimensions'>('form');
  const [projectId, setProjectId] = useState<string | null>(null);

  const handleFormSubmit = async (data: HousePlanFormData) => {
    setFormData(data);
    
    // Save project to database if user is logged in
    if (user) {
      try {
        const dimensions = calculateDimensions(data);
        const projectId = await createProject(user.uid, {
          name: `Project ${new Date().toLocaleDateString()}`,
          formData: data,
          dimensions,
        });
        setProjectId(projectId);
        toast.success('Project saved successfully!');
      } catch (error) {
        toast.error('Failed to save project');
      }
    }
    
    setActiveTab('2d');
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-primary-50 via-accent-purple/5 to-accent-pink/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex flex-wrap border-b border-gray-200">
            {[
              { id: 'form', label: 'Input Form' },
              { id: '2d', label: '2D Floor Plan' },
              { id: '3d', label: '3D Model' },
              { id: 'elevations', label: '3D Elevations' },
              { id: 'dimensions', label: 'Dimensions' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                disabled={tab.id !== 'form' && !formData}
                className={`px-6 py-4 font-medium transition ${
                  activeTab === tab.id
                    ? 'border-b-2 border-primary-600 text-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                } ${
                  tab.id !== 'form' && !formData ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === 'form' && <HousePlanForm onSubmit={handleFormSubmit} />}
          {activeTab === '2d' && formData && <FloorPlan2D formData={formData} />}
          {activeTab === '3d' && formData && <Model3D formData={formData} />}
          {activeTab === 'elevations' && formData && <Elevations3D formData={formData} />}
          {activeTab === 'dimensions' && formData && <DimensionsSummary formData={formData} />}
        </div>
      </div>
    </div>
  );
}

