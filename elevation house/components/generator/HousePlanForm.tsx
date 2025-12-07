'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { housePlanSchema, HousePlanFormData } from '@/lib/utils/validation';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
  onSubmit: (data: HousePlanFormData) => void;
}

export default function HousePlanForm({ onSubmit }: Props) {
  const { t } = useTranslation();
  const [rooms, setRooms] = useState<Array<{ type: string; length: number; width: number }>>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<HousePlanFormData>({
    resolver: zodResolver(housePlanSchema),
    defaultValues: {
      plotSize: 1000,
      unit: 'sqft',
      floors: 1,
      bedrooms: 2,
      bathrooms: 2,
      kitchen: true,
      livingRoom: true,
      dining: false,
      study: false,
      utility: false,
      ceilingHeight: 10,
      roofType: 'flat',
      style: 'modern',
      orientation: 'north',
      specialFeatures: [],
      rooms: [],
    },
  });

  const watchedBedrooms = watch('bedrooms');
  const watchedBathrooms = watch('bathrooms');
  const watchedKitchen = watch('kitchen');
  const watchedLivingRoom = watch('livingRoom');
  const watchedDining = watch('dining');
  const watchedStudy = watch('study');
  const watchedUtility = watch('utility');

  const specialFeaturesOptions = [
    'Balcony',
    'Terrace',
    'Garage',
    'Garden',
    'Pool',
    'Home Office',
    'Gym',
    'Library',
  ];

  const handleFormSubmit = (data: HousePlanFormData) => {
    data.rooms = rooms;
    onSubmit(data);
    toast.success('Form submitted successfully!');
  };

  const addRoom = () => {
    setRooms([...rooms, { type: '', length: 0, width: 0 }]);
  };

  const updateRoom = (index: number, field: string, value: any) => {
    const updated = [...rooms];
    updated[index] = { ...updated[index], [field]: value };
    setRooms(updated);
    setValue('rooms', updated);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8">
      {/* Plot Size */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.plotSize')} *
          </label>
          <input
            type="number"
            {...register('plotSize', { valueAsNumber: true })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.plotSize && (
            <p className="mt-1 text-sm text-red-600">{errors.plotSize.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.unit')} *
          </label>
          <select
            {...register('unit')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="sqft">Square Feet (sq.ft)</option>
            <option value="sqm">Square Meters (sq.m)</option>
          </select>
        </div>
      </div>

      {/* Floors & Bedrooms */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.floors')} *
          </label>
          <input
            type="number"
            {...register('floors', { valueAsNumber: true })}
            min="1"
            max="10"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.floors && (
            <p className="mt-1 text-sm text-red-600">{errors.floors.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.bedrooms')} *
          </label>
          <input
            type="number"
            {...register('bedrooms', { valueAsNumber: true })}
            min="1"
            max="20"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.bedrooms && (
            <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.bathrooms')} *
          </label>
          <input
            type="number"
            {...register('bathrooms', { valueAsNumber: true })}
            min="1"
            max="20"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.bathrooms && (
            <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>
          )}
        </div>
      </div>

      {/* Room Types */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          {t('form.rooms')}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('kitchen')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span>Kitchen</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('livingRoom')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span>Living Room</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('dining')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span>Dining</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('study')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span>Study</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('utility')}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span>Utility</span>
          </label>
        </div>
      </div>

      {/* Ceiling Height & Roof Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.ceilingHeight')} *
          </label>
          <input
            type="number"
            {...register('ceilingHeight', { valueAsNumber: true })}
            min="8"
            max="20"
            step="0.5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.ceilingHeight && (
            <p className="mt-1 text-sm text-red-600">{errors.ceilingHeight.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.roofType')} *
          </label>
          <select
            {...register('roofType')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="flat">Flat</option>
            <option value="sloped">Sloped</option>
            <option value="gable">Gable</option>
          </select>
        </div>
      </div>

      {/* Style & Orientation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.style')} *
          </label>
          <select
            {...register('style')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="modern">Modern</option>
            <option value="luxury">Luxury</option>
            <option value="minimal">Minimal</option>
            <option value="traditional">Traditional</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('form.orientation')} *
          </label>
          <select
            {...register('orientation')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
          </select>
        </div>
      </div>

      {/* Furniture Style */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.furnitureStyle')}
        </label>
        <input
          type="text"
          {...register('furnitureStyle')}
          placeholder="e.g., Modern, Scandinavian, Classic"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Special Features */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.specialFeatures')}
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {specialFeaturesOptions.map((feature) => (
            <label key={feature} className="flex items-center space-x-2">
              <input
                type="checkbox"
                value={feature}
                {...register('specialFeatures')}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span>{feature}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Custom Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('form.customNotes')}
        </label>
        <textarea
          {...register('customNotes')}
          rows={4}
          placeholder="Any special requirements or notes..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        {errors.customNotes && (
          <p className="mt-1 text-sm text-red-600">{errors.customNotes.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg font-semibold hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {t('form.submit')}
        </button>
      </div>
    </form>
  );
}

