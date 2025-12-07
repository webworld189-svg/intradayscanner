'use client';

import { useState, useRef } from 'react';
import { FiUpload, FiCamera, FiX, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Props {
  onGenerate: (imageFile: File, description: string) => void;
}

export default function PhotoToElevation({ onGenerate }: Props) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedImage(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        toast.error('Please select an image file');
      }
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' } // Back camera, use 'user' for front
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (error) {
      console.error('Camera error:', error);
      toast.error('Unable to access camera. Please upload a photo instead.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });
            setSelectedImage(file);
            setImagePreview(canvas.toDataURL());
            stopCamera();
          }
        }, 'image/jpeg');
      }
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleGenerate = () => {
    if (!selectedImage) {
      toast.error('Please upload or capture a photo first');
      return;
    }
    if (!description.trim()) {
      toast.error('Please add a description');
      return;
    }
    onGenerate(selectedImage, description);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Photo to 3D Elevation</h2>
        <p className="text-gray-600">Upload a photo or capture using camera to generate 3D elevation</p>
      </div>

      {/* Image Upload/Capture Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Option */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Upload Photo</h3>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={handleUploadClick}
            className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary-500 transition flex flex-col items-center justify-center space-y-4"
          >
            <FiUpload className="text-4xl text-gray-400" />
            <span className="text-gray-700 font-medium">Click to Upload Photo</span>
            <span className="text-sm text-gray-500">JPG, PNG, WEBP</span>
          </button>
        </div>

        {/* Camera Option */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Capture Photo</h3>
          {!isCapturing ? (
            <button
              onClick={startCamera}
              className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-primary-500 transition flex flex-col items-center justify-center space-y-4"
            >
              <FiCamera className="text-4xl text-gray-400" />
              <span className="text-gray-700 font-medium">Open Camera</span>
              <span className="text-sm text-gray-500">Take a photo</span>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="relative border-2 border-primary-500 rounded-lg overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-auto"
                  style={{ maxHeight: '300px', objectFit: 'contain' }}
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={capturePhoto}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Capture Photo
                </button>
                <button
                  onClick={stopCamera}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <div className="relative">
          <div className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-800">Selected Photo</h3>
              <button
                onClick={handleRemoveImage}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <FiX size={20} />
              </button>
            </div>
            <div className="relative rounded-lg overflow-hidden border border-gray-200">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-auto max-h-96 object-contain mx-auto"
              />
            </div>
            {selectedImage && (
              <p className="mt-2 text-sm text-gray-600">
                File: {selectedImage.name} ({(selectedImage.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>
        </div>
      )}

      {/* Description Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description / Requirements *
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the building, style, features, or any specific requirements..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <p className="mt-1 text-sm text-gray-500">
          Example: "Modern 2-story house with balcony, large windows, and contemporary design"
        </p>
      </div>

      {/* Generate Button */}
      <div className="flex justify-end">
        <button
          onClick={handleGenerate}
          disabled={!selectedImage || !description.trim()}
            className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-medium hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-2"
        >
          <FiImage />
          <span>Generate 3D Elevation</span>
        </button>
      </div>
    </div>
  );
}

