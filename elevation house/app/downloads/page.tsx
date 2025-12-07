'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { FiDownload, FiFile, FiImage, FiBox, FiTrash2, FiFilter } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface DownloadItem {
  id: string;
  type: '2d' | '3d' | 'elevation' | 'dwg';
  name: string;
  url: string;
  downloadedAt: Date;
  size?: string;
}

export default function DownloadsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [filter, setFilter] = useState<'all' | '2d' | '3d' | 'elevation' | 'dwg'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadDownloads();
    }
  }, [user]);

  const loadDownloads = async () => {
    setLoading(true);
    // Simulate loading downloads from database
    setTimeout(() => {
      const mockDownloads: DownloadItem[] = [
        {
          id: '1',
          type: '2d',
          name: 'Floor Plan - Modern House',
          url: '/api/placeholder-2d.pdf',
          downloadedAt: new Date(),
          size: '2.5 MB',
        },
        {
          id: '2',
          type: '3d',
          name: '3D Model - Modern House',
          url: '/api/placeholder-3d.gltf',
          downloadedAt: new Date(Date.now() - 86400000),
          size: '15.2 MB',
        },
        {
          id: '3',
          type: 'elevation',
          name: 'Elevations - Modern House',
          url: '/api/placeholder-elevations.pdf',
          downloadedAt: new Date(Date.now() - 172800000),
          size: '5.8 MB',
        },
      ];
      setDownloads(mockDownloads);
      setLoading(false);
    }, 1000);
  };

  const handleDownload = (item: DownloadItem) => {
    const link = document.createElement('a');
    link.href = item.url;
    link.download = item.name;
    link.click();
    toast.success('Download started!');
  };

  const handleDelete = (id: string) => {
    setDownloads(downloads.filter(d => d.id !== id));
    toast.success('Download removed from history');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '2d':
        return <FiFile className="text-blue-600" />;
      case '3d':
        return <FiBox className="text-purple-600" />;
      case 'elevation':
        return <FiImage className="text-green-600" />;
      case 'dwg':
        return <FiFile className="text-orange-600" />;
      default:
        return <FiFile />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case '2d':
        return '2D Floor Plan';
      case '3d':
        return '3D Model';
      case 'elevation':
        return 'Elevations';
      case 'dwg':
        return 'AutoCAD';
      default:
        return type;
    }
  };

  const filteredDownloads = filter === 'all' 
    ? downloads 
    : downloads.filter(d => d.type === filter);

  if (authLoading || loading) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Download History</h1>
          <p className="text-gray-600">View and manage all your downloaded files</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center space-x-4">
            <FiFilter className="text-gray-500" />
            <div className="flex space-x-2">
              {(['all', '2d', '3d', 'elevation', 'dwg'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    filter === type
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'all' ? 'All' : getTypeLabel(type)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Downloads List */}
        <div className="bg-white rounded-lg shadow-sm">
          {filteredDownloads.length === 0 ? (
            <div className="p-12 text-center">
              <FiDownload className="mx-auto text-gray-400" size={48} />
              <p className="mt-4 text-gray-600">No downloads found</p>
              <p className="text-sm text-gray-500 mt-2">
                {filter !== 'all' ? 'Try changing the filter' : 'Your download history will appear here'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredDownloads.map((item) => (
                <div key={item.id} className="p-6 hover:bg-gray-50 transition group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getTypeIcon(item.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{item.name}</h3>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-500">
                            {getTypeLabel(item.type)}
                          </span>
                          <span className="text-sm text-gray-500">
                            {item.downloadedAt.toLocaleDateString()}
                          </span>
                          {item.size && (
                            <span className="text-sm text-gray-500">{item.size}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDownload(item)}
                        className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-purple text-white rounded-lg hover:from-primary-700 hover:to-accent-purple/90 transition shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
                      >
                        <FiDownload />
                        <span>Download</span>
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Remove from history"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600 mb-2">Total Downloads</p>
            <p className="text-3xl font-bold text-gray-900">{downloads.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600 mb-2">2D Plans</p>
            <p className="text-3xl font-bold text-blue-600">
              {downloads.filter(d => d.type === '2d').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600 mb-2">3D Models</p>
            <p className="text-3xl font-bold text-purple-600">
              {downloads.filter(d => d.type === '3d').length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <p className="text-sm text-gray-600 mb-2">Elevations</p>
            <p className="text-3xl font-bold text-green-600">
              {downloads.filter(d => d.type === 'elevation').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

