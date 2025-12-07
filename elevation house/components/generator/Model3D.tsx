'use client';

import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { API_3D_MODEL_GENERATOR } from '@/lib/api/placeholders';
import { HousePlanFormData } from '@/lib/utils/validation';
import { FiDownload, FiLoader, FiRotateCw } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Props {
  formData: HousePlanFormData;
}

function ModelViewer() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[10, 10, 10]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Environment preset="sunset" />
      
      {/* Placeholder 3D House Model */}
      <group>
        {/* Base */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[8, 0.2, 6]} />
          <meshStandardMaterial color="#8B7355" />
        </mesh>
        
        {/* Walls */}
        <mesh position={[-4, 2, 0]}>
          <boxGeometry args={[0.2, 4, 6]} />
          <meshStandardMaterial color="#D4A574" />
        </mesh>
        <mesh position={[4, 2, 0]}>
          <boxGeometry args={[0.2, 4, 6]} />
          <meshStandardMaterial color="#D4A574" />
        </mesh>
        <mesh position={[0, 2, -3]}>
          <boxGeometry args={[8, 4, 0.2]} />
          <meshStandardMaterial color="#D4A574" />
        </mesh>
        <mesh position={[0, 2, 3]}>
          <boxGeometry args={[8, 4, 0.2]} />
          <meshStandardMaterial color="#D4A574" />
        </mesh>
        
        {/* Roof */}
        <mesh position={[0, 4.5, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[6, 2, 4]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>
      
      <OrbitControls enablePan enableZoom enableRotate />
    </Canvas>
  );
}

export default function Model3D({ formData }: Props) {
  const [loading, setLoading] = useState(true);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  useEffect(() => {
    generateModel();
  }, []);

  const generateModel = async () => {
    setLoading(true);
    try {
      const result = await API_3D_MODEL_GENERATOR({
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
      }, formData.furnitureStyle);
      setModelUrl(result.modelUrl);
      setPreviewImages(result.previewImages);
    } catch (error) {
      toast.error('Failed to generate 3D model');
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
        <p className="mt-4 text-gray-600">Generating 3D model...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">3D Model</h2>
        <div className="flex gap-4">
          {modelUrl && (
            <button
              onClick={() => handleDownload(modelUrl, '3d-model.gltf')}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              <FiDownload />
              <span>Download Model</span>
            </button>
          )}
          <button
            onClick={generateModel}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            <FiRotateCw />
            <span>Regenerate</span>
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-gray-900" style={{ height: '600px' }}>
        <Suspense fallback={
          <div className="flex items-center justify-center h-full">
            <FiLoader className="animate-spin text-white" size={48} />
          </div>
        }>
          <ModelViewer />
        </Suspense>
      </div>

      {previewImages.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview Images</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {previewImages.map((img, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <img src={img} alt={`Preview ${index + 1}`} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-2">Model Information</h3>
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
            <span className="text-gray-600">Ceiling Height:</span>
            <p className="font-medium">{formData.ceilingHeight} ft</p>
          </div>
        </div>
      </div>
    </div>
  );
}

