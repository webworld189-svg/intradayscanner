'use client';

import { calculateDimensions } from '@/lib/utils/dimensions';
import { HousePlanFormData } from '@/lib/utils/validation';
import { FiDownload } from 'react-icons/fi';
import { API_AUTOCAD_EXPORT } from '@/lib/api/placeholders';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
  formData: HousePlanFormData;
}

export default function DimensionsSummary({ formData }: Props) {
  const [loading, setLoading] = useState(false);
  const dimensions = calculateDimensions(formData);

  const handleAutoCADExport = async () => {
    setLoading(true);
    try {
      const result = await API_AUTOCAD_EXPORT({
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
      
      // Download DWG
      const dwgLink = document.createElement('a');
      dwgLink.href = result.dwgUrl;
      dwgLink.download = 'house-plan.dwg';
      dwgLink.click();
      
      toast.success('AutoCAD files downloaded successfully!');
    } catch (error) {
      toast.error('Failed to export AutoCAD files');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Dimensions Summary</h2>
        <button
          onClick={handleAutoCADExport}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
        >
          <FiDownload />
          <span>Export AutoCAD (DWG/DXF)</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-6 rounded-lg border-2 border-primary-200">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Area</h3>
          <p className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-purple bg-clip-text text-transparent">
            {dimensions.totalArea.toFixed(2)} sq.ft
          </p>
        </div>
        <div className="bg-gradient-to-br from-accent-purple/10 to-accent-pink/10 p-6 rounded-lg border-2 border-accent-purple/30">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Per Floor Area</h3>
          <p className="text-3xl font-bold bg-gradient-to-r from-accent-purple to-accent-pink bg-clip-text text-transparent">
            {dimensions.perFloorArea.toFixed(2)} sq.ft
          </p>
        </div>
        <div className="bg-gradient-to-br from-accent-cyan/10 to-accent-green/10 p-6 rounded-lg border-2 border-accent-cyan/30">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Floors</h3>
          <p className="text-3xl font-bold bg-gradient-to-r from-accent-cyan to-accent-green bg-clip-text text-transparent">
            {dimensions.totalFloors}
          </p>
        </div>
      </div>

      {/* Room-wise Dimensions Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Room-wise Dimensions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Room Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Length (ft)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Width (ft)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Area (sq.ft)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dimensions.rooms.map((room, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {room.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {room.length}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {room.width}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {room.area.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50">
              <tr>
                <td colSpan={3} className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">
                  Total Area:
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold bg-gradient-to-r from-primary-600 to-accent-purple bg-clip-text text-transparent">
                  {dimensions.totalArea.toFixed(2)} sq.ft
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

